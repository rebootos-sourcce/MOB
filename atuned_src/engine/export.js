
/* ============================================================
   The engine is DOM free. In a browser these are globals on the
   concatenated script. In node the same file is requireable, so the
   engine can be tested headlessly and shared with Atuned through the
   one profile object the schema contract defines.
   ============================================================ */
if(typeof module!=='undefined'&&module.exports){
 module.exports={
  /* data */      NODES:NODES, SAB_LIB:SAB_LIB, SAB_SIGN:SAB_SIGN, sabSign:sabSign, HCX_LIB:HCX_LIB, SAB33:SAB33, SAB_PI:SAB_PI, SAB_PI_AS:SAB_PI_AS, GATEGLYPH:GATEGLYPH, SUPEREGO_IC:SUPEREGO_IC,
                  APC:APC, APC_REL:APC_REL, APC_EMB:APC_EMB,
                  SABDEF:SABDEF, SABCARD:SABCARD, HCXCARD:HCXCARD, ADDR_SAY:ADDR_SAY, INFER_SAY:INFER_SAY, addrSay:addrSay, DOMDEF:DOMDEF, GLOSS:GLOSS, HARM:HARM,
                  PATTERN96:PATTERN96, PATTERN96_BY_LAYER:PATTERN96_BY_LAYER, RESEARCHANCHOR:RESEARCHANCHOR,
  /* meter */    meterFirst:meterFirst,
  /* percent */  PCT_KIND:PCT_KIND, PCT_DASH:PCT_DASH, pct:pct, fmtPct:fmtPct, pctMove:pctMove,
                 pctHue:pctHue, PCT_HUE0:PCT_HUE0, PCT_HUE_STEP:PCT_HUE_STEP, PCT_DAC:PCT_DAC,
  /* source ai */ SRC_ASK:SRC_ASK, SRC_ROOT:SRC_ROOT, SRC_ONCE:SRC_ONCE, SRC_NEG:SRC_NEG,
                 srcNegated:srcNegated, srcPrior:srcPrior, srcRung:srcRung,
                 srcHyperSeats:srcHyperSeats,
                 srcHear:srcHear, srcHear:srcHear, srcPrior:srcPrior, srcTurn:srcTurn,
                 srcJournalClaimsOf:srcJournalClaimsOf,
                 srcVoiceSniff:srcVoiceSniff, srcVoiceNarrative:srcVoiceNarrative, srcVoiceChargeCycle:srcVoiceChargeCycle, SRC_TULA_LADDERS:SRC_TULA_LADDERS,
                 srcVoiceGraph:srcVoiceGraph, srcVoiceIntelligence:srcVoiceIntelligence, srcConfirmedStoryAddresses:srcConfirmedStoryAddresses, srcCheckingReflection:srcCheckingReflection, srcCheckingHistory:srcCheckingHistory, srcCheckingReframe:srcCheckingReframe, srcStoryReleaseIntegrity:srcStoryReleaseIntegrity, srcVoiceCanon:srcVoiceCanon, srcVoicePattern:srcVoicePattern, srcVoiceEvidenceBus:srcVoiceEvidenceBus,
                 SRC_DIM_ORDER:SRC_DIM_ORDER, SRC_DIM_CUE:SRC_DIM_CUE, SRC_DO:SRC_DO,
                 srcDims:srcDims, srcNext:srcNext, srcAngle:srcAngle, SRC_ANGLE_TOPIC:SRC_ANGLE_TOPIC, storyLight:storyLight, LEXLIGHT:LEXLIGHT,
                 srcPlaceSaid:srcPlaceSaid, SRC_PICTURE:SRC_PICTURE, srcPicture:srcPicture, srcPlaceReady:srcPlaceReady, srcPlaceMoves:srcPlaceMoves,
                 SRC_BEHAVE:SRC_BEHAVE, SRC_BEHAVE_ORDER:SRC_BEHAVE_ORDER, SRC_BEHAVE_DIM:SRC_BEHAVE_DIM,
                 SRC_JUDGE:SRC_JUDGE, SRC_JUDGE_FRAME:SRC_JUDGE_FRAME, SRC_JUDGE_STEP:SRC_JUDGE_STEP, srcBehave:srcBehave,
                 SRC_REFRAME:SRC_REFRAME, SRC_REFRAME_LIVE:SRC_REFRAME_LIVE, SRC_BEHAVE_SAY:SRC_BEHAVE_SAY,
                 srcBehaveKept:srcBehaveKept, srcBehaveSeen:srcBehaveSeen, srcReframeCalled:srcReframeCalled, srcReframeWhy:srcReframeWhy,
                 srcThreadIn:srcThreadIn, srcThreadSeen:srcThreadSeen, SRC_THREAD_FOLD:SRC_THREAD_FOLD,
  /* the stop */  SAFE_WORDS:SAFE_WORDS, SAFE_SAY_V:SAFE_SAY_V, SAFE_WORK:SAFE_WORK, SAFE_TOPIC:SAFE_TOPIC,
                 SAFE_ABOUT:SAFE_ABOUT, srcSafe:srcSafe, safeOf:safeOf,
                 SRC_KINDS:SRC_KINDS, SRC_OUTCOMES:SRC_OUTCOMES,
                 srcAsked:srcAsked, srcAskedMax:srcAskedMax,
  /* evidence */  EV_STATES:EV_STATES, EV_PERSON:EV_PERSON, EV_ENGINE:EV_ENGINE, EV_NAMEABLE:EV_NAMEABLE,
                 EV_VERDICT:EV_VERDICT, EV_MOVES:EV_MOVES, EV_TRACE:EV_TRACE, EV_RANK:EV_RANK,
                 evTraceSrc:evTraceSrc, evCan:evCan, evEngineState:evEngineState, evWhy:evWhy,
                 evLedger:evLedger, evVerdict:evVerdict, evVerdictOk:evVerdictOk,
                 EV_KEEP_FIX:EV_KEEP_FIX, evKept:evKept, evKeptMax:evKeptMax, evCarried:evCarried, EV_CORRECTION_SCOPE:EV_CORRECTION_SCOPE,
                 evOrder:evOrder, evThread:evThread, evRoot:evRoot,
                 EV_SEAM_STATES:EV_SEAM_STATES, EV_SEAM_NEVER:EV_SEAM_NEVER, EV_SEAM_PERSON:EV_SEAM_PERSON,
                 EV_PLACEABLE:EV_PLACEABLE, EV_GUESSABLE:EV_GUESSABLE, QC_GUESS:QC_GUESS, evSeamState:evSeamState, srcOutputV1Candidate:srcOutputV1Candidate,
                 SRC_INTENT:SRC_INTENT, SRC_INTENT_ORDER:SRC_INTENT_ORDER, SRC_INTENT_SHORT:SRC_INTENT_SHORT, srcIntent:srcIntent,
                 SRC_SHIFT_PAIR:SRC_SHIFT_PAIR, SRC_ACT:SRC_ACT, SRC_ACT_ORDER:SRC_ACT_ORDER, SRC_ACT_SHORT:SRC_ACT_SHORT, srcAct:srcAct,
                 SRC_INTENT_MAXW:SRC_INTENT_MAXW, SRC_ACT_MAXW:SRC_ACT_MAXW, SRC_REPORT:SRC_REPORT, SRC_NOISE:SRC_NOISE, SRC_NOISE_MAX:SRC_NOISE_MAX, srcNoise:srcNoise, srcEcho:srcEcho,
                 SRC_SPOT_WHO:SRC_SPOT_WHO, SRC_SPOT_DO:SRC_SPOT_DO, srcSpot:srcSpot,
  /* qcheck */    SRC_FAMILY:SRC_FAMILY, QC_GRADE:QC_GRADE, QC_QWORDS:QC_QWORDS, QC_WORDS:QC_WORDS,
                 QC_JARGON:QC_JARGON, QC_CAUSE:QC_CAUSE, QC_FORCE:QC_FORCE, QC_LABELS:QC_LABELS,
                 QC_AGAIN:QC_AGAIN, QC_LANDS:QC_LANDS, qcGrade:qcGrade, qcSyl:qcSyl, qcCanon:qcCanon, qcPlaces:qcPlaces,
                 srcVet:srcVet, srcVetSay:srcVetSay, srcChoose:srcChoose, qcFamilyOf:qcFamilyOf, srcFamilyCands:srcFamilyCands,
                 SRC_RESTATE:SRC_RESTATE, srcRestate:srcRestate, srcClarify:srcClarify, evSentences:evSentences,
                 /* Stage 7, engine/srcmodel.js: Source AI's written replies */
                 SRC_MODEL_MAX_TURN:SRC_MODEL_MAX_TURN, SRC_MODEL_MAX_REPLY:SRC_MODEL_MAX_REPLY, SRC_MODEL_PH:SRC_MODEL_PH,
                 SRC_MODEL_WORD_NAMES:SRC_MODEL_WORD_NAMES, SRC_MODEL_SAY:SRC_MODEL_SAY, srcModelNameParts:srcModelNameParts,
                 srcModelWho:srcModelWho, srcModelStrip:srcModelStrip, srcModelEligible:srcModelEligible,
                 srcModelMonth:srcModelMonth, srcModelCapped:srcModelCapped, srcModelBudget:srcModelBudget,
                 srcModelConsent:srcModelConsent, srcModelDefaultGrant:srcModelDefaultGrant, SRC_TALK_MODEL_ENABLED:SRC_TALK_MODEL_ENABLED, srcAbout:srcAbout, srcPutsRight:srcPutsRight, srcWho:srcWho, srcNamesFeeling:srcNamesFeeling, srcModelConsentSession:srcModelConsentSession, srcPersonBrief:srcPersonBrief, srcBriefDeclined:srcBriefDeclined, srcGuessCut:srcGuessCut, SRC_BRIEF_LABEL:SRC_BRIEF_LABEL, SRC_BRIEF_REVISION:SRC_BRIEF_REVISION, SRC_BRIEF_FORMULA:SRC_BRIEF_FORMULA, SRC_BRIEF_SELF:SRC_BRIEF_SELF, srcBriefSelf:srcBriefSelf, srcBriefRevision:srcBriefRevision, srcBriefTouches:srcBriefTouches, srcBriefAsksPast:srcBriefAsksPast, srcBriefSaid:srcBriefSaid, srcBriefGround:srcBriefGround, SRC_BRIEF_MAX:SRC_BRIEF_MAX, SRC_BRIEF_LEAD:SRC_BRIEF_LEAD, srcModelTake:srcModelTake, srcModelDialogueLine:srcModelDialogueLine, srcModelFail:srcModelFail, SRC_MODEL_FAIL_WORDS:SRC_MODEL_FAIL_WORDS,
                 srcModelKind:srcModelKind, srcModelLead:srcModelLead, SRC_MODEL_SOCIAL:SRC_MODEL_SOCIAL,
                 srcModelAct:srcModelAct, srcTalkTurn:srcTalkTurn, srcTalkRecent:srcTalkRecent, srcTalkWithHub:srcTalkWithHub, srcDoneClaim:srcDoneClaim,
                 srcConversationRoute:srcConversationRoute, srcClaimsOf:srcClaimsOf, srcRecoveryEvidence:srcRecoveryEvidence, SRC_TALK_RECENT_MAX:SRC_TALK_RECENT_MAX,
                 SRC_TALK_RECOVERY_REVISION:SRC_TALK_RECOVERY_REVISION, SRC_TALK_CLAIMS_REVISION:SRC_TALK_CLAIMS_REVISION, srcClaimsVerdict:srcClaimsVerdict, srcClaimsTrim:srcClaimsTrim, srcFriendCut:srcFriendCut, srcRecoveryEligible:srcRecoveryEligible, srcRecoveryAct:srcRecoveryAct,
                 SRC_IDENTITY:SRC_IDENTITY, srcIdentityPlan:srcIdentityPlan,
                 srcVetLine:srcVetLine, srcReplyCut:srcReplyCut, srcParrotCut:srcParrotCut, srcLineClaims:srcLineClaims, srcLineReason:srcLineReason, srcModelRepair:srcModelRepair,
                 TALK_RULES:TALK_RULES, talkRuleTier:talkRuleTier,
                 srcLineDeclined:srcLineDeclined, srcLineCanon:srcLineCanon, srcGoodLine:srcGoodLine,
                 SRC_LINE_KIND:SRC_LINE_KIND, SRC_LINE_RULE:SRC_LINE_RULE, SRC_LINE_ALL:SRC_LINE_ALL,
                 illFind:illFind, illPlain:illPlain, illNames:illNames,
  /* insight */  insightRead:insightRead, insightWhole:insightWhole, insScene:insScene, INS_FEEL:INS_FEEL, INS_LAYER:INS_LAYER, INS_LAYER_NAME:INS_LAYER_NAME, insLayered:insLayered, insightRelease:insightRelease, insightResolve:insightResolve,
                 insKids:insKids, insMarkKey:insMarkKey, insMarkSel:insMarkSel, insMarkLive:insMarkLive, insightReleaseSet:insightReleaseSet,
                 insightText:insightText, INS_HEAD:INS_HEAD, INS_MAX:INS_MAX, INS_LIST:INS_LIST, INS_REG:INS_REG, INS_REG_NAME:INS_REG_NAME, INS_FET_NAME:INS_FET_NAME, insHeadFor:insHeadFor, insRegNameFor:insRegNameFor, INS_INV_BAN:INS_INV_BAN,
                 INS_WORD:INS_WORD, INS_CAP:INS_CAP, patFam:patFam, patSeat:patSeat, leaves:leaves,
                 insTogether:insTogether, insightEvidence:insightEvidence, insightScope:insightScope, insightPatternCascade:insightPatternCascade,
                 insightConversationContext:insightConversationContext, insightConversationAnswer:insightConversationAnswer,
  /* avatar */   avatarBlank:avatarBlank, avatarValid:avatarValid, avatarDue:avatarDue,
                 avatarStatus:avatarStatus, avatarPairId:avatarPairId, avatarEnsureIds:avatarEnsureIds,
                 avatarNewId:avatarNewId, avatarReview:avatarReview, avatarMoveSide:avatarMoveSide,
                 AV_STATUS:AV_STATUS, AV_CAP:AV_CAP, AV_ID:AV_ID,
                 PUR_VAL_MAX:PUR_VAL_MAX, PUR_LINE_MAX:PUR_LINE_MAX, PUR_SIDE_SAY:PUR_SIDE_SAY,
                 purposeRefuse:purposeRefuse, avatarFill:avatarFill,
                 avatarDaysLeft:avatarDaysLeft, avatarGap:avatarGap, avatarComplete:avatarComplete, avatarDone:avatarDone,
                 avatarProgress:avatarProgress, AV_MONTH:AV_MONTH,
                 wholeOf:wholeOf, wholeDays:wholeDays, wholeGround:wholeGround,
                 avatarBecoming:avatarBecoming, avatarTimeline:avatarTimeline, avatarTimelineRef:avatarTimelineRef, AVT_GONE:AVT_GONE, avatarPotential:avatarPotential, AV_POT_STOPS:AV_POT_STOPS,
                 WHOLE_W:WHOLE_W, WHOLE_DAYS:WHOLE_DAYS, WHOLE_OWNER_LINES:WHOLE_OWNER_LINES,
                 WHOLE_OWNER_CLOSED:WHOLE_OWNER_CLOSED, WHOLE_R_LINE:WHOLE_R_LINE,
                 WHOLE_MEANS:WHOLE_MEANS, wholeSay:wholeSay,
                 AV_PULL:AV_PULL, avatarMarks:avatarMarks, avatarPull:avatarPull,
                 avatarRank:avatarRank, avatarWhy:avatarWhy,
  /* purpose */  purposeBlank:purposeBlank, purposeReady:purposeReady,
                 purposeCentre:purposeCentre, purposeRead:purposeRead,
                 boundaryCount:boundaryCount, boundaryCross:boundaryCross,
                 PUR_SIDES:PUR_SIDES, PUR_PER_SIDE:PUR_PER_SIDE,
                 PUR_SOUL:PUR_SOUL, PUR_EGO:PUR_EGO,
  /* plan */     PLANS:PLANS, PLAN_BY:PLAN_BY, PLAN_ALWAYS:PLAN_ALWAYS, SEE_ORDER:SEE_ORDER,
                 SIGHT:SIGHT, TIER_KEYS:TIER_KEYS, planRank:planRank, planSight:planSight,
                 planNeed:planNeed, planNmIn:planNmIn, planSightSay:planSightSay, planLockedSay:planLockedSay, planSeesAt:planSeesAt, planAdds:planAdds, planList:planList,
                 PLAN_LIVE:PLAN_LIVE, PLAN_DEAD:PLAN_DEAD,
                 PLAN_GRACE_MS:PLAN_GRACE_MS, planPast:planPast, PLAN_RENEWAL:PLAN_RENEWAL,
                 planState:planState, planOf:planOf, planSees:planSees,
                 planNextSight:planNextSight, planAllowance:planAllowance,
                 planWeeks:planWeeks, planFreeFrom:planFreeFrom, GIFT_N:GIFT_N, WEEK_MS:WEEK_MS, planInGift:planInGift,
                 planUpgrade:planUpgrade, planBuyable:planBuyable, RUN_MAX:RUN_MAX, RUN_MIN:RUN_MIN,
                 PLAN_CHECKOUT_OPEN:PLAN_CHECKOUT_OPEN, planCheckoutOpen:planCheckoutOpen, planNamesPaid:planNamesPaid,
                 planYear:planYear, PLAN_YEAR_FREE:PLAN_YEAR_FREE,
                 planYear:planYear, PLAN_YEAR_FREE:PLAN_YEAR_FREE,
                 PLAN_PRICE:PLAN_PRICE, planPrice:planPrice, planLadder:planLadder,
                 PLAN_ONE_PLAN:PLAN_ONE_PLAN, planOnePlan:planOnePlan,
                 PLAN_TALK_MIN:PLAN_TALK_MIN, planCardLines:planCardLines, planSeen:planSeen, planMyPrice:planMyPrice,
                 planFromServer:planFromServer, planMoneyBad:planMoneyBad,
                 LEAD_SEES:LEAD_SEES, LEAD_HIDDEN:LEAD_HIDDEN, leadSees:leadSees,
                 EQUIV:EQUIV, EQUIV_NONE:EQUIV_NONE, equivOf:equivOf, planWorth:planWorth,
  /* ages */     AGES:AGES, AGE_TEST:AGE_TEST, AGE_LO:AGE_LO, AGE_HI:AGE_HI,
                 ageFinding:ageFinding, AGE_WORKED:AGE_WORKED,
  /* compass */  MIRROR:MIRROR, PATHS:PATHS, MASTERS:MASTERS, BLUEPRINT:BLUEPRINT, CIRCLES:CIRCLES,
                 CASCADE:CASCADE, DESCENT:DESCENT, DESCENT_REFER:DESCENT_REFER, INFERNO_FET:INFERNO_FET,
                 mirrorAt:mirrorAt, compassAt:compassAt, darkRead:darkRead, circleAt:circleAt,
                 descentStep:descentStep, descentHeld:descentHeld,
                 SPIRAL:SPIRAL, SPIRAL_PICK:SPIRAL_PICK, SPIRAL_CEIL:SPIRAL_CEIL,
                 spiralAt:spiralAt, spiralAxes:spiralAxes, spiralHeld:spiralHeld,
                 DESCENT_EMPATHY:DESCENT_EMPATHY, descentSeq:descentSeq, descentUntied:descentUntied,
                 DARK_MAL:DARK_MAL, DARK_CQ:DARK_CQ,
                 GOVERN:GOVERN, quadrant:quadrant, outwardShare:outwardShare, organisedShare:organisedShare, ORG_W:ORG_W,
                 FAM_OUT:FAM_OUT, FAM_IN:FAM_IN, GOV_ORG:GOV_ORG, GOV_MAL:GOV_MAL, GOV_ANGEL:GOV_ANGEL,
  /* labels */   TIERDEF:TIERDEF, TIER_BY:TIER_BY, tierOf:tierOf, TIERCOL:TIERCOL,
                 NODESTATE_PROPOSED:NODESTATE_PROPOSED, nodeStateOf:nodeStateOf, AMOUNTSTATE:AMOUNTSTATE, amountOf:amountOf,
                 NERVESTATE:NERVESTATE, nerveStateOf:nerveStateOf,
                 NERVE5:NERVE5, nerve5Of:nerve5Of,
                 MEDIAN:MEDIAN, MEDIAN_LO:MEDIAN_LO, MEDIAN_HI:MEDIAN_HI,
                 medianRange:medianRange, tierTop:tierTop, tierRange:tierRange,
  /* astro */     julianDay:julianDay, sunLon:sunLon, moonLon:moonLon, gmst:gmst,
                  ascendant:ascendant, signOf:signOf, degInSign:degInSign,
                  gateOf:gateOf, designJD:designJD, birthJD:birthJD, bornYMD:bornYMD, bornHM:bornHM, PLACE:PLACE,
                  usDST:usDST, euDST:euDST, zoneOffsets:zoneOffsets, zonePoint:zonePoint, ZONEPT:ZONEPT,
                  GATE_WHEEL:GATE_WHEEL, GATE_ARC:GATE_ARC, GATE_ANCHOR:GATE_ANCHOR, GATE_START:GATE_START,
                  chineseYear:chineseYear, spiritualOf:spiritualOf,
  /* catalog */   C3_VERB:C3_VERB, C3_STEM:C3_STEM, C3_TRUTH:C3_TRUTH,
                  C3_BAND:C3_BAND, C3_LADDER:C3_LADDER, C3_POLE:C3_POLE, C3_BILATERAL:C3_BILATERAL,
                  C3_CHAIN:C3_CHAIN, C3_DIR:C3_DIR, C3_PART:C3_PART, C3_HEAD:C3_HEAD,
                  C3_THEME:C3_THEME, C3_KIND:C3_KIND, C3_TRUTHRULE:C3_TRUTHRULE, C3_FAIL:C3_FAIL,
                  CARDSET:CARDSET, CARD_OPEN:CARD_OPEN, CARD_SHUT:CARD_SHUT, CARD_STEP:CARD_STEP,
                  AXCARD:AXCARD, AXC_UN:AXC_UN, CARD_BY:CARD_BY, AXC_BY:AXC_BY,
                  cardLine:cardLine, cardDepth:cardDepth, axLine:axLine, addrLine:addrLine, relLine:relLine, c3Band:c3Band,
                  C3_SIDE:C3_SIDE, C3_MOD:C3_MOD, C3_STATE:C3_STATE, C3_SEATBODY:C3_SEATBODY, C3_EASE:C3_EASE,
                  C3_TRIG:C3_TRIG, C3_CARDTH:C3_CARDTH, C3_IDENT:C3_IDENT, C3_TFRAME:C3_TFRAME, C3_SHORT:C3_SHORT,
                  C3_GEN_TIP:C3_GEN_TIP, storyPlaces:storyPlaces, srcReleaseOffer:srcReleaseOffer, srcPictureAgreed:srcPictureAgreed, srcShiftAsk:srcShiftAsk, srcPlaceGuess:srcPlaceGuess, c3Ent:c3Ent, c3Plan:c3Plan, c3Gen:c3Gen, c3Arc:c3Arc, c3Top:c3Top, c3CardOf:c3CardOf, c3AxOf:c3AxOf,
                  HARM_AX:HARM_AX, HARM_FILM:HARM_FILM, KB_RENAME:KB_RENAME, KB_KEY:KB_KEY, INFER_NOUN:INFER_NOUN, INFER_NM:INFER_NM, inferNm:inferNm, SAB_OPP:SAB_OPP, sabOpp:sabOpp, ADDR_NM:ADDR_NM, addrNow:addrNow, sabFrom:sabFrom,
                  SABAUTH:SABAUTH, ARCH18:ARCH18, CHILD:CHILD, CHILD_VAL:CHILD_VAL, CHARGES:CHARGES,
                  DOMAINS:DOMAINS, ARCH:ARCH, ARCH_CREDIT:ARCH_CREDIT, SI:SI, SINAMES:SINAMES, MASKS:MASKS, MASKS_READ:MASKS_READ,
                  BANDS:BANDS, PAL:PAL, ROOTD:ROOTD, ROOTCOL:ROOTCOL, AFFIN:AFFIN,
                  PRACTICE:PRACTICE, EXPR:EXPR, PMBANDS:PMBANDS, FLOWSEAT:FLOWSEAT, seatHz:seatHz, releaseRegister:releaseRegister, FIELDHZ:FIELDHZ, REGISTER_LO:REGISTER_LO, REGISTER_HI:REGISTER_HI, sonifyRegister:sonifyRegister, sonifyGroup:sonifyGroup, sonifyLink:sonifyLink, sonifyPatternIds:sonifyPatternIds, sonifyPatternKey:sonifyPatternKey, sonifyThread:sonifyThread, sonifyEnvelope:sonifyEnvelope, sonifyAddressKey:sonifyAddressKey, sonifyNerve:sonifyNerve, sonifyBand:sonifyBand, sonifyScope:sonifyScope, SONIFY_SCOPE_CAP:SONIFY_SCOPE_CAP,
                  /* the Avatar harmonic signature, AVF-07 */AHS_ALG:AHS_ALG, AHS_Q:AHS_Q, ahsSha256:ahsSha256, ahsLargestRemainder:ahsLargestRemainder, ahsOf:ahsOf, ahsSc:ahsSc, ahsNow:ahsNow, levelTone:levelTone, levelSq:levelSq, nerveLinks:nerveLinks,
                  /* and its milestone lines and Play voices, AVF-17 and AVF-18 */AHS_CAUSAL:AHS_CAUSAL, AHS_SAY_MAX:AHS_SAY_MAX, AHS_SAY_RISE:AHS_SAY_RISE, ahsSay:ahsSay, ahsVoices:ahsVoices,
                  /* and the move across a release, AVF-39 */ahsMove:ahsMove,
                  TEACHER_PRACTICE:TEACHER_PRACTICE, BECOMING:BECOMING, becomingOf:becomingOf, becomingSteps:becomingSteps,
                  TEACHER_RECIPES:TEACHER_RECIPES, RECIPE_STEPS:RECIPE_STEPS, recipeOf:recipeOf,
                  recipeRitual:recipeRitual, recipeSteps:recipeSteps,
                  PAINREG:PAINREG, PARTCHECK:PARTCHECK, partCheck:partCheck, PEOPLE:PEOPLE, LAWSET:LAWSET, BIRTH:BIRTH,
                  LEX:LEX, ADJ2CHG:ADJ2CHG, WHEEL_FAMILY:WHEEL_FAMILY, PHRASES:PHRASES, LEXPLAIN:LEXPLAIN, plainSpans:plainSpans, VERP:VERP,
                  NERVEBR:NERVEBR, BODYPATH:BODYPATH, TAB:TAB,
  /* the ladder */MARKS:MARKS, FIELD_FIRST:FIELD_FIRST, centresAt:centresAt, ladderRead:ladderRead, EMB_METRIC:EMB_METRIC, embodyKeys:embodyKeys, embodyAddr:embodyAddr, embodyRead:embodyRead, embodyDid:embodyDid, markDays:markDays, BACK_GAP:BACK_GAP, ledgerRead:ledgerRead,
                  intentionRead:intentionRead, INTENT_DAYS:INTENT_DAYS,
                  streakRead:streakRead, pracDays:pracDays, pracDay:pracDay, STREAK_MEANS:STREAK_MEANS,
                  remindDue:remindDue, REMIND_GAP:REMIND_GAP, ladderKeep:ladderKeep,
                  syncAtRisk:syncAtRisk, syncAtRiskAny:syncAtRiskAny,
  /* points, engine/progress.js */PG_V:PG_V, PG_RULE:PG_RULE, PG_RATES:PG_RATES, PG_CAP:PG_CAP, PG_ACTS:PG_ACTS,
                  progressBlank:progressBlank, progressValidate:progressValidate, progressEvents:progressEvents,
                  progressSettle:progressSettle, progressSteps:progressSteps, PG_STEPS:PG_STEPS, bindActs:bindActs, progressApply:progressApply, pointsRead:pointsRead, progressWhy:progressWhy,
  /* indexes */   W:W, BY:BY, ALL_SAB:ALL_SAB, S:S, FIELD_SEAT:FIELD_SEAT, FIELD_NM:FIELD_NM,
  /* the six families' paired opposite, core.js. Reachable as a browser global
     and absent from the contract, so a headless caller had no route to it but
     retyping the table. mockups/layer-observatory/build-trace.js needs the one
     copy the engine already keeps, not a second one to drift from it. */
                  FAM_POLE:FAM_POLE,
  /* soul */      buildSoul:buildSoul, affinity:affinity, bandIg:bandIg,
  /* engine */    compute:compute, bodyTop3:bodyTop3, maskLead:maskLead, addrPlace:addrPlace, suscAll:suscAll, balance:balance, OUTWARD:OUTWARD, INWARD:INWARD,
  /* the child pattern, and the reading of it that is assumed. Both exported,
     because a gate that cannot reach the constant cannot tell whether the
     count it read belongs to the reading it thinks it is looking at. */
                  childFound:childFound, CHILD_READ:CHILD_READ, SEATPRIM:SEATPRIM,
  /* THE CEILING. Absent from this contract for as long as it has existed, and
     two seats have now needed it and built their own copy instead: the
     integrity probe re-evals the whole engine source to reach it, and the
     avatar rise sim recomputes the reach by hand beside a comment saying why.
     A number no caller can reach is a number with no owner, which is the same
     defect the lean tables and IQ_STEM were fixed for.

     It is the one the owner has ruled most important. His words are that a
     person is already the most powerful version of themselves and the limiters
     are what hold them down, so the ceiling is the person and the reading is
     the drag against it.

     Renamed from cqCeiling and cqHeadroom when CQ became the 21 laws alone:
     what a release moves visibly is the shadow, so its ceiling is read on
     expression. The lever and the law test are exported beside them so a gate
     can pin the fitted curve and reproduce the simulation's worked people
     without re-deriving either.

     AND WHAT A RELEASE DOES TO THE LAWS, corrected 25 September after ship: a
     release lifts the laws at its seat by LIFT_R of the distance left, fitted
     to his fifteen thousand. Exported so the gate can drive a release through
     the same function the release panel calls, and hold the rate to the fit. */
                  exCeiling:exCeiling, exHeadroom:exHeadroom, formulaRead:formulaRead, becomingRead:becomingRead,
                  lawIn:lawIn, cqSum:cqSum, cqSpan:cqSpan, leverPull:leverPull, leverPullWill:leverPullWill,
                  LEVER_MU:LEVER_MU, LEVER_SD:LEVER_SD, CQ_MODEL:CQ_MODEL, SEAT_LOADED:SEAT_LOADED,
                  LIFT_R:LIFT_R, lawLift:lawLift, lawWork:lawWork, lawNow:lawNow, chalLift:chalLift, CQ_PER_POINT:CQ_PER_POINT,
                  releaseWork:releaseWork, lawAnswered:lawAnswered, iqAnswer:iqAnswer,
  /* seed */      TYPE16:TYPE16, SEED16:SEED16, seedAxes:seedAxes, seedApply:seedApply,
                  seedClear:seedClear, seedShare:seedShare, seedValid:seedValid, seedEmpty:seedEmpty, accuracy:accuracy, accCover:accCover, accCoverWord:accCoverWord,
                  CS_LAWW:CS_LAWW, CS_STORYW:CS_STORYW, CS_STORY_N:CS_STORY_N, CS_PARTIAL:CS_PARTIAL, sab33Detect:sab33Detect,
                  sabLevels:sabLevels, exprFill:exprFill, exprRead:exprRead,
  /* gates */     verpScan:verpScan, verpApply:verpApply, verpPair:verpPair, verpFactor:verpFactor,
                  verpRead:verpRead, verpShare:verpShare,
                  leanScan:leanScan, leanApply:leanApply, leanRead:leanRead,
                  VERPMIX:VERPMIX, LEANMIX:LEANMIX,
  /* the lean, two channels. exported so the gate can reach the tables and
     the weights by name. a table no test can reach is a table with no
     owner, which is how six broken intake questions shipped. */
                  LEANCH:LEANCH, LEANLEX:LEANLEX, LEANCUE:LEANCUE,
                  LEANFRAME:LEANFRAME, LEANOUT:LEANOUT,
                  leanAdmit:leanAdmit, leanSeries:leanSeries, leanChan:leanChan,
                  leanNegated:leanNegated, leanCount:leanCount, LEANNEG:LEANNEG, LEAN_NEG_W:LEAN_NEG_W,
  /* VERPCUE was reachable as a browser global and absent from the contract,
     so no test could check the lean tables against it. One phrase in both
     moves two instruments on one occurrence, which is what 'let it go' did. */
                  VERPCUE:VERPCUE, VERPMULT:VERPMULT, VERP_VS:VERP_VS,
                  LEAN_FRAME_W:LEAN_FRAME_W, LEAN_TRUST_CAP:LEAN_TRUST_CAP,
                  LEAN_TRUST_HALF:LEAN_TRUST_HALF, LEAN_MIN_CH:LEAN_MIN_CH,
  /* the door */  read:read, input:input, throughput:throughput, output:output, readHeld:readHeld,
                  gatesClear:gatesClear, gatesLoad:gatesLoad, gatesSave:gatesSave,
  /* schema */    blankProfile:blankProfile, AXIS_BLANK:AXIS_BLANK, loadProfile:loadProfile,
                  saveProfile:saveProfile, snapshot:snapshot, LAW_DEFAULT:LAW_DEFAULT,
  /* the record labels the product writes, and the one question a surface
     asks of a name, F3 of the 31 October walk */
                  REC_NAMES:REC_NAMES, ownName:ownName,
  /* the twenty one on every history row, the one law over time a graph reads,
     and the renames both the loader and the boundary read */
                  snapLaws:snapLaws, lawSeries:lawSeries, LAW_WAS:LAW_WAS,
  /* the unanswered marks, which CQ now reads through lawIn. The object is
     never reassigned, only its keys, so the reference exported here stays the
     live one. A headless caller that sets S.law directly after a blank profile
     has been loaded clears these to say the values it set were answered;
     otherwise a law set to exactly the seed reads as unanswered, which is
     saveProfile's documented blind spot and correct for a person. */
                  LAW_UNSET:LAW_UNSET, LAW_SEED:LAW_SEED, SOUL_FROM:SOUL_FROM,
                  pExport:pExport, pImport:pImport, validateProfile:validateProfile, importError:importError, importCopied:importCopied,
                  importRefuse:importRefuse, linkWrap:linkWrap, linkUnwrap:linkUnwrap,
                  LINK_V:LINK_V, LINK_MAX:LINK_MAX,
                  meterRun:meterRun, meterRead:meterRead, meterKey:meterKey, meterBudget:meterBudget,
                  meterGiftAt:meterGiftAt,
                  meterNext:meterNext, meterPlan:meterPlan, meterPlanWhole:meterPlanWhole,
                  meterLast:meterLast, meterRerunPlan:meterRerunPlan, meterRerun:meterRerun,
                  meterRerunOrder:meterRerunOrder, meterHeavy:meterHeavy, meterHeavyClear:meterHeavyClear,
                  meterHeavyWhy:meterHeavyWhy,
                  QR_RUNS_MAX:QR_RUNS_MAX, qrMeterFill:qrMeterFill, qrMeterCheck:qrMeterCheck,
                  qrSettle:qrSettle, meterMerge:meterMerge,
                  LINES_PER_CH:LINES_PER_CH, MARKERS:MARKERS, markersFor:markersFor, PAT_PER_YEAR:PAT_PER_YEAR,
                  PAT_GEN:PAT_GEN, PAT_REF_AGE:PAT_REF_AGE,
                  profiles:function(){return PROFILES;}, current:function(){return CURP;}, SCHEMA_V:SCHEMA_V,
                  bindStore:bindStore, PKEY:PKEY, pPersist:pPersist, saveState:saveState,
  /* profiles */  profList:profList, profFind:profFind, profNameWhy:profNameWhy,
                  profRename:profRename, profCreate:profCreate, profOpen:profOpen,
                  profDelete:profDelete, profErr:profErr, PROF_NAME_MAX:PROF_NAME_MAX,
                  storeBound:function(){return STORE_BOUND;},
  /* intake */    iqList:iqList, iqScore:iqScore, iqApply:iqApply,
  /* exported so the gate can assert it against SI in both directions. The
     rename that missed this table shipped six broken questions, and a table
     no test can reach is a table with no owner. */
                  IQ_STEM:IQ_STEM,
  /* the three blocks under the 63. The tables are exported so the gate reads
     every count off them rather than typing one, and the functions so it can
     drive the boundary and the read-out. */
                  IX_DRAFT:IX_DRAFT, IX_ARCH2:IX_ARCH2, IX_AXIS:IX_AXIS, IX_ACT:IX_ACT, IX_BLOCKS:IX_BLOCKS,
                  IX_FLOOR:IX_FLOOR, IX_TIE_MAX:IX_TIE_MAX, IX_ARCH_FLOOR:IX_ARCH_FLOOR, ixBlank:ixBlank, ixFill:ixFill, ixGet:ixGet,
                  ixSet:ixSet, ixRead:ixRead, ixSay:ixSay, ixValidate:ixValidate, QZ_ITEMS:QZ_ITEMS, QZ_FIXED:QZ_FIXED, qzVer:qzVer, qzItemById:qzItemById, planOwnerSet:planOwnerSet, planOwnerOn:planOwnerOn, ixValidateReads:ixValidateReads, ixValidateRounds:ixValidateRounds, qzLens:qzLens, qzItem:qzItem, qzLatest:qzLatest, qzLaws:qzLaws, qzCQ:qzCQ, qzViews:qzViews, qzSlots:qzSlots, qzHeard:qzHeard,qzAskOrder:qzAskOrder,qzSetOf:qzSetOf,qzItemsOf:qzItemsOf,qzActiveSet:qzActiveSet,qzLive:qzLive,qzAskSet:qzAskSet,qzAsked:qzAsked,qzLightOf:qzLightOf,qzIngOf:qzIngOf,qzAnswered:qzAnswered,QZ_NEW_SET:QZ_NEW_SET,QZ2_CHILDHOOD:QZ2_CHILDHOOD,QZ2_GROUPS:QZ2_GROUPS,QZ2_ITEMS:QZ2_ITEMS,QZ2_FIXED:QZ2_FIXED,QZ2_LIGHT:QZ2_LIGHT,QZ2_ING:QZ2_ING,qz2Items:qz2Items,qz2Ends:qz2Ends,qzQuizLine:qzQuizLine,qzSabSel:qzSabSel,QZ2_SAB_SEEDS:QZ2_SAB_SEEDS,QZ2_ORDER:QZ2_ORDER,qzLight:qzLight,qzFull:qzFull,QZ_ING:QZ_ING,qzFromQuiz:qzFromQuiz,QZ_LIGHT:QZ_LIGHT,QZ_LIGHT_SAY:QZ_LIGHT_SAY, intakeMerge:intakeMerge, qzItemLens:qzItemLens, ixName:ixName,
  /* the meaning table, round PO. Exported so the gate can assert every entry
     is one plain sentence, and so a tool can read the same table the page does. */
                  unpackAll:unpackAll, unpackOf:unpackOf, unpackKey:unpackKey,
                  compassPoleOf:compassPoleOf, compassPoleLines:compassPoleLines, POLE_MEANS:POLE_MEANS,
                  HOME_POLES:HOME_POLES, compassOffAxis:compassOffAxis,
  /* the 21 November rulings: where a teacher opens by CQ, the Crown's fetter
     pair, and which laws belong to which teacher */
                  CQ_CLIMB_FLOOR:CQ_CLIMB_FLOOR, CQ_SWING_LO:CQ_SWING_LO, CQ_SWING_HI:CQ_SWING_HI, CQ_SWING_SINCE:CQ_SWING_SINCE, CLIMB_SEAT_PICK:CLIMB_SEAT_PICK, POLE_UNLOCK:POLE_UNLOCK,
                  compassBandOf:compassBandOf, compassClimbSeat:compassClimbSeat, compassTurnOf:compassTurnOf, LAW_IDEA:LAW_IDEA, LAW_ASK:LAW_ASK, circleName:circleName, SWINGS:SWINGS, swingDoor:swingDoor, compassUnlockOf:compassUnlockOf,
                  SEAT_FETTER_PAIR:SEAT_FETTER_PAIR, LAW_TEACHER:LAW_TEACHER, compassLawsOf:compassLawsOf,
  /* 30 November: the climb's patterns named for their own law where one is clean */
                  CLIMB_LAW:CLIMB_LAW, climbLawOf:climbLawOf, climbNameOf:climbNameOf,
  /* sniffer */   scanStory:scanStory, scanStoryRaw:scanStoryRaw, SCAN_MEMO_RESET:SCAN_MEMO_RESET, normMap:normMap, maskedRuns:maskedRuns, maskedSay:maskedSay, clauseFloor:clauseFloor, clauseCeil:clauseCeil, marksOf:marksOf, storySay:storySay, subjectOf:subjectOf, parseStory:parseStory, parseStoryEntry:parseStoryEntry, parseStoryEntryCached:parseStoryEntryCached, parseCacheFor:parseCacheFor, parseCacheKey:parseCacheKey, storyPlace:storyPlace, applyStory:applyStory, storySaid:storySaid, storyPlaced:storyPlaced, storyShown:storyShown, placesNamed:placesNamed,
  maskMake:maskMake, maskAll:maskAll, maskText:maskText, maskBack:maskBack, maskReady:maskReady, HEAR_REVISION:HEAR_REVISION, heardSwitch:heardSwitch, heardRead:heardRead, heardParse:heardParse, heardFor:heardFor, applyStoryAddr:applyStoryAddr, storyNow:storyNow, storyDiff:storyDiff, storyTakeBack:storyTakeBack, storyAdded:storyAdded, uniFromParsed:uniFromParsed,
                  wordsOf:wordsOf, unmarkedOf:unmarkedOf,
                  EVERY:EVERY, everyScan:everyScan, everyReset:everyReset,
                  sniffDeny:sniffDeny, NEG_NOT_DENY:NEG_NOT_DENY, storyHits:storyHits,
                  asideOf:asideOf, asideSay:asideSay,
                  sniffWho:sniffWho, whoOf:whoOf, WHO_ME:WHO_ME, WHO_SUBJ:WHO_SUBJ, WHO_POSS:WHO_POSS,
                  WHO_OBJ:WHO_OBJ, WHO_YOU:WHO_YOU, WHO_DET:WHO_DET, WHO_OPEN:WHO_OPEN,
                  WHO_LOSS:WHO_LOSS, whoLoss:whoLoss,
                  SOMA_SENSE:SOMA_SENSE, SOMA_PLACE_WORDS:SOMA_PLACE_WORDS, SOMA_PLACE_RULED:SOMA_PLACE_RULED, SOMA_PLACE:SOMA_PLACE, somaPlaces:somaPlaces,
                  LEX_VERSION:LEX_VERSION, LEXV_RE:LEXV_RE, lexVersion:lexVersion,
  /* THE OUTPUT CONTRACT, SNIFFER_SPEC.md section 10. sniffStory is the one
     entry point a caller needs; the seven part builders are exported beside it
     because the gate asserts each part on its own and a part no test can reach
     is a part with no owner, which is the defect this layer exists to close. */
                  sniffStory:sniffStory, sniffAxes:sniffAxes, bindAxes:bindAxes,
                  sniffSaboteurs:sniffSaboteurs, sniffLaws:sniffLaws,
                  sniffFlow:sniffFlow, sniffGates:sniffGates,
                  sniffDepth:sniffDepth, sniffOffer:sniffOffer,
                  SPEC_POLE:SPEC_POLE, LEXCOMP:LEXCOMP, LAWVIO:LAWVIO,
                  lexComposite:lexComposite, LEXCOMPRUN:LEXCOMPRUN,
                  LEXPROF:LEXPROF, lexProf:lexProf, LEXPROFRUN:LEXPROFRUN,
                  SAB_SHOW:SAB_SHOW, OFFER_MAX:OFFER_MAX,
                  GATE_BASE:GATE_BASE, GATE_STEP:GATE_STEP,
  /* the band edge. sabMember is the ramp itself and the gate asserts it is
     continuous where the shipped staircase was not, so it has to be reachable.
     sabConfidence and sabWeight carry the specificity ruling. */
                  sabMember:sabMember, sabFetters:sabFetters,
                  sabConfidence:sabConfidence, sabWeight:sabWeight,
                  SAB_EDGE:SAB_EDGE, SAB_BELOW:SAB_BELOW, SAB_ABOVE:SAB_ABOVE,
                  SAB_ARITY:SAB_ARITY, SABW:SABW,
  /* the law, expression and depth cue tables, and the coverage report that
     refuses to let an average hide the hole in them. */
                  LAWCUE:LAWCUE, EXPRCUE:EXPRCUE, DANTECUE:DANTECUE,
                  lawCoverage:lawCoverage, C8_GIVE:C8_GIVE, C8_AUDIENCE:C8_AUDIENCE,
                  LAW_SELF:LAW_SELF, LAW_OTHER:LAW_OTHER, LAW_ONE:LAW_ONE,
  /* the lexicon's schema and its provenance. exported because the gate has to
     be able to prove the validator REFUSES, and because a provenance table no
     test can reach is a provenance table with no owner, which is the defect
     this whole layer exists to close. lexAdd and chgAdd are load time builders:
     they are what the canon and fold passes are made of, and nothing calls them
     after boot. */
  /* the two canon tables the canon pass derives every seat and fetter from.
     exported so the gate can assert the derivation against them rather than
     against a number typed into the test, which is the failure this repository
     has been bitten by seven times. */
                  CHG2SEAT:CHG2SEAT, CHG2FET:CHG2FET, SAB_SEAT:SAB_SEAT, SAB_LIB_BY:SAB_LIB_BY, B2K:B2K, K2BAND:K2BAND,
                  sabSeats:sabSeats, sabSeatMain:sabSeatMain,
                  LEX_SEAT:LEX_SEAT, LEX_AMT:LEX_AMT, LEX_FET:LEX_FET,
                  LEX_SEATS:LEX_SEATS, LEX_SRC:LEX_SRC, LEX_AMT_MAX:LEX_AMT_MAX,
                  LEXMETA:LEXMETA, CHGMETA:CHGMETA,
                  lexKeyOk:lexKeyOk, lexRefuse:lexRefuse,
                  lexAdd:lexAdd, chgAdd:chgAdd,
                  LEX_FOLD_RULES:LEX_FOLD_RULES, LEX_FOLD_OK:LEX_FOLD_OK,
                  LEX_FOLD_NO:LEX_FOLD_NO, lexFold:lexFold,
                  LEX_DEAD:LEX_DEAD,
                  lexCanon:lexCanon, lexCanonWords:lexCanonWords,
                  lexFamilyFloor:lexFamilyFloor,
                  LEXCANONRUN:LEXCANONRUN, LEXFOLDRUN:LEXFOLDRUN,
                  LEXSYN:LEXSYN, LEXANT:LEXANT, LEXANT_FRAMES:LEXANT_FRAMES,
                  LEXKIN:LEXKIN, LEXKIN_FRAMES:LEXKIN_FRAMES, LEXSYN_NO:LEXSYN_NO,
                  ORIGIN_VERB:ORIGIN_VERB, ORIGIN_GENERIC:ORIGIN_GENERIC, originOf:originOf,
                  ORIGIN_PARENTAL:ORIGIN_PARENTAL, originCategory:originCategory,
                  originWhole:originWhole,
                  lexSyn:lexSyn, LEXSYNRUN:LEXSYNRUN, LEXSYNPLACES:LEXSYNPLACES,
                  NORM_APOS:NORM_APOS,
                  pathOf:pathOf, seatOf:seatOf, SEATXY:SEATXY, PATHSEAT:PATHSEAT,
  /* birth */     sunSign:sunSign, moonSign:moonSign, risingSign:risingSign,
                  lifePath:lifePath, bornAge:bornAge, exampleAge:exampleAge, exampleWho:exampleWho, exampleRecord:exampleRecord, spiritual:spiritual, converge:converge, birthSuggest:birthSuggest, LP2ARCH:LP2ARCH, bornAsBirth:bornAsBirth,
                  /* the rest of the module. they were reachable as browser
                     globals but absent from the contract, so nothing outside
                     a page could test them. */
                  masterNumber:masterNumber, chineseElement:chineseElement,
                  hdOf:hdOf, geneKey:geneKey,
  /* the root energy of a name */NAME_ENERGY:NAME_ENERGY, NAME_PLACE:NAME_PLACE, NAME_ROOTS:NAME_ROOTS,
  nameKey:nameKey, nameHit:nameHit, nameRoot:nameRoot, nameRoots:nameRoots, wholePerson:wholePerson, SRC_BRIEF_WHOLE:SRC_BRIEF_WHOLE, srcBriefWhole:srcBriefWhole,
  /* numerology */numerology:numerology, numerologyOf:numerologyOf,
                  numReduce:numReduce, numIsVowel:numIsVowel, numSum:numSum,
                  numAcross:numAcross, numParts:numParts, numSays:numSays,
                  numFullName:numFullName,
                  NUM_LET:NUM_LET, NUM_MASTER:NUM_MASTER, NUM_DEBT:NUM_DEBT,
                  NUM_CORE:NUM_CORE, NUM_DEBT_SAYS:NUM_DEBT_SAYS,
                  FULLNAME:FULLNAME, BIRTH:BIRTH,
  /* overlap */   rootOverlap:rootOverlap, rootPlacements:rootPlacements, rootTail:rootTail,
                  rootStrength:rootStrength, rootP:rootP,
                  ROOT_BRANCH_EL:ROOT_BRANCH_EL, ROOT_TRIGRAM:ROOT_TRIGRAM,
                  ROOT_KINGWEN:ROOT_KINGWEN, ROOT_HEX:ROOT_HEX, ROOT_RULER:ROOT_RULER,
                  ROOT_NUMPLANET:ROOT_NUMPLANET, ROOT_Q_STRONG:ROOT_Q_STRONG,
                  ROOT_Q_CLEAR:ROOT_Q_CLEAR, ROOT_SHOW:ROOT_SHOW,
                  ROOT_SAYS:ROOT_SAYS, HD_LINE_RUNS:HD_LINE_RUNS, ZSIGN:ZSIGN, CELEM:CELEM,
                  CHINESE:CHINESE, SIGN_RUNS:SIGN_RUNS, CH_RUNS:CH_RUNS, CE_RUNS:CE_RUNS, LP_RUNS:LP_RUNS,
  /* store */     storeRefused:storeRefused, storeUnread:storeUnread, pStore:pStore, pPersist:pPersist,
  /* the save and the snapshot write every surface calls, and the only route a
     history row reaches the disk by. They were browser globals and nothing
     headless could drive them, so the one write that grows the record had no
     gate of its own. */
                  pSave:pSave, pSnap:pSnap, pSaveSnap:pSaveSnap, pNew:pNew,
                  saveState:saveState,
                  validateProfile:validateProfile, loadProfile:loadProfile,
                  blankProfile:blankProfile,
  /* the two nested bags' closed key sets, exported so the gate can assert
     them against OB_NEVER rather than against a second list typed in the
     test, and RIT_PLAN_MAX so the surface and the boundary are one number */
                  RIT_KEYS:RIT_KEYS, ENT_KEYS:ENT_KEYS, ENT_OB_KEYS:ENT_OB_KEYS, ENT_VERDICT_KEYS:ENT_VERDICT_KEYS, ENT_PLACED_KEYS:ENT_PLACED_KEYS, vEntryBehave:vEntryBehave,
                  RIT_PLAN_MAX:RIT_PLAN_MAX, RIT_MIN_MAX:RIT_MIN_MAX,
  /* the ring's parameter. ritTarget tells the three shapes apart off the
     tables and returns a target only for the one that is a count, so a
     generator has somewhere to read it from instead of typing a one. */
                  ritTarget:ritTarget, RIT_SHAPES:RIT_SHAPES, C3_BAND_N:C3_BAND_N,
  /* the trace graph, engine/trace.js. The vocabularies and the rule table
     are exported so the gate asserts them against the document rather than
     against a copy typed into the test. */
                  TRACE_V:TRACE_V, TRACE_ALG:TRACE_ALG, TRACE_NODE_TYPES:TRACE_NODE_TYPES, TRACE_CHAIN:TRACE_CHAIN, TRACE_ABOVE:TRACE_ABOVE, TRACE_DERIVED:TRACE_DERIVED, TRACE_SHADOW:TRACE_SHADOW,
                  TRACE_EDGE_TYPES:TRACE_EDGE_TYPES, TRACE_SRC:TRACE_SRC, TRACE_RULES:TRACE_RULES,
                  TRACE_LOOP:TRACE_LOOP, TRACE_INVERSE:TRACE_INVERSE, TRACE_SYMMETRIC:TRACE_SYMMETRIC,
                  TRACE_CAUSE_SRC:TRACE_CAUSE_SRC, TRACE_PROMOTE:TRACE_PROMOTE, TRACE_TABLE:TRACE_TABLE,
                  TRACE_RESOLVED:TRACE_RESOLVED, TRACE_NEEDS:TRACE_NEEDS, TRACE_MAX:TRACE_MAX,
                  TRACE_ID_MAX:TRACE_ID_MAX, TRACE_NAMED:TRACE_NAMED,
                  traceKey:traceKey, traceSplit:traceSplit, traceNew:traceNew, traceRuleOf:traceRuleOf,
                  traceAddNode:traceAddNode, traceAddEdge:traceAddEdge, traceRemoveEdge:traceRemoveEdge,
                  traceNeighbors:traceNeighbors, traceDescendants:traceDescendants, tracePath:tracePath, traceOrphans:traceOrphans,
                  traceCycles:traceCycles, validateTrace:validateTrace, traceApply:traceApply,
                  traceFromRecord:traceFromRecord, traceReturnCheck:traceReturnCheck, TRACE_RETURN_MS:TRACE_RETURN_MS, traceStoryIds:traceStoryIds, traceRitualIds:traceRitualIds,
                  /* so the gate can watch the self report travel with the soul it borrows */
                  traceWithSoul:traceWithSoul,
  /* the parent/child blend summarizer, engine/tracesummary.js: a sibling
     file, never a block inside trace.js itself, see its own header */
                  traceSummary:traceSummary,
  /* the stored layer's write path, engine/traceedit.js, under the developer
     screen ui/grapheditor.js */
                  TRACE_EDIT_SRC:TRACE_EDIT_SRC, traceEditRules:traceEditRules, traceEditTypes:traceEditTypes,
                  traceEditList:traceEditList, traceEditIds:traceEditIds, traceEditAdd:traceEditAdd,
                  traceEditRemove:traceEditRemove,
  /* the loop read, engine/loop.js: the one read of the graph a screen asks */
                  loopRead:loopRead, LOOP_SHOW:LOOP_SHOW,
  /* read-only avatar graph, no independent scores, no writes */
                  avatarGraphProject:AVATAR_GRAPH.project, AVATAR_GRAPH_VERSION:AVATAR_GRAPH.version, avatarGraphSeatKeys:AVATAR_GRAPH.seatKeys,
  /* a worked example's history, engine/pracex.js, for the practitioner page */
                  PRACEX_DAYS:PRACEX_DAYS, PRACEX_HIST:PRACEX_HIST, pracexRecord:pracexRecord,
                  pracexDays:pracexDays, pracexRead:pracexRead,
                  /* round PS: what a client's device shares with a practitioner, engine/pracshare.js */
                  PRACSHARE_V:PRACSHARE_V, pracShareSum:pracShareSum, pracShareBody:pracShareBody, pracShareField:pracShareField,
                  pracShareBuild:pracShareBuild, pracShareCheck:pracShareCheck, pracPropCheck:pracPropCheck, pracReleaseCheck:pracReleaseCheck,
  /* a worked example's bank and vault, engine/exdepth.js */
                  EXDEPTH_HIST:EXDEPTH_HIST, exdepthFill:exdepthFill, exdepthHas:exdepthHas,
                  exdepthAt:exdepthAt, relQueueOf:relQueueOf, relWrite:relWrite,
  /* palettes */  PAL_VIVID:PAL_VIVID,
  /* series */    seriesRead:seriesRead, SPANS:SPANS, spanOf:spanOf,
  /* outbox */    obQueue:obQueue, obValidate:obValidate, obDrain:obDrain,
                  obDrainAsync:obDrainAsync,
                  obCount:obCount, obStore:obStore, obBand:obBand,
                  bindSend:bindSend, OBKEY:OBKEY, OB_MAX:OB_MAX,
                  OB_KEYS:OB_KEYS, OB_NEVER:OB_NEVER, OB_LIMIT:OB_LIMIT,
                  OB_KINDS:OB_KINDS,
  /* storage */   bindStore:bindStore, devGet:devGet, devSet:devSet, DEVKEY:DEVKEY,
  /* practice, engine/practice.js. The tables are exported as the live
     objects so the gate can hold them to the TDD's own lists and mutate a
     copy of the engine to prove the gate bites. */
                  PRACTICE_SCHEMA_V:PRACTICE_SCHEMA_V, practiceBlank:practiceBlank,
                  practiceValidate:practiceValidate, practiceDo:practiceDo,
                  practiceTransition:practiceTransition, practiceMissRead:practiceMissRead,
                  practiceInvestigate:practiceInvestigate, practiceEffectAffect:practiceEffectAffect,
                  practiceOutcomeRead:practiceOutcomeRead, practiceStage:practiceStage,
                  practiceLongitudinalRead:practiceLongitudinalRead,
                  practiceReleasePlan:practiceReleasePlan, practiceReleaseVerify:practiceReleaseVerify,
                  practiceTraceIntents:practiceTraceIntents, practiceIntentOk:practiceIntentOk,
                  practiceFromLegacy:practiceFromLegacy, practicePatternOk:practicePatternOk,
                  practicePlanCheck:practicePlanCheck, practiceSchedCheck:practiceSchedCheck,
                  practiceChalCheck:practiceChalCheck, chalRows:chalRows, chalLevel:chalLevel,
                  chalPoints:chalPoints, chalPaid:chalPaid, CHAL_PAY:CHAL_PAY, chalToggle:chalToggle, CHAL_LEVELS:CHAL_LEVELS, CHAL_DID_CAP:CHAL_DID_CAP, chalStep:chalStep,
                  PR_PLANS_CAP:PR_PLANS_CAP, PR_SCHED_CAP:PR_SCHED_CAP, RIT_MISS:RIT_MISS,
                  PR_SRC:PR_SRC, PR_LIFE:PR_LIFE, PR_CLASS:PR_CLASS, PR_STEP:PR_STEP, PR_EV_ST:PR_EV_ST,
                  PR_EVID_SOURCE:PR_EVID_SOURCE, PR_EVID_TYPE:PR_EVID_TYPE, PR_OUT_ST:PR_OUT_ST,
                  PR_MISS:PR_MISS, PR_ADAPT:PR_ADAPT, PR_EVENTS:PR_EVENTS, PR_NODE:PR_NODE, PR_EDGE:PR_EDGE,
                  PR_PROTO_ST:PR_PROTO_ST, PR_DIM:PR_DIM, PR_FLOW:PR_FLOW, PR_NEVER:PR_NEVER,
                  PR_MISS_AT:PR_MISS_AT, PR_SPEC:PR_SPEC, PR_ARGS:PR_ARGS, PR_CAP:PR_CAP,
  /* the daily summary, engine/daily.js. The tables are exported as the live
     objects so the gate can hold them to the TDD's own lists and mutate a copy
     of the engine to prove the gate bites. */
                  DLY_SCHEMA_V:DLY_SCHEMA_V, DLY_RULES:DLY_RULES, DLY_BLOCKS:DLY_BLOCKS,
                  DLY_RUNGS:DLY_RUNGS, DLY_SRC:DLY_SRC, DLY_RANK:DLY_RANK, DLY_ANSWER:DLY_ANSWER,
                  DLY_RESP:DLY_RESP, DLY_RESP_TEXT:DLY_RESP_TEXT, DLY_EV:DLY_EV, DLY_REC:DLY_REC,
                  DLY_CAP:DLY_CAP, DLY_SCORE:DLY_SCORE, DLY_LOSS:DLY_LOSS, DLY_SILENT:DLY_SILENT,
                  DLY_MOVE:DLY_MOVE, DLY_NOTE_PHRASES:DLY_NOTE_PHRASES, DLY_CANON:DLY_CANON,
                  DLY_TPL:DLY_TPL, DLY_GATES:DLY_GATES, DLY_AIM_WORD:DLY_AIM_WORD,
                  DLY_NOVEL_DAYS:DLY_NOVEL_DAYS, DLY_EDU_DAYS:DLY_EDU_DAYS,
                  dlyBlank:dlyBlank, dlyValidate:dlyValidate, dlyDay:dlyDay, dlyDayWord:dlyDayWord,
                  dlyTpl:dlyTpl, dlyFill:dlyFill, dlyNamesOf:dlyNamesOf,
                  dlyAimOf:dlyAimOf, dlyAimFold:dlyAimFold, dlyStanding:dlyStanding,
                  dlyAimSet:dlyAimSet, dlyAimAnswer:dlyAimAnswer, dlyRespond:dlyRespond,
                  dlyToday:dlyToday, dlySize:dlySize,
                  dlyCtx:dlyCtx, dlyChanges:dlyChanges, dlyContra:dlyContra, dlyFocus:dlyFocus,
                  dlyUnread:dlyUnread, dlyCompose:dlyCompose, dlyGround:dlyGround, dlyNotes:dlyNotes,
                  dlyResolve:dlyResolve, dlyGraph:dlyGraph, dlySeal:dlySeal, dlyDayOpen:dlyDayOpen, dlyWhy:dlyWhy,
  /* the first release's size and where a person is on the way in,
     engine/data/onboarding.js and engine/journey.js. Reads only. */
                  ONB_MINI_ADDRS:ONB_MINI_ADDRS, ONB_MINI_DOSE:ONB_MINI_DOSE, ONB_CHANS:ONB_CHANS,
                  OB_STARTS:OB_STARTS, OB_FEELS:OB_FEELS, OB_PLACES:OB_PLACES,
                  journeyRead:journeyRead, onbMiniPlan:onbMiniPlan,
  /* the crisis button's numbers and words, engine/data/crisis.js. Reads only. */
                  CRISIS_LINES:CRISIS_LINES, CRISIS_SAY:CRISIS_SAY,
  /* the journey record itself, F13: its tables, its boundary, its writers,
     what the first release made, and the claim packet with its boundary */
                  JOURNEY_V:JOURNEY_V, JOURNEY_EVENTS:JOURNEY_EVENTS, JOURNEY_LOG_MAX:JOURNEY_LOG_MAX,
                  JOURNEY_SRC:JOURNEY_SRC, JOURNEY_WALK:JOURNEY_WALK, JOURNEY_DOORS:JOURNEY_DOORS,
                  JOURNEY_CLAIM_SEND:JOURNEY_CLAIM_SEND, JOURNEY_CLAIM_NEVER:JOURNEY_CLAIM_NEVER,
                  JOURNEY_CLAIM_V:JOURNEY_CLAIM_V,
                  journeyBlank:journeyBlank, journeyValidate:journeyValidate,
                  journeyLog:journeyLog, journeyLogged:journeyLogged, journeyWalk:journeyWalk,
                  journeyGiftRead:journeyGiftRead, journeyGiftSync:journeyGiftSync,
                  journeyGiftIssue:journeyGiftIssue, journeyMade:journeyMade,
                  journeyClaim:journeyClaim, journeyClaimCheck:journeyClaimCheck,
                  releaseVerify:releaseVerify, releaseVerifyAt:releaseVerifyAt,
  /* the release hit log, engine/relhit.js: its tables, its boundary, its two
     writers and the one count */
                  RELHIT_V:RELHIT_V, RELHIT_STATES:RELHIT_STATES, RELHIT_CMDS:RELHIT_CMDS,
                  RELHIT_MODES:RELHIT_MODES, RELHIT_LOG_MAX:RELHIT_LOG_MAX,
  /* its spoken half: the phrases, the floor, the pure parser and the one
     writer a heard phrase goes through. The microphone is not here. */
                  RELHIT_VOICE_PHRASES:RELHIT_VOICE_PHRASES, RELHIT_VOICE_FLOOR:RELHIT_VOICE_FLOOR,
                  RELHIT_VOICE_COLLIDES:RELHIT_VOICE_COLLIDES, RELHIT_VOICE_RAW_MAX:RELHIT_VOICE_RAW_MAX,
                  relHitHear:relHitHear, relHitVoice:relHitVoice,
  /* a word said while the run plays: heavy or hit marks the line, pause or
     stop pauses, the narrator's echo refused, and the line a word binds to */
                  RELLINE_PHRASES:RELLINE_PHRASES, RELLINE_STEM:RELLINE_STEM,
                  RELLINE_GRACE_MS:RELLINE_GRACE_MS, RELLINE_WINDOW_MS:RELLINE_WINDOW_MS,
                  relLineHear:relLineHear, relLineBind:relLineBind,
  /* the spoken check after the rest: one reply mapped onto RV_ANSWERS */
                  RV_HEAR:RV_HEAR, RV_HEAR_SKIP:RV_HEAR_SKIP, rvHear:rvHear, relFelt:relFelt, relFeltSay:relFeltSay, relFeltMove:relFeltMove,
                  relHitBlank:relHitBlank, relHitPat:relHitPat, relHitValidate:relHitValidate,
                  relHitExecute:relHitExecute, relHitDecide:relHitDecide,
                  relHitSession:relHitSession, relHitState:relHitState, relHitCount:relHitCount,
  /* the release's statement ledger, engine/relstate.js: the position a pass
     lands on, what was said, heavy kept exactly, its lifecycle, the meter's
     own field list and the write scaled by what was reached */
                  C3_GEN_V:C3_GEN_V, relGenV:relGenV, relPos:relPos, meterPosKey:meterPosKey,
                  meterSaidMark:meterSaidMark, meterSaidHas:meterSaidHas, meterSaidCount:meterSaidCount,
                  HEAVY_PILES:HEAVY_PILES, HEAVY_DISP:HEAVY_DISP, HEAVY_X_MAX:HEAVY_X_MAX, HEAVY_HIST_MAX:HEAVY_HIST_MAX,
                  meterHeavyMark:meterHeavyMark, meterHeavyText:meterHeavyText, meterHeavyOrder:meterHeavyOrder,
                  meterHeavyWithdraw:meterHeavyWithdraw, meterHeavyDisp:meterHeavyDisp, meterHeavyBack:meterHeavyBack,
                  METER_FIELDS:METER_FIELDS, METER_RETIRED:METER_RETIRED, meterFieldsWhy:meterFieldsWhy,
                  meterSaidCheck:meterSaidCheck, meterLedgerCheck:meterLedgerCheck, relWritePart:relWritePart, relEventRead:relEventRead,
                  relHitOutcome:relHitOutcome, RELHIT_COOL:RELHIT_COOL, RELHIT_VERIFY:RELHIT_VERIFY,
                  RV_METRIC:RV_METRIC, RV_ANSWERS:RV_ANSWERS, RV_SAY:RV_SAY,
  /* the codes, engine/codes.js and engine/data/codes.js: one fixed code per
     thing the engine names and the door every label goes through. The
     tables are exported as the live objects so the gate holds them both
     ways, and codeTables so it can hand codesCheck a copy with one broken. */
                  CODE_SOURCES:CODE_SOURCES, CODE_KINDS:CODE_KINDS, CODE_FAMILY:CODE_FAMILY,
                  CODE_STRUCT:CODE_STRUCT, CODE_ARCH:CODE_ARCH, CODE_EMOTION:CODE_EMOTION,
                  CODE_ALIAS:CODE_ALIAS, CODE_UNMAPPED:CODE_UNMAPPED, CODE_RETIRED:CODE_RETIRED,
                  CODE_PARTS:CODE_PARTS, structPartsOf:structPartsOf, structsFiring:structsFiring,
                  MASK_AS:MASK_AS, MASK_SAY:MASK_SAY, maskSay:maskSay, maskNamed:maskNamed,
                  CODE_SIGN:CODE_SIGN, CODE_ANIMAL:CODE_ANIMAL,
                  codeKey:codeKey, codeOf:codeOf, codeKind:codeKind, codeName:codeName,
                  codeList:codeList, codeOfEntry:codeOfEntry, codeEmotionOf:codeEmotionOf,
                  codesCheck:codesCheck, codeTables:codeTables,
  /* the registers ported from canon.json, engine/data/registers.js, and the
     map and check in engine/registers.js. Nothing reads the tables but the
     codes and the gate, so they are exported to be held, not to be used. */
                  CHARGE_LADDER:CHARGE_LADDER, AMPLIFIER:AMPLIFIER, BODY_QUADRANT:BODY_QUADRANT,
                  ORGAN:ORGAN, CHARGE_QUADRANT:CHARGE_QUADRANT, DERIVED_MEASURE:DERIVED_MEASURE,
                  ASTRO_OVERLAY:ASTRO_OVERLAY, REG_MAP:REG_MAP, regDiff:regDiff, ladderPlaces:ladderPlaces,
                  CX_DEEP:CX_DEEP, CX_DEEP_AMEND:CX_DEEP_AMEND, cxDeep:cxDeep, cxAmend:cxAmend,
  /* the rest of canon.json as records, engine/data/canonrec.js, and their
     join to the graph, engine/canonrec.js, 29 November */
                  CANON_REC:CANON_REC, CANON_NOJOIN:CANON_NOJOIN, TRACE_REFERENCE:TRACE_REFERENCE,
                  canonRecHas:canonRecHas, canonRecOf:canonRecOf, canonJoins:canonJoins,
                  canonJoinWhy:canonJoinWhy, traceCanonJoin:traceCanonJoin, traceFieldAnchorEnsure:traceFieldAnchorEnsure,
  /* the law records, engine/data/lawrec.js, and their join, engine/lawrec.js,
     6 December */
                  LAWREC:LAWREC, lawRecHas:lawRecHas, lawRecOf:lawRecOf, lawInYou:lawInYou,
                  lawDomainOf:lawDomainOf, traceLawJoin:traceLawJoin,
  /* the depth registry by key, engine/depthreg.js, 6 December: a key from a
     reading entry, its state, and the graph join. The tables and the lookups
     that read their text are left out of the app (APP_OMIT, BUILD.sh), so
     they are not on this list either; tests read them off engine.js in a
     context of their own. */
                  depthRegHas:depthRegHas, depthRegState:depthRegState, depthRegKeyOf:depthRegKeyOf,
                  depthKeysOfNode:depthKeysOfNode, traceDepthJoin:traceDepthJoin, traceDepthCascade:traceDepthCascade,
  /* the read only trace proposal, CQX item 6, and the ring's sufficiency
     words, CQX item 7, 18 December */
                  SRC_PROPOSE_RUNG:SRC_PROPOSE_RUNG, srcTraceProposal:srcTraceProposal,
                  CQ_SUFF:CQ_SUFF, cqSuff:cqSuff, cqFigure:cqFigure, cqText:cqText,
  /* ritfit */ RITFIT_MAP:RITFIT_MAP, ritHeard:ritHeard, ritSignal:ritSignal, ritNewcomer:ritNewcomer, ritFitList:ritFitList, ritFitCall:ritFitCall, ritWhySay:ritWhySay, relFit:relFit, relFitQueue:relFitQueue,
  /* the grip */ gripRead:gripRead, gripIn:gripIn, gripHint:gripHint, gripThing:gripThing, gripCard:gripCard, gripRung:gripRung, GRIP_LINES:GRIP_LINES, GRIP_NODE:GRIP_NODE,
  /* written release */ relwBody:relwBody, relwRung:relwRung, relwDose:relwDose, relwTail:relwTail, relwRead:relwRead, relwCount:relwCount, RELW_N:RELW_N, RELW_MAX_STORY:RELW_MAX_STORY,
  /* util */      clamp:clamp, leaves:(typeof leaves==='function'?leaves:null)
 };
}
