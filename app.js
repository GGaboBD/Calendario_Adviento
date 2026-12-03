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
  let state = loadState();
  let countdownTargets = [];
  let countdownTimerId = null;

  // --------------------------------------------------------------------------
  // Persistencia en localStorage
  // --------------------------------------------------------------------------

  function loadState() {
    const fallback = { openedDays: [], redeemedCoupons: {} };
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
            : {}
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
    } else {
      tickCountdowns();
      startCountdownLoop();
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

  function openSurpriseModal(item) {
    activeDayNumber = item.day;
    surpriseModalCard.classList.remove("is-artwork-mode", "is-story-mode");
    standardSurpriseView.hidden = true;
    artworkSurpriseView.hidden = true;
    storySurpriseView.hidden = true;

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
      surpriseModalCard.classList.remove("is-artwork-mode", "is-story-mode");
    }
    if (modalEl === lockedModal) {
      activeLockedDay = null;
    }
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
    }
  });

  // --------------------------------------------------------------------------
  // Modo Vista Previa (?admin=true)
  // --------------------------------------------------------------------------

  if (isAdminMode && adminBanner) {
    adminBanner.hidden = false;
    adminResetBtn.addEventListener("click", () => {
      state = { openedDays: [], redeemedCoupons: {} };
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
