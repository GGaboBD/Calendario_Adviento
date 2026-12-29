/**
 * ============================================================================
 * LÓGICA INTERACTIVA DEL CALENDARIO DE ADVIENTO ROMÁNTICO
 * ============================================================================
 * Optimizado para bajo consumo de memoria RAM y batería:
 * - Sin loops de canvas ni animaciones JS pesadas.
 * - Actualización directa de texto (textContent) en los contadores cada segundo.
 * - Pausa automática del temporizador cuando la pestaña está oculta.
 * ============================================================================
 */

(function () {
  "use strict";

  const STORAGE_KEY = "romantic_advent_calendar_v1";
  const DAYS_DATA = Array.isArray(window.ADVENT_DAYS) ? window.ADVENT_DAYS : [];
  const CONFIG = window.ADVENT_CONFIG || { targetYear: 2026, targetMonthIndex: 11 };

  const MONTH_NAMES = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre"
  ];

  const urlParams = new URLSearchParams(window.location.search);
  const isAdminMode = urlParams.get("admin") === "true";

  // Referencias al DOM
  const adminBanner = document.getElementById("admin-banner");
  const adminResetBtn = document.getElementById("admin-reset-btn");
  const calendarGrid = document.getElementById("calendar-grid");

  const statusOpenedEl = document.getElementById("status-opened");
  const statusNextCountdownEl = document.getElementById("status-next-countdown");
  const statusTodayEl = document.getElementById("status-today");

  const surpriseModal = document.getElementById("surprise-modal");
  const surpriseModalCard = document.getElementById("surprise-modal-card");
  const standardSurpriseView = document.getElementById("standard-surprise-view");
  const artworkSurpriseView = document.getElementById("artwork-surprise-view");
  const artworkPhrase = document.getElementById("artwork-phrase");
  const artworkImage = document.getElementById("artwork-image");
  const artworkDownloadBtn = document.getElementById("artwork-download-btn");
  const storySurpriseView = document.getElementById("story-surprise-view");
  const storyDateBadge = document.getElementById("story-date-badge");
  const storySongBadge = document.getElementById("story-song-badge");
  const storyImage = document.getElementById("story-image");
  const storyLetterBox = document.getElementById("story-letter-box");
  const hangmanSurpriseView = document.getElementById("hangman-surprise-view");
  const hangmanBadge = document.getElementById("hangman-badge");
  const hangmanProgressPill = document.getElementById("hangman-progress-pill");
  const hangmanFeedback = document.getElementById("hangman-feedback");
  const hangmanBoard = document.getElementById("hangman-board");
  const hangmanKeyboard = document.getElementById("hangman-keyboard");
  const hangmanResetBtn = document.getElementById("hangman-reset-btn");
  const hangmanDownloadBtn = document.getElementById("hangman-download-btn");
  const hangmanAdminSolveBtn = document.getElementById("hangman-admin-solve-btn");
  const simonSurpriseView = document.getElementById("simon-surprise-view");
  const simonBadge = document.getElementById("simon-badge");
  const simonLevelPill = document.getElementById("simon-level-pill");
  const simonFeedback = document.getElementById("simon-feedback");
  const simonPads = Array.from(document.querySelectorAll("[data-simon-pad]"));
  const simonVictoryCard = document.getElementById("simon-victory-card");
  const simonVictoryText = document.getElementById("simon-victory-text");
  const simonStartBtn = document.getElementById("simon-start-btn");
  const simonReplayBtn = document.getElementById("simon-replay-btn");
  const simonResetBtn = document.getElementById("simon-reset-btn");
  const simonAdminWinBtn = document.getElementById("simon-admin-win-btn");
  const envelopeSurpriseView = document.getElementById("envelope-surprise-view");
  const envelopePrompt = document.getElementById("envelope-prompt");
  const envelopeStage = document.getElementById("envelope-stage");
  const envelopeParchment = document.getElementById("envelope-parchment");
  const envelopeLetterText = document.getElementById("envelope-letter-text");
  const envelopeSealBtn = document.getElementById("envelope-seal-btn");
  const envelopeActions = document.getElementById("envelope-actions");
  const envelopeDownloadBtn = document.getElementById("envelope-download-btn");
  const constellationSurpriseView = document.getElementById("constellation-surprise-view");
  const constellationCounter = document.getElementById("constellation-counter");
  const constellationPrompt = document.getElementById("constellation-prompt");
  const constellationLines = document.getElementById("constellation-lines");
  const constellationStars = Array.from(document.querySelectorAll("[data-star-index]"));
  const constellationFragments = document.getElementById("constellation-fragments");
  const constellationFinalCard = document.getElementById("constellation-final-card");
  const constellationFinalText = document.getElementById("constellation-final-text");
  const constellationResetBtn = document.getElementById("constellation-reset-btn");
  const infinitySurpriseView = document.getElementById("infinity-surprise-view");
  const infinityPrompt = document.getElementById("infinity-prompt");
  const infinityEightBtn = document.getElementById("infinity-eight-btn");
  const infinityCard = document.getElementById("infinity-card");
  const infinityMessage = document.getElementById("infinity-message");
  const ornamentSurpriseView = document.getElementById("ornament-surprise-view");
  const ornamentPrompt = document.getElementById("ornament-prompt");
  const ornamentBtn = document.getElementById("ornament-btn");
  const ornamentCard = document.getElementById("ornament-card");
  const ornamentMessage = document.getElementById("ornament-message");
  const hackerSurpriseView = document.getElementById("hacker-surprise-view");
  const hackerBadge = document.getElementById("hacker-badge");
  const hackerAttemptPill = document.getElementById("hacker-attempt-pill");
  const hackerPrompt = document.getElementById("hacker-prompt");
  const hackerStatus = document.getElementById("hacker-status");
  const hackerBoard = document.getElementById("hacker-board");
  const hackerDiscardedBox = document.getElementById("hacker-discarded-box");
  const hackerDiscardedList = document.getElementById("hacker-discarded-list");
  const hackerKeyboard = document.getElementById("hacker-keyboard");
  const hackerActions = document.getElementById("hacker-actions");
  const hackerBackspaceBtn = document.getElementById("hacker-backspace-btn");
  const hackerSubmitBtn = document.getElementById("hacker-submit-btn");
  const hackerAdminWinBtn = document.getElementById("hacker-admin-win-btn");
  const hackerTerminal = document.getElementById("hacker-terminal");
  const hackerWinHeadline = document.getElementById("hacker-win-headline");
  const hackerTerminalLog = document.getElementById("hacker-terminal-log");
  const woodsignSurpriseView = document.getElementById("woodsign-surprise-view");
  const woodsignBadge = document.getElementById("woodsign-badge");
  const woodsignText = document.getElementById("woodsign-text");
  const clockSurpriseView = document.getElementById("clock-surprise-view");
  const clockBadge = document.getElementById("clock-badge");
  const clockPrompt = document.getElementById("clock-prompt");
  const clockBtn = document.getElementById("clock-btn");
  const clockMinute = document.getElementById("clock-minute");
  const clockAlignBtn = document.getElementById("clock-align-btn");
  const clockCard = document.getElementById("clock-card");
  const clockMessageBox = document.getElementById("clock-message-box");
  const catchSurpriseView = document.getElementById("catch-surprise-view");
  const catchBadge = document.getElementById("catch-badge");
  const catchScoreEl = document.getElementById("catch-score");
  const catchGrid = document.getElementById("catch-grid");
  const catchFinalCard = document.getElementById("catch-final-card");
  const catchFinalText = document.getElementById("catch-final-text");
  const catchResetBtn = document.getElementById("catch-reset-btn");
  const catchAdminWinBtn = document.getElementById("catch-admin-win-btn");
  const diffSurpriseView = document.getElementById("diff-surprise-view");
  const diffBadge = document.getElementById("diff-badge");
  const diffCounter = document.getElementById("diff-counter");
  const diffPrompt = document.getElementById("diff-prompt");
  const diffSceneTop = document.getElementById("diff-scene-top");
  const diffSceneBottom = document.getElementById("diff-scene-bottom");
  const diffFinalCard = document.getElementById("diff-final-card");
  const diffFinalText = document.getElementById("diff-final-text");
  const diffResetBtn = document.getElementById("diff-reset-btn");
  const diffAdminWinBtn = document.getElementById("diff-admin-win-btn");
  const flightSurpriseView = document.getElementById("flight-surprise-view");
  const flightBadge = document.getElementById("flight-badge");
  const flightRoutePath = document.getElementById("flight-route-path");
  const flightProgressPath = document.getElementById("flight-progress-path");
  const flightMidHalo = document.getElementById("flight-mid-halo");
  const flightPlane = document.getElementById("flight-plane");
  const flightTakeoffBtn = document.getElementById("flight-takeoff-btn");
  const flightResetBtn = document.getElementById("flight-reset-btn");
  const flightFinalCard = document.getElementById("flight-final-card");
  const flightFinalText = document.getElementById("flight-final-text");
  const wheelSurpriseView = document.getElementById("wheel-surprise-view");
  const wheelBadge = document.getElementById("wheel-badge");
  const wheelPrompt = document.getElementById("wheel-prompt");
  const wheelDisc = document.getElementById("wheel-disc");
  const wheelLabels = document.getElementById("wheel-labels");
  const wheelSpinBtn = document.getElementById("wheel-spin-btn");
  const wheelAdminResetBtn = document.getElementById("wheel-admin-reset-btn");
  const wheelFinalCard = document.getElementById("wheel-final-card");
  const wheelPrizeTitle = document.getElementById("wheel-prize-title");
  const wheelFinalText = document.getElementById("wheel-final-text");
  const wheelAccumulated = document.getElementById("wheel-accumulated");
  const treeSurpriseView = document.getElementById("tree-surprise-view");
  const treeBadge = document.getElementById("tree-badge");
  const treeCounter = document.getElementById("tree-counter");
  const treePrompt = document.getElementById("tree-prompt");
  const treeTopStar = document.getElementById("tree-top-star");
  const treeStarHalo = document.getElementById("tree-star-halo");
  const treeFinalCard = document.getElementById("tree-final-card");
  const treeFinalText = document.getElementById("tree-final-text");
  const treeResetBtn = document.getElementById("tree-reset-btn");
  const treeAdminWinBtn = document.getElementById("tree-admin-win-btn");
  const treeOrnaments = Array.from(document.querySelectorAll(".tree-ornament"));
  const lanternSurpriseView = document.getElementById("lantern-surprise-view");
  const lanternBadge = document.getElementById("lantern-badge");
  const lanternPrompt = document.getElementById("lantern-prompt");
  const lanternBox = document.getElementById("lantern-box");
  const lanternHiddenText = document.getElementById("lantern-hidden-text");
  const lanternMask = document.getElementById("lantern-mask");
  const lanternRevealBtn = document.getElementById("lantern-reveal-btn");
  const lanternResetBtn = document.getElementById("lantern-reset-btn");
  const lanternFinalCard = document.getElementById("lantern-final-card");
  const lanternFinalText = document.getElementById("lantern-final-text");
  const takeoffSurpriseView = document.getElementById("takeoff-surprise-view");
  const takeoffBadge = document.getElementById("takeoff-badge");
  const takeoffRoutePath = document.getElementById("takeoff-route-path");
  const takeoffProgressPath = document.getElementById("takeoff-progress-path");
  const takeoffUsaHalo = document.getElementById("takeoff-usa-halo");
  const takeoffPlane = document.getElementById("takeoff-plane");
  const takeoffBtn = document.getElementById("takeoff-btn");
  const takeoffResetBtn = document.getElementById("takeoff-reset-btn");
  const takeoffFinalCard = document.getElementById("takeoff-final-card");
  const takeoffFinalText = document.getElementById("takeoff-final-text");
  const garlandSurpriseView = document.getElementById("garland-surprise-view");
  const garlandBadge = document.getElementById("garland-badge");
  const garlandPrompt = document.getElementById("garland-prompt");
  const garlandFinalCard = document.getElementById("garland-final-card");
  const garlandFinalText = document.getElementById("garland-final-text");
  const garlandResetBtn = document.getElementById("garland-reset-btn");
  const garlandAdminWinBtn = document.getElementById("garland-admin-win-btn");
  const garlandBulbs = Array.from(document.querySelectorAll(".garland-bulb"));
  const gaboSurpriseView = document.getElementById("gabo-surprise-view");
  const gaboBadge = document.getElementById("gabo-badge");
  const gaboStatus = document.getElementById("gabo-status");
  const gaboPortraitFrame = document.getElementById("gabo-portrait-frame");
  const gaboPortrait = document.getElementById("gabo-portrait");
  const gaboDialogue = document.getElementById("gabo-dialogue");
  const gaboHugBtn = document.getElementById("gabo-hug-btn");
  const gaboFinalCard = document.getElementById("gabo-final-card");
  const gaboFinalText = document.getElementById("gabo-final-text");
  const gaboWhatsappBtn = document.getElementById("gabo-whatsapp-btn");
  const gaboGiftsGrid = document.getElementById("gabo-gifts-grid");
  const pipesSurpriseView = document.getElementById("pipes-surprise-view");
  const pipesBadge = document.getElementById("pipes-badge");
  const pipesSubtitle = document.getElementById("pipes-subtitle");
  const pipesSizeButtons = Array.from(document.querySelectorAll(".pipes-size-btn"));
  const pipesMovesEl = document.getElementById("pipes-moves");
  const pipesSparklesEl = document.getElementById("pipes-sparkles");
  const pipesBestEl = document.getElementById("pipes-best");
  const pipesHintBtn = document.getElementById("pipes-hint-btn");
  const pipesNewBtn = document.getElementById("pipes-new-btn");
  const pipesAdminWinBtn = document.getElementById("pipes-admin-win-btn");
  const pipesBoard = document.getElementById("pipes-board");
  const pipesFinalCard = document.getElementById("pipes-final-card");
  const pipesFinalText = document.getElementById("pipes-final-text");
  const pipesPlayAgainBtn = document.getElementById("pipes-play-again-btn");
  const meltSurpriseView = document.getElementById("melt-surprise-view");
  const meltBadge = document.getElementById("melt-badge");
  const meltSubtitle = document.getElementById("melt-subtitle");
  const meltTempEl = document.getElementById("melt-temp");
  const meltStatusEl = document.getElementById("melt-status");
  const meltHeartWrap = document.getElementById("melt-heart-wrap");
  const meltHeartShell = document.getElementById("melt-heart-shell");
  const meltHeartOutlineSvg = document.getElementById("melt-heart-outline-svg");
  const meltHeartHitPath = document.getElementById("melt-heart-hit-path");
  const meltIceGrid = document.getElementById("melt-ice-grid");
  const meltSparksEl = document.getElementById("melt-sparks");
  const meltFinalCard = document.getElementById("melt-final-card");
  const meltFinalText = document.getElementById("melt-final-text");
  const meltResetBtn = document.getElementById("melt-reset-btn");
  const meltAdminWinBtn = document.getElementById("melt-admin-win-btn");
  const eveSurpriseView = document.getElementById("eve-surprise-view");
  const eveBadge = document.getElementById("eve-badge");
  const eveSubtitle = document.getElementById("eve-subtitle");
  const eveScene = document.getElementById("eve-scene");
  const eveCameraVideo = document.getElementById("eve-camera-video");
  const eveActivateBtn = document.getElementById("eve-activate-btn");
  const eveStopCamBtn = document.getElementById("eve-stop-cam-btn");
  const eveFallbackNote = document.getElementById("eve-fallback-note");
  const eveFinalCard = document.getElementById("eve-final-card");
  const eveFinalText = document.getElementById("eve-final-text");
  const xmasSurpriseView = document.getElementById("xmas-surprise-view");
  const xmasBadge = document.getElementById("xmas-badge");
  const xmasSubtitle = document.getElementById("xmas-subtitle");
  const xmasBurstLayer = document.getElementById("xmas-burst-layer");
  const xmasStepBox = document.getElementById("xmas-step-box");
  const xmasGiftBox = document.getElementById("xmas-gift-box");
  const xmasStepEnvelope = document.getElementById("xmas-step-envelope");
  const xmasZaraEnvelope = document.getElementById("xmas-zara-envelope");
  const xmasEnvelopeHint = document.getElementById("xmas-envelope-hint");
  const xmasStepCard = document.getElementById("xmas-step-card");
  const xmasGiftcard = document.getElementById("xmas-giftcard");
  const xmasValueAmount = document.getElementById("xmas-value-amount");
  const xmasValueSubnote = document.getElementById("xmas-value-subnote");
  const xmasFinalCard = document.getElementById("xmas-final-card");
  const xmasFinalText = document.getElementById("xmas-final-text");
  const xmasWhatsappBtn = document.getElementById("xmas-whatsapp-btn");
  const xmasReplayBtn = document.getElementById("xmas-replay-btn");
  const rescueSurpriseView = document.getElementById("rescue-surprise-view");
  const rescueBadge = document.getElementById("rescue-badge");
  const rescueLore = document.getElementById("rescue-lore");
  const rescueSealEls = Array.from(document.querySelectorAll(".rescue-seal"));
  const rescueHpWrap = document.getElementById("rescue-hp-wrap");
  const rescueHpLabel = document.getElementById("rescue-hp-label");
  const rescueTimerLabel = document.getElementById("rescue-timer-label");
  const rescueHpFill = document.getElementById("rescue-hp-fill");
  const rescueBossStage = document.getElementById("rescue-boss-stage");
  const rescueBossArt = document.getElementById("rescue-boss-art");
  const rescueBossName = document.getElementById("rescue-boss-name");
  const rescueBossSubtitle = document.getElementById("rescue-boss-subtitle");
  const rescueGaboScene = document.getElementById("rescue-gabo-scene");
  const rescueGaboFrame = document.getElementById("rescue-gabo-frame");
  const rescueGaboPortrait = document.getElementById("rescue-gabo-portrait");
  const rescueDialogue = document.getElementById("rescue-dialogue");
  const rescueUntieBtn = document.getElementById("rescue-untie-btn");
  const rescueRpsArena = document.getElementById("rescue-rps-arena");
  const rescueRpsScore = document.getElementById("rescue-rps-score");
  const rescueRpsPlayerPick = document.getElementById("rescue-rps-player-pick");
  const rescueRpsBossPick = document.getElementById("rescue-rps-boss-pick");
  const rescueRpsButtons = Array.from(document.querySelectorAll(".rescue-rps-btn"));
  const rescueTttArena = document.getElementById("rescue-ttt-arena");
  const rescueTttStatus = document.getElementById("rescue-ttt-status");
  const rescueTttGrid = document.getElementById("rescue-ttt-grid");
  const rescueTttRetryBtn = document.getElementById("rescue-ttt-retry-btn");
  const rescueReflexArena = document.getElementById("rescue-reflex-arena");
  const rescueReflexStartBtn = document.getElementById("rescue-reflex-start-btn");
  const rescueReflexGrid = document.getElementById("rescue-reflex-grid");
  const rescueReflexFailMsg = document.getElementById("rescue-reflex-fail-msg");
  const rescueReflexRetryBtn = document.getElementById("rescue-reflex-retry-btn");
  const rescueFinalCard = document.getElementById("rescue-final-card");
  const rescueFinalDate = document.getElementById("rescue-final-date");
  const rescueFinalText = document.getElementById("rescue-final-text");
  const rescueReplayBtn = document.getElementById("rescue-replay-btn");
  const rescueAdminWinBtn = document.getElementById("rescue-admin-win-btn");
  const infiniteLoveSurpriseView = document.getElementById("infinitelove-surprise-view");
  const infiniteLoveScroller = document.getElementById("infinitelove-scroller");
  const infiniteLoveText = document.getElementById("infinitelove-text");
  const modalDayBadge = document.getElementById("modal-day-badge");
  const modalCategoryBadge = document.getElementById("modal-category-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalMessage = document.getElementById("modal-message");
  const modalExtraBox = document.getElementById("modal-extra-box");
  const modalExtraLabel = document.getElementById("modal-extra-label");
  const modalExtraText = document.getElementById("modal-extra-text");
  const couponStatusLabel = document.getElementById("coupon-status-label");
  const modalCouponText = document.getElementById("modal-coupon-text");
  const redeemCouponBtn = document.getElementById("redeem-coupon-btn");
  const couponRedeemedNote = document.getElementById("coupon-redeemed-note");

  const lockedModal = document.getElementById("locked-modal");
  const lockedModalTitle = document.getElementById("locked-modal-title");
  const lockedModalMessage = document.getElementById("locked-modal-message");
  const lockedModalCountdown = document.getElementById("locked-modal-countdown");
  const lockedModalDate = document.getElementById("locked-modal-date");

  const celebrationLayer = document.getElementById("celebration-layer");

  let activeDayNumber = null;
  let activeLockedDay = null;
  let activeHangmanItem = null;
  let lastHangmanMissIndex = -1;
  let activeSimonItem = null;
  let simonPattern = [];
  let simonLevelIndex = 0;
  let simonInputIndex = 0;
  let simonAcceptingInput = false;
  let simonIsPlaying = false;
  let simonStarted = false;
  let simonWon = false;
  let lastSimonMissIndex = -1;
  let simonTimers = [];
  let simonAudioCtx = null;
  let activeEnvelopeItem = null;
  let envelopeIsOpen = false;
  let activeConstellationItem = null;
  let activeInfinityItem = null;
  let infinityIsRotated = false;
  let infinityRevealTimer = null;
  let activeOrnamentItem = null;
  let ornamentIsLit = false;
  let activeHackerItem = null;
  let hackerTarget = "";
  let hackerWords = [];
  let hackerCurrentGuess = [];
  let hackerLockedGreens = [];
  let hackerLastEval = [];
  let hackerKeyStates = {};
  let hackerDiscarded = [];
  let hackerAttempts = 0;
  let hackerAttemptNeedsClear = false;
  let hackerWon = false;
  let hackerClearTimer = null;
  let hackerStreamTimer = null;
  let hackerStreamCursor = 0;
  let activeClockItem = null;
  let clockAligned = false;
  let clockRevealTimer = null;
  let activeCatchItem = null;
  let catchScore = 0;
  let catchLitIndex = -1;
  let catchWon = false;
  let catchTimer = null;
  let catchCells = [];
  let activeDiffItem = null;
  let diffFound = new Set();
  let activeFlightItem = null;
  let flightInProgress = false;
  let flightArrived = false;
  let activeWheelItem = null;
  let wheelSpinning = false;
  let activeTreeItem = null;
  let treeLitSlots = new Set();
  let activeLanternItem = null;
  let lanternRevealed = false;
  let activeTakeoffItem = null;
  let takeoffInProgress = false;
  let activeGarlandItem = null;
  let garlandLitSlots = new Set();
  let activeGaboItem = null;
  let gaboTriedGifts = new Set();
  let gaboHugDelivered = false;
  let activePipesItem = null;
  let pipesSize = 10;
  let pipesGrid = [];
  let pipesMoves = 0;
  let pipesWon = false;
  let pipesUnlockedMessage = false;
  let activeMeltItem = null;
  let meltCells = [];
  let meltTotalFrost = 0;
  let meltDone = false;
  let meltPointerDown = false;
  let meltAutoTimer = null;
  let meltLastTemp = null;
  let meltLastVibrateAt = 0;
  let meltLastSparkAt = 0;
  let meltLastSoundAt = 0;
  let activeEveItem = null;
  let eveCameraStream = null;
  let eveHasCelebrated = false;
  let activeXmasItem = null;
  let xmasStep = 1;
  let xmasTransitionTimer = null;
  let activeRescueItem = null;
  let activeInfiniteLoveItem = null;
  let infiniteLoveTimerId = null;
  let infiniteLoveTextNode = null;
  let infiniteLoveAutoFollow = true;
  let infiniteLoveUserTouching = false;
  let rescueTimers = [];
  let rescueIntervalId = null;
  let rescueDefeated = false;
  let rpsPlayerScore = 0;
  let rpsBossScore = 0;
  let rpsBusy = false;
  let tttPlayerMoves = [];
  let tttBossMoves = [];
  let tttBusy = false;
  let tttOver = false;
  let tttCells = [];
  let reflexHp = 18;
  let reflexTimeLeft = 25;
  let reflexRunning = false;
  let reflexCells = [];
  let reflexActiveMap = new Map();
  let eveRequestSeq = 0;
  let takeoffArrived = false;
  let takeoffAnimFrameId = null;
  let wheelSpinTimer = null;
  let wheelTickTimer = null;
  let wheelCurrentAngle = 0;
  let flightAnimFrameId = null;
  let state = loadState();
  let countdownTargets = [];
  let countdownTimerId = null;

  // --------------------------------------------------------------------------
  // Persistencia en localStorage
  // --------------------------------------------------------------------------

  function loadState() {
    const fallback = {
      openedDays: [],
      redeemedCoupons: {},
      hangmanGuessed: [],
      constellationLit: []
    };
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        openedDays: Array.isArray(parsed.openedDays)
          ? parsed.openedDays.filter((n) => Number.isInteger(n) && n >= 1 && n <= 31)
          : [],
        redeemedCoupons:
          parsed.redeemedCoupons && typeof parsed.redeemedCoupons === "object"
            ? parsed.redeemedCoupons
            : {},
        hangmanGuessed: Array.isArray(parsed.hangmanGuessed)
          ? parsed.hangmanGuessed.filter((ch) => typeof ch === "string" && ch.length === 1)
          : [],
        constellationLit: Array.isArray(parsed.constellationLit)
          ? parsed.constellationLit.filter((n) => Number.isInteger(n) && n >= 0 && n <= 6)
          : []
      };
    } catch (error) {
      return fallback;
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      // Silencioso si el navegador restringe localStorage
    }
  }

  function isDayOpened(day) {
    return state.openedDays.includes(day);
  }

  function isCouponRedeemed(day) {
    return Boolean(state.redeemedCoupons[String(day)]);
  }

  function markDayOpened(day) {
    if (!isDayOpened(day)) {
      state.openedDays.push(day);
      state.openedDays.sort((a, b) => a - b);
      saveState();
    }
  }

  function redeemCoupon(day) {
    const key = String(day);
    if (!state.redeemedCoupons[key]) {
      state.redeemedCoupons[key] = new Date().toISOString();
      saveState();
    }
  }

  // --------------------------------------------------------------------------
  // Fechas reales y cálculo de contadores
  // --------------------------------------------------------------------------

  function getUnlockTimestamp(day) {
    return new Date(CONFIG.targetYear, CONFIG.targetMonthIndex, day, 0, 0, 0, 0).getTime();
  }

  function getDateInfo() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const dayOfMonth = now.getDate();

    const formattedToday = `${dayOfMonth} de ${MONTH_NAMES[month]} de ${year}`;

    let maxUnlockedDay = 0;
    let isBeforeDecember = false;

    if (
      year < CONFIG.targetYear ||
      (year === CONFIG.targetYear && month < CONFIG.targetMonthIndex)
    ) {
      maxUnlockedDay = 0;
      isBeforeDecember = true;
    } else if (year === CONFIG.targetYear && month === CONFIG.targetMonthIndex) {
      maxUnlockedDay = Math.min(dayOfMonth, 31);
    } else {
      maxUnlockedDay = 31;
    }

    const isTodayDecember =
      year === CONFIG.targetYear && month === CONFIG.targetMonthIndex;

    return {
      nowMs: now.getTime(),
      dayOfMonth,
      formattedToday,
      maxUnlockedDay,
      isBeforeDecember,
      isTodayDecember
    };
  }

  function isDayUnlocked(day, dateInfo) {
    if (isAdminMode) return true;
    return day <= dateInfo.maxUnlockedDay;
  }

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function formatRemainingTime(diffMs) {
    if (diffMs <= 0) return "Disponible";

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (days > 0) {
      return `${days}d ${pad2(hours)}h ${pad2(minutes)}m ${pad2(seconds)}s`;
    }
    return `${pad2(hours)}h ${pad2(minutes)}m ${pad2(seconds)}s`;
  }

  function formatRedeemedDate(isoString) {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString("es-ES", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (error) {
      return "hoy";
    }
  }

  // --------------------------------------------------------------------------
  // Renderizado del mosaico Bento (solo mes, número y tiempo restante)
  // --------------------------------------------------------------------------

  function updateStatusPanel(dateInfo) {
    const openedCount = isAdminMode
      ? state.openedDays.length
      : state.openedDays.filter((d) => d <= dateInfo.maxUnlockedDay).length;

    statusOpenedEl.textContent =
      openedCount === 1
        ? "1 de 31 sorpresas abiertas"
        : `${openedCount} de 31 sorpresas abiertas`;

    statusTodayEl.textContent = isAdminMode
      ? `Vista previa • Hoy: ${dateInfo.formattedToday}`
      : `Hoy: ${dateInfo.formattedToday}`;

    updateNextCountdownHeader(dateInfo.nowMs, dateInfo.maxUnlockedDay);
  }

  function updateNextCountdownHeader(nowMs, maxUnlockedDay) {
    const nextDay = maxUnlockedDay + 1;
    if (nextDay > 31) {
      statusNextCountdownEl.textContent = "Todos los regalos desbloqueados";
      return;
    }

    const diffMs = getUnlockTimestamp(nextDay) - nowMs;
    statusNextCountdownEl.textContent = `Siguiente regalo (Día ${nextDay}): ${formatRemainingTime(diffMs)}`;
  }

  function renderCalendar() {
    const dateInfo = getDateInfo();
    updateStatusPanel(dateInfo);

    calendarGrid.innerHTML = "";
    countdownTargets = [];
    const fragment = document.createDocumentFragment();

    DAYS_DATA.forEach((item) => {
      const unlocked = isDayUnlocked(item.day, dateInfo);
      const opened = unlocked && isDayOpened(item.day);
      const isToday = dateInfo.isTodayDecember && dateInfo.dayOfMonth === item.day;
      const sizeClass = `size-${item.size || "1x1"}`;
      const colorClass = `theme-${item.colorTheme || "purple"}`;

      const card = document.createElement("button");
      card.type = "button";
      card.className = [
        "day-card",
        sizeClass,
        colorClass,
        item.cardType === "gift" ? "day-card--gift" : "day-card--envelope",
        unlocked ? "is-available" : "is-locked",
        opened ? "is-opened" : "",
        isToday && unlocked ? "is-today" : ""
      ]
        .filter(Boolean)
        .join(" ");

      card.dataset.day = String(item.day);

      const unlockMs = getUnlockTimestamp(item.day);
      const diffMs = unlockMs - dateInfo.nowMs;

      let stateLabel = "";
      let ariaStatus = "bloqueado con contador";

      if (opened) {
        stateLabel = "Abierto";
        ariaStatus = "ya abierto";
      } else if (unlocked) {
        stateLabel = isToday ? "Hoy • Abrir" : "Abrir";
        ariaStatus = "disponible para abrir";
      } else {
        stateLabel = formatRemainingTime(diffMs);
      }

      card.setAttribute(
        "aria-label",
        `${item.day} de diciembre, ${ariaStatus}`
      );

      card.innerHTML = `
        <div class="card-top">
          <span class="card-month-label">DIC</span>
        </div>
        <div class="card-center">
          <span class="card-number">${item.day}</span>
        </div>
        <div class="card-bottom">
          <span class="card-status-chip">${stateLabel}</span>
        </div>
      `;

      if (!unlocked) {
        const chipEl = card.querySelector(".card-status-chip");
        if (chipEl) {
          countdownTargets.push({
            day: item.day,
            unlockMs,
            chipEl
          });
        }
      }

      card.addEventListener("click", () => handleDayClick(item));
      fragment.appendChild(card);
    });

    calendarGrid.appendChild(fragment);
  }

  function tickCountdowns() {
    const dateInfo = getDateInfo();
    const nowMs = dateInfo.nowMs;

    updateNextCountdownHeader(nowMs, dateInfo.maxUnlockedDay);

    let needsUnlockRerender = false;
    for (let i = 0; i < countdownTargets.length; i += 1) {
      const target = countdownTargets[i];
      const diffMs = target.unlockMs - nowMs;
      if (diffMs <= 0) {
        needsUnlockRerender = true;
        break;
      }
      target.chipEl.textContent = formatRemainingTime(diffMs);
    }

    if (activeLockedDay !== null && !lockedModal.hidden) {
      const diffLocked = getUnlockTimestamp(activeLockedDay) - nowMs;
      if (diffLocked <= 0) {
        closeModal(lockedModal);
        needsUnlockRerender = true;
      } else {
        lockedModalCountdown.textContent = `Abre en: ${formatRemainingTime(diffLocked)}`;
      }
    }

    if (needsUnlockRerender) {
      renderCalendar();
    }
  }

  function startCountdownLoop() {
    if (countdownTimerId !== null) return;
    countdownTimerId = window.setInterval(tickCountdowns, 1000);
  }

  function stopCountdownLoop() {
    if (countdownTimerId !== null) {
      window.clearInterval(countdownTimerId);
      countdownTimerId = null;
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopCountdownLoop();
      if (hackerStreamTimer !== null) {
        window.clearInterval(hackerStreamTimer);
        hackerStreamTimer = null;
      }
      if (catchTimer !== null) {
        window.clearInterval(catchTimer);
        catchTimer = null;
      }
    } else {
      tickCountdowns();
      startCountdownLoop();
      if (activeHackerItem && hackerWon) {
        startHackerStreamLoop();
      }
      if (activeCatchItem && !catchWon) {
        startCatchLoop();
      }
    }
  });

  // --------------------------------------------------------------------------
  // Interacción con tarjetas y modales
  // --------------------------------------------------------------------------

  function handleDayClick(item) {
    const dateInfo = getDateInfo();
    const unlocked = isDayUnlocked(item.day, dateInfo);

    if (!unlocked) {
      openLockedModal(item.day, dateInfo);
      return;
    }

    const wasAlreadyOpened = isDayOpened(item.day);
    markDayOpened(item.day);
    renderCalendar();
    openSurpriseModal(item);

    if (!wasAlreadyOpened) {
      launchCelebrationBurst(10);
    }
  }

  function buildStoryParagraph(text) {
    const p = document.createElement("p");
    p.className = "story-paragraph";
    const parts = String(text).split(/(\*[^*]+\*)/g);
    parts.forEach((part) => {
      if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
        const em = document.createElement("em");
        em.className = "story-song-em";
        em.textContent = part.slice(1, -1);
        p.appendChild(em);
      } else if (part) {
        p.appendChild(document.createTextNode(part));
      }
    });
    return p;
  }

  const HANGMAN_ALPHABET = [
    "A", "B", "C", "D", "E", "F", "G", "H", "I",
    "J", "K", "L", "M", "N", "Ñ", "O", "P", "Q",
    "R", "S", "T", "U", "V", "W", "X", "Y", "Z"
  ];

  function getHangmanUniqueLetters(phrase) {
    const set = new Set();
    for (const ch of phrase.toUpperCase()) {
      if (ch !== " ") set.add(ch);
    }
    return Array.from(set);
  }

  function isHangmanSolved(item) {
    const uniqueLetters = getHangmanUniqueLetters(item.phrase || "");
    return uniqueLetters.length > 0 && uniqueLetters.every((ch) => state.hangmanGuessed.includes(ch));
  }

  function setHangmanFeedback(text, tone) {
    hangmanFeedback.textContent = text;
    hangmanFeedback.classList.remove("is-miss", "is-hit", "is-won");
    if (tone) {
      hangmanFeedback.classList.add(tone);
    }
  }

  function pickRandomMissMessage(item) {
    const messages = Array.isArray(item.missMessages) ? item.missMessages : [];
    if (messages.length === 0) return "Intenta con otra letra";
    if (messages.length === 1) return messages[0];

    let index = Math.floor(Math.random() * messages.length);
    if (index === lastHangmanMissIndex) {
      index = (index + 1 + Math.floor(Math.random() * (messages.length - 1))) % messages.length;
    }
    lastHangmanMissIndex = index;
    return messages[index];
  }

  function renderHangmanGame(item) {
    const phrase = (item.phrase || "").toUpperCase();
    const uniqueLetters = getHangmanUniqueLetters(phrase);
    const foundCount = uniqueLetters.filter((ch) => state.hangmanGuessed.includes(ch)).length;
    const solved = foundCount === uniqueLetters.length && uniqueLetters.length > 0;

    hangmanBadge.textContent = item.badge || "4 de Diciembre • Intentos infinitos";
    hangmanProgressPill.textContent = `${foundCount} / ${uniqueLetters.length} letras`;

    // Renderizar palabras sin partir letras entre líneas
    hangmanBoard.innerHTML = "";
    const boardFragment = document.createDocumentFragment();
    phrase.split(" ").forEach((word) => {
      const wordEl = document.createElement("span");
      wordEl.className = "hangman-word";
      for (const ch of word) {
        const slotEl = document.createElement("span");
        const isRevealed = state.hangmanGuessed.includes(ch);
        slotEl.className = isRevealed ? "hangman-slot is-revealed" : "hangman-slot";
        slotEl.textContent = isRevealed ? ch : "_";
        wordEl.appendChild(slotEl);
      }
      boardFragment.appendChild(wordEl);
    });
    hangmanBoard.appendChild(boardFragment);

    // Renderizar miniteclado
    hangmanKeyboard.innerHTML = "";
    const keyFragment = document.createDocumentFragment();
    HANGMAN_ALPHABET.forEach((letter) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hangman-key";
      btn.textContent = letter;
      btn.dataset.letter = letter;

      const alreadyUsed = state.hangmanGuessed.includes(letter);
      const isHit = phrase.includes(letter);
      if (alreadyUsed) {
        btn.classList.add(isHit ? "is-hit" : "is-miss");
        btn.disabled = isHit || solved;
      } else if (solved) {
        btn.disabled = true;
      }

      btn.addEventListener("click", () => handleHangmanGuess(letter));
      keyFragment.appendChild(btn);
    });
    hangmanKeyboard.appendChild(keyFragment);

    if (solved) {
      hangmanDownloadBtn.disabled = false;
      hangmanDownloadBtn.textContent = "Descargar frase 💜";
    } else {
      hangmanDownloadBtn.disabled = true;
      hangmanDownloadBtn.textContent = "Descifra la frase para descargar";
    }

    if (hangmanAdminSolveBtn) {
      hangmanAdminSolveBtn.hidden = !isAdminMode || solved;
    }
  }

  function handleHangmanGuess(letter) {
    if (!activeHangmanItem || isHangmanSolved(activeHangmanItem)) return;
    const upper = letter.toUpperCase();
    const phrase = (activeHangmanItem.phrase || "").toUpperCase();
    const isHit = phrase.includes(upper);
    const alreadyUsed = state.hangmanGuessed.includes(upper);

    if (alreadyUsed && isHit) return;

    if (!alreadyUsed) {
      state.hangmanGuessed.push(upper);
      saveState();
      renderHangmanGame(activeHangmanItem);
    }

    if (isHangmanSolved(activeHangmanItem)) {
      setHangmanFeedback("¡Lo lograste, Andreita! Descubriste todo el mensajito 💜", "is-won");
      launchCelebrationBurst(14);
    } else if (isHit) {
      setHangmanFeedback("¡Esa letra sí está! Vas súper bien", "is-hit");
    } else {
      setHangmanFeedback(pickRandomMissMessage(activeHangmanItem), "is-miss");
    }
  }

  function wrapCanvasLines(ctx, text, maxWidth) {
    const words = text.split(" ");
    const lines = [];
    let current = "";
    words.forEach((word) => {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    });
    if (current) lines.push(current);
    return lines;
  }

  function downloadFramedPhrase(phrase) {
    const canvas = document.createElement("canvas");
    const width = 1080;
    const height = 1350;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fondo claro cálido y lavanda
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, "#FFFDFB");
    bgGrad.addColorStop(0.5, "#F7EFFB");
    bgGrad.addColorStop(1, "#FDF2F5");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Resplandores suaves en esquinas
    const glowTop = ctx.createRadialGradient(220, 220, 40, 220, 220, 440);
    glowTop.addColorStop(0, "rgba(232, 212, 248, 0.55)");
    glowTop.addColorStop(1, "rgba(232, 212, 248, 0)");
    ctx.fillStyle = glowTop;
    ctx.fillRect(0, 0, width, height);

    const glowBottom = ctx.createRadialGradient(860, 1120, 40, 860, 1120, 460);
    glowBottom.addColorStop(0, "rgba(247, 224, 174, 0.45)");
    glowBottom.addColorStop(1, "rgba(247, 224, 174, 0)");
    ctx.fillStyle = glowBottom;
    ctx.fillRect(0, 0, width, height);

    // Marco doble dorado elegante
    ctx.strokeStyle = "#D4A34B";
    ctx.lineWidth = 4;
    ctx.strokeRect(56, 56, width - 112, height - 112);

    ctx.strokeStyle = "rgba(212, 163, 75, 0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(76, 76, width - 152, height - 152);

    // Destellos / rombos dorados en las 4 esquinas
    const corners = [
      [76, 76],
      [width - 76, 76],
      [76, height - 76],
      [width - 76, height - 76]
    ];
    ctx.fillStyle = "#C9933B";
    corners.forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 12);
      ctx.lineTo(cx + 12, cy);
      ctx.lineTo(cx, cy + 12);
      ctx.lineTo(cx - 12, cy);
      ctx.closePath();
      ctx.fill();
    });

    // Encabezado del marco
    ctx.textAlign = "center";
    ctx.fillStyle = "#B37D28";
    ctx.font = '600 30px "Quicksand", Georgia, sans-serif';
    ctx.fillText("4 DE DICIEMBRE", width / 2, 195);

    // Línea divisoria superior
    const lineGrad = ctx.createLinearGradient(width / 2 - 180, 0, width / 2 + 180, 0);
    lineGrad.addColorStop(0, "rgba(212, 163, 75, 0)");
    lineGrad.addColorStop(0.5, "#D4A34B");
    lineGrad.addColorStop(1, "rgba(212, 163, 75, 0)");
    ctx.fillStyle = lineGrad;
    ctx.fillRect(width / 2 - 180, 225, 360, 2.5);

    // Frase principal centrada
    ctx.fillStyle = "#3B1B57";
    ctx.font = '700 54px "Cormorant Garamond", Georgia, serif';
    const lines = wrapCanvasLines(ctx, phrase, width - 250);
    const lineHeight = 80;
    const blockHeight = lines.length * lineHeight;
    let startY = (height - blockHeight) / 2 + 30;

    lines.forEach((line) => {
      ctx.fillText(line, width / 2, startY);
      startY += lineHeight;
    });

    // Pie romántico
    ctx.fillStyle = lineGrad;
    ctx.fillRect(width / 2 - 150, height - 245, 300, 2.5);

    ctx.fillStyle = "#6A2CA0";
    ctx.font = '700 36px "Quicksand", Georgia, sans-serif';
    ctx.fillText("Para ti, Andreita 💜", width / 2, height - 175);

    const triggerDownload = (url, shouldRevoke) => {
      const link = document.createElement("a");
      link.href = url;
      link.download = "mensaje-dia4-andreita.png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      if (shouldRevoke) {
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
    };

    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) return;
        const objectUrl = URL.createObjectURL(blob);
        triggerDownload(objectUrl, true);
      }, "image/png");
    } else {
      triggerDownload(canvas.toDataURL("image/png"), false);
    }
  }

  // --------------------------------------------------------------------------
  // Mini-juego Día 5: Simón Dice Navideño
  // --------------------------------------------------------------------------

  const SIMON_TONES = [329.63, 392.0, 493.88, 587.33];

  function getSimonAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!simonAudioCtx) {
      simonAudioCtx = new AudioCtx();
    }
    if (simonAudioCtx.state === "suspended") {
      simonAudioCtx.resume().catch(() => {});
    }
    return simonAudioCtx;
  }

  function playSimonTone(freq, durationMs, type) {
    try {
      const ctx = getSimonAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;
      const durationSec = (durationMs || 220) / 1000;

      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + durationSec + 0.02);
    } catch (error) {
      // Silencioso si el navegador bloquea audio
    }
  }

  function playSimonVictoryChime() {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      scheduleSimonTimer(() => playSimonTone(freq, 260, "triangle"), idx * 120);
    });
  }

  function triggerSoftVibrate(pattern) {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      try {
        navigator.vibrate(pattern);
      } catch (error) {
        // Silencioso en dispositivos sin vibración
      }
    }
  }

  function clearSimonTimers() {
    simonTimers.forEach((id) => window.clearTimeout(id));
    simonTimers = [];
    simonPads.forEach((pad) => pad.classList.remove("is-lit"));
    simonIsPlaying = false;
  }

  function scheduleSimonTimer(fn, delayMs) {
    const id = window.setTimeout(fn, delayMs);
    simonTimers.push(id);
    return id;
  }

  function buildSimonPattern(maxLength) {
    const pattern = [];
    for (let i = 0; i < maxLength; i += 1) {
      let next = Math.floor(Math.random() * 4);
      if (i >= 2 && pattern[i - 1] === next && pattern[i - 2] === next) {
        next = (next + 1 + Math.floor(Math.random() * 3)) % 4;
      }
      pattern.push(next);
    }
    return pattern;
  }

  function getSimonLevelLengths(item) {
    return Array.isArray(item && item.levelLengths) && item.levelLengths.length > 0
      ? item.levelLengths
      : [4, 5, 6, 7, 8, 9, 10];
  }

  function setSimonFeedback(text, tone) {
    simonFeedback.textContent = text;
    simonFeedback.classList.remove("is-miss", "is-good");
    if (tone) {
      simonFeedback.classList.add(tone);
    }
  }

  function pickRandomSimonMiss(item) {
    const messages = Array.isArray(item && item.missMessages) ? item.missMessages : [];
    if (messages.length === 0) return "Intenta repetir la secuencia otra vez";
    if (messages.length === 1) return messages[0];

    let index = Math.floor(Math.random() * messages.length);
    if (index === lastSimonMissIndex) {
      index = (index + 1 + Math.floor(Math.random() * (messages.length - 1))) % messages.length;
    }
    lastSimonMissIndex = index;
    return messages[index];
  }

  function syncSimonUI() {
    if (!activeSimonItem) return;
    const lengths = getSimonLevelLengths(activeSimonItem);
    const totalLevels = lengths.length;
    const currentLevelNumber = Math.min(simonLevelIndex + 1, totalLevels);
    const currentSteps = lengths[simonLevelIndex] || lengths[lengths.length - 1];

    simonBadge.textContent = activeSimonItem.badge || "5 de Diciembre • Simón Dice Navideño";
    simonLevelPill.textContent = simonWon
      ? `¡${totalLevels} de ${totalLevels} niveles!`
      : `Nivel ${currentLevelNumber} de ${totalLevels} (${currentSteps} luces)`;

    const disablePads = !simonStarted || simonIsPlaying || !simonAcceptingInput || simonWon;
    simonPads.forEach((pad) => {
      pad.disabled = disablePads;
    });

    simonStartBtn.hidden = simonStarted || simonWon;
    simonReplayBtn.hidden = !simonStarted || simonWon;
    simonReplayBtn.disabled = simonIsPlaying;
    simonVictoryCard.hidden = !simonWon;

    if (simonAdminWinBtn) {
      simonAdminWinBtn.hidden = !isAdminMode || simonWon;
    }
  }

  function flashSimonPad(padIndex, durationMs, withVibrate) {
    const padEl = simonPads[padIndex];
    if (!padEl) return;
    padEl.classList.add("is-lit");
    playSimonTone(SIMON_TONES[padIndex] || 440, durationMs, "sine");
    if (withVibrate) {
      triggerSoftVibrate(28);
    }
    scheduleSimonTimer(() => {
      padEl.classList.remove("is-lit");
    }, durationMs);
  }

  function playSimonLevelSequence() {
    if (!activeSimonItem || simonWon) return;
    clearSimonTimers();

    const lengths = getSimonLevelLengths(activeSimonItem);
    const seqLength = lengths[simonLevelIndex] || 4;
    const sequence = simonPattern.slice(0, seqLength);

    simonStarted = true;
    simonIsPlaying = true;
    simonAcceptingInput = false;
    simonInputIndex = 0;

    setSimonFeedback(
      `Nivel ${simonLevelIndex + 1}: observa las ${seqLength} luces navideñas`,
      null
    );
    syncSimonUI();

    const stepLitMs = 390;
    const stepGapMs = 190;
    const strideMs = stepLitMs + stepGapMs;

    sequence.forEach((padIndex, stepIdx) => {
      scheduleSimonTimer(() => {
        flashSimonPad(padIndex, stepLitMs, false);
      }, 280 + stepIdx * strideMs);
    });

    const totalDuration = 280 + sequence.length * strideMs + 120;
    scheduleSimonTimer(() => {
      simonIsPlaying = false;
      simonAcceptingInput = true;
      setSimonFeedback(
        `¡Tu turno! Repite las ${seqLength} luces (Paso 1 de ${seqLength})`,
        null
      );
      syncSimonUI();
    }, totalDuration);
  }

  function triggerSimonVictory() {
    if (!activeSimonItem) return;
    clearSimonTimers();
    simonWon = true;
    simonAcceptingInput = false;
    simonVictoryText.textContent = activeSimonItem.victoryMessage || "";
    setSimonFeedback("¡Completaste los 7 niveles!", "is-good");
    syncSimonUI();
    playSimonVictoryChime();
    triggerSoftVibrate([45, 50, 70]);
    launchCelebrationBurst(16);
  }

  function initSimonGame(item) {
    clearSimonTimers();
    activeSimonItem = item;
    const lengths = getSimonLevelLengths(item);
    const maxLen = Math.max(...lengths);
    simonPattern = buildSimonPattern(maxLen);
    simonLevelIndex = 0;
    simonInputIndex = 0;
    simonAcceptingInput = false;
    simonIsPlaying = false;
    simonStarted = false;
    simonWon = false;
    lastSimonMissIndex = -1;
    simonVictoryText.textContent = "";
    setSimonFeedback('Presiona "Comenzar" y sigue las luces navideñas', null);
    syncSimonUI();
  }

  function handleSimonPadPress(padIndex) {
    if (!activeSimonItem || !simonAcceptingInput || simonIsPlaying || simonWon) return;

    const lengths = getSimonLevelLengths(activeSimonItem);
    const seqLength = lengths[simonLevelIndex] || 4;
    const expectedPad = simonPattern[simonInputIndex];

    if (padIndex === expectedPad) {
      flashSimonPad(padIndex, 240, true);
      simonInputIndex += 1;

      if (simonInputIndex >= seqLength) {
        simonAcceptingInput = false;
        syncSimonUI();

        if (simonLevelIndex >= lengths.length - 1) {
          scheduleSimonTimer(() => {
            triggerSimonVictory();
          }, 320);
        } else {
          const completedLevel = simonLevelIndex + 1;
          simonLevelIndex += 1;
          setSimonFeedback(
            `¡Nivel ${completedLevel} superado! Preparando nivel ${simonLevelIndex + 1}...`,
            "is-good"
          );
          scheduleSimonTimer(() => {
            playSimonLevelSequence();
          }, 850);
        }
      } else {
        setSimonFeedback(
          `¡Bien! Paso ${simonInputIndex + 1} de ${seqLength}`,
          "is-good"
        );
      }
    } else {
      // Error: repite el mismo nivel sin reiniciar desde cero
      simonAcceptingInput = false;
      clearSimonTimers();
      playSimonTone(210, 220, "triangle");
      triggerSoftVibrate([50, 40, 50]);
      setSimonFeedback(pickRandomSimonMiss(activeSimonItem), "is-miss");
      syncSimonUI();

      scheduleSimonTimer(() => {
        playSimonLevelSequence();
      }, 1600);
    }
  }

  function initEnvelopeView(item) {
    activeEnvelopeItem = item;
    envelopeIsOpen = false;
    envelopePrompt.textContent =
      item.promptText || "Toca el sello para abrir tu carta mi niña";
    envelopePrompt.hidden = false;
    envelopeStage.classList.remove("is-open");
    envelopeParchment.setAttribute("aria-hidden", "true");
    envelopeLetterText.textContent = item.message || "";
    envelopeActions.hidden = true;
    envelopeSealBtn.disabled = false;
  }

  function openEnvelopeParchment() {
    if (!activeEnvelopeItem || envelopeIsOpen) return;
    envelopeIsOpen = true;
    envelopeSealBtn.disabled = true;
    envelopeStage.classList.add("is-open");
    envelopeParchment.setAttribute("aria-hidden", "false");
    envelopeActions.hidden = false;
    launchCelebrationBurst(12);
  }

  function downloadEnvelopeLetter(item) {
    const canvas = document.createElement("canvas");
    const width = 1080;
    const height = 1350;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fondo pergamino blanco nieve con calidez navideña
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, "#FFFDF9");
    bgGrad.addColorStop(0.55, "#FBF5EB");
    bgGrad.addColorStop(1, "#F6EDE0");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Resplandores sutiles dorados y carmesí muy tenue
    const topGlow = ctx.createRadialGradient(width / 2, 180, 30, width / 2, 180, 420);
    topGlow.addColorStop(0, "rgba(242, 201, 125, 0.25)");
    topGlow.addColorStop(1, "rgba(242, 201, 125, 0)");
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, width, height);

    const bottomGlow = ctx.createRadialGradient(width / 2, height - 180, 20, width / 2, height - 180, 420);
    bottomGlow.addColorStop(0, "rgba(171, 29, 54, 0.08)");
    bottomGlow.addColorStop(1, "rgba(171, 29, 54, 0)");
    ctx.fillStyle = bottomGlow;
    ctx.fillRect(0, 0, width, height);

    // Marco doble dorado elegante
    ctx.strokeStyle = "#D4A34B";
    ctx.lineWidth = 4.5;
    ctx.strokeRect(56, 56, width - 112, height - 112);

    ctx.strokeStyle = "rgba(212, 163, 75, 0.52)";
    ctx.lineWidth = 2;
    ctx.strokeRect(78, 78, width - 156, height - 156);

    // Ornamentos dorados en las 4 esquinas
    const corners = [
      [78, 78],
      [width - 78, 78],
      [78, height - 78],
      [width - 78, height - 78]
    ];
    ctx.fillStyle = "#C9933B";
    corners.forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 13);
      ctx.lineTo(cx + 13, cy);
      ctx.lineTo(cx, cy + 13);
      ctx.lineTo(cx - 13, cy);
      ctx.closePath();
      ctx.fill();
    });

    // Emblema de sello dorado superior
    const sealY = 200;
    const sealGrad = ctx.createRadialGradient(width / 2 - 14, sealY - 14, 6, width / 2, sealY, 52);
    sealGrad.addColorStop(0, "#FFF2C2");
    sealGrad.addColorStop(0.55, "#ECC065");
    sealGrad.addColorStop(1, "#BA7F25");
    ctx.fillStyle = sealGrad;
    ctx.beginPath();
    ctx.arc(width / 2, sealY, 48, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(116, 68, 10, 0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(width / 2, sealY, 38, 0, Math.PI * 2);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#5D3607";
    ctx.font = '700 42px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("A", width / 2, sealY + 14);

    // Fecha
    ctx.fillStyle = "#9C681B";
    ctx.font = '700 28px "Quicksand", Georgia, sans-serif';
    ctx.fillText("6 DE DICIEMBRE", width / 2, 305);

    const lineGrad = ctx.createLinearGradient(width / 2 - 190, 0, width / 2 + 190, 0);
    lineGrad.addColorStop(0, "rgba(212, 163, 75, 0)");
    lineGrad.addColorStop(0.5, "#D4A34B");
    lineGrad.addColorStop(1, "rgba(212, 163, 75, 0)");
    ctx.fillStyle = lineGrad;
    ctx.fillRect(width / 2 - 190, 332, 380, 2.5);

    // Texto de la carta
    ctx.fillStyle = "#3C182C";
    ctx.font = '600 46px "Cormorant Garamond", Georgia, serif';
    const lines = wrapCanvasLines(ctx, item.message || "", width - 240);
    const lineHeight = 68;
    const blockHeight = lines.length * lineHeight;
    let startY = 395 + Math.max(0, (680 - blockHeight) / 2);

    lines.forEach((line) => {
      ctx.fillText(line, width / 2, startY);
      startY += lineHeight;
    });

    // Pie elegante
    ctx.fillStyle = lineGrad;
    ctx.fillRect(width / 2 - 150, height - 220, 300, 2.5);

    ctx.fillStyle = "#8C1529";
    ctx.font = '700 34px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Con todo mi amor para ti", width / 2, height - 158);

    const triggerDownload = (url, shouldRevoke) => {
      const link = document.createElement("a");
      link.href = url;
      link.download = "carta-dia6-andreita.png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      if (shouldRevoke) {
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
    };

    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) return;
        const objectUrl = URL.createObjectURL(blob);
        triggerDownload(objectUrl, true);
      }, "image/png");
    } else {
      triggerDownload(canvas.toDataURL("image/png"), false);
    }
  }

  const CONSTELLATION_NOTES = [392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 783.99];

  function renderConstellationView(item) {
    activeConstellationItem = item;
    const fragments = Array.isArray(item.fragments) ? item.fragments : [];
    const total = constellationStars.length;
    const litCount = state.constellationLit.length;
    const isComplete = litCount >= total;

    constellationPrompt.textContent =
      item.promptText || "Toca cada estrella para iluminar nuestro universo Andreita";
    constellationCounter.textContent = `${litCount} / ${total} estrellas`;

    constellationStars.forEach((starBtn) => {
      const idx = Number(starBtn.getAttribute("data-star-index"));
      const isLit = state.constellationLit.includes(idx);
      starBtn.classList.toggle("is-lit", isLit);
      starBtn.setAttribute("aria-pressed", isLit ? "true" : "false");
    });

    constellationLines.classList.toggle("is-complete", isComplete);

    if (isComplete) {
      constellationFragments.hidden = true;
      constellationFragments.innerHTML = "";
      constellationFinalText.textContent = item.finalParagraph || fragments.join(" ");
      constellationFinalCard.hidden = false;
    } else {
      constellationFinalCard.hidden = true;
      constellationFragments.innerHTML = "";
      if (litCount > 0) {
        constellationFragments.hidden = false;
        const fragDoc = document.createDocumentFragment();
        for (let i = 0; i < litCount && i < fragments.length; i += 1) {
          const p = document.createElement("p");
          p.className =
            i === litCount - 1
              ? "constellation-fragment-item is-latest"
              : "constellation-fragment-item";
          p.textContent = fragments[i];
          fragDoc.appendChild(p);
        }
        constellationFragments.appendChild(fragDoc);
      } else {
        constellationFragments.hidden = true;
      }
    }
  }

  function handleConstellationStarClick(starIndex) {
    if (!activeConstellationItem) return;
    if (state.constellationLit.includes(starIndex)) return;

    state.constellationLit.push(starIndex);
    saveState();

    const litCount = state.constellationLit.length;
    playSimonTone(CONSTELLATION_NOTES[litCount - 1] || 523.25, 280, "sine");
    triggerSoftVibrate(24);
    renderConstellationView(activeConstellationItem);

    if (litCount >= constellationStars.length) {
      playSimonVictoryChime();
      launchCelebrationBurst(14);
    }
  }

  function clearInfinityTimer() {
    if (infinityRevealTimer !== null) {
      window.clearTimeout(infinityRevealTimer);
      infinityRevealTimer = null;
    }
  }

  function initInfinityView(item) {
    clearInfinityTimer();
    activeInfinityItem = item;
    infinityIsRotated = false;
    infinityPrompt.textContent =
      item.promptText || "Toca el numero ocho para descubrir lo que significa hoy mi niña";
    infinityEightBtn.classList.remove("is-rotated");
    infinityEightBtn.disabled = false;
    infinityCard.hidden = true;
    infinityMessage.textContent = item.message || "";
  }

  function triggerInfinityRotation() {
    if (!activeInfinityItem || infinityIsRotated) return;
    infinityIsRotated = true;
    infinityEightBtn.disabled = true;
    infinityEightBtn.classList.add("is-rotated");
    playSimonTone(523.25, 280, "sine");
    triggerSoftVibrate(28);

    const revealCard = () => {
      clearInfinityTimer();
      if (!activeInfinityItem || !infinityIsRotated) return;
      infinityCard.hidden = false;
      playSimonTone(659.25, 320, "triangle");
      launchCelebrationBurst(12);
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    infinityRevealTimer = window.setTimeout(revealCard, reducedMotion ? 80 : 920);
  }

  function initOrnamentView(item) {
    activeOrnamentItem = item;
    ornamentIsLit = false;
    ornamentPrompt.textContent =
      item.promptText || "Toca la esfera navideña para encender tu mensaje de hoy mi niña";
    ornamentBtn.classList.remove("is-lit", "is-swinging");
    ornamentCard.hidden = true;
    ornamentMessage.textContent = item.message || "";
  }

  function triggerOrnamentSwing() {
    if (!activeOrnamentItem) return;

    // Reinicia la animación de péndulo si se vuelve a tocar la esfera
    ornamentBtn.classList.remove("is-swinging");
    void ornamentBtn.offsetWidth;
    ornamentBtn.classList.add("is-swinging", "is-lit");

    if (!ornamentIsLit) {
      ornamentIsLit = true;
      ornamentCard.hidden = false;
      playSimonTone(587.33, 300, "sine");
      triggerSoftVibrate(26);
      launchCelebrationBurst(12);
    } else {
      playSimonTone(659.25, 220, "sine");
    }
  }

  // --------------------------------------------------------------------------
  // Mini-juego Día 10: Wordle Hacker ("TE AMO GABO")
  // --------------------------------------------------------------------------

  const HACKER_KEY_ROWS = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Z", "X", "C", "V", "B", "N", "M"]
  ];

  const HACKER_KEY_PRIORITY = { "": 0, "is-red": 1, "is-yellow": 2, "is-green": 3 };
  const HACKER_MAX_TERMINAL_LINES = 25;

  function clearHackerTimers() {
    if (hackerClearTimer !== null) {
      window.clearTimeout(hackerClearTimer);
      hackerClearTimer = null;
    }
    if (hackerStreamTimer !== null) {
      window.clearInterval(hackerStreamTimer);
      hackerStreamTimer = null;
    }
  }

  function setHackerStatus(text, tone) {
    hackerStatus.textContent = text;
    hackerStatus.classList.remove("is-error", "is-won");
    if (tone) {
      hackerStatus.classList.add(tone);
    }
  }

  function prepareNextHackerAttempt() {
    if (!hackerAttemptNeedsClear) return;
    if (hackerClearTimer !== null) {
      window.clearTimeout(hackerClearTimer);
      hackerClearTimer = null;
    }
    hackerAttemptNeedsClear = false;
    for (let i = 0; i < hackerTarget.length; i += 1) {
      if (hackerLockedGreens[i]) {
        hackerCurrentGuess[i] = hackerTarget[i];
        hackerLastEval[i] = "is-green";
      } else {
        hackerCurrentGuess[i] = "";
        hackerLastEval[i] = "";
      }
    }
  }

  function renderHackerBoard() {
    hackerBoard.innerHTML = "";
    const fragment = document.createDocumentFragment();
    const firstEmptyIdx = hackerCurrentGuess.findIndex((ch) => !ch);
    let globalIdx = 0;

    hackerWords.forEach((word) => {
      const wordEl = document.createElement("div");
      wordEl.className = "hacker-word";
      for (let i = 0; i < word.length; i += 1) {
        const tile = document.createElement("span");
        const val = hackerCurrentGuess[globalIdx] || "";
        const evalClass = hackerLastEval[globalIdx] || "";
        tile.className = "hacker-tile";
        if (val) tile.classList.add("is-filled");
        if (evalClass) tile.classList.add(evalClass);
        if (!hackerWon && !hackerAttemptNeedsClear && globalIdx === firstEmptyIdx) {
          tile.classList.add("is-active");
        }
        tile.textContent = val;
        wordEl.appendChild(tile);
        globalIdx += 1;
      }
      fragment.appendChild(wordEl);
    });

    hackerBoard.appendChild(fragment);
  }

  function renderHackerDiscarded() {
    hackerDiscardedList.innerHTML = "";
    if (hackerDiscarded.length === 0) {
      const empty = document.createElement("span");
      empty.className = "hacker-discarded-empty";
      empty.textContent = "ninguna";
      hackerDiscardedList.appendChild(empty);
      return;
    }
    const fragment = document.createDocumentFragment();
    hackerDiscarded.forEach((letter) => {
      const chip = document.createElement("span");
      chip.className = "hacker-discarded-chip";
      chip.textContent = letter;
      fragment.appendChild(chip);
    });
    hackerDiscardedList.appendChild(fragment);
  }

  function renderHackerKeyboard() {
    hackerKeyboard.innerHTML = "";
    const fragment = document.createDocumentFragment();
    HACKER_KEY_ROWS.forEach((rowLetters) => {
      const rowEl = document.createElement("div");
      rowEl.className = "hacker-key-row";
      rowLetters.forEach((letter) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hacker-key";
        const keyState = hackerKeyStates[letter] || "";
        if (keyState) btn.classList.add(keyState);
        btn.textContent = letter;
        btn.dataset.hackerKey = letter;
        btn.addEventListener("click", () => handleHackerLetterInput(letter));
        rowEl.appendChild(btn);
      });
      fragment.appendChild(rowEl);
    });
    hackerKeyboard.appendChild(fragment);
  }

  function renderHackerView() {
    hackerAttemptPill.textContent = `Intentos: ${hackerAttempts}`;
    renderHackerBoard();
    renderHackerDiscarded();
    renderHackerKeyboard();

    hackerDiscardedBox.hidden = hackerWon;
    hackerKeyboard.hidden = hackerWon;
    hackerActions.hidden = hackerWon;
    hackerTerminal.hidden = !hackerWon;

    if (hackerAdminWinBtn) {
      hackerAdminWinBtn.hidden = !isAdminMode || hackerWon;
    }
  }

  function appendHackerStreamLine(item) {
    const phrases =
      Array.isArray(item.streamPhrases) && item.streamPhrases.length > 0
        ? item.streamPhrases
        : ["te amo Andreita"];
    const phrase = phrases[hackerStreamCursor % phrases.length];
    const colorClasses = ["hacker-log-line--green", "hacker-log-line--gold", "hacker-log-line--purple"];
    const colorClass = colorClasses[hackerStreamCursor % colorClasses.length];
    hackerStreamCursor += 1;

    const line = document.createElement("p");
    line.className = `hacker-log-line ${colorClass}`;
    line.textContent = `> ${phrase}`;
    hackerTerminalLog.appendChild(line);

    while (hackerTerminalLog.children.length > HACKER_MAX_TERMINAL_LINES) {
      hackerTerminalLog.firstElementChild.remove();
    }
    hackerTerminalLog.scrollTop = hackerTerminalLog.scrollHeight;
  }

  function startHackerStreamLoop() {
    if (!activeHackerItem || !hackerWon || hackerStreamTimer !== null) return;
    hackerStreamTimer = window.setInterval(() => {
      if (!activeHackerItem || !hackerWon) {
        clearHackerTimers();
        return;
      }
      appendHackerStreamLine(activeHackerItem);
    }, 480);
  }

  function triggerHackerWin() {
    if (!activeHackerItem || hackerWon) return;
    clearHackerTimers();
    hackerWon = true;
    hackerAttemptNeedsClear = false;
    for (let i = 0; i < hackerTarget.length; i += 1) {
      hackerCurrentGuess[i] = hackerTarget[i];
      hackerLockedGreens[i] = true;
      hackerLastEval[i] = "is-green";
      const ch = hackerTarget[i];
      hackerKeyStates[ch] = "is-green";
    }

    setHackerStatus("> ROOT DESBLOQUEADO", "is-won");
    hackerWinHeadline.textContent =
      activeHackerItem.winHeadline || "> ACCESO CONCEDIDO: TAMBIEN TE AMO ANDREITA";
    hackerTerminalLog.innerHTML = "";
    hackerStreamCursor = 0;
    renderHackerView();

    playSimonVictoryChime();
    triggerSoftVibrate([40, 40, 60]);
    launchCelebrationBurst(14);

    for (let i = 0; i < 4; i += 1) {
      appendHackerStreamLine(activeHackerItem);
    }
    startHackerStreamLoop();
  }

  function initHackerView(item) {
    clearHackerTimers();
    activeHackerItem = item;
    hackerWords = Array.isArray(item.words) ? item.words : ["TE", "AMO", "GABO"];
    hackerTarget = hackerWords.join("").toUpperCase();
    hackerCurrentGuess = Array(hackerTarget.length).fill("");
    hackerLockedGreens = Array(hackerTarget.length).fill(false);
    hackerLastEval = Array(hackerTarget.length).fill("");
    hackerKeyStates = {};
    hackerDiscarded = [];
    hackerAttempts = 0;
    hackerAttemptNeedsClear = false;
    hackerWon = false;
    hackerStreamCursor = 0;

    hackerBadge.textContent = item.badge || "10 de Diciembre";
    hackerPrompt.textContent =
      item.promptText || "Descifra la clave secreta para hackear el sistema mi niña";
    hackerTerminalLog.innerHTML = "";
    setHackerStatus("> SISTEMA BLOQUEADO: INGRESA LA CLAVE", null);
    renderHackerView();
  }

  function handleHackerLetterInput(letter) {
    if (!activeHackerItem || hackerWon) return;
    if (hackerAttemptNeedsClear) {
      prepareNextHackerAttempt();
    }

    const upper = letter.toUpperCase();
    if (!/^[A-Z]$/.test(upper)) return;

    const nextIdx = hackerCurrentGuess.findIndex((ch, idx) => !ch && !hackerLockedGreens[idx]);
    if (nextIdx === -1) return;

    hackerCurrentGuess[nextIdx] = upper;
    hackerLastEval[nextIdx] = "";
    playSimonTone(440, 80, "sine");
    renderHackerBoard();
  }

  function handleHackerBackspace() {
    if (!activeHackerItem || hackerWon) return;
    if (hackerAttemptNeedsClear) {
      prepareNextHackerAttempt();
      renderHackerBoard();
      return;
    }

    for (let i = hackerCurrentGuess.length - 1; i >= 0; i -= 1) {
      if (!hackerLockedGreens[i] && hackerCurrentGuess[i]) {
        hackerCurrentGuess[i] = "";
        hackerLastEval[i] = "";
        renderHackerBoard();
        return;
      }
    }
  }

  function submitHackerGuess() {
    if (!activeHackerItem || hackerWon) return;
    if (hackerAttemptNeedsClear) {
      prepareNextHackerAttempt();
      renderHackerBoard();
      setHackerStatus("> INGRESA TU SIGUIENTE INTENTO", null);
      return;
    }

    if (hackerCurrentGuess.some((ch) => !ch)) {
      setHackerStatus("> ERROR: COMPLETA LAS 9 CASILLAS", "is-error");
      triggerSoftVibrate(35);
      return;
    }

    hackerAttempts += 1;
    const guessStr = hackerCurrentGuess.join("");

    // Contar frecuencias para evaluación Wordle precisa
    const remainingCounts = {};
    for (const ch of hackerTarget) {
      remainingCounts[ch] = (remainingCounts[ch] || 0) + 1;
    }

    const evalResult = Array(hackerTarget.length).fill("is-red");
    for (let i = 0; i < hackerTarget.length; i += 1) {
      if (hackerCurrentGuess[i] === hackerTarget[i]) {
        evalResult[i] = "is-green";
        hackerLockedGreens[i] = true;
        remainingCounts[hackerCurrentGuess[i]] -= 1;
      }
    }

    for (let i = 0; i < hackerTarget.length; i += 1) {
      if (evalResult[i] === "is-green") continue;
      const ch = hackerCurrentGuess[i];
      if ((remainingCounts[ch] || 0) > 0) {
        evalResult[i] = "is-yellow";
        remainingCounts[ch] -= 1;
      } else if (!hackerTarget.includes(ch) && !hackerDiscarded.includes(ch)) {
        hackerDiscarded.push(ch);
      }
    }

    for (let i = 0; i < hackerTarget.length; i += 1) {
      const ch = hackerCurrentGuess[i];
      const nextState = evalResult[i];
      const prevState = hackerKeyStates[ch] || "";
      if ((HACKER_KEY_PRIORITY[nextState] || 0) > (HACKER_KEY_PRIORITY[prevState] || 0)) {
        hackerKeyStates[ch] = nextState;
      }
    }

    hackerLastEval = evalResult;

    if (guessStr === hackerTarget) {
      triggerHackerWin();
      return;
    }

    playSimonTone(210, 180, "triangle");
    triggerSoftVibrate([35, 30, 35]);
    setHackerStatus("> CLAVE INCORRECTA: REVISA LAS PISTAS E INTENTA OTRA VEZ", "is-error");
    hackerAttemptNeedsClear = true;
    renderHackerView();

    hackerClearTimer = window.setTimeout(() => {
      if (!activeHackerItem || hackerWon) return;
      prepareNextHackerAttempt();
      renderHackerBoard();
    }, 1700);
  }

  function clearClockTimer() {
    if (clockRevealTimer !== null) {
      window.clearTimeout(clockRevealTimer);
      clockRevealTimer = null;
    }
  }

  function initClockView(item) {
    clearClockTimer();
    activeClockItem = item;
    clockAligned = false;
    clockBadge.textContent = item.badge || "12 de Diciembre";
    clockPrompt.textContent =
      item.promptText || "Toca el reloj para alinear nuestra hora espejo";
    clockBtn.classList.remove("is-aligned");
    clockBtn.disabled = false;
    clockMinute.textContent = "11";
    clockMinute.classList.add("is-blinking");
    clockMinute.classList.remove("is-flipping");
    clockAlignBtn.hidden = false;
    clockCard.hidden = true;

    clockMessageBox.innerHTML = "";
    const list = Array.isArray(item.paragraphs) ? item.paragraphs : [item.message || ""];
    list.forEach((paragraphText) => {
      const p = document.createElement("p");
      p.className = "clock-paragraph";
      p.textContent = paragraphText;
      clockMessageBox.appendChild(p);
    });
  }

  function triggerClockAlign() {
    if (!activeClockItem || clockAligned) return;
    clockAligned = true;
    clockBtn.disabled = true;
    clockAlignBtn.hidden = true;
    clockMinute.classList.remove("is-blinking");
    clockMinute.classList.add("is-flipping");
    clockMinute.textContent = "12";
    clockBtn.classList.add("is-aligned");
    playSimonTone(587.33, 280, "sine");
    triggerSoftVibrate(26);

    const revealCard = () => {
      clearClockTimer();
      if (!activeClockItem || !clockAligned) return;
      clockCard.hidden = false;
      playSimonTone(659.25, 320, "triangle");
      launchCelebrationBurst(12);
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    clockRevealTimer = window.setTimeout(revealCard, reducedMotion ? 80 : 660);
  }

  function clearCatchLoop() {
    if (catchTimer !== null) {
      window.clearInterval(catchTimer);
      catchTimer = null;
    }
  }

  function ensureCatchGrid() {
    if (catchCells.length === 9) return;
    catchGrid.innerHTML = "";
    catchCells = [];
    const svgNS = "http://www.w3.org/2000/svg";
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 9; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "catch-cell";
      btn.dataset.catchIndex = String(i);
      btn.setAttribute("aria-label", `Casilla ${i + 1}`);

      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("class", "catch-star-svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("aria-hidden", "true");

      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", "M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4Z");
      svg.appendChild(path);
      btn.appendChild(svg);

      btn.addEventListener("click", () => handleCatchCellClick(i));
      fragment.appendChild(btn);
      catchCells.push(btn);
    }

    catchGrid.appendChild(fragment);
  }

  function setCatchLitCell(nextIdx) {
    catchCells.forEach((cell, idx) => {
      cell.classList.toggle("is-lit", idx === nextIdx);
    });
    catchLitIndex = nextIdx;
  }

  function spawnNextCatchStar() {
    if (!activeCatchItem || catchWon) return;
    let nextIdx = Math.floor(Math.random() * 9);
    if (nextIdx === catchLitIndex) {
      nextIdx = (nextIdx + 1 + Math.floor(Math.random() * 8)) % 9;
    }
    setCatchLitCell(nextIdx);
  }

  function startCatchLoop() {
    clearCatchLoop();
    if (!activeCatchItem || catchWon) return;
    const ms = Number(activeCatchItem.intervalMs) || 900;
    catchTimer = window.setInterval(spawnNextCatchStar, ms);
  }

  function syncCatchUI() {
    if (!activeCatchItem) return;
    const target = Number(activeCatchItem.targetScore) || 10;
    catchBadge.textContent = activeCatchItem.badge || "13 de Diciembre";
    catchScoreEl.textContent = `Estrellas atrapadas: ${catchScore} / ${target}`;
    catchGrid.hidden = catchWon;
    catchFinalCard.hidden = !catchWon;

    if (catchAdminWinBtn) {
      catchAdminWinBtn.hidden = !isAdminMode || catchWon;
    }
  }

  function triggerCatchVictory() {
    if (!activeCatchItem || catchWon) return;
    clearCatchLoop();
    catchWon = true;
    setCatchLitCell(-1);
    catchScore = Number(activeCatchItem.targetScore) || 10;
    catchFinalText.textContent = activeCatchItem.victoryMessage || "";
    syncCatchUI();
    playSimonVictoryChime();
    triggerSoftVibrate([40, 45, 65]);
    launchCelebrationBurst(14);
  }

  function handleCatchCellClick(index) {
    if (!activeCatchItem || catchWon) return;
    if (index !== catchLitIndex) return;

    const cell = catchCells[index];
    setCatchLitCell(-1);
    if (cell) {
      cell.classList.remove("is-caught");
      void cell.offsetWidth;
      cell.classList.add("is-caught");
    }

    catchScore += 1;
    playSimonTone(587.33, 140, "sine");
    triggerSoftVibrate(22);

    const target = Number(activeCatchItem.targetScore) || 10;
    if (catchScore >= target) {
      triggerCatchVictory();
    } else {
      syncCatchUI();
    }
  }

  function initCatchGame(item) {
    clearCatchLoop();
    ensureCatchGrid();
    activeCatchItem = item;
    catchScore = 0;
    catchWon = false;
    catchLitIndex = -1;
    catchFinalText.textContent = "";
    catchCells.forEach((cell) => cell.classList.remove("is-lit", "is-caught"));
    syncCatchUI();
    spawnNextCatchStar();
    startCatchLoop();
  }

  function openSurpriseModal(item) {
    activeDayNumber = item.day;
    activeHangmanItem = null;
    activeSimonItem = null;
    activeEnvelopeItem = null;
    activeConstellationItem = null;
    activeInfinityItem = null;
    activeOrnamentItem = null;
    activeHackerItem = null;
    activeClockItem = null;
    activeCatchItem = null;
    activeDiffItem = null;
    activeFlightItem = null;
    activeWheelItem = null;
    activeTreeItem = null;
    activeLanternItem = null;
    activeTakeoffItem = null;
    activeGarlandItem = null;
    activeGaboItem = null;
    activePipesItem = null;
    activeMeltItem = null;
    activeEveItem = null;
    activeXmasItem = null;
    activeRescueItem = null;
    activeInfiniteLoveItem = null;
    lanternRevealed = false;
    takeoffInProgress = false;
    takeoffArrived = false;
    gaboHugDelivered = false;
    pipesWon = false;
    meltDone = false;
    meltPointerDown = false;
    eveHasCelebrated = false;
    xmasStep = 1;
    rescueDefeated = false;
    diffFound = new Set();
    treeLitSlots = new Set();
    garlandLitSlots = new Set();
    gaboTriedGifts = new Set();
    clearSimonTimers();
    clearInfinityTimer();
    clearHackerTimers();
    clearClockTimer();
    clearCatchLoop();
    clearFlightAnim();
    clearWheelTimer();
    clearTakeoffAnim();
    clearMeltTimer();
    clearXmasTimers();
    clearRescueTimers();
    clearInfiniteLoveTimer();
    stopEveCamera();
    surpriseModalCard.classList.remove(
      "is-artwork-mode",
      "is-story-mode",
      "is-hangman-mode",
      "is-simon-mode",
      "is-envelope-mode",
      "is-constellation-mode",
      "is-infinity-mode",
      "is-ornament-mode",
      "is-hacker-mode",
      "is-woodsign-mode",
      "is-clock-mode",
      "is-catch-mode",
      "is-diff-mode",
      "is-flight-mode",
      "is-wheel-mode",
      "is-tree-mode",
      "is-lantern-mode",
      "is-takeoff-mode",
      "is-garland-mode",
      "is-gabo-mode",
      "is-pipes-mode",
      "is-melt-mode",
      "is-eve-mode",
      "is-xmas-mode",
      "is-rescue-mode",
      "is-infinite-love-mode"
    );
    standardSurpriseView.hidden = true;
    artworkSurpriseView.hidden = true;
    storySurpriseView.hidden = true;
    hangmanSurpriseView.hidden = true;
    simonSurpriseView.hidden = true;
    envelopeSurpriseView.hidden = true;
    constellationSurpriseView.hidden = true;
    infinitySurpriseView.hidden = true;
    ornamentSurpriseView.hidden = true;
    hackerSurpriseView.hidden = true;
    woodsignSurpriseView.hidden = true;
    clockSurpriseView.hidden = true;
    catchSurpriseView.hidden = true;
    if (diffSurpriseView) diffSurpriseView.hidden = true;
    if (flightSurpriseView) flightSurpriseView.hidden = true;
    if (wheelSurpriseView) wheelSurpriseView.hidden = true;
    if (treeSurpriseView) treeSurpriseView.hidden = true;
    if (lanternSurpriseView) lanternSurpriseView.hidden = true;
    if (takeoffSurpriseView) takeoffSurpriseView.hidden = true;
    if (garlandSurpriseView) garlandSurpriseView.hidden = true;
    if (gaboSurpriseView) gaboSurpriseView.hidden = true;
    if (pipesSurpriseView) pipesSurpriseView.hidden = true;
    if (meltSurpriseView) meltSurpriseView.hidden = true;
    if (eveSurpriseView) eveSurpriseView.hidden = true;
    if (xmasSurpriseView) xmasSurpriseView.hidden = true;
    if (rescueSurpriseView) rescueSurpriseView.hidden = true;
    if (infiniteLoveSurpriseView) infiniteLoveSurpriseView.hidden = true;

    if (item.viewType === "artwork") {
      surpriseModalCard.classList.add("is-artwork-mode");
      surpriseModal.setAttribute("aria-labelledby", "artwork-phrase");
      artworkSurpriseView.hidden = false;

      artworkPhrase.textContent = item.phrase || "";
      artworkImage.src = item.imageSrc || "";
      artworkImage.alt = item.imageAlt || "Dibujo especial";
      artworkDownloadBtn.href = item.imageSrc || "#";
      artworkDownloadBtn.setAttribute("download", item.downloadFilename || "dibujito.jpg");
      artworkDownloadBtn.textContent = item.downloadLabel || "descargar dibujito 💜";
    } else if (item.viewType === "story") {
      surpriseModalCard.classList.add("is-story-mode");
      surpriseModal.setAttribute("aria-labelledby", "story-song-badge");
      storySurpriseView.hidden = false;

      storyDateBadge.textContent = item.badge || `${item.day} de Diciembre`;
      storySongBadge.textContent = item.songLabel || "";
      storyImage.src = item.imageSrc || "";
      storyImage.alt = item.imageAlt || "Recuerdo especial";

      storyLetterBox.innerHTML = "";
      const list = Array.isArray(item.paragraphs) ? item.paragraphs : [item.message || ""];
      list.forEach((paragraphText) => {
        storyLetterBox.appendChild(buildStoryParagraph(paragraphText));
      });
    } else if (item.viewType === "hangman") {
      activeHangmanItem = item;
      surpriseModalCard.classList.add("is-hangman-mode");
      surpriseModal.setAttribute("aria-labelledby", "hangman-badge");
      hangmanSurpriseView.hidden = false;

      if (isHangmanSolved(item)) {
        setHangmanFeedback("¡Lo lograste, Andreita! Descubriste todo el mensajito 💜", "is-won");
      } else {
        setHangmanFeedback("Toca las letras para descubrir el mensajito secreto", null);
      }
      renderHangmanGame(item);
    } else if (item.viewType === "simon") {
      surpriseModalCard.classList.add("is-simon-mode");
      surpriseModal.setAttribute("aria-labelledby", "simon-badge");
      simonSurpriseView.hidden = false;
      initSimonGame(item);
    } else if (item.viewType === "envelope") {
      surpriseModalCard.classList.add("is-envelope-mode");
      surpriseModal.setAttribute("aria-labelledby", "envelope-prompt");
      envelopeSurpriseView.hidden = false;
      initEnvelopeView(item);
    } else if (item.viewType === "constellation") {
      surpriseModalCard.classList.add("is-constellation-mode");
      surpriseModal.setAttribute("aria-labelledby", "constellation-prompt");
      constellationSurpriseView.hidden = false;
      renderConstellationView(item);
    } else if (item.viewType === "infinity") {
      surpriseModalCard.classList.add("is-infinity-mode");
      surpriseModal.setAttribute("aria-labelledby", "infinity-prompt");
      infinitySurpriseView.hidden = false;
      initInfinityView(item);
    } else if (item.viewType === "ornament") {
      surpriseModalCard.classList.add("is-ornament-mode");
      surpriseModal.setAttribute("aria-labelledby", "ornament-prompt");
      ornamentSurpriseView.hidden = false;
      initOrnamentView(item);
    } else if (item.viewType === "hacker") {
      surpriseModalCard.classList.add("is-hacker-mode");
      surpriseModal.setAttribute("aria-labelledby", "hacker-prompt");
      hackerSurpriseView.hidden = false;
      initHackerView(item);
    } else if (item.viewType === "woodsign") {
      surpriseModalCard.classList.add("is-woodsign-mode");
      surpriseModal.setAttribute("aria-labelledby", "woodsign-badge");
      woodsignBadge.textContent = item.badge || `${item.day} de Diciembre`;
      woodsignText.textContent = item.signText || "te amo";
      woodsignSurpriseView.hidden = false;
    } else if (item.viewType === "clock") {
      surpriseModalCard.classList.add("is-clock-mode");
      surpriseModal.setAttribute("aria-labelledby", "clock-prompt");
      clockSurpriseView.hidden = false;
      initClockView(item);
    } else if (item.viewType === "starcatch") {
      surpriseModalCard.classList.add("is-catch-mode");
      surpriseModal.setAttribute("aria-labelledby", "catch-score");
      catchSurpriseView.hidden = false;
      initCatchGame(item);
    } else if (item.viewType === "differences") {
      surpriseModalCard.classList.add("is-diff-mode");
      surpriseModal.setAttribute("aria-labelledby", "diff-counter");
      diffSurpriseView.hidden = false;
      initDiffGame(item);
    } else if (item.viewType === "flight") {
      surpriseModalCard.classList.add("is-flight-mode");
      surpriseModal.setAttribute("aria-labelledby", "flight-badge");
      flightSurpriseView.hidden = false;
      initFlightView(item);
    } else if (item.viewType === "roulette") {
      surpriseModalCard.classList.add("is-wheel-mode");
      surpriseModal.setAttribute("aria-labelledby", "wheel-badge");
      wheelSurpriseView.hidden = false;
      initWheelView(item);
    } else if (item.viewType === "tree") {
      surpriseModalCard.classList.add("is-tree-mode");
      surpriseModal.setAttribute("aria-labelledby", "tree-counter");
      treeSurpriseView.hidden = false;
      initTreeView(item);
    } else if (item.viewType === "lantern") {
      surpriseModalCard.classList.add("is-lantern-mode");
      surpriseModal.setAttribute("aria-labelledby", "lantern-badge");
      lanternSurpriseView.hidden = false;
      initLanternView(item);
    } else if (item.viewType === "takeoff") {
      surpriseModalCard.classList.add("is-takeoff-mode");
      surpriseModal.setAttribute("aria-labelledby", "takeoff-badge");
      takeoffSurpriseView.hidden = false;
      initTakeoffView(item);
    } else if (item.viewType === "garland") {
      surpriseModalCard.classList.add("is-garland-mode");
      surpriseModal.setAttribute("aria-labelledby", "garland-badge");
      garlandSurpriseView.hidden = false;
      initGarlandView(item);
    } else if (item.viewType === "gaboGift") {
      surpriseModalCard.classList.add("is-gabo-mode");
      surpriseModal.setAttribute("aria-labelledby", "gabo-badge");
      gaboSurpriseView.hidden = false;
      initGaboGiftView(item);
    } else if (item.viewType === "pipes") {
      surpriseModalCard.classList.add("is-pipes-mode");
      surpriseModal.setAttribute("aria-labelledby", "pipes-badge");
      pipesSurpriseView.hidden = false;
      initPipesView(item);
    } else if (item.viewType === "meltHeart") {
      surpriseModalCard.classList.add("is-melt-mode");
      surpriseModal.setAttribute("aria-labelledby", "melt-badge");
      meltSurpriseView.hidden = false;
      initMeltHeartView(item);
    } else if (item.viewType === "eveStar") {
      surpriseModalCard.classList.add("is-eve-mode");
      surpriseModal.setAttribute("aria-labelledby", "eve-badge");
      eveSurpriseView.hidden = false;
      initEveStarView(item);
    } else if (item.viewType === "xmasGift") {
      surpriseModalCard.classList.add("is-xmas-mode");
      surpriseModal.setAttribute("aria-labelledby", "xmas-badge");
      xmasSurpriseView.hidden = false;
      initXmasGiftView(item);
    } else if (item.viewType === "rescueBoss") {
      surpriseModalCard.classList.add("is-rescue-mode");
      surpriseModal.setAttribute("aria-labelledby", "rescue-badge");
      rescueSurpriseView.hidden = false;
      initRescueBossView(item);
    } else if (item.viewType === "infiniteLove") {
      surpriseModalCard.classList.add("is-infinite-love-mode");
      surpriseModal.setAttribute("aria-labelledby", "infinitelove-text");
      infiniteLoveSurpriseView.hidden = false;
      initInfiniteLoveView(item);
    } else {
      surpriseModal.setAttribute("aria-labelledby", "modal-title");
      standardSurpriseView.hidden = false;

      modalDayBadge.textContent = `Día ${item.day} • ${item.day} de Diciembre`;
      modalCategoryBadge.textContent = item.category || "Sorpresa";
      modalTitle.textContent = item.title;
      modalMessage.textContent = item.message;
      modalCouponText.textContent = item.coupon;

      if (item.extraText) {
        modalExtraBox.hidden = false;
        modalExtraLabel.textContent = item.extraLabel || "Detalle especial";
        modalExtraText.textContent = item.extraText;
      } else {
        modalExtraBox.hidden = true;
      }

      syncCouponUI(item.day);
    }

    surpriseModal.hidden = false;
    surpriseModalCard.scrollTop = 0;
    document.body.style.overflow = "hidden";
  }

  function syncCouponUI(day) {
    const redeemedAt = state.redeemedCoupons[String(day)];
    if (redeemedAt) {
      couponStatusLabel.textContent = "Canjeado";
      couponStatusLabel.classList.add("is-redeemed");
      redeemCouponBtn.textContent = "Cupón canjeado";
      redeemCouponBtn.disabled = true;
      redeemCouponBtn.classList.add("is-redeemed");
      couponRedeemedNote.hidden = false;
      couponRedeemedNote.textContent = `Reclamado el ${formatRedeemedDate(redeemedAt)}`;
    } else {
      couponStatusLabel.textContent = "Disponible";
      couponStatusLabel.classList.remove("is-redeemed");
      redeemCouponBtn.textContent = "Canjear cupón";
      redeemCouponBtn.disabled = false;
      redeemCouponBtn.classList.remove("is-redeemed");
      couponRedeemedNote.hidden = true;
      couponRedeemedNote.textContent = "";
    }
  }

  function openLockedModal(day, dateInfo) {
    activeLockedDay = day;
    const diffMs = getUnlockTimestamp(day) - dateInfo.nowMs;

    if (dateInfo.isBeforeDecember) {
      lockedModalTitle.textContent = "Falta poquito para diciembre";
      lockedModalMessage.textContent =
        `Este regalito guarda una sorpresa especial para el ${day} de diciembre. Prometo que la espera valdrá cada segundo.`;
      lockedModalDate.textContent = `Se desbloquea el ${day} de diciembre de ${CONFIG.targetYear}`;
    } else {
      const daysLeft = day - dateInfo.maxUnlockedDay;
      const dayWord = daysLeft === 1 ? "1 día" : `${daysLeft} días`;
      lockedModalTitle.textContent = "Aún no llega este día";
      lockedModalMessage.textContent =
        `Todavía faltan ${dayWord} para abrir esta sorpresa. Cada día trae su propia magia.`;
      lockedModalDate.textContent = `Disponible a partir del ${day} de diciembre`;
    }

    lockedModalCountdown.textContent = `Abre en: ${formatRemainingTime(diffMs)}`;
    lockedModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    if (surpriseModal.hidden && lockedModal.hidden) {
      document.body.style.overflow = "";
    }
    if (modalEl === surpriseModal) {
      activeDayNumber = null;
      activeHangmanItem = null;
      activeSimonItem = null;
      activeEnvelopeItem = null;
      activeConstellationItem = null;
      activeInfinityItem = null;
      activeOrnamentItem = null;
      activeHackerItem = null;
      activeClockItem = null;
      activeCatchItem = null;
      activeDiffItem = null;
      activeFlightItem = null;
      activeWheelItem = null;
      activeTreeItem = null;
      activeLanternItem = null;
      activeTakeoffItem = null;
      activeGarlandItem = null;
      activeGaboItem = null;
      activePipesItem = null;
      activeMeltItem = null;
      activeEveItem = null;
      activeXmasItem = null;
      activeRescueItem = null;
      activeInfiniteLoveItem = null;
      envelopeIsOpen = false;
      infinityIsRotated = false;
      ornamentIsLit = false;
      hackerWon = false;
      clockAligned = false;
      catchWon = false;
      flightInProgress = false;
      flightArrived = false;
      wheelSpinning = false;
      lanternRevealed = false;
      takeoffInProgress = false;
      takeoffArrived = false;
      gaboHugDelivered = false;
      pipesWon = false;
      meltDone = false;
      meltPointerDown = false;
      eveHasCelebrated = false;
      xmasStep = 1;
      rescueDefeated = false;
      treeLitSlots = new Set();
      garlandLitSlots = new Set();
      gaboTriedGifts = new Set();
      clearSimonTimers();
      clearInfinityTimer();
      clearHackerTimers();
      clearClockTimer();
      clearCatchLoop();
      clearFlightAnim();
      clearWheelTimer();
      clearTakeoffAnim();
      clearMeltTimer();
      clearXmasTimers();
      clearRescueTimers();
      stopEveCamera();
      surpriseModalCard.classList.remove(
        "is-artwork-mode",
        "is-story-mode",
        "is-hangman-mode",
        "is-simon-mode",
        "is-envelope-mode",
        "is-constellation-mode",
        "is-infinity-mode",
        "is-ornament-mode",
        "is-hacker-mode",
        "is-woodsign-mode",
        "is-clock-mode",
        "is-catch-mode",
        "is-diff-mode",
        "is-flight-mode",
        "is-wheel-mode",
        "is-tree-mode",
        "is-lantern-mode",
        "is-takeoff-mode",
        "is-garland-mode",
        "is-gabo-mode",
        "is-pipes-mode",
        "is-melt-mode",
        "is-eve-mode",
        "is-xmas-mode",
        "is-rescue-mode",
        "is-infinite-love-mode"
      );
    }
    if (modalEl === lockedModal) {
      activeLockedDay = null;
    }
  }

  hangmanResetBtn.addEventListener("click", () => {
    if (!activeHangmanItem) return;
    state.hangmanGuessed = [];
    lastHangmanMissIndex = -1;
    saveState();
    setHangmanFeedback("Juego reiniciado. ¡Tú puedes, Andreita!", null);
    renderHangmanGame(activeHangmanItem);
  });

  hangmanDownloadBtn.addEventListener("click", () => {
    if (!activeHangmanItem || !isHangmanSolved(activeHangmanItem)) return;
    downloadFramedPhrase(activeHangmanItem.phrase || "");
  });

  if (hangmanAdminSolveBtn) {
    hangmanAdminSolveBtn.addEventListener("click", () => {
      if (!isAdminMode || !activeHangmanItem) return;
      state.hangmanGuessed = getHangmanUniqueLetters(activeHangmanItem.phrase || "");
      saveState();
      setHangmanFeedback("¡Lo lograste, Andreita! Descubriste todo el mensajito 💜", "is-won");
      renderHangmanGame(activeHangmanItem);
    });
  }

  simonPads.forEach((pad) => {
    pad.addEventListener("click", () => {
      const idx = Number(pad.getAttribute("data-simon-pad"));
      if (Number.isInteger(idx)) {
        handleSimonPadPress(idx);
      }
    });
  });

  simonStartBtn.addEventListener("click", () => {
    if (!activeSimonItem || simonStarted || simonWon) return;
    playSimonLevelSequence();
  });

  simonReplayBtn.addEventListener("click", () => {
    if (!activeSimonItem || simonIsPlaying || simonWon) return;
    playSimonLevelSequence();
  });

  simonResetBtn.addEventListener("click", () => {
    if (!activeSimonItem) return;
    initSimonGame(activeSimonItem);
  });

  if (simonAdminWinBtn) {
    simonAdminWinBtn.addEventListener("click", () => {
      if (!isAdminMode || !activeSimonItem) return;
      simonLevelIndex = getSimonLevelLengths(activeSimonItem).length - 1;
      triggerSimonVictory();
    });
  }

  envelopeSealBtn.addEventListener("click", () => {
    openEnvelopeParchment();
  });

  envelopeDownloadBtn.addEventListener("click", () => {
    if (!activeEnvelopeItem || !envelopeIsOpen) return;
    downloadEnvelopeLetter(activeEnvelopeItem);
  });

  constellationStars.forEach((starBtn) => {
    starBtn.addEventListener("click", () => {
      const idx = Number(starBtn.getAttribute("data-star-index"));
      if (Number.isInteger(idx)) {
        handleConstellationStarClick(idx);
      }
    });
  });

  constellationResetBtn.addEventListener("click", () => {
    if (!activeConstellationItem) return;
    state.constellationLit = [];
    saveState();
    renderConstellationView(activeConstellationItem);
  });

  infinityEightBtn.addEventListener("click", () => {
    triggerInfinityRotation();
  });

  ornamentBtn.addEventListener("click", () => {
    triggerOrnamentSwing();
  });

  hackerBackspaceBtn.addEventListener("click", () => {
    handleHackerBackspace();
  });

  hackerSubmitBtn.addEventListener("click", () => {
    submitHackerGuess();
  });

  if (hackerAdminWinBtn) {
    hackerAdminWinBtn.addEventListener("click", () => {
      if (!isAdminMode || !activeHackerItem) return;
      triggerHackerWin();
    });
  }

  clockBtn.addEventListener("click", () => {
    triggerClockAlign();
  });

  clockAlignBtn.addEventListener("click", () => {
    triggerClockAlign();
  });

  catchResetBtn.addEventListener("click", () => {
    if (!activeCatchItem) return;
    initCatchGame(activeCatchItem);
  });

  if (catchAdminWinBtn) {
    catchAdminWinBtn.addEventListener("click", () => {
      if (!isAdminMode || !activeCatchItem) return;
      triggerCatchVictory();
    });
  }

  // --- Day 14: Encuentra las 7 diferencias ---
  const DIFF_SPOTS = [
    { id: "moon", cx: 46, cy: 36, r: 21, label: "Diferencia en la luna" },
    { id: "star", cx: 160, cy: 40, r: 16, label: "Diferencia en la estrella del árbol" },
    { id: "scarf", cx: 78, cy: 120, r: 17, label: "Diferencia en la bufanda" },
    { id: "smoke", cx: 274, cy: 68, r: 18, label: "Diferencia en el humo de la chimenea" },
    { id: "gift", cx: 125, cy: 157, r: 17, label: "Diferencia en el regalo junto al árbol" },
    { id: "window", cx: 254, cy: 136, r: 17, label: "Diferencia en la ventana de la casita" },
    { id: "heart", cx: 174, cy: 114, r: 15, label: "Diferencia en el adorno del árbol" }
  ];

  function buildDiffSceneSVG(isModified) {
    const uid = isModified ? "bot" : "top";
    const moonMarkup = isModified
      ? `<circle cx="46" cy="36" r="15" fill="#f7d774" />
         <circle cx="53" cy="32" r="13" fill="#211238" />`
      : `<circle cx="46" cy="36" r="20" fill="#fdeaa8" opacity="0.22" />
         <circle cx="46" cy="36" r="15" fill="#f7d774" />`;

    const treeStarMarkup = isModified
      ? ""
      : `<polygon points="160,28 163.5,36 172,36.8 165.5,42.3 167.4,50.5 160,46 152.6,50.5 154.5,42.3 148,36.8 156.5,36"
           fill="#ffd966" stroke="#fff4c2" stroke-width="1" />`;

    const scarfColor = isModified ? "#e63946" : "#9d4edd";
    const scarfStripe = isModified ? "#ff8fa3" : "#d8b4fe";

    const smokeMarkup = isModified
      ? ""
      : `<circle cx="274" cy="76" r="5" fill="#e9dcf5" opacity="0.72" />
         <circle cx="279" cy="65" r="6.5" fill="#e9dcf5" opacity="0.58" />
         <circle cx="272" cy="54" r="5.5" fill="#e9dcf5" opacity="0.45" />`;

    const extraGiftMarkup = isModified
      ? ""
      : `<g>
           <rect x="115" y="148" width="20" height="18" rx="2.5" fill="#7b2cbf" stroke="#ffd966" stroke-width="1" />
           <rect x="123" y="148" width="4" height="18" fill="#ffd966" />
           <rect x="115" y="155" width="20" height="4" fill="#ffd966" />
           <path d="M125 148 C120 142, 117 146, 125 148 C133 146, 130 142, 125 148 Z" fill="#ffd966" />
         </g>`;

    const windowFill = isModified ? "#201533" : "#ffd166";
    const windowGlow = isModified
      ? ""
      : `<rect x="242" y="124" width="24" height="24" rx="3" fill="#ffd166" opacity="0.28" />`;

    const extraHeartMarkup = isModified
      ? `<path d="M174 120 C174 120, 166 114.5, 166 110 C166 107.2, 168.5 105.5, 171 105.5 C172.7 105.5, 173.6 106.5, 174 107.5 C174.4 106.5, 175.3 105.5, 177 105.5 C179.5 105.5, 182 107.2, 182 110 C182 114.5, 174 120, 174 120 Z"
           fill="#d88cff" stroke="#ffd966" stroke-width="1.2" />`
      : "";

    const hotspotsMarkup = DIFF_SPOTS.map(
      (spot) => `
        <circle class="diff-ring" data-diff-ring="${spot.id}" cx="${spot.cx}" cy="${spot.cy}" r="${spot.r}" />
        <circle class="diff-hotspot" data-diff-id="${spot.id}" cx="${spot.cx}" cy="${spot.cy}" r="${Math.max(spot.r, 20)}"
          role="button" tabindex="0" aria-label="${spot.label}" />`
    ).join("");

    return `
      <svg class="diff-svg" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="false">
        <defs>
          <linearGradient id="diff-sky-${uid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#140924" />
            <stop offset="60%" stop-color="#261342" />
            <stop offset="100%" stop-color="#3c2063" />
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#diff-sky-${uid})" />
        <circle cx="95" cy="24" r="1.4" fill="#fdeaa8" opacity="0.9" />
        <circle cx="122" cy="42" r="1.1" fill="#ffffff" opacity="0.75" />
        <circle cx="145" cy="18" r="1.5" fill="#fdeaa8" opacity="0.85" />
        <circle cx="192" cy="26" r="1.2" fill="#ffffff" opacity="0.8" />
        <circle cx="220" cy="44" r="1.5" fill="#fdeaa8" opacity="0.9" />
        <circle cx="255" cy="22" r="1.1" fill="#ffffff" opacity="0.75" />
        <circle cx="292" cy="36" r="1.6" fill="#fdeaa8" opacity="0.9" />
        <circle cx="24" cy="72" r="1.2" fill="#ffffff" opacity="0.7" />
        <circle cx="302" cy="78" r="1.3" fill="#fdeaa8" opacity="0.75" />

        ${moonMarkup}

        <path d="M0 162 Q80 152 160 160 T320 156 L320 200 L0 200 Z" fill="#f3ecfa" />
        <path d="M0 172 Q110 166 210 174 T320 170 L320 200 L0 200 Z" fill="#e5d9f2" opacity="0.65" />

        <circle cx="78" cy="150" r="16" fill="#ffffff" stroke="#d9cceb" stroke-width="1" />
        <circle cx="78" cy="127" r="12" fill="#ffffff" stroke="#d9cceb" stroke-width="1" />
        <circle cx="78" cy="107" r="9" fill="#ffffff" stroke="#d9cceb" stroke-width="1" />
        <rect x="69" y="96" width="18" height="3" rx="1.5" fill="#2d1947" />
        <rect x="72" y="86" width="12" height="11" rx="1.5" fill="#2d1947" />
        <rect x="72" y="94" width="12" height="2" fill="#f7d774" />
        <circle cx="75" cy="105" r="1.2" fill="#1e1233" />
        <circle cx="81" cy="105" r="1.2" fill="#1e1233" />
        <polygon points="78,107 85,109 78,110.5" fill="#f48c06" />
        <circle cx="78" cy="126" r="1.4" fill="#2d1947" />
        <circle cx="78" cy="133" r="1.4" fill="#2d1947" />
        <rect x="69" y="114" width="18" height="5" rx="2.5" fill="${scarfColor}" />
        <path d="M81 118 L86 131 L80 132 L77 119 Z" fill="${scarfColor}" />
        <line x1="72" y1="116.5" x2="84" y2="116.5" stroke="${scarfStripe}" stroke-width="1.2" />

        <rect x="153" y="142" width="14" height="22" rx="2" fill="#5e3a24" />
        <polygon points="160,92 122,146 198,146" fill="#1b4d3e" />
        <polygon points="160,68 130,114 190,114" fill="#23604e" />
        <polygon points="160,44 139,82 181,82" fill="#2b7560" />
        <circle cx="151" cy="72" r="3" fill="#ffd966" />
        <circle cx="168" cy="76" r="3" fill="#e63946" />
        <circle cx="145" cy="102" r="3.2" fill="#c77dff" />
        <circle cx="161" cy="96" r="3" fill="#ffd966" />
        <circle cx="141" cy="134" r="3.4" fill="#ffd966" />
        <circle cx="162" cy="128" r="3.4" fill="#e63946" />
        <circle cx="180" cy="136" r="3.2" fill="#c77dff" />
        ${treeStarMarkup}
        ${extraHeartMarkup}

        ${extraGiftMarkup}
        <g>
          <rect x="184" y="150" width="18" height="16" rx="2" fill="#c9184a" stroke="#ffd966" stroke-width="1" />
          <rect x="191" y="150" width="4" height="16" fill="#ffd966" />
          <rect x="184" y="156" width="18" height="3.5" fill="#ffd966" />
        </g>

        ${smokeMarkup}
        <rect x="268" y="83" width="12" height="22" rx="1.5" fill="#6b3e4f" />
        <rect x="224" y="112" width="62" height="48" rx="2" fill="#522e48" />
        <polygon points="218,114 255,86 292,114" fill="#e9dcf5" />
        <polygon points="222,114 255,90 288,114" fill="#3c1e38" />
        <rect x="228" y="132" width="12" height="28" rx="1.5" fill="#7f4f24" />
        <circle cx="237" cy="146" r="1.3" fill="#ffd966" />
        ${windowGlow}
        <rect x="244" y="126" width="20" height="20" rx="2" fill="${windowFill}" stroke="#e9dcf5" stroke-width="1.5" />
        <line x1="254" y1="126" x2="254" y2="146" stroke="#3c1e38" stroke-width="1.4" />
        <line x1="244" y1="136" x2="264" y2="136" stroke="#3c1e38" stroke-width="1.4" />

        ${hotspotsMarkup}
      </svg>
    `;
  }

  function updateDiffCounter() {
    if (!diffCounter || !activeDiffItem) return;
    const total = activeDiffItem.totalDifferences || DIFF_SPOTS.length;
    diffCounter.textContent = `Diferencias encontradas: ${diffFound.size} / ${total}`;
  }

  function triggerDiffVictory() {
    if (!activeDiffItem) return;
    DIFF_SPOTS.forEach((spot) => {
      diffFound.add(spot.id);
      document.querySelectorAll(`[data-diff-ring="${spot.id}"]`).forEach((ring) => {
        ring.classList.add("is-found");
      });
    });
    updateDiffCounter();
    if (diffFinalText) {
      diffFinalText.textContent = activeDiffItem.victoryMessage;
    }
    if (diffFinalCard) {
      diffFinalCard.hidden = false;
    }
    playSimonVictoryChime();
    triggerSoftVibrate([30, 40, 60]);
    launchCelebrationBurst(32);
  }

  function handleDiffHit(diffId) {
    if (!activeDiffItem || !diffId || diffFound.has(diffId)) return;
    diffFound.add(diffId);
    document.querySelectorAll(`[data-diff-ring="${diffId}"]`).forEach((ring) => {
      ring.classList.add("is-found");
    });
    updateDiffCounter();
    playSimonTone(659.25, 160, "sine");
    triggerSoftVibrate(20);

    const total = activeDiffItem.totalDifferences || DIFF_SPOTS.length;
    if (diffFound.size >= total) {
      triggerDiffVictory();
    }
  }

  function attachDiffSceneListeners(container) {
    if (!container) return;
    container.querySelectorAll(".diff-hotspot").forEach((hotspot) => {
      hotspot.addEventListener("click", () => {
        handleDiffHit(hotspot.dataset.diffId);
      });
      hotspot.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleDiffHit(hotspot.dataset.diffId);
        }
      });
    });
  }

  function initDiffGame(item) {
    activeDiffItem = item;
    diffFound = new Set();

    if (diffBadge) diffBadge.textContent = item.badge || "14 de Diciembre";
    if (diffPrompt) diffPrompt.textContent = item.promptText || "";
    if (diffFinalCard) diffFinalCard.hidden = true;
    if (diffFinalText) diffFinalText.textContent = "";
    if (diffAdminWinBtn) diffAdminWinBtn.hidden = !isAdminMode;

    if (diffSceneTop) {
      diffSceneTop.innerHTML = buildDiffSceneSVG(false);
      attachDiffSceneListeners(diffSceneTop);
    }
    if (diffSceneBottom) {
      diffSceneBottom.innerHTML = buildDiffSceneSVG(true);
      attachDiffSceneListeners(diffSceneBottom);
    }
    updateDiffCounter();
  }

  if (diffResetBtn) {
    diffResetBtn.addEventListener("click", () => {
      if (!activeDiffItem) return;
      initDiffGame(activeDiffItem);
    });
  }

  if (diffAdminWinBtn) {
    diffAdminWinBtn.addEventListener("click", () => {
      if (!isAdminMode || !activeDiffItem) return;
      triggerDiffVictory();
    });
  }

  // --- Day 15: Ruta de Vuelo a Mitad de Mes ---
  function clearFlightAnim() {
    if (flightAnimFrameId) {
      cancelAnimationFrame(flightAnimFrameId);
      flightAnimFrameId = null;
    }
  }

  function setPlaneAtLength(len, totalLen) {
    if (!flightRoutePath || !flightPlane) return;
    const pt = flightRoutePath.getPointAtLength(len);
    const nextPt = flightRoutePath.getPointAtLength(Math.min(totalLen, len + 2));
    const prevPt = flightRoutePath.getPointAtLength(Math.max(0, len - 2));
    const dx = nextPt.x - prevPt.x;
    const dy = nextPt.y - prevPt.y;
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    flightPlane.setAttribute(
      "transform",
      `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}) rotate(${angle.toFixed(2)})`
    );

    if (flightProgressPath) {
      flightProgressPath.style.opacity = len > 0 ? "1" : "0";
      flightProgressPath.style.strokeDasharray = `${totalLen}`;
      flightProgressPath.style.strokeDashoffset = `${Math.max(0, totalLen - len)}`;
    }
  }

  function initFlightView(item) {
    clearFlightAnim();
    activeFlightItem = item;
    flightInProgress = false;
    flightArrived = false;

    if (flightBadge) {
      flightBadge.textContent = item.badge || "15 de Diciembre • Punto Medio";
    }
    if (flightTakeoffBtn) {
      flightTakeoffBtn.disabled = false;
      flightTakeoffBtn.textContent = item.buttonText || "Despegar hacia la mitad de mes";
    }
    if (flightResetBtn) flightResetBtn.hidden = true;
    if (flightFinalCard) flightFinalCard.hidden = true;
    if (flightFinalText) flightFinalText.textContent = "";
    if (flightMidHalo) flightMidHalo.classList.remove("is-arrived");

    if (flightRoutePath) {
      const totalLen = flightRoutePath.getTotalLength();
      setPlaneAtLength(0, totalLen);
    }
  }

  function startFlightAnimation() {
    if (!activeFlightItem || flightInProgress || flightArrived || !flightRoutePath) return;
    flightInProgress = true;
    if (flightTakeoffBtn) flightTakeoffBtn.disabled = true;

    playSimonTone(523.25, 160, "sine");
    triggerSoftVibrate(20);

    const totalLen = flightRoutePath.getTotalLength();
    const targetLen = totalLen * 0.5;
    const duration = 1650;
    const startTime = performance.now();

    function step(now) {
      const raw = Math.min(1, (now - startTime) / duration);
      const eased =
        raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      setPlaneAtLength(targetLen * eased, totalLen);

      if (raw < 1) {
        flightAnimFrameId = requestAnimationFrame(step);
      } else {
        flightAnimFrameId = null;
        flightInProgress = false;
        flightArrived = true;
        setPlaneAtLength(targetLen, totalLen);
        if (flightMidHalo) flightMidHalo.classList.add("is-arrived");
        if (flightFinalText) flightFinalText.textContent = activeFlightItem.victoryMessage;
        if (flightFinalCard) flightFinalCard.hidden = false;
        if (flightResetBtn) flightResetBtn.hidden = false;
        playSimonVictoryChime();
        triggerSoftVibrate([30, 40, 60]);
        launchCelebrationBurst(30);
      }
    }

    flightAnimFrameId = requestAnimationFrame(step);
  }

  if (flightTakeoffBtn) {
    flightTakeoffBtn.addEventListener("click", startFlightAnimation);
  }

  if (flightResetBtn) {
    flightResetBtn.addEventListener("click", () => {
      if (!activeFlightItem) return;
      initFlightView(activeFlightItem);
    });
  }

  // --- Day 16: Ruleta de Premios ---
  const WHEEL_STORAGE_KEY = "adviento_day16_roulette_v1";

  function clearWheelTimer() {
    if (wheelSpinTimer) {
      clearTimeout(wheelSpinTimer);
      wheelSpinTimer = null;
    }
    if (wheelTickTimer) {
      clearTimeout(wheelTickTimer);
      wheelTickTimer = null;
    }
  }

  function playWheelTick() {
    try {
      const ctx = getSimonAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;

      osc.type = "triangle";
      osc.frequency.setValueAtTime(920, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.025);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.1, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.032);
    } catch {
      // Silencioso si el navegador bloquea audio
    }
  }

  function startWheelTickSound(durationMs) {
    const startTime = performance.now();
    function scheduleNext() {
      const elapsed = performance.now() - startTime;
      if (!wheelSpinning || elapsed >= durationMs - 80) {
        wheelTickTimer = null;
        return;
      }
      playWheelTick();
      const progress = Math.min(1, elapsed / durationMs);
      const delay = 48 + Math.pow(progress, 2.2) * 235;
      wheelTickTimer = setTimeout(scheduleNext, delay);
    }
    scheduleNext();
  }

  function loadWheelResult() {
    try {
      const raw = localStorage.getItem(WHEEL_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const prizes = Array.isArray(parsed.prizes)
        ? parsed.prizes
        : parsed.prize
          ? [parsed.prize]
          : [];
      return { prizes, angle: typeof parsed.angle === "number" ? parsed.angle : 0 };
    } catch {
      return null;
    }
  }

  function saveWheelResult(result) {
    try {
      localStorage.setItem(WHEEL_STORAGE_KEY, JSON.stringify(result));
    } catch {
      // Ignore storage quota errors
    }
  }

  function setWheelAngleInstant(deg) {
    if (!wheelDisc) return;
    wheelDisc.classList.add("is-instant");
    wheelDisc.style.transform = `rotate(${deg}deg)`;
    void wheelDisc.offsetWidth;
    wheelDisc.classList.remove("is-instant");
  }

  function renderWheelResultCard(item, prizes) {
    if (!wheelFinalCard || !wheelPrizeTitle || !wheelFinalText) return;
    const latestPrize = prizes[prizes.length - 1];
    wheelPrizeTitle.textContent = `Premio ganado: ${latestPrize}`;
    wheelFinalText.textContent = item.victoryMessage || "";

    if (wheelAccumulated) {
      const counts = new Map();
      prizes.forEach((p) => counts.set(p, (counts.get(p) || 0) + 1));
      const chipsHtml = Array.from(counts.entries())
        .map(([name, qty]) => `<span class="wheel-prize-chip">${qty > 1 ? `${name} ×${qty}` : name}</span>`)
        .join("");
      wheelAccumulated.innerHTML = `
        <span class="wheel-accumulated-title">Premios acumulados (${prizes.length})</span>
        <div class="wheel-accumulated-list">${chipsHtml}</div>
      `;
      wheelAccumulated.hidden = false;
    }

    wheelFinalCard.hidden = false;
  }

  function initWheelView(item) {
    clearWheelTimer();
    activeWheelItem = item;
    wheelSpinning = false;

    if (wheelBadge) {
      wheelBadge.textContent = item.badge || "16 de Diciembre • Ruleta de Mitad de Semana";
    }
    if (wheelPrompt) {
      wheelPrompt.textContent = item.promptText || "";
    }
    if (wheelLabels && Array.isArray(item.options)) {
      wheelLabels.innerHTML = item.options
        .map(
          (opt, idx) =>
            `<span class="wheel-slice-label" style="--slice-angle: ${idx * 60 + 30}deg;">${opt}</span>`
        )
        .join("");
    }
    if (wheelAdminResetBtn) {
      wheelAdminResetBtn.hidden = !isAdminMode;
    }

    const saved = loadWheelResult();
    if (saved && saved.prizes.length > 0) {
      wheelCurrentAngle = saved.angle || 0;
      setWheelAngleInstant(wheelCurrentAngle);
      if (wheelSpinBtn) {
        wheelSpinBtn.disabled = false;
        wheelSpinBtn.textContent = "Girar de nuevo";
      }
      renderWheelResultCard(item, saved.prizes);
    } else {
      wheelCurrentAngle = 0;
      setWheelAngleInstant(0);
      if (wheelSpinBtn) {
        wheelSpinBtn.disabled = false;
        wheelSpinBtn.textContent = "Girar ruleta";
      }
      if (wheelAccumulated) {
        wheelAccumulated.innerHTML = "";
        wheelAccumulated.hidden = true;
      }
      if (wheelFinalCard) wheelFinalCard.hidden = true;
    }
  }

  function spinWheel() {
    if (!activeWheelItem || wheelSpinning || !wheelDisc) return;
    const options = activeWheelItem.options || [];
    if (!options.length) return;

    wheelSpinning = true;
    if (wheelSpinBtn) {
      wheelSpinBtn.disabled = true;
      wheelSpinBtn.textContent = "Girando...";
    }

    const chosenIndex = Math.floor(Math.random() * options.length);
    const jitter = (Math.random() - 0.5) * 22;
    const targetMod = (360 - (chosenIndex * 60 + 30 + jitter) + 360) % 360;
    const currentMod = ((wheelCurrentAngle % 360) + 360) % 360;
    const forwardDelta = (targetMod - currentMod + 360) % 360;
    const nextAngle = wheelCurrentAngle + 5 * 360 + forwardDelta;
    wheelCurrentAngle = nextAngle;

    triggerSoftVibrate(20);
    wheelDisc.style.transform = `rotate(${nextAngle}deg)`;
    startWheelTickSound(3000);

    wheelSpinTimer = setTimeout(() => {
      clearWheelTimer();
      wheelSpinning = false;
      const prize = options[chosenIndex];
      const existing = loadWheelResult();
      const prizes = existing ? [...existing.prizes, prize] : [prize];
      saveWheelResult({ prizes, angle: nextAngle });
      if (wheelSpinBtn) {
        wheelSpinBtn.disabled = false;
        wheelSpinBtn.textContent = "Girar de nuevo";
      }
      renderWheelResultCard(activeWheelItem, prizes);
      playSimonVictoryChime();
      triggerSoftVibrate([30, 40, 60]);
      launchCelebrationBurst(32);
    }, 3050);
  }

  if (wheelSpinBtn) {
    wheelSpinBtn.addEventListener("click", spinWheel);
  }

  if (wheelAdminResetBtn) {
    wheelAdminResetBtn.addEventListener("click", () => {
      if (!isAdminMode || !activeWheelItem) return;
      try {
        localStorage.removeItem(WHEEL_STORAGE_KEY);
      } catch {
        // Ignore
      }
      initWheelView(activeWheelItem);
    });
  }

  // --- Day 17: Árbol de 7 Días ---
  function updateTreeCounter() {
    if (!treeCounter || !activeTreeItem) return;
    const total = activeTreeItem.totalOrnaments || treeOrnaments.length;
    treeCounter.textContent = `Esferas encendidas: ${treeLitSlots.size} / ${total}`;
  }

  function triggerTreeVictory() {
    if (!activeTreeItem) return;
    treeOrnaments.forEach((orb, idx) => {
      const slot = orb.dataset.treeSlot;
      if (!treeLitSlots.has(slot)) {
        treeLitSlots.add(slot);
        orb.classList.add(idx % 2 === 0 ? "is-lit-gold" : "is-lit-lavender");
      }
    });
    updateTreeCounter();
    if (treeTopStar) treeTopStar.classList.add("is-lit");
    if (treeStarHalo) treeStarHalo.classList.add("is-lit");
    if (treeFinalText) treeFinalText.textContent = activeTreeItem.victoryMessage || "";
    if (treeFinalCard) treeFinalCard.hidden = false;
    playSimonVictoryChime();
    triggerSoftVibrate([30, 40, 60]);
    launchCelebrationBurst(32);
  }

  function handleTreeOrnamentTap(orb) {
    if (!activeTreeItem || !orb) return;
    const slot = orb.dataset.treeSlot;
    if (!slot || treeLitSlots.has(slot)) return;

    const litOrder = treeLitSlots.size;
    treeLitSlots.add(slot);
    orb.classList.add(litOrder % 2 === 0 ? "is-lit-gold" : "is-lit-lavender");
    updateTreeCounter();
    playSimonTone(litOrder % 2 === 0 ? 659.25 : 587.33, 150, "sine");
    triggerSoftVibrate(18);

    const total = activeTreeItem.totalOrnaments || treeOrnaments.length;
    if (treeLitSlots.size >= total) {
      triggerTreeVictory();
    }
  }

  function initTreeView(item) {
    activeTreeItem = item;
    treeLitSlots = new Set();

    if (treeBadge) {
      treeBadge.textContent = item.badge || "17 de Diciembre - A 7 días de Navidad";
    }
    if (treePrompt) {
      treePrompt.textContent = item.promptText || "";
    }
    if (treeTopStar) treeTopStar.classList.remove("is-lit");
    if (treeStarHalo) treeStarHalo.classList.remove("is-lit");
    if (treeFinalCard) treeFinalCard.hidden = true;
    if (treeFinalText) treeFinalText.textContent = "";
    if (treeAdminWinBtn) treeAdminWinBtn.hidden = !isAdminMode;

    treeOrnaments.forEach((orb) => {
      orb.classList.remove("is-lit-gold", "is-lit-lavender");
    });
    updateTreeCounter();
  }

  treeOrnaments.forEach((orb) => {
    orb.addEventListener("click", () => handleTreeOrnamentTap(orb));
    orb.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleTreeOrnamentTap(orb);
      }
    });
  });

  if (treeResetBtn) {
    treeResetBtn.addEventListener("click", () => {
      if (!activeTreeItem) return;
      initTreeView(activeTreeItem);
    });
  }

  if (treeAdminWinBtn) {
    treeAdminWinBtn.addEventListener("click", () => {
      if (!isAdminMode || !activeTreeItem) return;
      triggerTreeVictory();
    });
  }

  // --- Day 18: Linterna Mágica ---
  function updateLanternPosition(clientX, clientY) {
    if (!lanternBox || lanternRevealed) return;
    const rect = lanternBox.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
    lanternBox.style.setProperty("--x", `${x.toFixed(1)}px`);
    lanternBox.style.setProperty("--y", `${y.toFixed(1)}px`);
  }

  function revealAllLantern() {
    if (!activeLanternItem || lanternRevealed) return;
    lanternRevealed = true;
    if (lanternMask) lanternMask.classList.add("is-revealed");
    if (lanternRevealBtn) lanternRevealBtn.hidden = true;
    if (lanternResetBtn) lanternResetBtn.hidden = false;
    if (lanternFinalText) lanternFinalText.textContent = activeLanternItem.victoryMessage || "";
    if (lanternFinalCard) lanternFinalCard.hidden = false;
    playSimonVictoryChime();
    triggerSoftVibrate([30, 40, 60]);
    launchCelebrationBurst(28);
  }

  function initLanternView(item) {
    activeLanternItem = item;
    lanternRevealed = false;

    if (lanternBadge) lanternBadge.textContent = item.badge || "18 de Diciembre";
    if (lanternPrompt) lanternPrompt.textContent = item.promptText || "";
    if (lanternHiddenText) lanternHiddenText.textContent = item.victoryMessage || "";
    if (lanternBox) {
      lanternBox.style.setProperty("--x", "22%");
      lanternBox.style.setProperty("--y", "50%");
    }
    if (lanternMask) lanternMask.classList.remove("is-revealed");
    if (lanternRevealBtn) lanternRevealBtn.hidden = false;
    if (lanternResetBtn) lanternResetBtn.hidden = true;
    if (lanternFinalCard) lanternFinalCard.hidden = true;
    if (lanternFinalText) lanternFinalText.textContent = "";
  }

  if (lanternBox) {
    lanternBox.addEventListener("pointerdown", (event) => {
      updateLanternPosition(event.clientX, event.clientY);
    });
    lanternBox.addEventListener("pointermove", (event) => {
      updateLanternPosition(event.clientX, event.clientY);
    });
    lanternBox.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches && event.touches[0]) {
          updateLanternPosition(event.touches[0].clientX, event.touches[0].clientY);
        }
      },
      { passive: true }
    );
    lanternBox.addEventListener(
      "touchmove",
      (event) => {
        if (event.touches && event.touches[0]) {
          updateLanternPosition(event.touches[0].clientX, event.touches[0].clientY);
        }
      },
      { passive: true }
    );
  }

  if (lanternRevealBtn) {
    lanternRevealBtn.addEventListener("click", revealAllLantern);
  }

  if (lanternResetBtn) {
    lanternResetBtn.addEventListener("click", () => {
      if (!activeLanternItem) return;
      initLanternView(activeLanternItem);
    });
  }

  // --- Day 19: Despegue Seguro ---
  function clearTakeoffAnim() {
    if (takeoffAnimFrameId) {
      cancelAnimationFrame(takeoffAnimFrameId);
      takeoffAnimFrameId = null;
    }
  }

  function setTakeoffPlaneAtLength(len, totalLen) {
    if (!takeoffRoutePath || !takeoffPlane) return;
    const pt = takeoffRoutePath.getPointAtLength(len);
    const nextPt = takeoffRoutePath.getPointAtLength(Math.min(totalLen, len + 2));
    const prevPt = takeoffRoutePath.getPointAtLength(Math.max(0, len - 2));
    const angle = (Math.atan2(nextPt.y - prevPt.y, nextPt.x - prevPt.x) * 180) / Math.PI;
    takeoffPlane.setAttribute(
      "transform",
      `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}) rotate(${angle.toFixed(2)})`
    );

    if (takeoffProgressPath) {
      takeoffProgressPath.style.opacity = len > 0 ? "1" : "0";
      takeoffProgressPath.style.strokeDasharray = `${totalLen}`;
      takeoffProgressPath.style.strokeDashoffset = `${Math.max(0, totalLen - len)}`;
    }
  }

  function initTakeoffView(item) {
    clearTakeoffAnim();
    activeTakeoffItem = item;
    takeoffInProgress = false;
    takeoffArrived = false;

    if (takeoffBadge) {
      takeoffBadge.textContent = item.badge || "19 de Diciembre • Buen Viaje";
    }
    if (takeoffBtn) {
      takeoffBtn.disabled = false;
      takeoffBtn.textContent = item.buttonText || "Despegar";
    }
    if (takeoffResetBtn) takeoffResetBtn.hidden = true;
    if (takeoffFinalCard) takeoffFinalCard.hidden = true;
    if (takeoffFinalText) takeoffFinalText.textContent = "";
    if (takeoffUsaHalo) takeoffUsaHalo.classList.remove("is-arrived");

    if (takeoffRoutePath) {
      const totalLen = takeoffRoutePath.getTotalLength();
      setTakeoffPlaneAtLength(0, totalLen);
    }
  }

  function startTakeoffAnimation() {
    if (!activeTakeoffItem || takeoffInProgress || takeoffArrived || !takeoffRoutePath) return;
    takeoffInProgress = true;
    if (takeoffBtn) takeoffBtn.disabled = true;

    playSimonTone(523.25, 160, "sine");
    triggerSoftVibrate(20);

    const totalLen = takeoffRoutePath.getTotalLength();
    const duration = 1800;
    const startTime = performance.now();

    function step(now) {
      const raw = Math.min(1, (now - startTime) / duration);
      const eased =
        raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      setTakeoffPlaneAtLength(totalLen * eased, totalLen);

      if (raw < 1) {
        takeoffAnimFrameId = requestAnimationFrame(step);
      } else {
        takeoffAnimFrameId = null;
        takeoffInProgress = false;
        takeoffArrived = true;
        setTakeoffPlaneAtLength(totalLen, totalLen);
        if (takeoffUsaHalo) takeoffUsaHalo.classList.add("is-arrived");
        if (takeoffFinalText) takeoffFinalText.textContent = activeTakeoffItem.victoryMessage || "";
        if (takeoffFinalCard) takeoffFinalCard.hidden = false;
        if (takeoffResetBtn) takeoffResetBtn.hidden = false;
        playSimonVictoryChime();
        triggerSoftVibrate([30, 40, 60]);
        launchCelebrationBurst(32);
      }
    }

    takeoffAnimFrameId = requestAnimationFrame(step);
  }

  if (takeoffBtn) {
    takeoffBtn.addEventListener("click", startTakeoffAnimation);
  }

  if (takeoffResetBtn) {
    takeoffResetBtn.addEventListener("click", () => {
      if (!activeTakeoffItem) return;
      initTakeoffView(activeTakeoffItem);
    });
  }

  // --- Day 20: Guirnalda de 5 Luces ---
  const GARLAND_TONES = [523.25, 587.33, 659.25, 783.99, 880.0];

  function triggerGarlandVictory() {
    if (!activeGarlandItem) return;
    garlandBulbs.forEach((bulb) => {
      const slot = bulb.dataset.garlandSlot;
      garlandLitSlots.add(slot);
      bulb.classList.add("is-lit");
    });
    if (garlandFinalText) garlandFinalText.textContent = activeGarlandItem.victoryMessage || "";
    if (garlandFinalCard) garlandFinalCard.hidden = false;
    playSimonVictoryChime();
    triggerSoftVibrate([30, 40, 60]);
    launchCelebrationBurst(30);
  }

  function handleGarlandBulbTap(bulb) {
    if (!activeGarlandItem || !bulb) return;
    const slot = bulb.dataset.garlandSlot;
    if (!slot || garlandLitSlots.has(slot)) return;

    const order = garlandLitSlots.size;
    garlandLitSlots.add(slot);
    bulb.classList.add("is-lit");
    playSimonTone(GARLAND_TONES[order % GARLAND_TONES.length], 160, "sine");
    triggerSoftVibrate(18);

    const total = activeGarlandItem.totalBulbs || garlandBulbs.length;
    if (garlandLitSlots.size >= total) {
      triggerGarlandVictory();
    }
  }

  function initGarlandView(item) {
    activeGarlandItem = item;
    garlandLitSlots = new Set();

    if (garlandBadge) garlandBadge.textContent = item.badge || "20 de Diciembre";
    if (garlandPrompt) garlandPrompt.textContent = item.promptText || "";
    if (garlandFinalCard) garlandFinalCard.hidden = true;
    if (garlandFinalText) garlandFinalText.textContent = "";
    if (garlandAdminWinBtn) garlandAdminWinBtn.hidden = !isAdminMode;

    garlandBulbs.forEach((bulb) => {
      bulb.classList.remove("is-lit");
    });
  }

  garlandBulbs.forEach((bulb) => {
    bulb.addEventListener("click", () => handleGarlandBulbTap(bulb));
    bulb.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleGarlandBulbTap(bulb);
      }
    });
  });

  if (garlandResetBtn) {
    garlandResetBtn.addEventListener("click", () => {
      if (!activeGarlandItem) return;
      initGarlandView(activeGarlandItem);
    });
  }

  if (garlandAdminWinBtn) {
    garlandAdminWinBtn.addEventListener("click", () => {
      if (!isAdminMode || !activeGarlandItem) return;
      triggerGarlandVictory();
    });
  }

  // --- Day 21: El Regalo Perfecto para Gabo - 4 Meses ---
  const GABO_EXPRESSIONS = {
    "😊": { img: "img/Imagen%201.webp", pos: "0% 0%", size: "300% 200%", label: "Feliz" },
    "😒": { img: "img/Imagen%201.webp", pos: "50% 0%", size: "300% 200%", label: "Molesto leve" },
    "😔": { img: "img/Imagen%201.webp", pos: "100% 0%", size: "300% 200%", label: "Triste" },
    "😂": { img: "img/Imagen%201.webp", pos: "0% 100%", size: "300% 200%", label: "Risa" },
    "❤️": { img: "img/Imagen%201.webp", pos: "50% 100%", size: "300% 200%", label: "Amor tierno" },
    "😳": { img: "img/Imagen%201.webp", pos: "100% 100%", size: "300% 200%", label: "Sonrojado" },
    "🤓": { img: "img/Imagen%202.webp", pos: "0% 0%", size: "300% 200%", label: "Nerd" },
    "😾": { img: "img/Imagen%202.webp", pos: "50% 0%", size: "300% 200%", label: "Gato molesto" },
    "😞": { img: "img/Imagen%202.webp", pos: "100% 0%", size: "300% 200%", label: "Decepcionado" },
    "😭": { img: "img/Imagen%202.webp", pos: "0% 100%", size: "300% 200%", label: "Llorando" },
    "🥰": { img: "img/Imagen%202.webp", pos: "50% 100%", size: "300% 200%", label: "Enamorado" },
    "🥹": { img: "img/Imagen%202.webp", pos: "100% 100%", size: "300% 200%", label: "Conmovido" },
    "🫂": { img: "img/Imagen%203.webp", pos: "center", size: "cover", label: "Abrazo final", isHug: true }
  };

  function setGaboExpression(faceKey, animate) {
    if (!gaboPortrait) return;
    const expr = GABO_EXPRESSIONS[faceKey] || GABO_EXPRESSIONS["😊"];
    gaboPortrait.style.backgroundImage = `url("${expr.img}")`;
    gaboPortrait.style.backgroundSize = expr.size;
    gaboPortrait.style.backgroundPosition = expr.pos;
    gaboPortrait.setAttribute("aria-label", `Retrato de Gabo: ${expr.label}`);

    if (gaboPortraitFrame) {
      gaboPortraitFrame.classList.toggle("is-hug-glow", Boolean(expr.isHug));
    }

    if (animate) {
      gaboPortrait.classList.remove("is-pop");
      void gaboPortrait.offsetWidth;
      gaboPortrait.classList.add("is-pop");
    }
  }

  function handleGaboGiftSelect(gift, btnEl) {
    if (!activeGaboItem || !gift) return;
    const wasNew = !gaboTriedGifts.has(gift.id);
    gaboTriedGifts.add(gift.id);
    if (btnEl) btnEl.classList.add("is-given");

    setGaboExpression(gift.face, true);
    if (gaboDialogue) gaboDialogue.textContent = gift.dialogue || "";

    playSimonTone(587.33, 120, "sine");
    triggerSoftVibrate(15);

    const threshold = activeGaboItem.unlockThreshold || 3;
    if (wasNew && gaboTriedGifts.size >= threshold && gaboHugBtn && gaboHugBtn.hidden) {
      gaboHugBtn.hidden = false;
      playSimonTone(783.99, 180, "triangle");
    }
  }

  function handleGaboHugSelect() {
    if (!activeGaboItem) return;
    const firstTime = !gaboHugDelivered;
    gaboHugDelivered = true;

    setGaboExpression("🫂", true);
    if (gaboStatus) {
      gaboStatus.textContent = activeGaboItem.statusFound || "¡Encontraste el regalo ideal! ✨";
      gaboStatus.classList.add("is-found");
    }
    if (gaboDialogue) {
      gaboDialogue.textContent =
        activeGaboItem.hugDialogue ||
        "No hay nada en el mundo que quiera más que un abrazo tuyo, mi Andreita";
    }
    if (gaboFinalText) gaboFinalText.textContent = activeGaboItem.finalMessage || "";
    if (gaboWhatsappBtn) {
      gaboWhatsappBtn.textContent = activeGaboItem.whatsappButtonText || "Una última cosa";
      if (activeGaboItem.whatsappUrl) {
        gaboWhatsappBtn.href = activeGaboItem.whatsappUrl;
      }
    }
    if (gaboFinalCard) gaboFinalCard.hidden = false;

    if (firstTime) {
      playSimonVictoryChime();
      triggerSoftVibrate([30, 40, 60]);
      launchCelebrationBurst(32);
    } else {
      playSimonTone(659.25, 160, "sine");
      triggerSoftVibrate(18);
    }
  }

  function initGaboGiftView(item) {
    activeGaboItem = item;
    gaboTriedGifts = new Set();
    gaboHugDelivered = false;

    if (gaboBadge) gaboBadge.textContent = item.badge || "21 de Diciembre • 4 Meses";
    if (gaboStatus) {
      gaboStatus.textContent = item.statusInitial || "Aún no encuentras el regalo ideal...";
      gaboStatus.classList.remove("is-found");
    }
    if (gaboDialogue) {
      gaboDialogue.textContent =
        item.initialDialogue ||
        "A ver qué me vas a regalar hoy por nuestros cuatro meses, mi niña...";
    }
    if (gaboHugBtn) {
      gaboHugBtn.textContent = item.hugButtonText || "🫂 Darle un abrazo a Gabo";
      gaboHugBtn.hidden = true;
    }
    if (gaboFinalCard) gaboFinalCard.hidden = true;
    if (gaboFinalText) gaboFinalText.textContent = "";

    setGaboExpression("😊", false);

    if (gaboGiftsGrid) {
      gaboGiftsGrid.innerHTML = "";
      const gifts = Array.isArray(item.gifts) ? item.gifts : [];
      gifts.forEach((gift) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "gabo-gift-btn";
        btn.dataset.giftId = gift.id;

        const emojiSpan = document.createElement("span");
        emojiSpan.className = "gabo-gift-emoji";
        emojiSpan.setAttribute("aria-hidden", "true");
        emojiSpan.textContent = gift.emoji;

        const nameSpan = document.createElement("span");
        nameSpan.className = "gabo-gift-name";
        nameSpan.textContent = gift.name;

        btn.append(emojiSpan, nameSpan);
        btn.addEventListener("click", () => handleGaboGiftSelect(gift, btn));
        gaboGiftsGrid.appendChild(btn);
      });
    }
  }

  if (gaboHugBtn) {
    gaboHugBtn.addEventListener("click", handleGaboHugSelect);
  }

  // --- Day 22: Conecta la Luz (5x5, 10x10, 20x20) ---
  const PIPES_BEST_KEY = "adviento_day22_pipes_best_v1";
  const PIPE_N = 1;
  const PIPE_E = 2;
  const PIPE_S = 4;
  const PIPE_W = 8;
  const PIPE_DIRS = [
    { dr: -1, dc: 0, bit: PIPE_N, opp: PIPE_S },
    { dr: 0, dc: 1, bit: PIPE_E, opp: PIPE_W },
    { dr: 1, dc: 0, bit: PIPE_S, opp: PIPE_N },
    { dr: 0, dc: -1, bit: PIPE_W, opp: PIPE_E }
  ];
  const PIPE_BASE_MASKS = {
    I: PIPE_N | PIPE_S,
    L: PIPE_N | PIPE_E,
    T: PIPE_N | PIPE_E | PIPE_W,
    "+": PIPE_N | PIPE_E | PIPE_S | PIPE_W
  };
  const PIPE_SVG_PATHS = {
    I: `<path class="pipe-path" d="M 50 0 L 50 100" />`,
    L: `<path class="pipe-path" d="M 50 0 L 50 50 L 100 50" />`,
    T: `<path class="pipe-path" d="M 0 50 L 100 50 M 50 0 L 50 50" />`,
    "+": `<path class="pipe-path" d="M 50 0 L 50 100 M 0 50 L 100 50" />`
  };

  function rotatePipeMask(mask, rotationDeg) {
    const steps = (((rotationDeg / 90) % 4) + 4) % 4;
    let m = mask;
    for (let i = 0; i < steps; i++) {
      m = ((m << 1) & 15) | (m & 8 ? 1 : 0);
    }
    return m;
  }

  function getCellPorts(cell) {
    return rotatePipeMask(PIPE_BASE_MASKS[cell.type], cell.rotation);
  }

  function pieceFromMask(mask) {
    const map = {
      5: { type: "I", rot: 0 },
      10: { type: "I", rot: 90 },
      3: { type: "L", rot: 0 },
      6: { type: "L", rot: 90 },
      12: { type: "L", rot: 180 },
      9: { type: "L", rot: 270 },
      11: { type: "T", rot: 0 },
      7: { type: "T", rot: 90 },
      14: { type: "T", rot: 180 },
      13: { type: "T", rot: 270 },
      15: { type: "+", rot: 0 }
    };
    return map[mask] || { type: "L", rot: 0 };
  }

  function popcount4(mask) {
    return ((mask & 1) ? 1 : 0) + ((mask & 2) ? 1 : 0) + ((mask & 4) ? 1 : 0) + ((mask & 8) ? 1 : 0);
  }

  function getPipeSparkleCoords(size) {
    if (size === 5) return [[0, 4], [2, 2], [4, 0]];
    if (size === 20) return [[3, 16], [10, 9], [16, 3]];
    return [[1, 8], [5, 4], [8, 2]];
  }

  function loadPipesBestRecords() {
    try {
      const raw = localStorage.getItem(PIPES_BEST_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function savePipesBestRecord(size, moves) {
    const records = loadPipesBestRecords();
    const key = String(size);
    if (moves > 0 && (!records[key] || moves < records[key])) {
      records[key] = moves;
      try {
        localStorage.setItem(PIPES_BEST_KEY, JSON.stringify(records));
      } catch {
        // Ignore storage errors
      }
    }
    return records[key];
  }

  function updatePipesBestBadge() {
    if (!pipesBestEl) return;
    const records = loadPipesBestRecords();
    const best = records[String(pipesSize)];
    if (typeof best === "number") {
      pipesBestEl.textContent = `Récord ${pipesSize}×${pipesSize}: ${best}`;
      pipesBestEl.hidden = false;
    } else {
      pipesBestEl.hidden = true;
    }
  }

  function generateSolvablePipesBoard(size) {
    const total = size * size;
    const sparkles = getPipeSparkleCoords(size);
    const targets = [
      ...sparkles.map(([r, c]) => r * size + c),
      (size - 1) * size + (size - 1)
    ];
    const desiredMin = size === 5 ? 12 : size === 20 ? 90 : 35;
    const desiredMax = size === 5 ? 19 : size === 20 ? 155 : 50;
    const maxPlus = size === 5 ? 2 : size === 20 ? 12 : 6;

    let bestCandidate = null;
    let bestScore = Infinity;

    for (let attempt = 0; attempt < 8; attempt++) {
      const visited = new Uint8Array(total);
      const parent = new Int32Array(total).fill(-1);
      const parentDirBit = new Uint8Array(total);
      const parentOppBit = new Uint8Array(total);

      const stack = [{ idx: 0, lastDir: -1 }];
      visited[0] = 1;

      while (stack.length > 0) {
        const top = stack[stack.length - 1];
        const r = Math.floor(top.idx / size);
        const c = top.idx % size;
        const candidates = [];

        for (let d = 0; d < 4; d++) {
          const dir = PIPE_DIRS[d];
          const nr = r + dir.dr;
          const nc = c + dir.dc;
          if (nr >= 0 && nr < size && nc >= 0 && nc < size) {
            const nIdx = nr * size + nc;
            if (!visited[nIdx]) {
              candidates.push({ nIdx, d, dir });
            }
          }
        }

        if (candidates.length === 0) {
          stack.pop();
          continue;
        }

        // Prefer turning to make winding L-rich paths
        let chosen;
        const turns = candidates.filter((cand) => cand.d !== top.lastDir);
        if (turns.length > 0 && Math.random() < 0.72) {
          chosen = turns[Math.floor(Math.random() * turns.length)];
        } else {
          chosen = candidates[Math.floor(Math.random() * candidates.length)];
        }

        visited[chosen.nIdx] = 1;
        parent[chosen.nIdx] = top.idx;
        parentDirBit[chosen.nIdx] = chosen.dir.bit;
        parentOppBit[chosen.nIdx] = chosen.dir.opp;
        stack.push({ idx: chosen.nIdx, lastDir: chosen.d });
      }

      const requiredMask = new Uint8Array(total);
      const inSolution = new Uint8Array(total);
      inSolution[0] = 1;

      targets.forEach((tIdx) => {
        let curr = tIdx;
        while (curr !== 0 && curr !== -1) {
          inSolution[curr] = 1;
          const p = parent[curr];
          if (p !== -1) {
            requiredMask[p] |= parentDirBit[curr];
            requiredMask[curr] |= parentOppBit[curr];
            inSolution[p] = 1;
          }
          curr = p;
        }
      });

      let solCount = 0;
      let plusInSol = 0;
      for (let i = 0; i < total; i++) {
        if (inSolution[i]) {
          solCount++;
          if (popcount4(requiredMask[i]) === 4) plusInSol++;
        }
      }

      const distToRange =
        solCount < desiredMin
          ? desiredMin - solCount
          : solCount > desiredMax
            ? solCount - desiredMax
            : 0;
      const score = distToRange * 3 + plusInSol * 8;
      if (score < bestScore) {
        bestScore = score;
        bestCandidate = { requiredMask, inSolution };
        if (distToRange === 0 && plusInSol <= 2) break;
      }
    }

    const { requiredMask, inSolution } = bestCandidate;
    const sparkleSet = new Set(sparkles.map(([r, c]) => r * size + c));
    const grid = [];
    let plusCount = 0;

    for (let i = 0; i < total; i++) {
      const r = Math.floor(i / size);
      const c = i % size;
      let nodeType = null;
      if (i === 0) nodeType = "start";
      else if (i === total - 1) nodeType = "heart";
      else if (sparkleSet.has(i)) nodeType = "sparkle";

      if (inSolution[i]) {
        let mask = requiredMask[i];
        if (popcount4(mask) === 1) {
          // Turn endpoint into an L or I using a valid inward neighbor
          const perpOptions = PIPE_DIRS.filter((d) => {
            const nr = r + d.dr;
            const nc = c + d.dc;
            return nr >= 0 && nr < size && nc >= 0 && nc < size && (mask & d.bit) === 0;
          });
          if (perpOptions.length > 0) {
            const extra = perpOptions[Math.floor(Math.random() * perpOptions.length)];
            mask |= extra.bit;
          } else {
            mask |= (mask === PIPE_N || mask === PIPE_S) ? PIPE_E : PIPE_N;
          }
        }
        const piece = pieceFromMask(mask);
        if (piece.type === "+") plusCount++;
        grid.push({
          idx: i,
          r,
          c,
          type: piece.type,
          solutionRotation: piece.rot,
          rotation: piece.rot,
          requiredMask: requiredMask[i],
          isSolution: true,
          nodeType,
          lockedByHint: false,
          powered: false,
          el: null,
          rotatorEl: null
        });
      } else {
        grid.push({
          idx: i,
          r,
          c,
          type: "L",
          solutionRotation: 0,
          rotation: 0,
          requiredMask: 0,
          isSolution: false,
          nodeType,
          lockedByHint: false,
          powered: false,
          el: null,
          rotatorEl: null
        });
      }
    }

    // Fill distractors with convincing L, I, T and very few +
    for (let i = 0; i < total; i++) {
      const cell = grid[i];
      if (!cell.isSolution) {
        const roll = Math.random();
        let type = "L";
        if (roll < 0.50) type = "L";
        else if (roll < 0.74) type = "I";
        else if (roll < 0.96 || plusCount >= maxPlus) type = "T";
        else {
          type = "+";
          plusCount++;
        }
        cell.type = type;
        cell.rotation = type === "+" ? 0 : Math.floor(Math.random() * 4) * 90;
      } else if (cell.type !== "+") {
        // Scramble solution tiles
        const offsets = cell.type === "I" ? [90, 270] : [90, 180, 270];
        if (Math.random() < 0.85) {
          cell.rotation = (cell.solutionRotation + offsets[Math.floor(Math.random() * offsets.length)]) % 360;
        }
      }
    }

    // Ensure board does NOT start already solved
    const initialPower = computePipesPower(grid, size);
    if (isPipesCircuitComplete(grid, initialPower)) {
      const firstRotatable = grid.find((c) => c.isSolution && c.type !== "+");
      if (firstRotatable) {
        firstRotatable.rotation = (firstRotatable.rotation + 90) % 360;
      }
    }

    return grid;
  }

  function computePipesPower(grid, size) {
    const total = size * size;
    const powered = new Uint8Array(total);
    const queue = [0];
    powered[0] = 1;
    let head = 0;

    while (head < queue.length) {
      const idx = queue[head++];
      const cell = grid[idx];
      const ports = getCellPorts(cell);
      const r = cell.r;
      const c = cell.c;

      for (let d = 0; d < 4; d++) {
        const dir = PIPE_DIRS[d];
        if ((ports & dir.bit) === 0) continue;
        const nr = r + dir.dr;
        const nc = c + dir.dc;
        if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
        const nIdx = nr * size + nc;
        if (powered[nIdx]) continue;
        const nPorts = getCellPorts(grid[nIdx]);
        if ((nPorts & dir.opp) !== 0) {
          powered[nIdx] = 1;
          queue.push(nIdx);
        }
      }
    }

    return powered;
  }

  function isPipesCircuitComplete(grid, powered) {
    let sparklesLit = 0;
    let heartLit = false;
    for (let i = 0; i < grid.length; i++) {
      if (!powered[i]) continue;
      if (grid[i].nodeType === "sparkle") sparklesLit++;
      else if (grid[i].nodeType === "heart") heartLit = true;
    }
    return heartLit && sparklesLit === 3;
  }

  function syncPipesBoardPower(allowWin) {
    const powered = computePipesPower(pipesGrid, pipesSize);
    let sparklesLit = 0;
    let heartLit = false;

    for (let i = 0; i < pipesGrid.length; i++) {
      const cell = pipesGrid[i];
      const isLit = powered[i] === 1;
      cell.powered = isLit;
      if (cell.el) cell.el.classList.toggle("powered", isLit);
      if (isLit) {
        if (cell.nodeType === "sparkle") sparklesLit++;
        else if (cell.nodeType === "heart") heartLit = true;
      }
    }

    if (pipesMovesEl) pipesMovesEl.textContent = `Movimientos: ${pipesMoves}`;
    if (pipesSparklesEl) pipesSparklesEl.textContent = `Destellos: ${sparklesLit} / 3`;

    if (allowWin && !pipesWon && heartLit && sparklesLit === 3) {
      triggerPipesVictory();
    }
  }

  function triggerPipesVictory() {
    pipesWon = true;
    pipesUnlockedMessage = true;
    if (pipesBoard) pipesBoard.classList.add("is-won");
    pipesGrid.forEach((cell) => {
      if (cell.el) cell.el.disabled = true;
    });

    savePipesBestRecord(pipesSize, pipesMoves);
    updatePipesBestBadge();

    if (pipesFinalText && activePipesItem) {
      pipesFinalText.textContent = activePipesItem.victoryMessage || "";
    }
    if (pipesPlayAgainBtn) {
      pipesPlayAgainBtn.textContent = `Generar otro ${pipesSize}x${pipesSize}`;
    }
    if (pipesFinalCard) pipesFinalCard.hidden = false;

    playSimonVictoryChime();
    triggerSoftVibrate([30, 40, 60]);
    launchCelebrationBurst(32);
  }

  function handlePipeTileClick(cell) {
    if (!activePipesItem || pipesWon || cell.lockedByHint) return;
    cell.rotation += 90;
    pipesMoves += 1;
    if (cell.rotatorEl) {
      cell.rotatorEl.style.transform = `rotate(${cell.rotation}deg)`;
    }
    playSimonTone(520 + (cell.rotation % 360) * 0.4, 55, "sine");
    syncPipesBoardPower(true);
  }

  function applyPipesHint() {
    if (!activePipesItem || pipesWon) return;

    // Prefer a misaligned solution cell adjacent to a currently powered tile
    const misaligned = pipesGrid.filter((cell) => {
      if (!cell.isSolution || cell.lockedByHint) return false;
      const currentPorts = getCellPorts(cell);
      return (currentPorts & cell.requiredMask) !== cell.requiredMask;
    });

    if (misaligned.length === 0) return;

    let chosen = misaligned.find((cell) => {
      if (cell.powered) return true;
      return PIPE_DIRS.some((dir) => {
        const nr = cell.r + dir.dr;
        const nc = cell.c + dir.dc;
        if (nr < 0 || nr >= pipesSize || nc < 0 || nc >= pipesSize) return false;
        return pipesGrid[nr * pipesSize + nc].powered;
      });
    });

    if (!chosen) chosen = misaligned[0];

    const currentMod = ((chosen.rotation % 360) + 360) % 360;
    const forwardDelta = (chosen.solutionRotation - currentMod + 360) % 360;
    chosen.rotation += forwardDelta === 0 ? 0 : forwardDelta;
    chosen.lockedByHint = true;

    if (chosen.rotatorEl) {
      chosen.rotatorEl.style.transform = `rotate(${chosen.rotation}deg)`;
    }
    if (chosen.el) {
      chosen.el.classList.add("is-hint-locked");
      chosen.el.classList.remove("is-hint-flash");
      void chosen.el.offsetWidth;
      chosen.el.classList.add("is-hint-flash");
    }

    playSimonTone(783.99, 140, "triangle");
    triggerSoftVibrate(18);
    syncPipesBoardPower(true);
  }

  function renderPipesBoard(size) {
    if (!pipesBoard) return;
    pipesSize = size;
    pipesMoves = 0;
    pipesWon = false;

    pipesSizeButtons.forEach((btn) => {
      const btnSize = Number(btn.dataset.pipeSize);
      btn.classList.toggle("is-active", btnSize === size);
    });

    pipesBoard.classList.remove("is-won", "is-size-5", "is-size-10", "is-size-20");
    pipesBoard.classList.add(`is-size-${size}`);
    pipesBoard.style.setProperty("--pipe-cols", String(size));

    if (pipesPlayAgainBtn) {
      pipesPlayAgainBtn.textContent = `Generar otro ${size}x${size}`;
    }

    pipesGrid = generateSolvablePipesBoard(size);
    const fragment = document.createDocumentFragment();

    pipesGrid.forEach((cell) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pipe-cell";
      btn.dataset.pipeIdx = String(cell.idx);
      btn.setAttribute("aria-label", `Casilla fila ${cell.r + 1} columna ${cell.c + 1}`);

      const rotator = document.createElement("span");
      rotator.className = "pipe-rotator";
      rotator.style.transform = `rotate(${cell.rotation}deg)`;
      rotator.innerHTML = `<svg class="pipe-svg" viewBox="0 0 100 100" aria-hidden="true">${PIPE_SVG_PATHS[cell.type]}</svg>`;
      btn.appendChild(rotator);

      if (cell.nodeType) {
        const badge = document.createElement("span");
        badge.className = "pipe-node-badge";
        badge.setAttribute("aria-hidden", "true");
        badge.textContent =
          cell.nodeType === "start" ? "⭐" : cell.nodeType === "heart" ? "💜" : "✨";
        btn.appendChild(badge);
      }

      btn.addEventListener("click", () => handlePipeTileClick(cell));
      cell.el = btn;
      cell.rotatorEl = rotator;
      fragment.appendChild(btn);
    });

    pipesBoard.innerHTML = "";
    pipesBoard.appendChild(fragment);
    updatePipesBestBadge();
    syncPipesBoardPower(false);
  }

  function initPipesView(item) {
    activePipesItem = item;
    if (pipesBadge) pipesBadge.textContent = item.badge || "22 de Diciembre";
    if (pipesSubtitle) pipesSubtitle.textContent = item.subtitle || "";
    if (pipesAdminWinBtn) pipesAdminWinBtn.hidden = !isAdminMode;

    if (pipesFinalCard) {
      pipesFinalCard.hidden = !pipesUnlockedMessage;
      if (pipesUnlockedMessage && pipesFinalText) {
        pipesFinalText.textContent = item.victoryMessage || "";
      }
    }

    renderPipesBoard(item.defaultSize || 10);
  }

  pipesSizeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!activePipesItem) return;
      const nextSize = Number(btn.dataset.pipeSize);
      if (![5, 10, 20].includes(nextSize)) return;
      renderPipesBoard(nextSize);
    });
  });

  if (pipesHintBtn) {
    pipesHintBtn.addEventListener("click", applyPipesHint);
  }

  if (pipesNewBtn) {
    pipesNewBtn.addEventListener("click", () => {
      if (!activePipesItem) return;
      renderPipesBoard(pipesSize);
    });
  }

  if (pipesPlayAgainBtn) {
    pipesPlayAgainBtn.addEventListener("click", () => {
      if (!activePipesItem) return;
      renderPipesBoard(pipesSize);
    });
  }

  if (pipesAdminWinBtn) {
    pipesAdminWinBtn.addEventListener("click", () => {
      if (!isAdminMode || !activePipesItem || pipesWon) return;
      pipesGrid.forEach((cell) => {
        if (cell.isSolution) {
          const currentMod = ((cell.rotation % 360) + 360) % 360;
          const forwardDelta = (cell.solutionRotation - currentMod + 360) % 360;
          cell.rotation += forwardDelta;
          if (cell.rotatorEl) {
            cell.rotatorEl.style.transform = `rotate(${cell.rotation}deg)`;
          }
        }
      });
      syncPipesBoardPower(true);
    });
  }

  // --- Day 23: Derrite el Corazón ---
  const MELT_HEART_POLY = [
    [50, 94], [38, 84], [24, 72], [12, 56], [5, 42], [4, 30], [7, 19], [15, 10],
    [25, 5], [35, 4], [44, 8], [50, 16], [56, 8], [65, 4], [75, 5], [85, 10],
    [93, 19], [96, 30], [95, 42], [88, 56], [76, 72], [62, 84]
  ];

  function clearMeltTimer() {
    if (meltAutoTimer) {
      clearInterval(meltAutoTimer);
      meltAutoTimer = null;
    }
  }

  function isCellInsideHeart(r, c) {
    const px = c * 10 + 5;
    const py = r * 10 + 5;
    let inside = false;
    for (let i = 0, j = MELT_HEART_POLY.length - 1; i < MELT_HEART_POLY.length; j = i++) {
      const xi = MELT_HEART_POLY[i][0];
      const yi = MELT_HEART_POLY[i][1];
      const xj = MELT_HEART_POLY[j][0];
      const yj = MELT_HEART_POLY[j][1];
      const intersect =
        yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function applyIceCellVisual(cell) {
    if (!cell || !cell.el) return;
    cell.el.classList.toggle("is-frost-1", cell.frost === 1);
    cell.el.classList.toggle("is-melted", cell.frost <= 0);
  }

  function computeMeltProgress() {
    if (!meltTotalFrost) return { frostProgress: 0, cellProgress: 0 };
    let remaining = 0;
    let meltedCount = 0;
    let activeCount = 0;
    for (let i = 0; i < meltCells.length; i++) {
      const cell = meltCells[i];
      if (!cell.isInside) continue;
      activeCount++;
      remaining += cell.frost;
      if (cell.frost <= 0) meltedCount++;
    }
    const frostProgress = Math.max(0, Math.min(1, (meltTotalFrost - remaining) / meltTotalFrost));
    const cellProgress = activeCount > 0 ? meltedCount / activeCount : 0;
    return { frostProgress, cellProgress };
  }

  function updateMeltHUD(animateTemp) {
    if (!activeMeltItem) return;
    const minTemp = typeof activeMeltItem.minTemp === "number" ? activeMeltItem.minTemp : -15;
    const maxTemp = typeof activeMeltItem.maxTemp === "number" ? activeMeltItem.maxTemp : 37;
    const threshold = activeMeltItem.meltThreshold || 0.85;
    const { frostProgress } = computeMeltProgress();
    const effectiveProgress = meltDone ? 1 : Math.min(0.99, frostProgress / threshold);

    const temp = meltDone
      ? maxTemp
      : Math.min(maxTemp - 1, Math.round(minTemp + (maxTemp - minTemp) * effectiveProgress));

    if (meltTempEl) {
      const suffix = meltDone ? "💜" : temp >= 18 ? "✨" : "❄️";
      meltTempEl.textContent = `${temp}°C ${suffix}`;
      meltTempEl.classList.toggle("is-warming", !meltDone && temp >= 4);
      meltTempEl.classList.toggle("is-melted", meltDone);

      if (animateTemp && meltLastTemp !== null && temp !== meltLastTemp) {
        meltTempEl.classList.remove("is-temp-bump");
        void meltTempEl.offsetWidth;
        meltTempEl.classList.add("is-temp-bump");
      }
      meltLastTemp = temp;
    }

    if (meltStatusEl && Array.isArray(activeMeltItem.statusStages)) {
      const pct = meltDone ? 1 : frostProgress;
      let chosen = activeMeltItem.statusStages[0].text;
      activeMeltItem.statusStages.forEach((stage) => {
        if (pct >= stage.min) {
          chosen = stage.text;
        }
      });
      meltStatusEl.textContent = chosen;
    }
  }

  function spawnMeltSpark(clientX, clientY) {
    if (!meltSparksEl || !meltHeartShell) return;
    const now = performance.now();
    if (now - meltLastSparkAt < 85) return;
    meltLastSparkAt = now;

    const rect = meltHeartShell.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const spark = document.createElement("span");
    spark.className = "melt-spark";
    spark.style.left = `${x.toFixed(1)}px`;
    spark.style.top = `${y.toFixed(1)}px`;
    meltSparksEl.appendChild(spark);
    setTimeout(() => spark.remove(), 560);
  }

  function playMeltFrostSound(volumeScale) {
    try {
      const ctx = getSimonAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const vol = 0.028 * (volumeScale || 1);

      [1480, 2093].forEach((baseFreq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(baseFreq, now + i * 0.03);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.12, now + i * 0.03 + 0.16);

        gain.gain.setValueAtTime(0.0008, now + i * 0.03);
        gain.gain.exponentialRampToValueAtTime(vol, now + i * 0.03 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.03 + 0.18);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.03);
        osc.stop(now + i * 0.03 + 0.2);
      });
    } catch {
      // Silencioso si el navegador bloquea audio
    }
  }

  function playMeltRefreezeSound() {
    try {
      const ctx = getSimonAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [1975.5, 1480, 1174.66].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + i * 0.065;
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, start);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.96, start + 0.16);

        gain.gain.setValueAtTime(0.0008, start);
        gain.gain.exponentialRampToValueAtTime(0.036, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.18);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.2);
      });
    } catch {
      // Silencioso si el navegador bloquea audio
    }
  }

  function playMeltWarmthSound(progress) {
    try {
      const ctx = getSimonAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const baseFreq = 285 + Math.min(1, Math.max(0, progress)) * 185;

      // Soft warm harmonic swell
      [1, 1.5].forEach((mult, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(baseFreq * mult, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * mult * 1.04, now + 0.24);

        const peak = idx === 0 ? 0.042 : 0.016;
        gain.gain.setValueAtTime(0.0008, now);
        gain.gain.exponentialRampToValueAtTime(peak, now + 0.055);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.26);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.28);
      });
    } catch {
      // Silencioso si el navegador bloquea audio
    }
  }

  function playMeltStateSound(frostProgress, forcePlay) {
    const now = performance.now();
    if (!forcePlay && now - meltLastSoundAt < 280) return;
    meltLastSoundAt = now;

    if (frostProgress < 0.45) {
      // Still frozen: soft crystalline frost + whisper of warmth
      playMeltFrostSound(1 - frostProgress);
      if (frostProgress >= 0.15) {
        playMeltWarmthSound(frostProgress * 0.5);
      }
    } else {
      // Melting & warming up: soft cozy warm glow
      playMeltWarmthSound(frostProgress);
    }
  }

  function playMeltCompleteWarmth() {
    try {
      const ctx = getSimonAudioContext();
      if (ctx) {
        const now = ctx.currentTime;
        // Soft double heartbeat warmth
        [0, 0.2].forEach((offset) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(98, now + offset);
          osc.frequency.exponentialRampToValueAtTime(52, now + offset + 0.14);

          gain.gain.setValueAtTime(0.001, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.085, now + offset + 0.025);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.18);
        });
      }
    } catch {
      // Ignore audio errors
    }
    setTimeout(() => playSimonVictoryChime(), 280);
  }

  function triggerMeltComplete() {
    if (!activeMeltItem || meltDone) return;
    meltDone = true;
    clearMeltTimer();

    meltCells.forEach((cell) => {
      cell.frost = 0;
      applyIceCellVisual(cell);
    });

    if (meltHeartWrap) meltHeartWrap.classList.add("is-beating");
    if (meltFinalText) meltFinalText.textContent = activeMeltItem.victoryMessage || "";
    if (meltFinalCard) meltFinalCard.hidden = false;
    if (meltResetBtn) {
      meltResetBtn.textContent = activeMeltItem.resetButtonText || "Volver a congelar ❄️";
      meltResetBtn.hidden = false;
    }

    updateMeltHUD(true);
    playMeltCompleteWarmth();
    triggerSoftVibrate([30, 40, 60]);
    launchCelebrationBurst(32);
  }

  function warmIceCell(cell, cooldownMs) {
    if (!cell || cell.frost <= 0) return false;
    const now = performance.now();
    if (now - cell.lastRubAt < cooldownMs) return false;
    cell.lastRubAt = now;
    cell.frost = Math.max(0, cell.frost - 1);
    applyIceCellVisual(cell);
    return true;
  }

  function rubMeltAtPoint(clientX, clientY) {
    if (!activeMeltItem || meltDone) return;
    const target = document.elementFromPoint(clientX, clientY);
    if (!target || !target.classList || !target.classList.contains("ice-cell")) return;
    const idx = Number(target.dataset.iceIdx);
    const centerCell = meltCells[idx];
    if (!centerCell) return;

    let changed = warmIceCell(centerCell, 240);
    const neighbors = [
      [centerCell.r - 1, centerCell.c],
      [centerCell.r + 1, centerCell.c],
      [centerCell.r, centerCell.c - 1],
      [centerCell.r, centerCell.c + 1]
    ];
    neighbors.forEach(([nr, nc]) => {
      if (nr >= 0 && nr < 10 && nc >= 0 && nc < 10) {
        if (warmIceCell(meltCells[nr * 10 + nc], 420)) {
          changed = true;
        }
      }
    });

    spawnMeltSpark(clientX, clientY);

    if (changed) {
      const now = performance.now();
      if (now - meltLastVibrateAt > 360) {
        meltLastVibrateAt = now;
        if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
          try {
            navigator.vibrate(8);
          } catch {
            // Ignore unsupported vibration
          }
        }
      }
      updateMeltHUD(true);
      const { frostProgress, cellProgress } = computeMeltProgress();
      const threshold = activeMeltItem.meltThreshold || 0.85;
      if (cellProgress >= threshold || frostProgress >= threshold) {
        triggerMeltComplete();
      } else {
        playMeltStateSound(frostProgress, false);
      }
    }
  }

  function applyAutoMeltStep() {
    if (!activeMeltItem || meltDone) return;
    const stepPct = activeMeltItem.autoMeltStepPercent || 0.05;
    let unitsToMelt = Math.max(1, Math.round(meltTotalFrost * stepPct));
    const candidates = meltCells.filter((cell) => cell.isInside && cell.frost > 0);
    if (candidates.length === 0) {
      triggerMeltComplete();
      return;
    }

    // Shuffle candidates slightly so auto-melt feels organic
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = candidates[i];
      candidates[i] = candidates[j];
      candidates[j] = tmp;
    }

    let idx = 0;
    while (unitsToMelt > 0 && idx < candidates.length * 2) {
      const cell = candidates[idx % candidates.length];
      if (cell.frost > 0) {
        cell.frost -= 1;
        applyIceCellVisual(cell);
        unitsToMelt--;
      }
      idx++;
    }

    updateMeltHUD(true);
    const { frostProgress, cellProgress } = computeMeltProgress();
    const threshold = activeMeltItem.meltThreshold || 0.85;
    if (cellProgress >= threshold || frostProgress >= threshold) {
      triggerMeltComplete();
    } else {
      playMeltStateSound(frostProgress, true);
    }
  }

  function initMeltHeartView(item) {
    clearMeltTimer();
    activeMeltItem = item;
    meltDone = false;
    meltPointerDown = false;
    meltLastTemp = null;
    meltCells = [];
    meltTotalFrost = 0;

    if (meltBadge) meltBadge.textContent = item.badge || "23 de Diciembre";
    if (meltSubtitle) meltSubtitle.textContent = item.subtitle || "";
    if (meltHeartWrap) meltHeartWrap.classList.remove("is-beating");
    if (meltFinalCard) meltFinalCard.hidden = true;
    if (meltFinalText) meltFinalText.textContent = "";
    if (meltResetBtn) meltResetBtn.hidden = true;
    if (meltAdminWinBtn) meltAdminWinBtn.hidden = !isAdminMode;
    if (meltSparksEl) meltSparksEl.innerHTML = "";

    if (meltIceGrid) {
      const fragment = document.createDocumentFragment();
      for (let r = 0; r < 10; r++) {
        for (let c = 0; c < 10; c++) {
          const idx = r * 10 + c;
          const isInside = isCellInsideHeart(r, c);
          if (isInside) meltTotalFrost += 2;
          const div = document.createElement("div");
          div.className = "ice-cell";
          div.dataset.iceIdx = String(idx);
          const cellObj = { idx, r, c, isInside, frost: 2, lastRubAt: 0, el: div };
          meltCells.push(cellObj);
          fragment.appendChild(div);
        }
      }
      meltIceGrid.innerHTML = "";
      meltIceGrid.appendChild(fragment);
    }

    updateMeltHUD(false);
    playMeltFrostSound(1);

    const intervalMs = item.autoMeltIntervalMs || 7000;
    meltAutoTimer = setInterval(applyAutoMeltStep, intervalMs);
  }

  if (meltHeartShell) {
    meltHeartShell.addEventListener("pointerdown", (event) => {
      if (!activeMeltItem || meltDone) return;
      meltPointerDown = true;
      rubMeltAtPoint(event.clientX, event.clientY);
    });
    meltHeartShell.addEventListener("pointermove", (event) => {
      if (!meltPointerDown || !activeMeltItem || meltDone) return;
      rubMeltAtPoint(event.clientX, event.clientY);
    });
    window.addEventListener("pointerup", () => {
      meltPointerDown = false;
    });
    meltHeartShell.addEventListener(
      "touchstart",
      (event) => {
        if (!activeMeltItem || meltDone) return;
        meltPointerDown = true;
        if (event.touches && event.touches[0]) {
          rubMeltAtPoint(event.touches[0].clientX, event.touches[0].clientY);
        }
      },
      { passive: true }
    );
    meltHeartShell.addEventListener(
      "touchmove",
      (event) => {
        if (!activeMeltItem || meltDone) return;
        if (event.touches && event.touches[0]) {
          rubMeltAtPoint(event.touches[0].clientX, event.touches[0].clientY);
        }
      },
      { passive: true }
    );
    meltHeartShell.addEventListener("touchend", () => {
      meltPointerDown = false;
    });
  }

  if (meltResetBtn) {
    meltResetBtn.addEventListener("click", () => {
      if (!activeMeltItem) return;
      initMeltHeartView(activeMeltItem);
      playMeltRefreezeSound();
    });
  }

  if (meltAdminWinBtn) {
    meltAdminWinBtn.addEventListener("click", () => {
      if (!isAdminMode || !activeMeltItem || meltDone) return;
      triggerMeltComplete();
    });
  }

  // --- Day 24: La Estrella del Árbol • Nochebuena ---
  function stopEveCamera() {
    eveRequestSeq += 1;
    if (eveCameraStream) {
      eveCameraStream.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          // Ignore track stop errors
        }
      });
      eveCameraStream = null;
    }
    if (eveCameraVideo) {
      eveCameraVideo.srcObject = null;
      eveCameraVideo.hidden = true;
    }
  }

  function revealEveCelebration() {
    if (!activeEveItem) return;
    if (eveSubtitle) {
      eveSubtitle.textContent =
        activeEveItem.subtitleLit || "Ahora sí, la estrella más bonita ya está en su lugar";
    }
    if (eveFinalText) {
      eveFinalText.textContent = activeEveItem.victoryMessage || "";
    }
    if (eveFinalCard) eveFinalCard.hidden = false;

    if (!eveHasCelebrated) {
      eveHasCelebrated = true;
      playSimonVictoryChime();
      triggerSoftVibrate([30, 40, 60]);
      launchCelebrationBurst(36);
    }
  }

  function activateEveFallback() {
    stopEveCamera();
    if (!activeEveItem) return;

    if (eveScene) {
      eveScene.classList.add("is-lit", "is-fallback");
    }
    if (eveActivateBtn) {
      eveActivateBtn.disabled = false;
      eveActivateBtn.textContent = activeEveItem.activateButtonText || "Colocar la estrella ✨";
      eveActivateBtn.hidden = true;
    }
    if (eveStopCamBtn) eveStopCamBtn.hidden = true;
    if (eveFallbackNote) {
      eveFallbackNote.textContent =
        activeEveItem.fallbackNote ||
        "Aunque la cámara no se encendió, sabes perfectamente que la estrella de este árbol eres tú 💜";
      eveFallbackNote.hidden = false;
    }
    revealEveCelebration();
  }

  async function handleEveActivateClick() {
    if (!activeEveItem) return;
    stopEveCamera();
    const mySeq = eveRequestSeq;

    if (eveActivateBtn) {
      eveActivateBtn.disabled = true;
      eveActivateBtn.textContent = "Encendiendo...";
    }

    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
      activateEveFallback();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false
      });

      // If modal closed or another request started while awaiting permission, stop immediately
      if (mySeq !== eveRequestSeq || !activeEveItem) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      eveCameraStream = stream;
      if (eveCameraVideo) {
        eveCameraVideo.srcObject = stream;
        eveCameraVideo.hidden = false;
        const playPromise = eveCameraVideo.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      }

      if (eveScene) {
        eveScene.classList.add("is-lit");
        eveScene.classList.remove("is-fallback");
      }
      if (eveActivateBtn) {
        eveActivateBtn.disabled = false;
        eveActivateBtn.textContent = activeEveItem.activateButtonText || "Colocar la estrella ✨";
        eveActivateBtn.hidden = true;
      }
      if (eveStopCamBtn) {
        eveStopCamBtn.textContent = activeEveItem.stopCameraText || "Apagar cámara";
        eveStopCamBtn.hidden = false;
      }
      if (eveFallbackNote) eveFallbackNote.hidden = true;

      revealEveCelebration();
    } catch {
      if (mySeq !== eveRequestSeq || !activeEveItem) return;
      activateEveFallback();
    }
  }

  function initEveStarView(item) {
    stopEveCamera();
    activeEveItem = item;
    eveHasCelebrated = false;

    if (eveBadge) eveBadge.textContent = item.badge || "24 de Diciembre - Nochebuena";
    if (eveSubtitle) {
      eveSubtitle.textContent =
        item.subtitleInitial ||
        "A este árbol solo le falta lo más importante para brillar esta noche...";
    }
    if (eveScene) {
      eveScene.classList.remove("is-lit", "is-fallback");
    }
    if (eveActivateBtn) {
      eveActivateBtn.disabled = false;
      eveActivateBtn.textContent = item.activateButtonText || "Colocar la estrella ✨";
      eveActivateBtn.hidden = false;
    }
    if (eveStopCamBtn) eveStopCamBtn.hidden = true;
    if (eveFallbackNote) {
      eveFallbackNote.textContent = "";
      eveFallbackNote.hidden = true;
    }
    if (eveFinalCard) eveFinalCard.hidden = true;
    if (eveFinalText) eveFinalText.textContent = "";
  }

  if (eveActivateBtn) {
    eveActivateBtn.addEventListener("click", handleEveActivateClick);
  }

  if (eveStopCamBtn) {
    eveStopCamBtn.addEventListener("click", () => {
      stopEveCamera();
      if (!activeEveItem) return;
      if (eveScene) {
        eveScene.classList.add("is-lit", "is-fallback");
      }
      if (eveStopCamBtn) eveStopCamBtn.hidden = true;
      if (eveActivateBtn) {
        eveActivateBtn.disabled = false;
        eveActivateBtn.textContent = activeEveItem.activateButtonText || "Colocar la estrella ✨";
        eveActivateBtn.hidden = false;
      }
    });
  }

  window.addEventListener("pagehide", stopEveCamera);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && eveCameraStream) {
      stopEveCamera();
    }
  });

  // --- Day 25: Tu Regalo de Navidad (Zara Giftcard Unboxing) ---
  function clearXmasTimers() {
    if (xmasTransitionTimer) {
      clearTimeout(xmasTransitionTimer);
      xmasTransitionTimer = null;
    }
  }

  function playXmasBellChime(isFinale) {
    try {
      const ctx = getSimonAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = isFinale ? [2093, 2637, 3135.96, 4186] : [2093, 2637];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.09;
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.0006, start);
        gain.gain.exponentialRampToValueAtTime(0.022, start + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0005, start + 0.42);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.46);
      });
    } catch {
      // Silencioso si el navegador bloquea audio
    }
  }

  function spawnXmasBoxBurst() {
    if (!xmasBurstLayer) return;
    xmasBurstLayer.innerHTML = "";
    const colors = ["#ffd978", "#c77dff", "#fff4c2", "#e0aaff"];
    const count = 14;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const dist = 56 + Math.random() * 54;
      const spark = document.createElement("div");
      spark.className = "xmas-spark";
      spark.style.setProperty("--tx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
      spark.style.setProperty("--ty", `${(Math.sin(angle) * dist - 14).toFixed(1)}px`);
      spark.style.setProperty("--spark-color", colors[i % colors.length]);
      xmasBurstLayer.appendChild(spark);
    }
    setTimeout(() => {
      if (xmasBurstLayer) xmasBurstLayer.innerHTML = "";
    }, 760);
  }

  function initXmasGiftView(item) {
    clearXmasTimers();
    activeXmasItem = item;
    xmasStep = 1;

    if (xmasBadge) xmasBadge.textContent = item.badge || "25 de Diciembre - Feliz Navidad 🎄";
    if (xmasSubtitle) {
      xmasSubtitle.textContent =
        item.subtitleInitial ||
        "Llego la navidad a este calendario... toca tu regalo para abrirlo mi niña 🎁";
    }
    if (xmasEnvelopeHint) {
      xmasEnvelopeHint.textContent = item.envelopeHint || "Toca el sobre para sacar tu tarjeta ✨";
    }
    if (xmasValueAmount) xmasValueAmount.textContent = item.cardAmountText || "Valor: $30.00";
    if (xmasValueSubnote) xmasValueSubnote.textContent = item.cardSubnote || "";
    if (xmasFinalText) xmasFinalText.textContent = item.victoryMessage || "";
    if (xmasWhatsappBtn) {
      xmasWhatsappBtn.textContent = item.whatsappButtonText || "Reclamar mi giftcard física 🎁";
      if (item.whatsappUrl) xmasWhatsappBtn.href = item.whatsappUrl;
    }
    if (xmasReplayBtn) {
      xmasReplayBtn.textContent = item.replayButtonText || "Volver a abrir el regalo";
      xmasReplayBtn.hidden = true;
    }

    if (xmasBurstLayer) xmasBurstLayer.innerHTML = "";
    if (xmasGiftBox) xmasGiftBox.classList.remove("is-opening");
    if (xmasZaraEnvelope) xmasZaraEnvelope.classList.remove("is-sliding");
    if (xmasGiftcard) {
      xmasGiftcard.style.setProperty("--rx", "0deg");
      xmasGiftcard.style.setProperty("--ry", "0deg");
    }

    if (xmasStepBox) xmasStepBox.hidden = false;
    if (xmasStepEnvelope) xmasStepEnvelope.hidden = true;
    if (xmasStepCard) xmasStepCard.hidden = true;
    if (xmasFinalCard) xmasFinalCard.hidden = true;
  }

  function handleXmasBoxOpen() {
    if (!activeXmasItem || xmasStep !== 1) return;
    xmasStep = 2;
    if (xmasGiftBox) xmasGiftBox.classList.add("is-opening");
    spawnXmasBoxBurst();
    playXmasBellChime(false);
    triggerSoftVibrate(20);

    xmasTransitionTimer = setTimeout(() => {
      xmasTransitionTimer = null;
      if (!activeXmasItem) return;
      if (xmasStepBox) xmasStepBox.hidden = true;
      if (xmasStepEnvelope) xmasStepEnvelope.hidden = false;
    }, 540);
  }

  function handleXmasEnvelopeOpen() {
    if (!activeXmasItem || xmasStep !== 2) return;
    xmasStep = 3;
    if (xmasZaraEnvelope) xmasZaraEnvelope.classList.add("is-sliding");
    playXmasBellChime(true);
    triggerSoftVibrate([25, 35, 50]);

    xmasTransitionTimer = setTimeout(() => {
      xmasTransitionTimer = null;
      if (!activeXmasItem) return;
      if (xmasStepEnvelope) xmasStepEnvelope.hidden = true;
      if (xmasStepCard) xmasStepCard.hidden = false;
      if (xmasSubtitle) {
        xmasSubtitle.textContent =
          activeXmasItem.subtitleRevealed || "FELIZ NAVIDAD MI ANDREITA";
      }
      if (xmasFinalCard) xmasFinalCard.hidden = false;
      if (xmasReplayBtn) xmasReplayBtn.hidden = false;
      launchCelebrationBurst(32);
    }, 680);
  }

  if (xmasGiftBox) {
    xmasGiftBox.addEventListener("click", handleXmasBoxOpen);
  }

  if (xmasZaraEnvelope) {
    xmasZaraEnvelope.addEventListener("click", handleXmasEnvelopeOpen);
  }

  if (xmasReplayBtn) {
    xmasReplayBtn.addEventListener("click", () => {
      if (!activeXmasItem) return;
      initXmasGiftView(activeXmasItem);
    });
  }

  if (xmasGiftcard) {
    xmasGiftcard.addEventListener("pointermove", (event) => {
      const rect = xmasGiftcard.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      xmasGiftcard.style.setProperty("--ry", `${(nx * 14).toFixed(1)}deg`);
      xmasGiftcard.style.setProperty("--rx", `${(-ny * 12).toFixed(1)}deg`);
    });
    xmasGiftcard.addEventListener("pointerleave", () => {
      xmasGiftcard.style.setProperty("--rx", "0deg");
      xmasGiftcard.style.setProperty("--ry", "0deg");
    });
  }

  // --- Days 26, 27 & 28: Operación Rescatar a Gabo ---
  const RESCUE_SEALS_KEY = "adviento_rescue_seals_v1";
  const TTT_WIN_LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  const RPS_EMOJI = { piedra: "🪨", papel: "📄", tijera: "✂️" };

  function scheduleRescueTimer(fn, ms) {
    const id = setTimeout(() => {
      rescueTimers = rescueTimers.filter((t) => t !== id);
      fn();
    }, ms);
    rescueTimers.push(id);
    return id;
  }

  function clearRescueTimers() {
    rescueTimers.forEach((id) => clearTimeout(id));
    rescueTimers = [];
    if (rescueIntervalId) {
      clearInterval(rescueIntervalId);
      rescueIntervalId = null;
    }
    reflexRunning = false;
  }

  function loadRescueSeals() {
    try {
      const raw = localStorage.getItem(RESCUE_SEALS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        1: Boolean(parsed[1]),
        2: Boolean(parsed[2]),
        3: Boolean(parsed[3])
      };
    } catch {
      return { 1: false, 2: false, 3: false };
    }
  }

  function unlockRescueSeal(sealNum) {
    const seals = loadRescueSeals();
    seals[sealNum] = true;
    try {
      localStorage.setItem(RESCUE_SEALS_KEY, JSON.stringify(seals));
    } catch {
      // Ignore storage errors
    }
    renderRescueSeals(sealNum);
  }

  function renderRescueSeals(currentSeal) {
    const seals = loadRescueSeals();
    const names = {
      1: "Día 26 • Centinela",
      2: "Día 27 • El Estratega",
      3: "Día 28 • Rey de la Distancia"
    };
    rescueSealEls.forEach((el) => {
      const n = Number(el.dataset.seal);
      const isUnlocked = Boolean(seals[n]);
      el.classList.toggle("is-unlocked", isUnlocked);
      el.classList.toggle("is-current", n === currentSeal && !isUnlocked);
      el.textContent = `${isUnlocked ? "✨" : "🔒"} ${names[n]}`;
    });
  }

  function triggerBossVisualPulse(cls) {
    if (!rescueBossStage) return;
    rescueBossStage.classList.remove("is-hit", "is-boss-surge", "is-entering");
    void rescueBossStage.offsetWidth;
    rescueBossStage.classList.add(cls);
  }

  function buildRescueBossSVG(bossType) {
    if (bossType === "sentinel") {
      return `
        <svg class="rescue-boss-svg" viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Centinela de la Puerta, Mago Oscuro">
          <defs>
            <linearGradient id="sent-cloak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1d0b36" />
              <stop offset="60%" stop-color="#0d041b" />
              <stop offset="100%" stop-color="#05010a" />
            </linearGradient>
            <radialGradient id="sent-mist" cx="50%" cy="60%" r="50%">
              <stop offset="0%" stop-color="#9d4edd" stop-opacity="0.45" />
              <stop offset="100%" stop-color="#9d4edd" stop-opacity="0" />
            </radialGradient>
          </defs>
          <circle cx="170" cy="112" r="90" fill="url(#sent-mist)" />
          <!-- Círculo arcano giratorio con runas doradas -->
          <g class="boss-rune-ring" opacity="0.88">
            <circle cx="170" cy="104" r="76" fill="none" stroke="#f2c97d" stroke-width="1.4" stroke-dasharray="8 5" />
            <circle cx="170" cy="104" r="64" fill="none" stroke="rgba(199,125,255,0.75)" stroke-width="1.2" />
            <polygon points="170,34 228,136 112,136" fill="none" stroke="rgba(242,201,125,0.55)" stroke-width="1.1" />
            <polygon points="170,174 228,72 112,72" fill="none" stroke="rgba(242,201,125,0.55)" stroke-width="1.1" />
            <circle cx="170" cy="28" r="3" fill="#ffd978" />
            <circle cx="246" cy="104" r="3" fill="#ffd978" />
            <circle cx="170" cy="180" r="3" fill="#ffd978" />
            <circle cx="94" cy="104" r="3" fill="#ffd978" />
          </g>
          <!-- Humo místico ascendente -->
          <path d="M96 186 Q112 146 98 118 T114 68" fill="none" stroke="rgba(168,85,247,0.34)" stroke-width="6" stroke-linecap="round" />
          <path d="M244 186 Q228 144 242 114 T226 66" fill="none" stroke="rgba(168,85,247,0.34)" stroke-width="6" stroke-linecap="round" />
          <!-- Silueta del Mago Oscuro con capucha profunda -->
          <g class="boss-figure">
            <path d="M108 198 C114 148, 128 118, 144 106 L196 106 C212 118, 226 148, 232 198 Z" fill="url(#sent-cloak)" stroke="rgba(242,201,125,0.36)" stroke-width="1.4" />
            <path d="M138 110 C128 74, 142 36, 170 28 C198 36, 212 74, 202 110 C192 122, 148 122, 138 110 Z" fill="url(#sent-cloak)" stroke="rgba(242,201,125,0.52)" stroke-width="1.6" />
            <!-- Rostro en penumbra total -->
            <path d="M148 96 C144 72, 152 50, 170 46 C188 50, 196 72, 192 96 C186 110, 154 110, 148 96 Z" fill="#040108" />
            <!-- Detalles dorados en el manto -->
            <path d="M150 116 L170 144 L190 116" fill="none" stroke="rgba(242,201,125,0.58)" stroke-width="1.8" />
            <circle cx="170" cy="144" r="4.5" fill="#9d4edd" stroke="#ffd978" stroke-width="1.4" />
            <!-- Dos ojos blancos penetrantes -->
            <g class="boss-eyes" fill="#ffffff">
              <path d="M153 76 Q160 72 165 78 Q159 81 153 76 Z" />
              <path d="M187 76 Q180 72 175 78 Q181 81 187 76 Z" />
            </g>
          </g>
        </svg>
      `;
    }

    if (bossType === "strategist") {
      return `
        <svg class="rescue-boss-svg" viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="El Estratega Sombra, Comandante Exmilitar">
          <defs>
            <linearGradient id="strat-armor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#281434" />
              <stop offset="65%" stop-color="#12081c" />
              <stop offset="100%" stop-color="#07020c" />
            </linearGradient>
          </defs>
          <!-- Retícula de mira táctica giratoria -->
          <g class="boss-reticle" opacity="0.82">
            <circle cx="170" cy="104" r="78" fill="none" stroke="rgba(255,95,138,0.52)" stroke-width="1.3" stroke-dasharray="14 8" />
            <circle cx="170" cy="104" r="56" fill="none" stroke="rgba(199,125,255,0.5)" stroke-width="1" />
            <line x1="170" y1="18" x2="170" y2="42" stroke="#ff5f8a" stroke-width="1.6" />
            <line x1="170" y1="166" x2="170" y2="190" stroke="#ff5f8a" stroke-width="1.6" />
            <line x1="84" y1="104" x2="108" y2="104" stroke="#ff5f8a" stroke-width="1.6" />
            <line x1="232" y1="104" x2="256" y2="104" stroke="#ff5f8a" stroke-width="1.6" />
          </g>
          <!-- Humo de batalla frío -->
          <ellipse cx="110" cy="166" rx="34" ry="12" fill="rgba(199,125,255,0.14)" />
          <ellipse cx="232" cy="162" rx="36" ry="12" fill="rgba(255,95,138,0.14)" />
          <!-- Comandante Exmilitar -->
          <g class="boss-figure">
            <!-- Hombreras y cuello táctico -->
            <path d="M98 198 L108 134 L138 118 L202 118 L232 134 L242 198 Z" fill="url(#strat-armor)" stroke="rgba(242,201,125,0.38)" stroke-width="1.5" />
            <path d="M108 134 L136 124 L132 146 L104 152 Z" fill="#1e0f2e" stroke="#f2c97d" stroke-width="1.2" />
            <path d="M232 134 L204 124 L208 146 L236 152 Z" fill="#1e0f2e" stroke="#f2c97d" stroke-width="1.2" />
            <path d="M144 114 L156 138 L184 138 L196 114 Z" fill="#0d0516" stroke="rgba(255,95,138,0.45)" stroke-width="1.2" />
            <!-- Rostro en penumbra -->
            <path d="M146 66 L194 66 L190 108 L170 120 L150 108 Z" fill="#11081c" stroke="rgba(255,255,255,0.12)" stroke-width="1" />
            <!-- Cicatriz marcada -->
            <path d="M153 68 L163 98" stroke="rgba(255,138,164,0.72)" stroke-width="1.8" stroke-linecap="round" />
            <!-- Boina militar inclinada -->
            <path d="M138 64 C138 42, 168 34, 202 44 C214 48, 212 62, 196 66 L142 66 Z" fill="#1b0c2e" stroke="#f2c97d" stroke-width="1.4" />
            <polygon points="186,48 189,54 195,54 190,58 192,64 186,60 180,64 182,58 177,54 183,54" fill="#ffd978" />
            <!-- Ojo izquierdo sombrío + Visor táctico derecho iluminado lila/carmesí -->
            <g class="boss-eyes">
              <rect x="152" y="79" width="12" height="3.2" rx="1.5" fill="#e0aaff" />
              <polygon points="173,74 196,74 194,86 175,86" fill="#ff4d88" stroke="#ffd6e6" stroke-width="1.1" />
              <line x1="176" y1="80" x2="192" y2="80" stroke="#ffffff" stroke-width="1.5" />
            </g>
          </g>
        </svg>
      `;
    }

    // Jefe Final: El Rey de la Distancia
    return `
      <svg class="rescue-boss-svg" viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="El Rey de la Distancia, Jefe Final">
        <defs>
          <linearGradient id="king-void" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#07020e" />
            <stop offset="100%" stop-color="#000000" />
          </linearGradient>
          <linearGradient id="king-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fff1b8" />
            <stop offset="50%" stop-color="#f5c542" />
            <stop offset="100%" stop-color="#b57414" />
          </linearGradient>
        </defs>
        <!-- Grietas espaciales de luz morada y dorada -->
        <path d="M46 42 L86 78 L72 96 L112 126" fill="none" stroke="rgba(199,125,255,0.62)" stroke-width="2" stroke-linecap="round" />
        <path d="M294 38 L254 74 L268 92 L228 122" fill="none" stroke="rgba(245,197,66,0.65)" stroke-width="2" stroke-linecap="round" />
        <!-- Anillos orbitales + reloj/brújula astral quebrada -->
        <g class="boss-orbit-ring" opacity="0.88">
          <ellipse cx="170" cy="100" rx="92" ry="44" fill="none" stroke="rgba(245,197,66,0.62)" stroke-width="1.5" stroke-dasharray="10 6" />
          <ellipse cx="170" cy="100" rx="68" ry="82" fill="none" stroke="rgba(199,125,255,0.52)" stroke-width="1.2" />
          <line x1="170" y1="22" x2="170" y2="178" stroke="rgba(245,197,66,0.28)" stroke-width="1" />
          <line x1="88" y1="100" x2="252" y2="100" stroke="rgba(245,197,66,0.28)" stroke-width="1" />
        </g>
        <!-- Entidad espectral colosal -->
        <g class="boss-figure">
          <!-- Manto desgarrado en negro absoluto -->
          <path d="M96 202 L116 122 L138 100 L202 100 L224 122 L244 202 L220 184 L204 200 L184 182 L170 202 L156 182 L136 200 L120 184 Z" fill="url(#king-void)" stroke="rgba(245,197,66,0.55)" stroke-width="1.6" />
          <!-- Cabeza/rostro sin facciones -->
          <path d="M144 102 C138 72, 148 48, 170 46 C192 48, 202 72, 196 102 C188 118, 152 118, 144 102 Z" fill="#030106" stroke="rgba(199,125,255,0.45)" stroke-width="1.4" />
          <!-- Corona dorada flotante y fragmentada -->
          <polygon points="138,38 148,18 158,34" fill="url(#king-gold)" stroke="#fff7d6" stroke-width="1" />
          <polygon points="160,32 170,10 180,32 170,38" fill="url(#king-gold)" stroke="#fff7d6" stroke-width="1.1" />
          <polygon points="182,34 192,18 202,38" fill="url(#king-gold)" stroke="#fff7d6" stroke-width="1" />
          <!-- Ojos dorados/blancos ardientes -->
          <g class="boss-eyes" fill="#fff3b8">
            <path d="M150 76 L165 80 L156 84 Z" />
            <path d="M190 76 L175 80 L184 84 Z" />
          </g>
        </g>
      </svg>
    `;
  }

  function completeRescueBossVictory() {
    if (!activeRescueItem || rescueDefeated) return;
    rescueDefeated = true;
    clearRescueTimers();

    unlockRescueSeal(activeRescueItem.sealIndex);
    if (rescueBossStage) rescueBossStage.classList.add("is-defeated");
    if (rescueDialogue) rescueDialogue.textContent = activeRescueItem.defeatDialogue || "";

    if (activeRescueItem.bossType === "sentinel") {
      rescueRpsButtons.forEach((b) => {
        b.disabled = true;
      });
      if (rescueFinalDate) rescueFinalDate.textContent = "Sello 1 Desbloqueado • Día 26";
      if (rescueFinalText) rescueFinalText.textContent = activeRescueItem.victoryMessage || "";
      if (rescueFinalCard) rescueFinalCard.hidden = false;
      if (rescueReplayBtn) {
        rescueReplayBtn.textContent = activeRescueItem.replayButtonText || "Volver a pelear";
        rescueReplayBtn.hidden = false;
      }
      playSimonVictoryChime();
      triggerSoftVibrate([30, 40, 60]);
      launchCelebrationBurst(30);
    } else if (activeRescueItem.bossType === "strategist") {
      tttOver = true;
      tttCells.forEach((btn) => {
        btn.disabled = true;
      });
      if (rescueTttRetryBtn) rescueTttRetryBtn.hidden = true;
      if (rescueFinalDate) rescueFinalDate.textContent = "Sello 2 Desbloqueado • Día 27";
      if (rescueFinalText) rescueFinalText.textContent = activeRescueItem.victoryMessage || "";
      if (rescueFinalCard) rescueFinalCard.hidden = false;
      if (rescueReplayBtn) {
        rescueReplayBtn.textContent = activeRescueItem.replayButtonText || "Jugar revancha";
        rescueReplayBtn.hidden = false;
      }
      playSimonVictoryChime();
      triggerSoftVibrate([30, 40, 60]);
      launchCelebrationBurst(32);
    } else if (activeRescueItem.bossType === "king") {
      // Jefe Final derrotado -> transición dramática a Escena del Rescate de Gabo
      reflexHp = 0;
      syncReflexHud();
      if (rescueReflexArena) rescueReflexArena.hidden = true;
      if (rescueHpWrap) rescueHpWrap.hidden = true;
      launchCelebrationBurst(36);
      playSimonVictoryChime();
      triggerSoftVibrate([40, 40, 80]);

      scheduleRescueTimer(() => {
        if (!activeRescueItem || activeRescueItem.bossType !== "king") return;
        if (rescueBossStage) rescueBossStage.hidden = true;
        if (rescueGaboScene) rescueGaboScene.hidden = false;
        if (rescueGaboFrame) rescueGaboFrame.classList.remove("is-hug-glow");
        if (rescueGaboPortrait) {
          rescueGaboPortrait.style.backgroundImage = 'url("img/Imagen%202.webp")';
          rescueGaboPortrait.style.backgroundSize = "300% 200%";
          rescueGaboPortrait.style.backgroundPosition = "100% 100%";
          rescueGaboPortrait.setAttribute("aria-label", "Gabo conmovido tras ser rescatado");
        }
        if (rescueDialogue) {
          rescueDialogue.textContent = activeRescueItem.rescueStep1Dialogue || "";
        }
        if (rescueUntieBtn) {
          rescueUntieBtn.textContent =
            activeRescueItem.rescueButtonText || "Desatar y abrazar a Gabo";
          rescueUntieBtn.hidden = false;
        }
      }, 650);
    }
  }

  // --- Día 26: Piedra, Papel o Tijera ---
  function initRpsArena(item) {
    rpsPlayerScore = 0;
    rpsBossScore = 0;
    rpsBusy = false;
    if (rescueRpsArena) rescueRpsArena.hidden = false;
    if (rescueRpsScore) rescueRpsScore.textContent = "Andreita: 0 — Centinela: 0";
    if (rescueRpsPlayerPick) rescueRpsPlayerPick.textContent = "❓";
    if (rescueRpsBossPick) rescueRpsBossPick.textContent = "❓";
    rescueRpsButtons.forEach((b) => {
      b.disabled = false;
    });
  }

  function handleRpsChoice(playerPick) {
    if (!activeRescueItem || activeRescueItem.bossType !== "sentinel" || rescueDefeated || rpsBusy) {
      return;
    }
    rpsBusy = true;
    rescueRpsButtons.forEach((b) => {
      b.disabled = true;
    });

    if (rescueRpsPlayerPick) {
      rescueRpsPlayerPick.textContent = RPS_EMOJI[playerPick];
      rescueRpsPlayerPick.classList.add("is-shaking");
    }
    if (rescueRpsBossPick) {
      rescueRpsBossPick.textContent = "🌀";
      rescueRpsBossPick.classList.add("is-shaking");
    }

    playSimonTone(440, 100, "sine");

    scheduleRescueTimer(() => {
      if (!activeRescueItem || rescueDefeated) return;
      const choices = ["piedra", "papel", "tijera"];
      const bossPick = choices[Math.floor(Math.random() * choices.length)];

      if (rescueRpsPlayerPick) rescueRpsPlayerPick.classList.remove("is-shaking");
      if (rescueRpsBossPick) {
        rescueRpsBossPick.classList.remove("is-shaking");
        rescueRpsBossPick.textContent = RPS_EMOJI[bossPick];
      }

      const wins =
        (playerPick === "piedra" && bossPick === "tijera") ||
        (playerPick === "papel" && bossPick === "piedra") ||
        (playerPick === "tijera" && bossPick === "papel");
      const tie = playerPick === bossPick;

      const lines = activeRescueItem.turnDialogues || {};
      if (tie) {
        const pool = lines.tie || ["Empate..."];
        if (rescueDialogue) rescueDialogue.textContent = pool[Math.floor(Math.random() * pool.length)];
        playSimonTone(523.25, 110, "triangle");
      } else if (wins) {
        rpsPlayerScore += 1;
        const pool = lines.playerWin || ["¡Me diste!"];
        if (rescueDialogue) rescueDialogue.textContent = pool[Math.floor(Math.random() * pool.length)];
        triggerBossVisualPulse("is-hit");
        playSimonTone(783.99, 140, "sine");
        triggerSoftVibrate(20);
      } else {
        rpsBossScore += 1;
        const pool = lines.bossWin || ["¡Ja! Punto para mí."];
        if (rescueDialogue) rescueDialogue.textContent = pool[Math.floor(Math.random() * pool.length)];
        triggerBossVisualPulse("is-boss-surge");
        playSimonTone(260, 150, "sawtooth");
      }

      if (rescueRpsScore) {
        rescueRpsScore.textContent = `Andreita: ${rpsPlayerScore} — Centinela: ${rpsBossScore}`;
      }

      const winTarget = activeRescueItem.winTarget || 3;
      if (rpsPlayerScore >= winTarget) {
        completeRescueBossVictory();
        return;
      }

      rpsBusy = false;
      rescueRpsButtons.forEach((b) => {
        b.disabled = false;
      });
    }, 350);
  }

  // --- Día 27: Gato Infinito 3x3 ---
  function getTttWinLine(movesList) {
    if (movesList.length < 3) return null;
    const set = new Set(movesList);
    for (let i = 0; i < TTT_WIN_LINES.length; i++) {
      const [a, b, c] = TTT_WIN_LINES[i];
      if (set.has(a) && set.has(b) && set.has(c)) return [a, b, c];
    }
    return null;
  }

  function renderTttBoard(winLine) {
    const playerFading = !tttOver && tttPlayerMoves.length === 3 ? tttPlayerMoves[0] : -1;
    const bossFading = !tttOver && tttBossMoves.length === 3 ? tttBossMoves[0] : -1;
    const winSet = new Set(winLine || []);

    tttCells.forEach((btn, idx) => {
      const isPlayer = tttPlayerMoves.includes(idx);
      const isBoss = tttBossMoves.includes(idx);
      btn.textContent = isPlayer ? "💜" : isBoss ? "✖" : "";
      btn.classList.toggle("is-boss-mark", isBoss);
      btn.classList.toggle("fading-piece", idx === playerFading || idx === bossFading);
      btn.classList.toggle("is-win-cell", winSet.has(idx));
      btn.disabled = tttOver || tttBusy || isPlayer || isBoss;
    });
  }

  function findWinningTttMove(currentMoves, opponentMoves) {
    const occupied = new Set([...currentMoves, ...opponentMoves]);
    const simulatedBase = currentMoves.length === 3 ? currentMoves.slice(1) : currentMoves.slice();
    for (let i = 0; i < 9; i++) {
      if (occupied.has(i)) continue;
      if (getTttWinLine([...simulatedBase, i])) return i;
    }
    return -1;
  }

  function initTttArena() {
    tttPlayerMoves = [];
    tttBossMoves = [];
    tttBusy = false;
    tttOver = false;
    tttCells = [];

    if (rescueTttArena) rescueTttArena.hidden = false;
    if (rescueTttRetryBtn) rescueTttRetryBtn.hidden = true;
    if (rescueTttStatus) {
      rescueTttStatus.textContent = "Tu turno (💜) • Máx. 3 fichas por jugador";
    }

    if (rescueTttGrid) {
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < 9; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "rescue-ttt-cell";
        btn.dataset.tttIdx = String(i);
        btn.setAttribute("aria-label", `Casilla ${i + 1}`);
        btn.addEventListener("click", () => handleTttPlayerMove(i));
        tttCells.push(btn);
        fragment.appendChild(btn);
      }
      rescueTttGrid.innerHTML = "";
      rescueTttGrid.appendChild(fragment);
    }
    renderTttBoard(null);
  }

  function handleTttPlayerMove(cellIdx) {
    if (!activeRescueItem || activeRescueItem.bossType !== "strategist" || tttOver || tttBusy) {
      return;
    }
    if (tttPlayerMoves.includes(cellIdx) || tttBossMoves.includes(cellIdx)) return;

    if (tttPlayerMoves.length === 3) {
      tttPlayerMoves.shift();
    }
    tttPlayerMoves.push(cellIdx);
    playSimonTone(659.25, 110, "sine");

    const playerWin = getTttWinLine(tttPlayerMoves);
    if (playerWin) {
      tttOver = true;
      renderTttBoard(playerWin);
      if (rescueTttStatus) rescueTttStatus.textContent = "¡Tres en línea! Cerradura desactivada ✨";
      completeRescueBossVictory();
      return;
    }

    tttBusy = true;
    if (rescueTttStatus) rescueTttStatus.textContent = "El Estratega está analizando...";
    renderTttBoard(null);

    scheduleRescueTimer(() => {
      if (!activeRescueItem || tttOver) return;
      const occupied = new Set([...tttPlayerMoves, ...tttBossMoves]);
      const empty = [];
      for (let i = 0; i < 9; i++) {
        if (!occupied.has(i)) empty.push(i);
      }
      if (empty.length === 0) return;

      // 1. Take immediate win if available
      let move = findWinningTttMove(tttBossMoves, tttPlayerMoves);

      // 2. Block player's immediate win ~75% of the time (considering player's FIFO piece disappearing)
      const blockChance =
        typeof activeRescueItem.aiBlockChance === "number" ? activeRescueItem.aiBlockChance : 0.75;
      if (move === -1 && Math.random() < blockChance) {
        move = findWinningTttMove(tttPlayerMoves, tttBossMoves);
      }

      // 3. Strategic fallback (center > corners > edges)
      if (move === -1) {
        const preferred = [4, 0, 2, 6, 8, 1, 3, 5, 7].filter((i) => !occupied.has(i));
        move =
          Math.random() < 0.65
            ? preferred[0]
            : empty[Math.floor(Math.random() * empty.length)];
      }

      if (tttBossMoves.length === 3) {
        tttBossMoves.shift();
      }
      tttBossMoves.push(move);
      playSimonTone(320, 120, "triangle");

      const bossWin = getTttWinLine(tttBossMoves);
      if (bossWin) {
        tttOver = true;
        tttBusy = false;
        renderTttBoard(bossWin);
        triggerBossVisualPulse("is-boss-surge");
        if (rescueDialogue) {
          rescueDialogue.textContent =
            activeRescueItem.bossWinDialogue || "Casi me engañas... OTRA VEEEZ";
        }
        if (rescueTttStatus) rescueTttStatus.textContent = "El Estratega bloqueó el paso";
        if (rescueTttRetryBtn) rescueTttRetryBtn.hidden = false;
        return;
      }

      tttBusy = false;
      if (rescueTttStatus) {
        rescueTttStatus.textContent = "Tu turno (💜) • La ficha parpadeante desaparecerá";
      }
      renderTttBoard(null);
    }, 450);
  }

  // --- Día 28: Jefe Final • Desafío de Reflejos 3x3 (18 golpes en 25s) ---
  function syncReflexHud() {
    if (!activeRescueItem) return;
    const maxHp = activeRescueItem.maxHp || 18;
    const clampedHp = Math.max(0, Math.min(maxHp, reflexHp));
    if (rescueHpLabel) rescueHpLabel.textContent = `HP: ${clampedHp} / ${maxHp}`;
    if (rescueTimerLabel) rescueTimerLabel.textContent = `Tiempo: ${Math.max(0, reflexTimeLeft)}s`;
    if (rescueHpFill) {
      rescueHpFill.style.width = `${((clampedHp / maxHp) * 100).toFixed(1)}%`;
    }
  }

  function clearReflexCell(idx) {
    const cell = reflexCells[idx];
    reflexActiveMap.delete(idx);
    if (!cell) return;
    cell.textContent = "";
    cell.classList.remove("is-target-heart", "is-target-crit", "is-target-trap");
  }

  function spawnReflexFloat(cellEl, text, isTrap) {
    if (!cellEl) return;
    const tag = document.createElement("span");
    tag.className = `rescue-float-fb ${isTrap ? "rescue-float-fb--trap" : "rescue-float-fb--hit"}`;
    tag.textContent = text;
    cellEl.appendChild(tag);
    setTimeout(() => tag.remove(), 660);
  }

  function spawnNextReflexTarget() {
    if (!reflexRunning || !activeRescueItem || rescueDefeated) return;

    // Clear previous expired targets cleanly if too crowded
    if (reflexActiveMap.size >= 2) {
      const oldestKey = reflexActiveMap.keys().next().value;
      clearReflexCell(oldestKey);
    }

    const freeIndices = [];
    for (let i = 0; i < 9; i++) {
      if (!reflexActiveMap.has(i)) freeIndices.push(i);
    }
    if (freeIndices.length > 0) {
      const idx = freeIndices[Math.floor(Math.random() * freeIndices.length)];
      const roll = Math.random();
      let kind = "heart";
      let icon = "💜";
      if (roll < 0.56) {
        kind = "heart";
        icon = "💜";
      } else if (roll < 0.78) {
        kind = "crit";
        icon = "✨";
      } else {
        kind = "trap";
        icon = Math.random() < 0.5 ? "⏰" : "💣";
      }

      reflexActiveMap.set(idx, kind);
      const cell = reflexCells[idx];
      if (cell) {
        cell.textContent = icon;
        cell.classList.add(
          kind === "heart"
            ? "is-target-heart"
            : kind === "crit"
              ? "is-target-crit"
              : "is-target-trap"
        );
      }

      const lifespan = kind === "crit" ? 860 : 1020;
      scheduleRescueTimer(() => {
        if (reflexActiveMap.get(idx) === kind) {
          clearReflexCell(idx);
        }
      }, lifespan);
    }

    const minMs = activeRescueItem.spawnMinMs || 650;
    const maxMs = activeRescueItem.spawnMaxMs || 850;
    const nextDelay = minMs + Math.random() * (maxMs - minMs);
    scheduleRescueTimer(spawnNextReflexTarget, nextDelay);
  }

  function handleReflexCellTap(idx) {
    if (!reflexRunning || !activeRescueItem || rescueDefeated) return;
    const kind = reflexActiveMap.get(idx);
    if (!kind) return;

    const maxHp = activeRescueItem.maxHp || 18;
    const cell = reflexCells[idx];
    clearReflexCell(idx);

    if (kind === "heart") {
      reflexHp = Math.max(0, reflexHp - 1);
      spawnReflexFloat(cell, "-1", false);
      triggerBossVisualPulse("is-hit");
      playSimonTone(659.25, 110, "sine");
      triggerSoftVibrate(15);
    } else if (kind === "crit") {
      reflexHp = Math.max(0, reflexHp - 2);
      spawnReflexFloat(cell, "-2 💥", false);
      triggerBossVisualPulse("is-hit");
      playSimonTone(880, 140, "triangle");
      triggerSoftVibrate(22);
    } else {
      reflexHp = Math.min(maxHp, reflexHp + 2);
      spawnReflexFloat(cell, "¡Trampa!", true);
      triggerBossVisualPulse("is-boss-surge");
      playSimonTone(220, 160, "sawtooth");
      triggerSoftVibrate([20, 20, 20]);
    }

    syncReflexHud();
    if (reflexHp <= 0) {
      completeRescueBossVictory();
    }
  }

  function startReflexBattle() {
    if (!activeRescueItem || activeRescueItem.bossType !== "king" || rescueDefeated) return;
    clearRescueTimers();
    reflexHp = activeRescueItem.maxHp || 18;
    reflexTimeLeft = activeRescueItem.durationSec || 25;
    reflexRunning = true;
    reflexActiveMap.clear();
    for (let i = 0; i < 9; i++) clearReflexCell(i);

    if (rescueReflexStartBtn) rescueReflexStartBtn.hidden = true;
    if (rescueReflexRetryBtn) rescueReflexRetryBtn.hidden = true;
    if (rescueReflexFailMsg) rescueReflexFailMsg.hidden = true;
    syncReflexHud();

    spawnNextReflexTarget();

    rescueIntervalId = setInterval(() => {
      if (!reflexRunning || !activeRescueItem || rescueDefeated) {
        clearRescueTimers();
        return;
      }
      reflexTimeLeft -= 1;
      syncReflexHud();
      if (reflexTimeLeft <= 0) {
        clearRescueTimers();
        for (let i = 0; i < 9; i++) clearReflexCell(i);
        if (rescueDialogue) {
          rescueDialogue.textContent =
            activeRescueItem.timeoutDialogue ||
            "¡El tiempo se acabó! Vuelve a intentarlo.";
        }
        if (rescueReflexFailMsg) {
          rescueReflexFailMsg.textContent = `Te faltaron ${reflexHp} golpe${reflexHp === 1 ? "" : "s"} para vencer al Rey de la Distancia.`;
          rescueReflexFailMsg.hidden = false;
        }
        if (rescueReflexRetryBtn) rescueReflexRetryBtn.hidden = false;
      }
    }, 1000);
  }

  function initReflexArena(item) {
    reflexHp = item.maxHp || 18;
    reflexTimeLeft = item.durationSec || 25;
    reflexRunning = false;
    reflexCells = [];
    reflexActiveMap.clear();

    if (rescueHpWrap) rescueHpWrap.hidden = false;
    if (rescueReflexArena) rescueReflexArena.hidden = false;
    if (rescueReflexStartBtn) rescueReflexStartBtn.hidden = false;
    if (rescueReflexFailMsg) rescueReflexFailMsg.hidden = true;
    if (rescueReflexRetryBtn) rescueReflexRetryBtn.hidden = true;

    if (rescueReflexGrid) {
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < 9; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "rescue-reflex-cell";
        btn.dataset.reflexIdx = String(i);
        btn.setAttribute("aria-label", `Objetivo ${i + 1}`);
        btn.addEventListener("click", () => handleReflexCellTap(i));
        reflexCells.push(btn);
        fragment.appendChild(btn);
      }
      rescueReflexGrid.innerHTML = "";
      rescueReflexGrid.appendChild(fragment);
    }
    syncReflexHud();
  }

  function initRescueBossView(item) {
    clearRescueTimers();
    activeRescueItem = item;
    rescueDefeated = false;

    if (rescueBadge) rescueBadge.textContent = item.badge || `Día ${item.day}`;
    if (rescueLore) rescueLore.textContent = item.missionLore || "";
    renderRescueSeals(item.sealIndex);

    if (rescueBossName) rescueBossName.textContent = item.bossName || "";
    if (rescueBossSubtitle) rescueBossSubtitle.textContent = item.bossSubtitle || "";
    if (rescueBossArt) rescueBossArt.innerHTML = buildRescueBossSVG(item.bossType);
    if (rescueBossStage) {
      rescueBossStage.hidden = false;
      rescueBossStage.classList.remove(
        "is-defeated",
        "is-hit",
        "is-boss-surge",
        "is-boss-sentinel",
        "is-boss-strategist",
        "is-boss-king"
      );
      rescueBossStage.classList.add(`is-boss-${item.bossType}`);
      triggerBossVisualPulse("is-entering");
    }

    if (rescueGaboScene) rescueGaboScene.hidden = true;
    if (rescueUntieBtn) rescueUntieBtn.hidden = true;
    if (rescueHpWrap) rescueHpWrap.hidden = true;
    if (rescueRpsArena) rescueRpsArena.hidden = true;
    if (rescueTttArena) rescueTttArena.hidden = true;
    if (rescueReflexArena) rescueReflexArena.hidden = true;
    if (rescueFinalCard) rescueFinalCard.hidden = true;
    if (rescueFinalText) rescueFinalText.textContent = "";
    if (rescueReplayBtn) rescueReplayBtn.hidden = true;
    if (rescueAdminWinBtn) rescueAdminWinBtn.hidden = !isAdminMode;

    if (rescueDialogue) {
      rescueDialogue.textContent = "...";
      scheduleRescueTimer(() => {
        if (activeRescueItem === item && !rescueDefeated && rescueDialogue) {
          rescueDialogue.textContent = item.introDialogue || "";
        }
      }, 360);
    }

    if (item.bossType === "sentinel") {
      initRpsArena(item);
    } else if (item.bossType === "strategist") {
      initTttArena();
    } else if (item.bossType === "king") {
      initReflexArena(item);
    }
  }

  rescueRpsButtons.forEach((btn) => {
    btn.addEventListener("click", () => handleRpsChoice(btn.dataset.rps));
  });

  if (rescueTttRetryBtn) {
    rescueTttRetryBtn.addEventListener("click", () => {
      if (!activeRescueItem || activeRescueItem.bossType !== "strategist") return;
      if (rescueDialogue) rescueDialogue.textContent = activeRescueItem.introDialogue || "";
      initTttArena();
    });
  }

  if (rescueReflexStartBtn) {
    rescueReflexStartBtn.addEventListener("click", startReflexBattle);
  }

  if (rescueReflexRetryBtn) {
    rescueReflexRetryBtn.addEventListener("click", startReflexBattle);
  }

  if (rescueUntieBtn) {
    rescueUntieBtn.addEventListener("click", () => {
      if (!activeRescueItem || activeRescueItem.bossType !== "king") return;
      if (rescueGaboFrame) rescueGaboFrame.classList.add("is-hug-glow");
      if (rescueGaboPortrait) {
        rescueGaboPortrait.style.backgroundImage = 'url("img/Imagen%203.webp")';
        rescueGaboPortrait.style.backgroundSize = "cover";
        rescueGaboPortrait.style.backgroundPosition = "center";
        rescueGaboPortrait.setAttribute("aria-label", "Gabo abrazando a Andreita tras el rescate");
        rescueGaboPortrait.classList.remove("is-pop");
        void rescueGaboPortrait.offsetWidth;
        rescueGaboPortrait.classList.add("is-pop");
      }
      if (rescueUntieBtn) rescueUntieBtn.hidden = true;
      if (rescueFinalDate) rescueFinalDate.textContent = "Misión Cumplida • Gabo Rescatado 💜";
      if (rescueFinalText) rescueFinalText.textContent = activeRescueItem.victoryMessage || "";
      if (rescueFinalCard) rescueFinalCard.hidden = false;
      if (rescueReplayBtn) {
        rescueReplayBtn.textContent = activeRescueItem.replayButtonText || "Volver a pelear";
        rescueReplayBtn.hidden = false;
      }
      playSimonVictoryChime();
      triggerSoftVibrate([30, 40, 60]);
      launchCelebrationBurst(36);
    });
  }

  if (rescueReplayBtn) {
    rescueReplayBtn.addEventListener("click", () => {
      if (!activeRescueItem) return;
      initRescueBossView(activeRescueItem);
    });
  }

  if (rescueAdminWinBtn) {
    rescueAdminWinBtn.addEventListener("click", () => {
      if (!isAdminMode || !activeRescueItem || rescueDefeated) return;
      completeRescueBossVictory();
    });
  }

  // --- Day 29: Te amoooooooo... infinito minimalista ---
  function clearInfiniteLoveTimer() {
    if (infiniteLoveTimerId) {
      clearTimeout(infiniteLoveTimerId);
      infiniteLoveTimerId = null;
    }
    infiniteLoveTextNode = null;
    infiniteLoveAutoFollow = true;
    infiniteLoveUserTouching = false;
  }

  function initInfiniteLoveView(item) {
    clearInfiniteLoveTimer();
    activeInfiniteLoveItem = item;
    if (!infiniteLoveText || !infiniteLoveScroller) return;

    const prefix = item.basePrefix || "Te am";
    const ch = item.repeatChar || "o";
    infiniteLoveTextNode = document.createTextNode("");
    infiniteLoveText.textContent = "";
    infiniteLoveText.appendChild(infiniteLoveTextNode);
    infiniteLoveScroller.scrollLeft = 0;
    infiniteLoveAutoFollow = true;
    infiniteLoveUserTouching = false;

    let prefixIndex = 0;

    function typeNextChar() {
      if (!activeInfiniteLoveItem || !infiniteLoveTextNode || !infiniteLoveScroller) return;

      if (prefixIndex < prefix.length) {
        infiniteLoveTextNode.appendData(prefix[prefixIndex]);
        prefixIndex += 1;
        infiniteLoveTimerId = setTimeout(typeNextChar, 90);
        return;
      }

      infiniteLoveTextNode.appendData(ch);

      // Smoothly glide right following the newly typed "o" once it reaches past the screen
      if (infiniteLoveAutoFollow && !infiniteLoveUserTouching) {
        const maxScroll = infiniteLoveScroller.scrollWidth - infiniteLoveScroller.clientWidth;
        if (maxScroll > 0) {
          infiniteLoveScroller.scrollLeft = maxScroll;
        }
      }

      infiniteLoveTimerId = setTimeout(typeNextChar, 85);
    }

    infiniteLoveTimerId = setTimeout(typeNextChar, 140);
  }

  if (infiniteLoveScroller) {
    infiniteLoveScroller.addEventListener(
      "pointerdown",
      () => {
        infiniteLoveUserTouching = true;
      },
      { passive: true }
    );
    window.addEventListener("pointerup", () => {
      infiniteLoveUserTouching = false;
    });
    infiniteLoveScroller.addEventListener(
      "touchstart",
      () => {
        infiniteLoveUserTouching = true;
      },
      { passive: true }
    );
    infiniteLoveScroller.addEventListener(
      "touchend",
      () => {
        infiniteLoveUserTouching = false;
      },
      { passive: true }
    );

    infiniteLoveScroller.addEventListener(
      "scroll",
      () => {
        if (!activeInfiniteLoveItem || !infiniteLoveTextNode) return;
        const maxScroll = infiniteLoveScroller.scrollWidth - infiniteLoveScroller.clientWidth;
        const remaining = maxScroll - infiniteLoveScroller.scrollLeft;

        // If the user swipes back left to re-read "Te am...", pause auto-follow until they return near the tip
        if (infiniteLoveUserTouching && remaining > 140) {
          infiniteLoveAutoFollow = false;
        } else if (remaining < 90) {
          infiniteLoveAutoFollow = true;
        }

        // If the user scrolls fast toward the right edge, append 30 more "o"s so it never ends
        if (infiniteLoveUserTouching && remaining < 220) {
          const ch = activeInfiniteLoveItem.repeatChar || "o";
          const chunkSize = activeInfiniteLoveItem.appendChunkSize || 30;
          infiniteLoveTextNode.appendData(ch.repeat(chunkSize));
        }
      },
      { passive: true }
    );

    infiniteLoveScroller.addEventListener(
      "wheel",
      (event) => {
        if (!activeInfiniteLoveItem) return;
        if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
          event.preventDefault();
          infiniteLoveScroller.scrollLeft += event.deltaY;
          const remaining =
            infiniteLoveScroller.scrollWidth -
            (infiniteLoveScroller.scrollLeft + infiniteLoveScroller.clientWidth);
          infiniteLoveAutoFollow = remaining < 120;
        }
      },
      { passive: false }
    );
  }

  redeemCouponBtn.addEventListener("click", () => {
    if (!activeDayNumber || isCouponRedeemed(activeDayNumber)) return;
    redeemCoupon(activeDayNumber);
    syncCouponUI(activeDayNumber);
    renderCalendar();
    launchCelebrationBurst(12);
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-close-modal");
      closeModal(document.getElementById(targetId));
    });
  });

  [surpriseModal, lockedModal].forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal(surpriseModal);
      closeModal(lockedModal);
      return;
    }

    if (
      activeHangmanItem &&
      !surpriseModal.hidden &&
      !hangmanSurpriseView.hidden &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      const upper = event.key.toUpperCase();
      if (HANGMAN_ALPHABET.includes(upper)) {
        handleHangmanGuess(upper);
      }
      return;
    }

    if (
      activeHackerItem &&
      !surpriseModal.hidden &&
      !hackerSurpriseView.hidden &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      if (event.key === "Backspace") {
        event.preventDefault();
        handleHackerBackspace();
      } else if (event.key === "Enter") {
        event.preventDefault();
        submitHackerGuess();
      } else {
        const upper = event.key.toUpperCase();
        if (/^[A-Z]$/.test(upper)) {
          handleHackerLetterInput(upper);
        }
      }
    }
  });

  // --------------------------------------------------------------------------
  // Modo Vista Previa (?admin=true)
  // --------------------------------------------------------------------------

  if (isAdminMode && adminBanner) {
    adminBanner.hidden = false;
    adminResetBtn.addEventListener("click", () => {
      state = {
        openedDays: [],
        redeemedCoupons: {},
        hangmanGuessed: [],
        constellationLit: []
      };
      saveState();
      renderCalendar();
      adminResetBtn.textContent = "Progreso reiniciado";
      window.setTimeout(() => {
        adminResetBtn.textContent = "Reiniciar progreso guardado";
      }, 1800);
    });
  }

  // --------------------------------------------------------------------------
  // Partículas ligeras sin emojis al abrir regalo o canjear cupón
  // --------------------------------------------------------------------------

  function launchCelebrationBurst(count) {
    if (!celebrationLayer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const colors = ["#f2c97d", "#d8c2f8", "#fcfaf7", "#e0536d"];
    for (let i = 0; i < count; i += 1) {
      const particle = document.createElement("span");
      particle.className = "celebration-particle";
      particle.style.background = colors[i % colors.length];

      const startX = 25 + Math.random() * 50;
      const startY = 38 + Math.random() * 28;
      const tx = (Math.random() - 0.5) * 180;
      const ty = -70 - Math.random() * 130;

      particle.style.left = `${startX}vw`;
      particle.style.top = `${startY}vh`;
      particle.style.setProperty("--tx", `${tx}px`);
      particle.style.setProperty("--ty", `${ty}px`);

      celebrationLayer.appendChild(particle);
      particle.addEventListener("animationend", () => particle.remove(), { once: true });
    }
  }

  // Inicializar aplicación
  renderCalendar();
  startCountdownLoop();
})();
