'use strict';
// S3: Transcription pipeline.
// Runs Whisper base.en via @xenova/transformers in the main process (CPU inference).
// Emits progress events, writes transcript + words + tags + segments to SQLite.

const path = require('path');
const crypto = require('crypto');
const db = require('./db/sqlite');
const { detectFillers } = require('./intelligence/filler');
const { detectSilences } = require('./intelligence/silence');
const settings = require('./settings');
const { formCaptions } = require('./intelligence/captions');
const { extractHashtags, buildCorpusStats } = require('./intelligence/hashtags');
const { scoreSegmentEnergy } = require('./intelligence/energy');

// #76: reaching Edit/Production/Distribution required a real recording AND
// a ~150MB Whisper model download — the entire intelligence pipeline was
// painful to exercise locally and never exercised in CI at all. When
// MOB_FAKE_TRANSCRIPT is set, transcribe() below skips loadWhisper()/pipe()
// entirely and feeds this canned word list through every downstream step
// (filler/silence/caption/hashtag/energy detection, all the DB writes)
// completely unchanged — it's a stand-in for Whisper's own output shape,
// not a shortcut that skips real code.
function buildFakeTranscriptResult() {
  const FAKE_WORDS = [
    ['Welcome', 0.0, 0.3], ['to', 0.3, 0.4], ['this', 0.4, 0.6], ['demo', 0.6, 0.9],
    ['recording', 0.9, 1.4], ['um', 1.5, 1.7], ['about', 1.8, 2.0], ['database', 2.0, 2.5],
    ['design', 2.5, 2.9], ['and', 2.9, 3.0], ['api', 3.0, 3.3], ['performance', 3.3, 3.9],
    // gap (3.9 -> 6.0) so detectSilences has something real to find
    ['So', 6.0, 6.2], ['uh', 6.2, 6.4], ['let', 6.4, 6.5], ['us', 6.5, 6.6], ['talk', 6.6, 6.8],
    ['about', 6.8, 7.0], ['testing', 7.0, 7.5], ['strategy', 7.5, 8.1], ['and', 8.1, 8.2],
    ['deployment', 8.2, 8.8], ['next', 8.8, 9.1],
  ];
  return {
    text: FAKE_WORDS.map(w => w[0]).join(' ') + '.',
    chunks: FAKE_WORDS.map(([text, start, end]) => ({ text, timestamp: [start, end] })),
  };
}

// Cache the pipeline so it isn't re-loaded on every transcription.
// _whisperPipelinePromise caches the IN-FLIGHT load, not just the resolved
// result — loadWhisper() used to check only the resolved value, so two
// transcriptions starting close together (e.g. a second recording's "Edit"
// tab opened while the first is still loading the model) both saw null and
// both triggered a full ~150MB pipeline load in parallel.
let _whisperPipeline = null;
let _whisperPipelinePromise = null;

// Task #38: transformers.js's pipeline() call exposes no AbortSignal of its
// own — checked its real source (node_modules/@xenova/transformers/src/
// pipelines.js _call_whisper()): chunk_callback is invoked synchronously,
// in a plain `for` loop, after each ~20s chunk's generate() call and
// BEFORE the loop moves on to the next chunk — with no try/catch around
// that call inside the library. A chunk_callback that throws propagates
// straight out of pipe(), which transcribe()'s own existing try/catch (via
// transcription-handlers.js's caller) already has to handle for real
// errors anyway. That makes "stop before the next chunk" a genuine
// cancellation point — not instant (the current chunk's generate() still
// has to finish), but real: no further chunks run, and nothing downstream
// of pipe() ever executes, so no partial transcript gets written.
const {createJobGate}=require('./transcription-job');
const jobs=createJobGate();
function cancelTranscription(recordingId){return jobs.cancel(recordingId);}

/**
 * Check whether the Whisper model files are cached locally.
 * Returns { cached: boolean, sizeBytes: number, path: string }
 */
function checkModelCached() {
  try {
    const fs = require('fs');
    const { app } = require('electron');
    const cacheDir = path.join(app.getPath('userData'), 'models');
    // Xenova caches under models/Xenova/whisper-base.en/
    const modelDir = path.join(cacheDir, 'Xenova', 'whisper-base.en');
    if (!fs.existsSync(modelDir)) return { cached: false, sizeBytes: 0, path: modelDir };
    let totalBytes = 0;
    function sumDir(dir) {
      for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, f.name);
        if (f.isDirectory()) sumDir(full);
        else totalBytes += fs.statSync(full).size;
      }
    }
    sumDir(modelDir);
    return { cached: totalBytes > 1_000_000, sizeBytes: totalBytes, path: modelDir };
  } catch (_) {
    return { cached: false, sizeBytes: 0, path: '' };
  }
}

