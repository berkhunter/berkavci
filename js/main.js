/* ==========================================================================
   berk.hntr — Interactive Behaviors
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Tipografik Açılış ("Keşfet")
     ------------------------------------------------------------------------ */
  const introOverlay = document.getElementById('intro-overlay');
  const introBtn = document.getElementById('intro-enter-btn');

  function enterPortfolio() {
    if (introOverlay) {
      introOverlay.classList.add('is-hidden');
    }
    document.body.classList.add('is-ready');
  }

  if (prefersReducedMotion) {
    enterPortfolio();
  } else if (introBtn) {
    introBtn.addEventListener('click', enterPortfolio);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && introOverlay && !introOverlay.classList.contains('is-hidden')) {
        enterPortfolio();
      }
    });
  } else {
    document.body.classList.add('is-ready');
  }

  /* ------------------------------------------------------------------------
     2. Üst Menü Çubuğu Canlı Saat & Analog Saat
     ------------------------------------------------------------------------ */
  const clockEl = document.getElementById('os-clock');
  const hourHand = document.getElementById('clock-hour');
  const minHand = document.getElementById('clock-min');
  const secHand = document.getElementById('clock-sec');

  function updateClock() {
    const now = new Date();
    if (clockEl) {
      const formatted = new Intl.DateTimeFormat('tr-TR', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }).format(now);
      clockEl.textContent = formatted;
      clockEl.setAttribute('datetime', now.toISOString());
    }
    if (hourHand && minHand && secHand) {
      const secs = now.getSeconds();
      const mins = now.getMinutes() + secs / 60;
      const hrs = (now.getHours() % 12) + mins / 60;
      secHand.style.transform = `rotate(${secs * 6}deg)`;
      minHand.style.transform = `rotate(${mins * 6}deg)`;
      hourHand.style.transform = `rotate(${hrs * 30}deg)`;
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ------------------------------------------------------------------------
     3. Masaüstü Klasör Seçimi & Önizleme
     ------------------------------------------------------------------------ */
  const folderDetails = {
    aurora: {
      tag: 'Tasarım Sistemi • 2026',
      desc: 'Aurora UI — 48 bileşenli erişilebilir tasarım sistemi ve token motoru.',
      href: '#pillar-stack',
    },
    kinetix: {
      tag: 'Ürün & AI • 2025',
      desc: 'Kinetix AI — Akıllı çalışma alanı ve gerçek zamanlı akış arayüzü.',
      href: '#pillar-stack',
    },
    'bursa-transit': {
      tag: 'Harita & PWA • 2024',
      desc: 'Bursa Rota — Şehir içi ulaşım ve kültürel duraklar için hafif web uygulaması.',
      href: '#archives',
    },
    atelier: {
      tag: 'Editoryal Web • 2023',
      desc: 'Atelier DS — Mimarlık stüdyosu için grid odaklı vaka sunumları.',
      href: '#archives',
    },
    pulse: {
      tag: 'Veri & Telemetri • 2022',
      desc: 'Pulse Lab — Yüksek frekanslı metrik ve finansal izleme paneli.',
      href: '#archives',
    },
  };

  const folders = document.querySelectorAll('.desktop-folder');
  const inspectorTag = document.getElementById('inspector-tag');
  const inspectorDesc = document.getElementById('inspector-desc');
  const inspectorLink = document.getElementById('inspector-link');

  folders.forEach((btn) => {
    btn.addEventListener('click', () => {
      folders.forEach((f) => {
        f.classList.remove('is-selected');
        f.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-selected');
      btn.setAttribute('aria-pressed', 'true');

      const key = btn.dataset.folder;
      const info = folderDetails[key];
      if (info && inspectorTag && inspectorDesc && inspectorLink) {
        inspectorTag.textContent = info.tag;
        inspectorDesc.textContent = info.desc;
        inspectorLink.setAttribute('href', info.href);
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Minik Plak Çalar: Ferdi Özbeğen - Piyanist (30 sn Önizleme, Tıklayınca Çalar)
     ------------------------------------------------------------------------ */
  const musicWidget = document.querySelector('.music-widget');
  const playBtn = document.getElementById('music-play');
  const backBtn = document.getElementById('music-back');
  const forwardBtn = document.getElementById('music-forward');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  const playLabel = document.getElementById('music-play-label');
  const musicStatus = document.getElementById('music-status');
  const elapsedEl = document.getElementById('music-elapsed');
  const remainingEl = document.getElementById('music-remaining');
  const barFill = document.getElementById('music-bar-fill');

  const DURATION_SEC = 30;
  const YT_VIDEO_ID = 'MlAzw3vA-1E';
  let currentSec = 0;
  let isPlaying = false;
  let timerId = null;
  let ytPlayer = null;
  let ytReady = false;
  let ytFailed = false;
  let audioCtx = null;
  let noteTimerId = null;
  let noteIndex = 0;

  // YouTube IFrame Player API yükle (Piyanist - MlAzw3vA-1E)
  if (!document.getElementById('yt-iframe-api')) {
    const tag = document.createElement('script');
    tag.id = 'yt-iframe-api';
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  }

  window.onYouTubeIframeAPIReady = () => {
    const host = document.getElementById('yt-player-host');
    if (!host || !window.YT || !window.YT.Player) return;
    ytPlayer = new window.YT.Player('yt-player-host', {
      height: '1',
      width: '1',
      videoId: YT_VIDEO_ID,
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        playsinline: 1,
        rel: 0,
      },
      events: {
        onReady: () => {
          ytReady = true;
        },
        onError: () => {
          ytFailed = true;
        },
      },
    });
  };

  // Nostaljik sıcak piyano akor ve melodi dizisi (Am - Dm - G7 - C - F - E7)
  const pianoNotes = [
    220.0, 261.63, 329.63, 440.0, 392.0, 329.63,
    293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
    196.0, 246.94, 293.66, 392.0, 349.23, 293.66,
    261.63, 329.63, 392.0, 523.25, 493.88, 392.0,
  ];

  function playPianoNote(freq) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const oscHarmonic = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    oscHarmonic.type = 'sine';
    oscHarmonic.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);

    osc.connect(filter);
    oscHarmonic.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    oscHarmonic.start(now);
    osc.stop(now + 0.9);
    oscHarmonic.stop(now + 0.9);
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
  }

  function renderMusicUI() {
    if (elapsedEl) elapsedEl.textContent = formatSec(currentSec);
    if (remainingEl) remainingEl.textContent = `-${formatSec(DURATION_SEC - currentSec)}`;
    if (barFill) barFill.style.width = `${(currentSec / DURATION_SEC) * 100}%`;

    if (musicWidget) musicWidget.classList.toggle('is-playing', isPlaying);
    if (iconPlay) iconPlay.classList.toggle('d-none', isPlaying);
    if (iconPause) iconPause.classList.toggle('d-none', !isPlaying);
    if (playLabel) playLabel.textContent = isPlaying ? 'Duraklat' : 'Çal';
    if (playBtn) playBtn.setAttribute('aria-pressed', String(isPlaying));
    if (musicStatus) musicStatus.textContent = isPlaying ? 'Çalıyor' : currentSec > 0 ? 'Duraklatıldı' : 'Hazır';
  }

  function stopPlayback(reset = false) {
    isPlaying = false;
    clearInterval(timerId);
    clearInterval(noteTimerId);
    timerId = null;
    noteTimerId = null;
    if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
      ytPlayer.pauseVideo();
      if (reset && typeof ytPlayer.seekTo === 'function') {
        ytPlayer.seekTo(0, true);
      }
    }
    if (reset) currentSec = 0;
    renderMusicUI();
  }

  function startPlayback() {
    if (currentSec >= DURATION_SEC) {
      currentSec = 0;
    }

    isPlaying = true;
    renderMusicUI();

    if (ytReady && !ytFailed && ytPlayer && typeof ytPlayer.playVideo === 'function') {
      if (typeof ytPlayer.seekTo === 'function') {
        ytPlayer.seekTo(currentSec, true);
      }
      ytPlayer.playVideo();
    } else {
      // Çevrimdışı / embed engeli durumunda yedek piyano sentezi
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          audioCtx = new AudioContextClass();
        }
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      playPianoNote(pianoNotes[noteIndex % pianoNotes.length]);
      noteIndex += 1;

      noteTimerId = setInterval(() => {
        if (!isPlaying) return;
        playPianoNote(pianoNotes[noteIndex % pianoNotes.length]);
        noteIndex += 1;
      }, 520);
    }

    timerId = setInterval(() => {
      currentSec += 1;
      if (currentSec >= DURATION_SEC) {
        stopPlayback(true);
        return;
      }
      renderMusicUI();
    }, 1000);
  }

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (isPlaying) {
        stopPlayback(false);
      } else {
        startPlayback();
      }
    });
  }

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      currentSec = Math.max(0, currentSec - 10);
      if (ytReady && !ytFailed && ytPlayer && typeof ytPlayer.seekTo === 'function') {
        ytPlayer.seekTo(currentSec, true);
      }
      renderMusicUI();
    });
  }

  if (forwardBtn) {
    forwardBtn.addEventListener('click', () => {
      currentSec = Math.min(DURATION_SEC - 1, currentSec + 10);
      if (ytReady && !ytFailed && ytPlayer && typeof ytPlayer.seekTo === 'function') {
        ytPlayer.seekTo(currentSec, true);
      }
      renderMusicUI();
    });
  }

  renderMusicUI();

  /* ------------------------------------------------------------------------
     5. Dock Fisheye Hover & Hero Sonrası Sticky Navigasyon Dönüşümü
     ------------------------------------------------------------------------ */
  const heroEl = document.getElementById('hero-desktop');
  const dockWrap = document.getElementById('floating-dock');
  const awardRibbon = document.getElementById('award-ribbon');
  const dockItems = Array.from(document.querySelectorAll('.dock-item'));

  // Hero görünürlük takibi: Hero geçilince Dock -> Navigasyon barı olur
  if (heroEl && dockWrap) {
    const heroObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const passedHero = !entry.isIntersecting;
        dockWrap.classList.toggle('is-nav-mode', passedHero);
        if (awardRibbon) {
          awardRibbon.classList.toggle('is-visible', passedHero);
        }
      },
      { threshold: 0.12 }
    );
    heroObserver.observe(heroEl);
  }

  // Aktif bölüm vurgusu
  const trackedSections = document.querySelectorAll('main section[id], main footer[id]');
  if (trackedSections.length && dockItems.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            dockItems.forEach((item) => {
              item.classList.toggle('is-active', item.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );
    trackedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  // Masaüstünde Dock modundayken macOS fisheye büyümesi
  if (!prefersReducedMotion) {
    dockItems.forEach((item, idx) => {
      item.addEventListener('mouseenter', () => {
        if (window.innerWidth < 768 || (dockWrap && dockWrap.classList.contains('is-nav-mode'))) return;
        dockItems.forEach((other, j) => {
          const dist = Math.abs(idx - j);
          const scale = dist === 0 ? 1.32 : dist === 1 ? 1.14 : 1;
          const sq = other.querySelector('.dock-squircle');
          if (sq) sq.style.transform = `scale(${scale}) translateY(${dist === 0 ? -5 : dist === 1 ? -2 : 0}px)`;
        });
      });

      item.addEventListener('mouseleave', () => {
        dockItems.forEach((other) => {
          const sq = other.querySelector('.dock-squircle');
          if (sq) sq.style.transform = '';
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. IntersectionObserver Giriş Animasyonları
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else if (revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Hafif Paralaks (Scroll-jacking olmadan)
     ------------------------------------------------------------------------ */
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (!prefersReducedMotion && parallaxEls.length) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking || window.innerWidth < 768) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          if (y <= window.innerHeight * 1.1) {
            parallaxEls.forEach((el) => {
              const speed = parseFloat(el.dataset.parallax || '0.08');
              el.style.transform = `translate3d(0, ${Math.round(y * speed)}px, 0)`;
            });
          }
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     8. about-me.txt "GELECEK +" Akordiyonu
     ------------------------------------------------------------------------ */
  const futureToggle = document.getElementById('future-toggle');
  const futurePanel = document.getElementById('future-panel');
  const futurePlus = document.getElementById('future-plus');

  if (futureToggle && futurePanel) {
    futureToggle.addEventListener('click', () => {
      const isExpanded = futureToggle.getAttribute('aria-expanded') === 'true';
      futureToggle.setAttribute('aria-expanded', String(!isExpanded));
      futurePanel.hidden = isExpanded;
      if (futurePlus) {
        futurePlus.textContent = isExpanded ? '+' : '−';
      }
    });
  }
})();
