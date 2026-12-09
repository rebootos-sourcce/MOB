'use strict';
// IPC handler for Cloudflare sync (S8).
// Fix #21: distribution row creation (and UUID generation) lives in main process,
// not the renderer — keeps identity generation server-side and auditable.

const { ipcMain } = require('electron');
const crypto = require('crypto');
const db = require('../db/sqlite');
const settings = require('../settings');
const { getDeviceId } = require('../identity');
const { syncDistribution } = require('../cloudflare/sync');
const { workerOrigin, getVault } = require('../cloudflare/credential-vault');

// Task #54: tracks the AbortController for every in-flight sync so
// sync:cancel can actually interrupt it — distributionId -> AbortController.
const inFlight = new Map();

function register(sendControl) {
  // Never return credentials or ciphertext to the renderer.
  ipcMain.handle('cf:getConfig', () => {
    const cf = settings.get().cloudflare || {};
    const workerUrl = process.env.CLOUDFLARE_WORKER_URL || cf.workerUrl || null;
    let tokenStored = false;
    try {
      tokenStored = !!(workerUrl && (process.env.CLOUDFLARE_WORKER_URL ? process.env.CLOUDFLARE_API_TOKEN : getVault().read(workerUrl)));
    } catch (_) {}
    return { workerUrl, configured: !!(workerUrl && tokenStored), tokenStored };
  });

  ipcMain.handle('cf:setConfig', (_e, { workerUrl, apiToken }) => {
    const previous = settings.get().cloudflare?.workerUrl;
    const url = typeof workerUrl === 'string' ? (workerUrl.trim() ? workerOrigin(workerUrl) : null) : previous;
    if (typeof apiToken === 'string' && apiToken.trim()) {
      if (!url) throw Error('Set a Worker URL before saving a credential');
      getVault().save(url, apiToken.trim());
    } else if (url !== previous) {
      // Do not carry a credential to a new origin.
      getVault().clear();
    }
    settings.set({ cloudflare: { workerUrl: url, apiToken: null } });
    return { ok: true };
  });

  // Create a distribution row and return its ID to the renderer.
  ipcMain.handle('sync:prepare', (_e, { recordingId, packageId }) => {
    if (!recordingId || !packageId) throw new Error('recordingId and packageId required');
    // Without this, a stale or mistyped ID silently created a distribution
    // row pointing at nothing, which then sat 'pending' forever.
    if (!db.get('SELECT id FROM recordings WHERE id = ?', [recordingId])) {
      throw new Error('Recording not found: ' + recordingId);
    }
    if (!db.get('SELECT id FROM production_packages WHERE id = ?', [packageId])) {
      throw new Error('Production package not found: ' + packageId);
    }
    const id = crypto.randomUUID();
    const deviceId = getDeviceId();
    db.run(
      `INSERT INTO distributions (id, device_id, recording_id, package_id, platform, status, created_at)
       VALUES (?, ?, ?, ?, 'cloud', 'pending', datetime('now'))`,
      [id, deviceId, recordingId, packageId]
    );
    return { distributionId: id };
  });

  // Reused for the initial upload AND for retry — syncDistribution() makes
  // no assumption about the row's starting status, so retry just means
  // calling this again with the SAME distributionId instead of sync:prepare
  // inserting a new row (task #54's "reuse the existing row" requirement).
  ipcMain.handle('sync:distribution', async (_e, { distributionId }) => {
    if (inFlight.has(distributionId)) throw new Error('This distribution is already in progress.');
    const controller = new AbortController();
    inFlight.set(distributionId, controller);
    try {
      return await syncDistribution(distributionId, (p) => {
        if (sendControl) sendControl('sync:progress', { distributionId, ...p });
      }, controller.signal);
    } finally {
      inFlight.delete(distributionId);
    }
  });

  // Task #54: abort an in-flight upload. uploadToR2/jsonPost both thread the
  // signal into the underlying https.request, so this actually tears down
  // the socket rather than just no-opping the UI's progress bar.
  ipcMain.handle('sync:cancel', (_e, { distributionId }) => {
    const controller = inFlight.get(distributionId);
    if (!controller) return { ok: false, reason: 'not in progress' };
    controller.abort();
    return { ok: true };
  });

  ipcMain.handle('distributions:delete', (_e, { distributionId }) => {
    const dist = db.get('SELECT status FROM distributions WHERE id = ?', [distributionId]);
    if (!dist) return { ok: true }; // already gone
    if (inFlight.has(distributionId)) throw new Error('Cancel the upload before deleting it.');
    db.run('DELETE FROM distributions WHERE id = ?', [distributionId]);
    return { ok: true };
  });
}

module.exports = { register };