async function loadWhisper(onProgress) {
  if (_whisperPipeline) return _whisperPipeline;
  if (_whisperPipelinePromise) return _whisperPipelinePromise;

  const { pipeline, env } = await import('@xenova/transformers');
  const { app } = require('electron');
  env.cacheDir = path.join(app.getPath('userData'), 'models');

  if (onProgress) onProgress({ stage: 'loading_model', pct: 0 });

  _whisperPipelinePromise = pipeline('automatic-speech-recognition', 'Xenova/whisper-base.en', {
    quantized: true,
    progress_callback: (p) => {
      if (!onProgress) return;
      if (p.status === 'progress') {
        const pct = Math.round(p.progress || 0);
        const stage = p.loaded && p.total && p.total > 1_000_000
          ? 'downloading_model'
          : 'loading_model';
        const extra = (p.loaded && p.total)
          ? { bytesLoaded: p.loaded, bytesTotal: p.total }
          : {};
        onProgress({ stage, pct, ...extra });
      } else if (p.status === 'ready') {
        onProgress({ stage: 'model_ready', pct: 100 });
      }
    }
  }).then((p) => {
    _whisperPipeline = p;
    _whisperPipelinePromise = null;
    return p;
  }).catch((err) => {
    _whisperPipelinePromise = null; // allow a later call to retry
    throw err;
  });

  const result = await _whisperPipelinePromise;
  if (onProgress) onProgress({ stage: 'loading_model', pct: 100 });
  return result;
}

/**
 * Transcribe a recording file and persist results to SQLite.
 *
 * @param {object} opts
 * @param {string} opts.recordingId   UUID of the recordings row
 * @param {string} opts.filePath      path to the MP4/WebM file on disk
 * @param {function} [opts.onProgress]  called with {stage, pct, message}
 * @returns {Promise<{transcriptId:string, words:number, tags:number}>}
 */
