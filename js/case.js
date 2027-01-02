/* ==========================================================================
   berk.hntr — Case Study Page (case.html)
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Yedek Proje Verisi (fetch başarısız olursa veya file:// modunda)
     ------------------------------------------------------------------------ */
  const FALLBACK_PROJECTS = {
    'aurora-ui': {
      slug: 'aurora-ui',
      title: 'Aurora UI',
      badge: 'örnek vaka',
      summary: 'Çok markalı web uygulamaları için token tabanlı, erişilebilir ve hafif bileşen mimarisi. (Örnek içerik)',
      problem: 'Örnek içerik: Farklı ürün ekiplerinin aynı arayüz bileşenlerini sıfırdan yazması nedeniyle görsel tutarsızlık, erişilebilirlik eksikleri ve yüksek bakım maliyeti oluşuyordu.',
      work: 'Örnek içerik: Figma tasarım değişkenlerinden doğrudan CSS custom properties üreten token hattı kuruldu; klavye ve ekran okuyucu uyumlu temel bileşen seti sıfırdan geliştirildi.',
      result: 'Örnek içerik: Ekiplerin ortak bileşenleri tek kaynaktan tüketmesi sağlandı. Gerçek üretim verisi paylaşılmadığı için sayısal metrik eklenmemiştir.',
      chatSteps: [
        { speaker: 'berk', title: '1. Problem', text: 'Örnek içerik: Birden fazla web ürününde buton, form ve diyalog kalıpları farklı stillerde tekrar yazılıyordu; bu da hem tutarsızlık hem de bakım yükü doğuruyordu.' },
        { speaker: 'berk', title: '2. Yaptığım İş', text: 'Örnek içerik: Renk, tipografi ve boşluk kararlarını tek bir token katmanında topladım. Ardından saf CSS ve semantik HTML tabanlı erişilebilir bileşen şablonları hazırladım.' },
        { speaker: 'berk', title: '3. Sonuç', text: 'Örnek içerik: Tüm ekiplerin paylaşabildiği modüler bir tasarım sistemi iskeleti ortaya çıktı. (Bu vaka için gerçek sayısal metrik verilmediğinden sonuç örnek içerik olarak sunulmuştur.)' }
      ],
      suggestedQuestions: [
        'Bu projedeki temel problem neydi?',
        'Nasıl bir mimari kurdun?',
        'Sonuçta ne elde edildi?'
      ],
      qa: [
        { keywords: ['problem', 'sorun', 'neden', 'ihtiyaç'], question: 'Bu projedeki temel problem neydi?', answer: 'Örnek içerik: Farklı ürün ekiplerinin aynı arayüz parçalarını tekrar tekrar üretmesi görsel tutarsızlığa ve erişilebilirlik açıklarına yol açıyordu.' },
        { keywords: ['iş', 'nasıl', 'mimari', 'token', 'teknoloji', 'yaptın'], question: 'Nasıl bir mimari kurdun?', answer: 'Örnek içerik: Tasarım kararlarını CSS değişkenlerine (token) bağlayıp semantik HTML ve klavye erişilebilirliği odaklı bir bileşen seti oluşturdum.' },
        { keywords: ['sonuç', 'çıktı', 'etki', 'metrik'], question: 'Sonuçta ne elde edildi?', answer: 'Örnek içerik: Ortak ve sürdürülebilir bir bileşen altyapısı kuruldu. Gerçek proje metriği paylaşılmadığı için sayısal başarı iddiası eklenmemiştir.' }
      ]
    },
    'kinetix-ai': {
      slug: 'kinetix-ai',
      title: 'Kinetix AI',
      badge: 'örnek vaka',
      summary: 'Gerçek zamanlı akış ve prompt çalışma alanı için sade, klavye öncelikli ürün arayüzü. (Örnek içerik)',
      problem: 'Örnek içerik: Yapay zekâ araçlarında yoğun ayar panelleri kullanıcıyı asıl üretim akışından uzaklaştırıyor ve ilk deneyimi karmaşıklaştırıyordu.',
      work: 'Örnek içerik: Dikkat dağıtmayan tek odaklı bir çalışma alanı tasarlandı; kısayollarla yönetilen hızlı komut satırı ve kademeli bilgi gösterimi uygulandı.',
      result: 'Örnek içerik: Arayüz karmaşası azaltılarak okunabilir bir etkileşim modeli oluşturuldu. Gerçek kullanım verisi bulunmadığından örnek içerik olarak listelenmiştir.',
      chatSteps: [
        { speaker: 'berk', title: '1. Problem', text: 'Örnek içerik: Karmaşık parametreler ve kalabalık yan paneller, kullanıcıların ilk oturumda odaklanmasını zorlaştırıyordu.' },
        { speaker: 'berk', title: '2. Yaptığım İş', text: 'Örnek içerik: Komut çubuğu merkezli, yalnızca ihtiyaç anında açılan ikincil kontrollerle sade bir akış kurguladım ve prototipledim.' },
        { speaker: 'berk', title: '3. Sonuç', text: 'Örnek içerik: Daha yalın bir çalışma alanı elde edildi. (Gerçek performans veya dönüşüm oranı paylaşılmadığı için örnek içerik olarak sunulmuştur.)' }
      ],
      suggestedQuestions: [
        'Odak noktası neydi?',
        'Arayüzde neleri sadeleştirdin?',
        'Sonuç ne oldu?'
      ],
      qa: [
        { keywords: ['problem', 'odak', 'sorun', 'karmaşa'], question: 'Odak noktası neydi?', answer: 'Örnek içerik: Yoğun ayar panellerinin kullanıcıyı yormasını engelleyip üretimi merkeze alan bir çalışma alanı sunmak.' },
        { keywords: ['iş', 'sade', 'nasıl', 'tasarım', 'akış'], question: 'Arayüzde neleri sadeleştirdin?', answer: 'Örnek içerik: İkincil ayarları kademeli gösterime alıp klavye kısayollarıyla yönetilen tek odaklı bir akış kurguladım.' },
        { keywords: ['sonuç', 'çıktı', 'etki'], question: 'Sonuç ne oldu?', answer: 'Örnek içerik: Daha temiz ve okunabilir bir prototip ortaya çıktı; gerçek metrikler paylaşılmadığı için sayısal veri eklenmemiştir.' }
      ]
    },
    'bursa-rota': {
      slug: 'bursa-rota',
      title: 'Bursa Rota',
      badge: 'örnek vaka',
      summary: 'Şehir içi ulaşım ve kültürel duraklar için hızlı, mobil öncelikli web deneyimi. (Örnek içerik)',
      problem: 'Örnek içerik: Mobilde harita ve durak bilgilerine ulaşmak ağır sayfalar ve dağınık menüler yüzünden yavaş kalıyordu.',
      work: 'Örnek içerik: Hafif bir sayfa yapısı, düşük bant genişliğine uygun görsel optimizasyonu ve tek elle kullanıma uygun kart hiyerarşisi geliştirildi.',
      result: 'Örnek içerik: Mobilde kolay taranabilen sade bir rota rehberi tasarlandı. Gerçek saha verisi olmadığından sonuç örnek içeriktir.',
      chatSteps: [
        { speaker: 'berk', title: '1. Problem', text: 'Örnek içerik: Şehir içi durak ve kültürel nokta bilgileri mobilde geç yükleniyor ve küçük ekranlarda okunması zorlaşıyordu.' },
        { speaker: 'berk', title: '2. Yaptığım İş', text: 'Örnek içerik: Mobil öncelikli bir düzen kurup gereksiz script yükünü çıkardım; durak kartlarını hızlı taranacak şekilde düzenledim.' },
        { speaker: 'berk', title: '3. Sonuç', text: 'Örnek içerik: Mobilde rahat okunan hafif bir web deneyimi hazırlandı. (Örnek içerik)' }
      ],
      suggestedQuestions: [
        'Mobil deneyimde sorun neydi?',
        'Neler geliştirdin?',
        'Sonuç nasıl oldu?'
      ],
      qa: [
        { keywords: ['problem', 'mobil', 'sorun', 'yavaş'], question: 'Mobil deneyimde sorun neydi?', answer: 'Örnek içerik: Ağır sayfa yapısı ve dağınık bilgi hiyerarşisi mobilde duraklara hızlı erişimi zorlaştırıyordu.' },
        { keywords: ['iş', 'nasıl', 'geliştir', 'pwa'], question: 'Neler geliştirdin?', answer: 'Örnek içerik: Hafif, mobil öncelikli kart düzeni ve sade navigasyon akışı kurguladım.' },
        { keywords: ['sonuç', 'çıktı', 'etki'], question: 'Sonuç nasıl oldu?', answer: 'Örnek içerik: Küçük ekranlarda rahat kullanılan bir arayüz elde edildi; gerçek ölçüm verisi paylaşılmamıştır.' }
      ]
    },
    'atelier-ds': {
      slug: 'atelier-ds',
      title: 'Atelier DS',
      badge: 'örnek vaka',
      summary: 'Mimarlık stüdyosu için grid odaklı portfolyo ve vaka sunum deneyimi. (Örnek içerik)',
      problem: 'Örnek içerik: Yüksek çözünürlüklü proje görselleri ve editoryal metinler standart şablonlarda kimliğini kaybediyordu.',
      work: 'Örnek içerik: Asimetrik ama dengeli bir grid, tipografik hiyerarşi ve görsel oranlarını koruyan galeri düzeni kuruldu.',
      result: 'Örnek içerik: Stüdyo projelerini öne çıkaran düzenli bir sunum dili oluşturuldu. (Örnek içerik)',
      chatSteps: [
        { speaker: 'berk', title: '1. Problem', text: 'Örnek içerik: Mimari fotoğraf ve çizimler standart kart yapılarında kırpılıyor, metinlerle görseller arasında ritim bozuluyordu.' },
        { speaker: 'berk', title: '2. Yaptığım İş', text: 'Örnek içerik: Sabit oranlı görsel çerçeveleri, geniş nefes alma boşlukları ve sade tipografi ile editoryal bir vaka şablonu hazırladım.' },
        { speaker: 'berk', title: '3. Sonuç', text: 'Örnek içerik: Görsellerin kırpılmadığı tutarlı bir vaka vitrini elde edildi. (Örnek içerik)' }
      ],
      suggestedQuestions: [
        'Tasarım problemi neydi?',
        'Grid düzenini nasıl kurdun?',
        'Sonuçta ne değişti?'
      ],
      qa: [
        { keywords: ['problem', 'sorun', 'görsel', 'şablon'], question: 'Tasarım problemi neydi?', answer: 'Örnek içerik: Mimari görsellerin oranlarının bozulması ve editoryal anlatımın zayıf kalmasıydı.' },
        { keywords: ['grid', 'iş', 'nasıl', 'tipografi'], question: 'Grid düzenini nasıl kurdun?', answer: 'Örnek içerik: Sabit aspect-ratio çerçeveleri ve net tipografik ölçeklerle dengeli bir sayfa ızgarası oluşturdum.' },
        { keywords: ['sonuç', 'etki', 'çıktı'], question: 'Sonuçta ne değişti?', answer: 'Örnek içerik: Projelerin daha okunaklı sunulduğu bir arayüz elde edildi; gerçek metrik eklenmemiştir.' }
      ]
    },
    'pulse-lab': {
      slug: 'pulse-lab',
      title: 'Pulse Lab',
      badge: 'örnek vaka',
      summary: 'Finansal telemetri ve anlık metrik izleme paneli için yüksek okunabilirlikli arayüz. (Örnek içerik)',
      problem: 'Örnek içerik: Yoğun veri tabloları ve grafikler aynı anda ekranda olduğunda kritik değişimleri fark etmek güçleşiyordu.',
      work: 'Örnek içerik: Net renk kodlaması, tabular-nums tipografi ve önceliklendirilmiş metrik kartlarıyla sade bir izleme düzeni tasarlandı.',
      result: 'Örnek içerik: Karmaşık metriklerin göz yormadan takip edilebildiği bir panel yapısı hazırlandı. (Örnek içerik)',
      chatSteps: [
        { speaker: 'berk', title: '1. Problem', text: 'Örnek içerik: Çok sayıda sayısal göstergenin bir arada bulunması görsel gürültü yaratıyor ve önemli sinyalleri gizliyordu.' },
        { speaker: 'berk', title: '2. Yaptığım İş', text: 'Örnek içerik: Monospace sayı hizalaması, sade kenarlıklar ve net durum etiketleriyle bilgi yoğunluğunu düzenledim.' },
        { speaker: 'berk', title: '3. Sonuç', text: 'Örnek içerik: Daha düzenli bir telemetri arayüzü oluşturuldu. (Örnek içerik)' }
      ],
      suggestedQuestions: [
        'Paneldeki ana sorun neydi?',
        'Okunabilirliği nasıl artırdın?',
        'Sonuç ne oldu?'
      ],
      qa: [
        { keywords: ['problem', 'sorun', 'gürültü', 'veri'], question: 'Paneldeki ana sorun neydi?', answer: 'Örnek içerik: Yoğun metriklerin tek ekranda görsel karmaşa yaratmasıydı.' },
        { keywords: ['iş', 'okunabilir', 'nasıl', 'tipografi'], question: 'Okunabilirliği nasıl artırdın?', answer: 'Örnek içerik: tabular-nums sayı hizalaması, sade kart hiyerarşisi ve net durum vurguları kullandım.' },
        { keywords: ['sonuç', 'çıktı', 'etki'], question: 'Sonuç ne oldu?', answer: 'Örnek içerik: Göz yormayan, düzenli bir izleme paneli tasarımı ortaya çıktı. (Örnek içerik)' }
      ]
    },
    'mono-notes': {
      slug: 'mono-notes',
      title: 'Mono Notes',
      badge: 'örnek vaka',
      summary: 'Klavye öncelikli, yerel depolamalı minimalist markdown not defteri. (Örnek içerik)',
      problem: 'Örnek içerik: Hızlı not almak için açılan araçlar ağır yükleme süreleri ve gereksiz bulut adımlarıyla akışı bölüyordu.',
      work: 'Örnek içerik: Doğrudan tarayıcıda açılan, sade tipografiye ve klavye kısayollarına dayalı hafif bir editör arayüzü geliştirildi.',
      result: 'Örnek içerik: Sade ve hızlı çalışan bir not alma deneyimi oluşturuldu. (Örnek içerik)',
      chatSteps: [
        { speaker: 'berk', title: '1. Problem', text: 'Örnek içerik: Kısa bir fikir not etmek için ağır editörlerin açılmasını beklemek üretkenliği düşürüyordu.' },
        { speaker: 'berk', title: '2. Yaptığım İş', text: 'Örnek içerik: Sıfır dikkat dağıtıcıyla açılan, klavye kısayollarını destekleyen hafif bir arayüz tasarladım.' },
        { speaker: 'berk', title: '3. Sonuç', text: 'Örnek içerik: Anında açılan sade bir not aracı ortaya çıktı. (Örnek içerik)' }
      ],
      suggestedQuestions: [
        'Neden böyle bir araç gerekti?',
        'Özellikleri nelerdi?',
        'Sonuç ne oldu?'
      ],
      qa: [
        { keywords: ['problem', 'neden', 'sorun'], question: 'Neden böyle bir araç gerekti?', answer: 'Örnek içerik: Ağır not uygulamalarının hızlı not alma akışını yavaşlatması nedeniyle.' },
        { keywords: ['iş', 'özellik', 'nasıl', 'klavye'], question: 'Özellikleri nelerdi?', answer: 'Örnek içerik: Klavye öncelikli gezinme, sade monospace yazım alanı ve yerel depolama desteği.' },
        { keywords: ['sonuç', 'çıktı'], question: 'Sonuç ne oldu?', answer: 'Örnek içerik: Hafif ve odaklı bir yazım deneyimi oluşturuldu. (Örnek içerik)' }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. Üst Dock Hover & Takvim (Ana Sayfayla Aynı Davranış)
     ------------------------------------------------------------------------ */
  const dockItems = Array.from(document.querySelectorAll('.dock-item'));
  const dockCalDay = document.getElementById('dock-cal-day');
  const dockCalDate = document.getElementById('dock-cal-date');

  if (dockCalDay && dockCalDate) {
    const today = new Date();
    const dayStr = new Intl.DateTimeFormat('tr-TR', { weekday: 'short' }).format(today).replace('.', '').toUpperCase();
    dockCalDay.textContent = dayStr;
    dockCalDate.textContent = String(today.getDate());
  }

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
     3. Vaka Verisini Yükleme & Etkileşim
     ------------------------------------------------------------------------ */
  const titleEl = document.getElementById('case-title');
  const badgeEl = document.getElementById('case-badge');
  const summaryEl = document.getElementById('case-summary');
  const threadEl = document.getElementById('case-thread');
  const chatModeBtn = document.getElementById('mode-chat-btn');
  const fullModeBtn = document.getElementById('mode-full-btn');
  const askForm = document.getElementById('case-ask-form');
  const askInput = document.getElementById('case-question-input');

  const params = new URLSearchParams(window.location.search);
  const requestedSlug = params.get('p') || 'aurora-ui';

  let currentProject = FALLBACK_PROJECTS[requestedSlug] || FALLBACK_PROJECTS['aurora-ui'];
  let chatStepIndex = 0;

  function renderProjectHeader(project) {
    document.title = `${project.title} — berk.hntr`;
    if (titleEl) titleEl.textContent = project.title;
    if (badgeEl) badgeEl.textContent = project.badge || 'örnek vaka';
    if (summaryEl) summaryEl.textContent = project.summary;
  }

  function appendMessage(role, label, text, suggestions = []) {
    if (!threadEl) return;
    threadEl.hidden = false;

    const msg = document.createElement('article');
    msg.className = `case-msg case-msg-${role}`;

    if (label) {
      const lbl = document.createElement('span');
      lbl.className = 'case-msg-label';
      lbl.textContent = label;
      msg.appendChild(lbl);
    }

    const p = document.createElement('p');
    p.className = 'case-msg-text';
    p.textContent = text;
    msg.appendChild(p);

    if (suggestions.length) {
      const chips = document.createElement('div');
      chips.className = 'case-suggestions';
      suggestions.forEach((qText) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'case-suggestion-chip';
        btn.textContent = qText;
        btn.addEventListener('click', () => handleQuestion(qText));
        chips.appendChild(btn);
      });
      msg.appendChild(chips);
    }

    threadEl.appendChild(msg);
    msg.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
  }

  function setActiveMode(mode) {
    if (chatModeBtn) chatModeBtn.setAttribute('aria-pressed', String(mode === 'chat'));
    if (fullModeBtn) fullModeBtn.setAttribute('aria-pressed', String(mode === 'full'));
  }

  function renderNextChatStep() {
    if (!threadEl) return;
    const oldContinue = threadEl.querySelector('.case-continue-wrap');
    if (oldContinue) oldContinue.remove();

    const steps = currentProject.chatSteps || [];
    if (chatStepIndex < steps.length) {
      const step = steps[chatStepIndex];
      appendMessage('bot', step.title, step.text);
      chatStepIndex += 1;
    }

    if (chatStepIndex < steps.length) {
      const wrap = document.createElement('div');
      wrap.className = 'case-continue-wrap';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'case-continue-btn';
      btn.innerHTML = 'Devam et <i class="bi bi-arrow-down-short" aria-hidden="true"></i>';
      btn.addEventListener('click', renderNextChatStep);
      wrap.appendChild(btn);
      threadEl.appendChild(wrap);
    } else {
      appendMessage('bot', 'Tamamlandı', 'Vaka hikâyesinin sonuna geldin. Yukarıdaki kutudan soru sorabilir veya diğer projelere geçebilirsin.', currentProject.suggestedQuestions || []);
    }
  }

  function startChatMode() {
    if (!threadEl) return;
    setActiveMode('chat');
    threadEl.innerHTML = '';
    threadEl.hidden = false;
    chatStepIndex = 0;
    renderNextChatStep();
  }

  function startFullMode() {
    if (!threadEl) return;
    setActiveMode('full');
    threadEl.innerHTML = '';
    threadEl.hidden = false;

    const article = document.createElement('article');
    article.className = 'case-article';
    article.innerHTML = `
      <div class="case-article-block">
        <h2>Problem</h2>
        <p></p>
      </div>
      <div class="case-article-block">
        <h2>Yaptığım İş</h2>
        <p></p>
      </div>
      <div class="case-article-block">
        <h2>Sonuç</h2>
        <p></p>
      </div>
    `;
    const paragraphs = article.querySelectorAll('p');
    paragraphs[0].textContent = currentProject.problem;
    paragraphs[1].textContent = currentProject.work;
    paragraphs[2].textContent = currentProject.result;

    threadEl.appendChild(article);
    article.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function normalizeText(str) {
    return str
      .toLocaleLowerCase('tr-TR')
      .replace(/[?.,!]/g, ' ')
      .trim();
  }

  function handleQuestion(rawQuery) {
    const query = rawQuery.trim();
    if (!query) return;

    appendMessage('user', 'Sen', query);

    const normalized = normalizeText(query);
    const qaList = currentProject.qa || [];
    const match = qaList.find((item) => {
      if (normalizeText(item.question) === normalized) return true;
      return (item.keywords || []).some((kw) => normalized.includes(normalizeText(kw)));
    });

    if (match) {
      appendMessage('bot', currentProject.title, match.answer);
    } else {
      appendMessage(
        'bot',
        currentProject.title,
        'Bu konuda hazır bir cevabım yok. Aşağıdaki örnek sorulardan birini deneyebilirsin:',
        currentProject.suggestedQuestions || []
      );
    }
  }

  if (chatModeBtn) {
    chatModeBtn.addEventListener('click', startChatMode);
  }

  if (fullModeBtn) {
    fullModeBtn.addEventListener('click', startFullMode);
  }

  if (askForm && askInput) {
    askForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = askInput.value;
      if (!val.trim()) return;
      askInput.value = '';
      handleQuestion(val);
    });
  }

  async function loadProjectData() {
    try {
      const res = await fetch('data/projects.json');
      if (!res.ok) throw new Error('HTTP error');
      const data = await res.json();
      if (data && data[requestedSlug]) {
        currentProject = data[requestedSlug];
      } else if (data && data['aurora-ui']) {
        currentProject = data['aurora-ui'];
      }
    } catch (_) {
      // fetch başarısız olursa yerleşik FALLBACK_PROJECTS kullanılır
      currentProject = FALLBACK_PROJECTS[requestedSlug] || FALLBACK_PROJECTS['aurora-ui'];
    }
    renderProjectHeader(currentProject);
  }

  loadProjectData();
})();
