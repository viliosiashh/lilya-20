/* ============================================================
   xX_Лилия_Xx — MySpace 2006 birthday profile
   ============================================================ */

(function () {
  "use strict";

  /* ---------- пароль ---------- */

  var passwordGate = document.getElementById("password-gate");
  if (passwordGate) {
    var passwordForm = document.getElementById("password-form");
    var passwordInput = document.getElementById("password-input");
    var passwordError = document.getElementById("password-error");
    var PASSWORD = "My-Drop-Site";

    passwordForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (passwordInput.value === PASSWORD) {
        passwordGate.style.display = "none";
      } else {
        if (passwordError) passwordError.hidden = false;
      }
    });
  }

  /* ---------- тосты ---------- */

  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 3400);
  }

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-toast]");
    if (!trigger) return;
    if (trigger.tagName === "A") event.preventDefault();
    showToast(trigger.getAttribute("data-toast"));
  });

  /* ---------- поиск и комментарии ---------- */

  var searchForm = document.getElementById("search-form");
  var searchInput = document.getElementById("search-input");

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var query = searchInput.value.trim();
      if (query) {
        showToast("«" + query + "»? В 2006-м поиск не нашёл, зато Лилия точно есть ♥");
      } else {
        showToast("Введи запрос — или просто напиши «с днём рождения» ♥");
      }
    });
  }

  var commentForm = document.getElementById("comment-form");
  var commentInput = document.getElementById("comment-input");
  var commentsTitle = document.getElementById("comments-title");

  if (commentForm && commentInput) {
    commentForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var text = commentInput.value.trim();
      if (!text) {
        showToast("Сначала напиши что-нибудь тёплое ♥");
        commentInput.focus();
        return;
      }

      var now = new Date();
      var time = now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

      var article = document.createElement("article");
      article.className = "comment";

      var avatar = document.createElement("div");
      avatar.className = "avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = "Т";

      var body = document.createElement("div");

      var name = document.createElement("span");
      name.className = "comment-name";
      name.textContent = "Ты";

      var date = document.createElement("span");
      date.className = "comment-date";
      date.textContent = "12/12/2026 " + time;

      var message = document.createElement("p");
      message.className = "comment-text";
      message.textContent = text;

      body.appendChild(name);
      body.appendChild(date);
      body.appendChild(message);
      article.appendChild(avatar);
      article.appendChild(body);
      commentForm.parentNode.insertBefore(article, commentForm);

      var count = commentForm.parentNode.querySelectorAll(".comment").length;
      if (commentsTitle) commentsTitle.textContent = "Comments (" + count + ")";

      commentInput.value = "";
      showToast("Комментарий добавлен ♥ (до перезагрузки страницы)");
    });
  }

  /* ---------- лайтбокс ---------- */

  var photos = [
    { src: "photos/01.jpg", caption: "улыбка, от которой становится теплее" },
    { src: "photos/02.jpg", caption: "тот самый смех ♥" },
    { src: "photos/03.jpg", caption: "взгляд, в котором столько всего" },
    { src: "photos/04.jpg", caption: "красотка на все 100" },
    { src: "photos/05.jpg", caption: "солнечный свет и хорошее настроение" },
    { src: "photos/06.jpg", caption: "момент, который хочется сохранить" },
    { src: "photos/07.jpg", caption: "прогулка, разговоры, лето" },
    { src: "photos/08.jpg", caption: "ещё одно тёплое воспоминание" },
    { src: "photos/09.jpg", caption: "сияй, Лилия, сияй ✨" },
    { src: "photos/10.jpg", caption: "20 лет — и всё только начинается" },
    { src: "photos/11.jpg", caption: "дружба, которую никакой кризис не сломает" }
  ];

  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lb-img");
  var lightboxCaption = document.getElementById("lb-caption");
  var lightboxCount = document.getElementById("lb-count");
  var lightboxClose = document.getElementById("lb-close");
  var lightboxPrev = document.getElementById("lb-prev");
  var lightboxNext = document.getElementById("lb-next");
  var currentPhoto = 0;
  var lastFocused = null;

  function renderPhoto(index) {
    currentPhoto = (index + photos.length) % photos.length;
    var photo = photos[currentPhoto];
    lightboxImg.src = photo.src;
    lightboxImg.alt = "Лилия — " + photo.caption;
    lightboxCaption.textContent = photo.caption;
    lightboxCount.textContent = (currentPhoto + 1) + " / " + photos.length;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    lastFocused = document.activeElement;
    renderPhoto(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  document.addEventListener("click", function (event) {
    var photoButton = event.target.closest(".photo-open");
    if (!photoButton) return;
    var index = parseInt(photoButton.getAttribute("data-index"), 10);
    openLightbox(isNaN(index) ? 0 : index);
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", function () { renderPhoto(currentPhoto - 1); });
  if (lightboxNext) lightboxNext.addEventListener("click", function () { renderPhoto(currentPhoto + 1); });

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (!lightbox || !lightbox.classList.contains("open")) return;

    if (event.key === "Escape") {
      closeLightbox();
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      renderPhoto(currentPhoto - 1);
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      renderPhoto(currentPhoto + 1);
      return;
    }
    if (event.key === "Tab") {
      var focusable = [lightboxClose, lightboxPrev, lightboxNext].filter(Boolean);
      var index = focusable.indexOf(document.activeElement);
      event.preventDefault();
      if (event.shiftKey) {
        index = index <= 0 ? focusable.length - 1 : index - 1;
      } else {
        index = (index + 1) % focusable.length;
      }
      focusable[index].focus();
    }
  });

  /* ---------- счётчик посетителей ---------- */

  var counter = document.getElementById("visitor-counter");

  function startCounter() {
    if (!counter) return;
    var target = parseInt(counter.getAttribute("data-target"), 10) || 20260;
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function paint(value) {
      counter.textContent = String(Math.round(value)).padStart(6, "0");
    }

    if (prefersReduced) {
      paint(target);
      return;
    }

    var started = null;
    var duration = 1600;

    function step(timestamp) {
      if (!started) started = timestamp;
      var progress = Math.min((timestamp - started) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      paint(target * eased);
      if (progress < 1) window.requestAnimationFrame(step);
    }

    window.requestAnimationFrame(step);
  }

  if (counter && "IntersectionObserver" in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        startCounter();
        counterObserver.disconnect();
      }
    }, { threshold: 0.4 });
    counterObserver.observe(counter);
  } else {
    startCounter();
  }

  /* ---------- 8-битная мелодия ---------- */

  var player = document.getElementById("player");
  var playButton = document.getElementById("play-btn");
  var progress = document.getElementById("progress");
  var progressFill = document.getElementById("progress-fill");
  var timeLabel = document.getElementById("time");

  var TOTAL = 16;
  var melody = [
    ["G4", 0.0, 0.30], ["G4", 0.3, 0.30], ["A4", 0.6, 0.55], ["G4", 1.2, 0.55],
    ["C5", 1.8, 0.55], ["B4", 2.4, 1.10],
    ["G4", 3.6, 0.30], ["G4", 3.9, 0.30], ["A4", 4.2, 0.55], ["G4", 4.8, 0.55],
    ["D5", 5.4, 0.55], ["C5", 6.0, 1.10],
    ["G4", 7.2, 0.30], ["G4", 7.5, 0.30], ["G5", 7.8, 0.55], ["E5", 8.4, 0.55],
    ["C5", 9.0, 0.55], ["B4", 9.6, 0.55], ["A4", 10.2, 1.10],
    ["F5", 11.4, 0.30], ["F5", 11.7, 0.30], ["E5", 12.0, 0.55], ["C5", 12.6, 0.55],
    ["D5", 13.2, 0.55], ["C5", 13.8, 1.45],
    ["C5", 15.35, 0.55]
  ];
  var bass = [
    ["C3", 0.0, 3.45], ["G2", 3.6, 3.45], ["C3", 7.2, 4.05], ["F2", 11.4, 3.9]
  ];
  var frequencies = {
    G2: 98.00, F2: 87.31,
    C3: 130.81, G3: 196.00,
    G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99
  };

  var audioContext = null;
  var masterGain = null;
  var liveNodes = [];
  var isPlaying = false;
  var startedAt = 0;
  var animationFrame = null;
  var endTimer = null;
  var resetTimer = null;

  var PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  var PAUSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';

  function formatTime(seconds) {
    var safe = Math.max(0, Math.min(TOTAL, seconds));
    var whole = Math.floor(safe);
    return "00:" + String(whole).padStart(2, "0");
  }

  function setPlayerUI(playing) {
    if (!player || !playButton) return;
    player.classList.toggle("playing", playing);
    playButton.innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
    playButton.setAttribute("aria-pressed", playing ? "true" : "false");
    playButton.setAttribute("aria-label", playing ? "Остановить мелодию" : "Включить мелодию");
  }

  function resetProgress() {
    if (progressFill) progressFill.style.width = "0%";
    if (progress) progress.setAttribute("aria-valuenow", "0");
    if (timeLabel) timeLabel.textContent = "00:00 / " + formatTime(TOTAL);
  }

  function stopLiveNodes() {
    liveNodes.forEach(function (node) {
      try { node.stop(); } catch (error) { /* уже остановлен */ }
      try { node.disconnect(); } catch (error) { /* уже отключён */ }
    });
    liveNodes = [];
    if (masterGain) {
      try { masterGain.disconnect(); } catch (error) { /* уже отключён */ }
      masterGain = null;
    }
  }

  function stopPlayback(keepProgress) {
    isPlaying = false;
    window.clearTimeout(endTimer);
    window.clearTimeout(resetTimer);
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = null;
    stopLiveNodes();
    setPlayerUI(false);
    if (!keepProgress) resetProgress();
  }

  function scheduleNote(note, start, duration, type, level) {
    var frequency = frequencies[note];
    if (!frequency) return;

    var oscillator = audioContext.createOscillator();
    var gain = audioContext.createGain();
    var begin = audioContext.currentTime + start;

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, begin);
    gain.gain.setValueAtTime(0.0001, begin);
    gain.gain.exponentialRampToValueAtTime(level, begin + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, begin + duration);

    oscillator.connect(gain);
    gain.connect(masterGain);
    oscillator.start(begin);
    oscillator.stop(begin + duration + 0.03);
    liveNodes.push(oscillator);
  }

  function tick() {
    if (!isPlaying || !audioContext) return;
    var elapsed = audioContext.currentTime - startedAt;
    var ratio = Math.min(elapsed / TOTAL, 1);

    if (progressFill) progressFill.style.width = (ratio * 100).toFixed(2) + "%";
    if (progress) progress.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
    if (timeLabel) timeLabel.textContent = formatTime(elapsed) + " / " + formatTime(TOTAL);

    if (ratio < 1) {
      animationFrame = window.requestAnimationFrame(tick);
    }
  }

  function finishPlayback() {
    if (!isPlaying) return;
    isPlaying = false;
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    if (progressFill) progressFill.style.width = "100%";
    if (progress) progress.setAttribute("aria-valuenow", "100");
    if (timeLabel) timeLabel.textContent = formatTime(TOTAL) + " / " + formatTime(TOTAL);
    setPlayerUI(false);
    stopLiveNodes();
    resetTimer = window.setTimeout(function () {
      if (!isPlaying) resetProgress();
    }, 900);
  }

  function startPlayback() {
    stopLiveNodes();
    window.clearTimeout(resetTimer);

    masterGain = audioContext.createGain();
    masterGain.gain.setValueAtTime(0.16, audioContext.currentTime);
    masterGain.connect(audioContext.destination);

    melody.forEach(function (note) {
      scheduleNote(note[0], note[1], note[2], "square", 0.5);
    });
    bass.forEach(function (note) {
      scheduleNote(note[0], note[1], note[2], "triangle", 0.55);
    });

    isPlaying = true;
    startedAt = audioContext.currentTime;
    setPlayerUI(true);
    resetProgress();
    animationFrame = window.requestAnimationFrame(tick);
    endTimer = window.setTimeout(finishPlayback, TOTAL * 1000 + 250);
  }

  function togglePlayback() {
    if (!playButton) return;

    if (isPlaying) {
      stopPlayback(false);
      return;
    }

    var AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) {
      showToast("Этот браузер не умеет Web Audio. Но поздравить тебя он всё равно может ♥");
      return;
    }

    if (!audioContext) {
      try {
        audioContext = new AudioCtor();
      } catch (error) {
        showToast("Не получилось включить мелодию. Попробуй другой браузер ♥");
        return;
      }
    }

    if (audioContext.state === "suspended") {
      audioContext.resume().then(startPlayback).catch(function () {
        showToast("Браузер не разрешил звук. Нажми ещё раз ♥");
      });
    } else {
      startPlayback();
    }
  }

  if (playButton) {
    playButton.addEventListener("click", togglePlayback);
  }

  resetProgress();
})();