async function transcribe(options) {
  return jobs.run(options.recordingId, job => transcribeJob(options, job));
}
async function transcribeJob({ recordingId, filePath, onProgress = () => {} }, job) {
  let result;
  job.check();

  // Fetched here (used to be read only after transcribing finished) so it
  // can also drive a real progress estimate below, instead of the bar
  // jumping straight from 0% to 100% with nothing in between for however
  // long the recording takes to process; also reused further down for
  // trailing-silence detection, in both the real and fake-transcript paths.
  const rec = db.get('SELECT duration_ms FROM recordings WHERE id = ?', [recordingId]);
  const totalDurationMs = rec ? (rec.duration_ms || 0) : 0;

  if (process.env.MOB_FAKE_TRANSCRIPT) {
    onProgress({ stage: 'loading_model', pct: 100, cached: true });
    onProgress({ stage: 'transcribing', pct: 100, elapsedMs: 0 });
    result = buildFakeTranscriptResult();
  } else {
    // Report model cache status so UI can show correct message
    const cacheStatus = checkModelCached();
    onProgress({
      stage: cacheStatus.cached ? 'loading_model' : 'downloading_model',
      pct: 0,
      cached: cacheStatus.cached,
      bytesTotal: cacheStatus.cached ? cacheStatus.sizeBytes : 150_000_000,
    });

    // Not cancellable here: _whisperPipelinePromise is the SHARED, cached
    // model load (the whole point of task #38's earlier fix) — rejecting it
    // for one caller's cancel request would also fail it for any other
    // concurrent transcribe() call relying on that same load. Cancellation
    // only applies to this call's own pipe() invocation below, via
    // chunk_callback.
    const pipe = await loadWhisper(onProgress);
    job.check();

    const CHUNK_LENGTH_S = 30;
    const STRIDE_LENGTH_S = 5;
    const jumpS = CHUNK_LENGTH_S - 2 * STRIDE_LENGTH_S; // seconds of new audio consumed per chunk
    const estimatedChunks = totalDurationMs > 0
      ? Math.max(1, Math.ceil((totalDurationMs / 1000) / jumpS))
      : 0;
    let chunksDone = 0;

    const _transcribeStart = Date.now();
    onProgress({ stage: 'transcribing', pct: 0, elapsedMs: 0 });

    // Fix #5: word_timestamps: true — get actual per-word timestamps instead of
    // 30-second chunk boundaries. Required for all downstream intelligence algorithms.
    const {decodeAudio}=require('./transcription-audio');
    let audio;
    try{audio=await decodeAudio(filePath,{signal:job.signal});}
    catch(error){job.check();throw error;}
    job.check();
    result = await pipe(audio, {
      return_timestamps: 'word',
      chunk_length_s: CHUNK_LENGTH_S,
      stride_length_s: STRIDE_LENGTH_S,
      // Fires once per ~20s of audio actually processed — real granularity
      // instead of a single jump from 0% to 100% at the very end.
      chunk_callback: () => {
        job.check();
        chunksDone++;
        const pct = estimatedChunks > 0
          ? Math.min(99, Math.round((chunksDone / estimatedChunks) * 100))
          : Math.min(99, chunksDone * 10);
        onProgress({ stage: 'transcribing', pct, elapsedMs: Date.now() - _transcribeStart });
      },
    });

    onProgress({ stage: 'transcribing', pct: 100, elapsedMs: Date.now() - _transcribeStart });
  }

  job.check();
  const fullText = result.text || '';

  // With return_timestamps:'word', result.chunks contains word-level entries
  // Each chunk: { text: string, timestamp: [startSec, endSec] }
  const chunks = result.chunks || [];
  // Whisper's long-form chunking (30s windows, 5s stride) routinely emits
  // [start, null] for the last word of a chunk, and can emit words slightly
  // out of order or overlapping across a stride seam. A null end used to
  // collapse to 0, producing a word with a large start_ms and end_ms=0 —
  // detectSilences then read the gap to the next word as spanning most of
  // the recording, so "Remove silences" cut real speech. Every downstream
  // consumer (silence/energy/EDL) also assumes sorted, non-overlapping words.
  const words = chunks
    .map(c => {
      const t = Array.isArray(c.timestamp) ? c.timestamp : [0, 0];
      const start = t[0] ?? 0;
      const end = Math.max(t[1] ?? start, start);
      return { word: c.text, start, end };
    })
    .filter(w => w.word.trim())
    .sort((a, b) => a.start - b.start)
    .reduce((acc, w) => {
      const prevEnd = acc.length ? acc[acc.length - 1].end : 0;
      const start = Math.max(w.start, prevEnd);
      acc.push({ word: w.word, start, end: Math.max(w.end, start) });
      return acc;
    }, []);

  onProgress({ stage: 'analyzing', pct: 10 });

  // totalDurationMs was already loaded above (needed earlier for the chunk
  // progress estimate); reused here for trailing-silence detection.

  // Run intelligence algorithms
  const fillerSegs  = detectFillers(words);
  const silenceThresholdMs = settings.get().edit.silenceThresholdMs;
  const silenceSegs = detectSilences(words, totalDurationMs, silenceThresholdMs);
  const captions    = formCaptions(words);
  // #53: real document-frequency IDF from every OTHER transcript already in
  // the library (excluding this recording's own prior transcript, if this
  // is a re-transcribe — it hasn't been deleted yet at this point in the
  // function, and counting it would be comparing this document to itself).
  const corpusDocs = db.all(
    'SELECT full_text FROM transcripts WHERE recording_id != ?',
    [recordingId]
  ).map(r => r.full_text || '');
  const hashtagCorpus = buildCorpusStats(corpusDocs);
  const hashtags    = extractHashtags(fullText, hashtagCorpus);

  // #51: per-segment energy/wpm (architecture.html formula — see energy.js
  // for why, and why domainKeywords comes from this recording's own
  // hashtags rather than a fixed vocabulary nobody configured).
  const domainKeywords = new Set(hashtags.map(h => h.tag.replace(/^#/, '')));
  let totalSpeechWords = 0, totalSpeechMs = 0;
  const captionScores = captions.map(cap => {
    const scored = scoreSegmentEnergy(cap.text, cap.start_ms, cap.end_ms, domainKeywords);
    totalSpeechWords += (cap.text || '').trim().split(/\s+/).filter(Boolean).length;
    totalSpeechMs += Math.max(cap.end_ms - cap.start_ms, 0);
    return scored;
  });
  const wpmAvg = totalSpeechMs > 0 ? Math.round(totalSpeechWords / (totalSpeechMs / 60000)) : 0;

  onProgress({ stage: 'analyzing', pct: 80 });

  // Fix #14: build a Set of filler word indices instead of O(N×M) .some() per word
  // filler.js already pads each hit (PRE_PAD_MS/POST_PAD_MS) before returning
  // segments — the extra ±200ms here was stacking a SECOND pad on top of that
  // one, widening the effective marking window to 350ms before / 250ms after
  // each filler. At normal speech cadence that reliably swallowed the
  // preceding word too.
  const fillerIntervals = fillerSegs.map(f => ({ lo: f.start_ms, hi: f.end_ms }));
  function isFiller(w) {
    const ms = w.start * 1000;
    // Filler intervals are sorted by start; use a simple scan (small N in practice)
    for (const iv of fillerIntervals) {
      if (ms >= iv.lo && ms <= iv.hi) return true;
      if (iv.lo > ms + 200) break;
    }
    return false;
  }

  // Fix #2: wrap ALL inserts in a single transaction — no N+1 blocking writes
  const transcriptId = crypto.randomUUID();
  job.beginCommit();

  db.exec('BEGIN');
  try {
    // Delete any previous transcript for this recording (Fix #19 companion)
    const prev = db.get('SELECT id FROM transcripts WHERE recording_id = ? ORDER BY created_at DESC LIMIT 1', [recordingId]);
    if (prev) {
      db.run('DELETE FROM words    WHERE transcript_id = ?', [prev.id]);
      db.run('DELETE FROM segments WHERE transcript_id = ?', [prev.id]);
      db.run('DELETE FROM transcripts WHERE id = ?',         [prev.id]);
    }
    db.run('DELETE FROM metadata_tags WHERE recording_id = ?', [recordingId]);

    db.run(
      `INSERT INTO transcripts (id, recording_id, full_text, word_count, wpm_avg, language, created_at)
       VALUES (?, ?, ?, ?, ?, 'en', datetime('now'))`,
      [transcriptId, recordingId, fullText.trim(), words.length, wpmAvg]
    );

    for (const w of words) {
      db.run(
        `INSERT INTO words (transcript_id, word, start_ms, end_ms, confidence, is_filler)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          transcriptId,
          w.word.trim(),
          Math.round(w.start * 1000),
          Math.round(w.end   * 1000),
          1.0,
          isFiller(w) ? 1 : 0,
        ]
      );
    }

    // #53: idf_score used to be tag.score passed twice — non-zero, so it
    // technically satisfied "idf_score is non-zero", but it was never a
    // real IDF value. extractHashtags() now returns a real per-tag idf
    // (see hashtags.js) computed from the other transcripts already in the
    // library, so this writes what the column name says.
    //
    // The default (platform-less) row set is the general top-7 used
    // wherever the app shows "the" hashtags for a recording (production
    // package display, domainKeywords for energy scoring). Per-platform
    // row sets use the SAME ranked candidate pool (extractHashtags already
    // returns up to 15, the largest count below) sliced to each platform's
    // own count — two specs disagree on the exact numbers (build-plan:565
    // vs architecture:813); picked build-plan's, since most of this
    // session's other spec-vs-spec calls already deferred to it.
    const GENERAL_TAG_COUNT = 7;
    const PLATFORM_TAG_COUNTS = { youtube: 15, tiktok: 5, linkedin: 10 };
    for (const tag of hashtags.slice(0, GENERAL_TAG_COUNT)) {
      db.run(
        `INSERT INTO metadata_tags (recording_id, tag, type, score, idf_score)
         VALUES (?, ?, 'hashtag', ?, ?)`,
        [recordingId, tag.tag, tag.score, tag.idf]
      );
    }
    for (const [platform, count] of Object.entries(PLATFORM_TAG_COUNTS)) {
      for (const tag of hashtags.slice(0, count)) {
        db.run(
          `INSERT INTO metadata_tags (recording_id, tag, type, platform, score, idf_score)
           VALUES (?, ?, 'hashtag', ?, ?, ?)`,
          [recordingId, tag.tag, platform, tag.score, tag.idf]
        );
      }
    }

    // Caption segments (speech)
    for (let i = 0; i < captions.length; i++) {
      const cap = captions[i];
      const { wpm, energy } = captionScores[i];
      db.run(
        `INSERT INTO segments (transcript_id, seq, start_ms, end_ms, text, type, wpm, energy)
         VALUES (?, ?, ?, ?, ?, 'speech', ?, ?)`,
        [transcriptId, i, cap.start_ms, cap.end_ms, cap.text, wpm, energy]
      );
    }

    // Fix #12: persist silence ranges so "Remove silences" button works
    let silenceSeq = captions.length;
    for (const seg of silenceSegs) {
      db.run(
        `INSERT INTO segments (transcript_id, seq, start_ms, end_ms, text, type)
         VALUES (?, ?, ?, ?, '', 'silence')`,
        [transcriptId, silenceSeq++, seg.start_ms, seg.end_ms]
      );
    }

    db.exec('COMMIT');
  } catch (err) {
    try { db.exec('ROLLBACK'); } catch (_) { /* transaction already gone */ }
    throw err;
  }

  // Durability: the 1s debounce in sqlite.js is fine for routine writes, but
  // this transaction is the one place minutes of transcription work land —
  // force it to disk now rather than leaving it to the next scheduled save.
  await db.flush();

  onProgress({ stage: 'done', pct: 100 });

  return { transcriptId, words: words.length, tags: hashtags.length };
}

module.exports = { transcribe, loadWhisper, checkModelCached, cancelTranscription };
