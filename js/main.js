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
     2.5 Giriş Ekranı Takvim Widget'ı (Türkçe, Pazartesi Başlangıçlı)
     ------------------------------------------------------------------------ */
  const calMonthEl = document.getElementById('widget-cal-month');
  const calGridEl = document.getElementById('widget-cal-grid');

  if (calMonthEl && calGridEl) {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const todayDate = now.getDate();

    const monthName = new Intl.DateTimeFormat('tr-TR', { month: 'long' }).format(now).toLocaleUpperCase('tr-TR');
    calMonthEl.textContent = monthName;

    const firstDayJs = new Date(year, month, 1).getDay(); // 0=Paz, 1=Pzt...
    const leadingEmpty = (firstDayJs + 6) % 7; // Pazartesi=0 ... Pazar=6
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const frag = document.createDocumentFragment();
    for (let i = 0; i < leadingEmpty; i += 1) {
      const empty = document.createElement('span');
      empty.className = 'cal-day-cell';
      frag.appendChild(empty);
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      const cell = document.createElement('span');
      cell.className = d === todayDate ? 'cal-day-cell is-today' : 'cal-day-cell';
      cell.textContent = String(d);
      frag.appendChild(cell);
    }
    calGridEl.appendChild(frag);
  }

  /* ------------------------------------------------------------------------
     3. Masaüstü Klasör Seçimi & Önizleme
     ------------------------------------------------------------------------ */
  const folderDetails = {
    aurora: {
      tag: 'Tasarım Sistemi • 2026',
      desc: 'Aurora UI — 48 bileşenli erişilebilir tasarım sistemi ve token motoru.',
      href: 'case.html?p=aurora-ui',
    },
    kinetix: {
      tag: 'Ürün & AI • 2025',
      desc: 'Kinetix AI — Akıllı çalışma alanı ve gerçek zamanlı akış arayüzü.',
      href: 'case.html?p=kinetix-ai',
    },
    'bursa-transit': {
      tag: 'Harita & PWA • 2024',
      desc: 'Bursa Rota — Şehir içi ulaşım ve kültürel duraklar için hafif web uygulaması.',
      href: 'case.html?p=bursa-rota',
    },
    atelier: {
      tag: 'Editoryal Web • 2023',
      desc: 'Atelier DS — Mimarlık stüdyosu için grid odaklı vaka sunumları.',
      href: 'case.html?p=atelier-ds',
    },
    pulse: {
      tag: 'Veri & Telemetri • 2022',
      desc: 'Pulse Lab — Yüksek frekanslı metrik ve finansal izleme paneli.',
      href: 'case.html?p=pulse-lab',
    },
  };

  const folders = document.querySelectorAll('.desktop-folder');
  const inspectorTag = document.getElementById('inspector-tag');
  const inspectorDesc = document.getElementById('inspector-desc');
  const inspectorLink = document.getElementById('inspector-link');

  folders.forEach((folderLink) => {
    let startX = 0;
    let startY = 0;
    let wasDragged = false;

    const updateInspector = () => {
      folders.forEach((f) => f.classList.remove('is-selected'));
      folderLink.classList.add('is-selected');
      const key = folderLink.dataset.folder;
      const info = folderDetails[key];
      if (info && inspectorTag && inspectorDesc && inspectorLink) {
        inspectorTag.textContent = info.tag;
        inspectorDesc.textContent = info.desc;
        inspectorLink.setAttribute('href', info.href);
      }
    };

    folderLink.addEventListener('pointerdown', (e) => {
      startX = e.clientX;
      startY = e.clientY;
      wasDragged = false;
    });

    folderLink.addEventListener('pointermove', (e) => {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) {
        wasDragged = true;
      }
    });

    folderLink.addEventListener('mouseenter', updateInspector);
    folderLink.addEventListener('focus', updateInspector);

    folderLink.addEventListener('click', (e) => {
      if (wasDragged) {
        e.preventDefault();
        wasDragged = false;
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Minik Plak Çalar: Çoklu Parça Desteği (30 sn Önizleme, HTML Audio)
     ------------------------------------------------------------------------ */
  const TRACKS = [
    {
      title: 'Piyanist',
      artist: 'Ferdi Özbeğen',
      src: 'assets/piyanist.mp3',
      cover: 'assets/ferdi-cover.png',
      alt: 'Ferdi Özbeğen albüm kapağı',
      startOffset: 60,
    },
  ];

  const musicWidget = document.querySelector('.music-widget');
  const audioEl = document.getElementById('music-audio');
  const coverImgEl = document.getElementById('music-cover-img');
  const titleTextEl = document.getElementById('music-title-el');
  const artistTextEl = document.getElementById('music-artist-el');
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
  let trackIndex = 0;
  let isPlaying = false;
  let hasAudioError = false;

  function getCurrentTrack() {
    return TRACKS[trackIndex] || TRACKS[0];
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
  }

  function renderMusicUI() {
    const offset = getCurrentTrack().startOffset || 0;
    const rawTime = audioEl ? audioEl.currentTime || 0 : 0;
    const currentSec = Math.max(0, Math.min(DURATION_SEC, rawTime - offset));
    if (elapsedEl) elapsedEl.textContent = formatSec(currentSec);
    if (remainingEl) remainingEl.textContent = `-${formatSec(DURATION_SEC - currentSec)}`;
    if (barFill) barFill.style.width = `${(currentSec / DURATION_SEC) * 100}%`;

    if (musicWidget) musicWidget.classList.toggle('is-playing', isPlaying);
    if (iconPlay) iconPlay.classList.toggle('d-none', isPlaying);
    if (iconPause) iconPause.classList.toggle('d-none', !isPlaying);
    if (playLabel) playLabel.textContent = isPlaying ? 'Duraklat' : 'Çal';
    if (playBtn) playBtn.setAttribute('aria-pressed', String(isPlaying));

    if (musicStatus) {
      if (hasAudioError) {
        musicStatus.textContent = 'Ses yüklenemedi';
      } else {
        musicStatus.textContent = isPlaying ? 'Çalıyor' : currentSec > 0 ? 'Duraklatıldı' : 'Hazır';
      }
    }
  }

  function loadTrack(index, autoPlay = false) {
    trackIndex = (index + TRACKS.length) % TRACKS.length;
    const track = getCurrentTrack();
    hasAudioError = false;

    if (titleTextEl) titleTextEl.textContent = track.title;
    if (artistTextEl) artistTextEl.textContent = track.artist;
    if (coverImgEl) {
      coverImgEl.src = track.cover;
      coverImgEl.alt = track.alt;
    }
    if (audioEl) {
      audioEl.pause();
      audioEl.src = track.src;
      audioEl.load();
    }

    isPlaying = false;
    renderMusicUI();

    if (autoPlay) {
      startPlayback();
    }
  }

  function stopPlayback(reset = false) {
    const offset = getCurrentTrack().startOffset || 0;
    isPlaying = false;
    if (audioEl) {
      audioEl.pause();
      if (reset) {
        audioEl.currentTime = offset;
      }
    }
    renderMusicUI();
  }

  function startPlayback() {
    if (!audioEl) return;
    hasAudioError = false;
    const offset = getCurrentTrack().startOffset || 0;

    const seekToStartIfNeeded = () => {
      if (audioEl.readyState >= 1 && (audioEl.currentTime < offset || audioEl.currentTime >= offset + DURATION_SEC)) {
        try {
          audioEl.currentTime = offset;
        } catch (_) {
          // ignore seek before metadata
        }
      }
    };

    seekToStartIfNeeded();

    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          seekToStartIfNeeded();
          isPlaying = true;
          hasAudioError = false;
          renderMusicUI();
        })
        .catch(() => {
          hasAudioError = true;
          isPlaying = false;
          renderMusicUI();
        });
    } else {
      isPlaying = true;
      renderMusicUI();
    }
  }

  if (audioEl) {
    audioEl.addEventListener('loadedmetadata', () => {
      hasAudioError = false;
      const offset = getCurrentTrack().startOffset || 0;
      if (audioEl.duration >= offset && audioEl.currentTime < offset) {
        audioEl.currentTime = offset;
        renderMusicUI();
      }
    });

    audioEl.addEventListener('canplay', () => {
      hasAudioError = false;
    });

    audioEl.addEventListener('timeupdate', () => {
      const offset = getCurrentTrack().startOffset || 0;
      if (audioEl.currentTime >= offset + DURATION_SEC) {
        stopPlayback(true);
        return;
      }
      renderMusicUI();
    });

    audioEl.addEventListener('ended', () => {
      stopPlayback(true);
    });

    audioEl.addEventListener('error', () => {
      hasAudioError = true;
      isPlaying = false;
      renderMusicUI();
    });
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
      if (TRACKS.length > 1) {
        loadTrack(trackIndex - 1, isPlaying);
      } else {
        stopPlayback(true);
      }
    });
  }

  if (forwardBtn) {
    forwardBtn.addEventListener('click', () => {
      if (TRACKS.length > 1) {
        loadTrack(trackIndex + 1, isPlaying);
      } else {
        stopPlayback(true);
      }
    });
  }

  renderMusicUI();

  /* ------------------------------------------------------------------------
     5. Yüzen Dock (1.4x Hover + Komşu Çok Az Büyüme, is-nav-mode Yok) & Rozet
     ------------------------------------------------------------------------ */
  const heroSentinel = document.getElementById('hero-sentinel');
  const awardRibbon = document.getElementById('award-ribbon');
  const dockItems = Array.from(document.querySelectorAll('.dock-item'));
  const dockCalDay = document.getElementById('dock-cal-day');
  const dockCalDate = document.getElementById('dock-cal-date');

  // Güncel gün ve tarih (Takvim ikonu)
  if (dockCalDay && dockCalDate) {
    const today = new Date();
    const dayStr = new Intl.DateTimeFormat('tr-TR', { weekday: 'short' }).format(today).replace('.', '').toUpperCase();
    dockCalDay.textContent = dayStr;
    dockCalDate.textContent = String(today.getDate());
  }

  // Sol kenar rozet görünürlüğü (Hero geçilince)
  if (heroSentinel && awardRibbon) {
    const sentinelObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const passedHero = !entry.isIntersecting && entry.boundingClientRect.top < 80;
        awardRibbon.classList.toggle('is-visible', passedHero);
      },
      { threshold: 0 }
    );
    sentinelObserver.observe(heroSentinel);
  }

  // Dock komşu ölçekleme (üzerine gelinen 1.4x = 56px, hemen komşusu 1.15x = 46px, diğerleri 40px)
  function resetDockSizes() {
    dockItems.forEach((item) => {
      const sq = item.querySelector('.dock-squircle');
      if (sq) {
        sq.style.width = '';
        sq.style.height = '';
        sq.style.fontSize = '';
      }
    });
  }

  if (!prefersReducedMotion) {
    dockItems.forEach((item, idx) => {
      const applyScale = () => {
        dockItems.forEach((other, j) => {
          const dist = Math.abs(idx - j);
          const sq = other.querySelector('.dock-squircle');
          if (!sq) return;
          if (dist === 0) {
            sq.style.width = '56px';
            sq.style.height = '56px';
            sq.style.fontSize = '22px';
          } else if (dist === 1) {
            sq.style.width = '46px';
            sq.style.height = '46px';
            sq.style.fontSize = '19px';
          } else {
            sq.style.width = '40px';
            sq.style.height = '40px';
            sq.style.fontSize = '17px';
          }
        });
      };

      item.addEventListener('mouseenter', applyScale);
      item.addEventListener('focus', applyScale);
      item.addEventListener('mouseleave', resetDockSizes);
      item.addEventListener('blur', resetDockSizes);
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
     8. about-me.txt "GELECEK +" Akordiyonu & İmleç Takip Eden Hover Görseli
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

  const aboutBody = document.getElementById('about-text-body');
  const aboutHoverImg = document.getElementById('about-hover-img');
  const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  if (aboutBody && aboutHoverImg && !isTouchDevice) {
    let rafId = null;
    let lastX = 0;
    let lastY = 0;

    aboutBody.addEventListener('mousemove', (e) => {
      const rect = aboutBody.getBoundingClientRect();
      lastX = Math.round(e.clientX - rect.left - 92);
      lastY = Math.round(e.clientY - rect.top - 75);
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          aboutHoverImg.style.transform = `translate3d(${lastX}px, ${lastY}px, 0)`;
          aboutHoverImg.classList.add('is-visible');
          rafId = null;
        });
      }
    });

    aboutBody.addEventListener('mouseleave', () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      aboutHoverImg.classList.remove('is-visible');
    });
  }
})();
