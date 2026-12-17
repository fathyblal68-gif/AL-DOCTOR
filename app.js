(() => {
  'use strict';

  /* مفاتيح التخزين والثوابت */
  const KEYS = {
    STORE: 'doctorStoreUnifiedV9',
    OWNER_SESS: 'doctorOwnerSessV9',
    WORKER_SESS: 'doctorWorkerSessV9',
    FAVS: 'doctorFavsV9',
    EVENTS: 'doctorEventsV9'
  };

  const MAX_VIDEOS = 7;
  const MAX_VIDEO_BYTES = 5 * 1024 * 1024;

  const COLOR_MAP = {
    'تيتانيوم طبيعي': '#8d857b',
    'أزرق': '#2f5d8a',
    'أسود': '#1c1f26',
    'فضي': '#cfd4dc',
    'ذهبي': '#d4af37',
    'بنفسجي': '#6b5b95',
    'أبيض': '#eef1f5'
  };

  const SOCIAL_SVG = {
    whatsapp: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.02c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.6-.37.8-.37h.58c.19 0 .44-.07.68.52.25.6.85 2.07.92 2.22.08.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.48.12.66-.07.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.08.12.08.73-.16 1.41z"/></svg>`,
    facebook: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.5v3.2h2.8V22h3.2z"/></svg>`,
    instagram: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm8.2 2H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4zm-4 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5zm4.8-3.3a1.1 1.1 0 1 1-1.1 1.1 1.1 1.1 0 0 1 1.1-1.1z"/></svg>`,
    tiktok: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 6.4a4.6 4.6 0 0 1-2.8-2.9V3h-3v12.4a2.7 2.7 0 1 1-1.9-2.6V9.7a5.7 5.7 0 1 0 4.9 5.7V9.3a7.5 7.5 0 0 0 4.4 1.4V7.7a4.6 4.6 0 0 1-2.1-1.3z"/></svg>`,
    phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>`,
    globe: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm6.9 6h-3a12.7 12.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4a10.7 10.7 0 0 1 1.9 4h-3.8A10.7 10.7 0 0 1 12 4zM9.5 4.4A12.7 12.7 0 0 0 8.1 8h-3A8 8 0 0 1 9.5 4.4zM4.2 14a8 8 0 0 1 0-4h3.3a14.4 14.4 0 0 0 0 4H4.2zm.9 2h3a12.7 12.7 0 0 0 1.4 3.6A8 8 0 0 1 5.1 16zm6.9 4a10.7 10.7 0 0 1-1.9-4h3.8a10.7 10.7 0 0 1-1.9 4zm2.5-.4A12.7 12.7 0 0 0 15.9 16h3a8 8 0 0 1-4.4 3.6zM16.5 14a14.4 14.4 0 0 0 0-4h3.3a8 8 0 0 1 0 4h-3.3z"/></svg>`
  };

  /* دوال مساعدة للألوان والأرقام والعملات */
  function getSocialMeta(name) {
    const n = String(name || '').toLowerCase();
    if (n.includes('واتس') || n.includes('whatsapp')) {
      return { svg: SOCIAL_SVG.whatsapp, cls: 'social--whatsapp' };
    }
    if (n.includes('فيس') || n.includes('face')) {
      return { svg: SOCIAL_SVG.facebook, cls: 'social--facebook' };
    }
    if (n.includes('إنستج') || n.includes('انستج') || n.includes('انستا') || n.includes('insta')) {
      return { svg: SOCIAL_SVG.instagram, cls: 'social--instagram' };
    }
    if (n.includes('تيك') || n.includes('tiktok')) {
      return { svg: SOCIAL_SVG.tiktok, cls: 'social--tiktok' };
    }
    return { svg: SOCIAL_SVG.globe, cls: '' };
  }

  function hexForColor(name) {
    return COLOR_MAP[String(name || '').trim()] || '#334155';
  }

  function toEnglishDigits(val) {
    return String(val ?? '').replace(/[٠-٩]/g, (d) =>
      String.fromCharCode(d.charCodeAt(0) - 1632 + 48)
    );
  }

  function egp(num) {
    const formatted = toEnglishDigits(Number(num) || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return `${formatted} EGP`;
  }

  function formatBatteryPercent(raw) {
    const digits = toEnglishDigits(String(raw || '')).replace(/[^\d]/g, '');
    if (!digits) return '';
    return `${Math.max(1, Math.min(100, Number(digits)))}%`;
  }

  function stripPercentDigits(raw) {
    return toEnglishDigits(String(raw || '')).replace(/[^\d]/g, '');
  }

  function normalizeWaPhone(raw) {
    const digits = toEnglishDigits(String(raw || '')).replace(/\D/g, '');
    if (!digits) return '';
    if (digits.startsWith('0')) return `2${digits}`;
    return digits;
  }

  function toast(msg) {
    const el = document.getElementById('toastBar');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-shown');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('is-shown'), 2800);
  }

  /* تشفير كلمة المرور */
  async function hashPass(plain, saltHex = null) {
    const salt =
      saltHex ||
      Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
        b.toString(16).padStart(2, '0')
      ).join('');
    const buf = await crypto.subtle.digest(
      'SHA-256',
      new TextEncoder().encode(`${salt}:${plain}`)
    );
    const hex = Array.from(new Uint8Array(buf), (b) =>
      b.toString(16).padStart(2, '0')
    ).join('');
    return `${salt}:${hex}`;
  }

  async function verifyPass(plain, stored) {
    const parts = String(stored || '').split(':');
    if (parts.length !== 2) return false;
    return (await hashPass(plain, parts[0])) === stored;
  }

  /* قاعدة بيانات IndexedDB للفيديوهات */
  function openVideoDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open('DoctorVideosDB', 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains('videos')) {
          req.result.createObjectStore('videos', { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function putVideoBlob(id, file) {
    const db = await openVideoDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('videos', 'readwrite');
      tx.objectStore('videos').put({ id, blob: file });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function getVideoBlobUrl(id) {
    try {
      const db = await openVideoDb();
      return await new Promise((resolve) => {
        const tx = db.transaction('videos', 'readonly');
        const req = tx.objectStore('videos').get(id);
        req.onsuccess = () =>
          resolve(req.result && req.result.blob ? URL.createObjectURL(req.result.blob) : '');
        req.onerror = () => resolve('');
      });
    } catch {
      return '';
    }
  }

  async function deleteVideoBlob(id) {
    try {
      const db = await openVideoDb();
      db.transaction('videos', 'readwrite').objectStore('videos').delete(id);
    } catch {}
  }

  /* البيانات الافتراضية وتهيئة المتجر */
  function defaultStore() {
    return {
      owner: {
        id: 'owner-1',
        username: 'admin',
        phone: '',
        passwordHash: '',
        initialized: false
      },
      contact: {
        bookingPhones: [],
        extraContactPhones: [],
        address: 'مدينة السادات',
        socials: [
          { id: 's-1', name: 'فيسبوك', url: 'https://facebook.com' },
          { id: 's-2', name: 'تيك توك', url: 'https://tiktok.com' },
          { id: 's-3', name: 'إنستجرام', url: 'https://instagram.com' }
        ]
      },
      navSections: [
        { id: 'home', label: 'الرئيسية' },
        { id: 'phones', label: 'التليفونات' },
        { id: 'used', label: 'الكسر زيرو' },
        { id: 'accessories', label: 'الإكسسوارات' },
        { id: 'offers', label: 'العروض' }
      ],
      presetStorages: ['128GB', '256GB', '512GB', '1TB'],
      presetRams: ['4GB RAM', '6GB RAM', '8GB RAM', '12GB RAM'],
      accessorySubcats: ['شواحن', 'باور بانك', 'سماعات بلوتوث'],
      workers: [],
      products: [
        {
          id: 'p-1',
          name: 'iPhone 15 Pro Max',
          category: 'phones',
          storages: ['256GB', '512GB'],
          rams: ['8GB RAM'],
          price: 58000,
          colors: ['تيتانيوم طبيعي', 'أزرق', 'أسود'],
          specs: 'شاشة 120Hz، معالج A17 Pro، كاميرا 48MP، حالة جديدة بالكرتونة',
          image: 'https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-max-1.jpg'
        },
        {
          id: 'p-2',
          name: 'iPhone 13',
          category: 'phones',
          storages: ['128GB', '256GB'],
          rams: ['4GB RAM'],
          price: 29500,
          colors: ['أزرق', 'أسود', 'فضي'],
          specs: 'شاشة Super Retina XDR، أداء سريع وثابت، جديد بالكرتونة',
          image: 'https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-01.jpg'
        },
        {
          id: 'p-3',
          name: 'iPhone 14 Pro (كسر زيرو)',
          category: 'used',
          storages: ['256GB'],
          rams: ['6GB RAM'],
          battery: '93%',
          tax: 'مدفوع الضريبة',
          price: 36500,
          colors: ['بنفسجي', 'أسود', 'ذهبي'],
          specs: 'حالة كسر زيرو ممتازة',
          image: 'https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-pro-1.jpg'
        },
        {
          id: 'p-4',
          name: 'باور بانك 20000mAh سريع',
          category: 'accessories',
          subcat: 'باور بانك',
          price: 1650,
          colors: ['أسود', 'أبيض'],
          specs: 'شحن سريع آمن ومناسب للتنقل اليومي',
          image: 'https://fdn2.gsmarena.com/vv/pics/apple/apple-watch-series-9-aluminum-1.jpg'
        }
      ],
      offers: [
        {
          id: 'of-1',
          name: 'iPhone 13 (عرض خاص)',
          category: 'phones',
          storages: ['128GB'],
          rams: ['4GB RAM'],
          oldPrice: 31500,
          price: 28900,
          colors: ['أزرق', 'أسود'],
          specs: 'عرض محدود داخل متجر الدكتور',
          image: 'https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-01.jpg'
        }
      ],
      videos: [],
      logs: []
    };
  }

  async function initStore() {
    let s = null;
    try {
      s = JSON.parse(localStorage.getItem(KEYS.STORE) || 'null');
    } catch {
      s = null;
    }

    const def = defaultStore();
    if (!s || !s.owner) {
      s = def;
      saveStore(s);
      return s;
    }

    if (!s.contact) s.contact = def.contact;
    if (!Array.isArray(s.contact.bookingPhones)) s.contact.bookingPhones = [];
    if (!Array.isArray(s.contact.extraContactPhones)) s.contact.extraContactPhones = [];
    if (!Array.isArray(s.contact.socials)) s.contact.socials = def.contact.socials;

    s.contact.socials = s.contact.socials.map((soc) =>
      soc.name === 'انستا' || soc.name === 'إنستا' ? { ...soc, name: 'إنستجرام' } : soc
    );

    if (!Array.isArray(s.navSections) || !s.navSections.length) s.navSections = def.navSections;
    if (!Array.isArray(s.presetStorages) || !s.presetStorages.length) s.presetStorages = def.presetStorages;
    if (!Array.isArray(s.presetRams) || !s.presetRams.length) s.presetRams = def.presetRams;
    if (!Array.isArray(s.accessorySubcats) || !s.accessorySubcats.length) {
      s.accessorySubcats = def.accessorySubcats;
    }

    s.workers = Array.isArray(s.workers) ? s.workers : [];
    s.products = Array.isArray(s.products) ? s.products : [];
    s.offers = Array.isArray(s.offers) ? s.offers : [];
    s.videos = Array.isArray(s.videos) ? s.videos : [];
    s.logs = Array.isArray(s.logs) ? s.logs : [];

    saveStore(s);
    return s;
  }

  function saveStore(s) {
    try {
      localStorage.setItem(KEYS.STORE, JSON.stringify(s));
      return true;
    } catch {
      toast('مساحة التخزين ممتلئة — يُفضل استخدام روابط مباشرة');
      return false;
    }
  }

  function recordEvent(type, payload = {}) {
    let arr = [];
    try {
      arr = JSON.parse(localStorage.getItem(KEYS.EVENTS) || '[]');
    } catch {
      arr = [];
    }
    if (!Array.isArray(arr)) arr = [];
    arr.unshift({ type, at: new Date().toISOString(), ...payload });
    if (arr.length > 2000) arr.length = 2000;
    localStorage.setItem(KEYS.EVENTS, JSON.stringify(arr));
  }

  function addWorkerLog(store, worker, action, section = 'عام', itemData = null) {
    if (!worker || !worker.id) return;
    store.logs.unshift({
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      workerId: worker.id,
      workerName: worker.name || worker.username,
      action,
      section,
      itemData,
      at: new Date().toISOString()
    });
  }

  /* المفضلة */
  function getFavs() {
    try {
      const f = JSON.parse(localStorage.getItem(KEYS.FAVS) || '[]');
      return Array.isArray(f) ? f : [];
    } catch {
      return [];
    }
  }

  function toggleFav(id) {
    const f = getFavs();
    const i = f.indexOf(id);
    let added = false;
    if (i === -1) {
      f.push(id);
      added = true;
    } else {
      f.splice(i, 1);
    }
    localStorage.setItem(KEYS.FAVS, JSON.stringify(f));
    updateFavBadge(added);
    recordEvent(added ? 'fav_add' : 'fav_remove', { productId: id });
    return added;
  }

  function updateFavBadge(beat = false) {
    const f = getFavs();
    const c = document.getElementById('favCount');
    const h = document.getElementById('favHeart');
    if (c) c.textContent = toEnglishDigits(f.length);
    if (h) {
      h.textContent = f.length ? '❤️' : '🤍';
      if (beat) {
        h.classList.remove('is-beat');
        void h.offsetWidth;
        h.classList.add('is-beat');
      }
    }
  }

  function compressImg(file, maxW = 850, q = 0.78) {
    return new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => {
        const img = new Image();
        img.onload = () => {
          const sc = img.width > maxW ? maxW / img.width : 1;
          const cv = document.createElement('canvas');
          cv.width = Math.round(img.width * sc);
          cv.height = Math.round(img.height * sc);
          const ctx = cv.getContext('2d');
          if (!ctx) return res(String(r.result || ''));
          ctx.drawImage(img, 0, 0, cv.width, cv.height);
          res(cv.toDataURL('image/jpeg', q));
        };
        img.onerror = () => res(String(r.result || ''));
        img.src = String(r.result || '');
      };
      r.onerror = rej;
      r.readAsDataURL(file);
    });
  }

  function getAllComparableItems(store) {
    const merged = [...(store.products || []), ...(store.offers || [])];
    const map = new Map();
    merged.forEach((item) => map.set(item.id, item));
    return Array.from(map.values());
  }

  /* رسالة واتساب: الرابط في سطر لوحده + تفاصيل الطلب تحته + أرقام إنجليزية */
  function orderOnWhatsapp(
    store,
    p,
    chosenColor = null,
    chosenStorage = null,
    chosenRam = null,
    qty = 1,
    customPhone = null
  ) {
    const ownerAddedPhones = Array.isArray(store.contact?.bookingPhones)
      ? store.contact.bookingPhones
      : [];
    const waPhone = normalizeWaPhone(customPhone || ownerAddedPhones[0] || '');
    if (!waPhone) {
      toast('لم يقم المالك بإضافة رقم حجز وطلب بعد');
      return;
    }

    const color = chosenColor || ((p.colors && p.colors[0]) || 'حسب المتاح');
    const cleanQty = toEnglishDigits(qty);
    const totalPrice = egp(Number(p.price) * Number(qty || 1));
    const orderLink = `${window.location.origin}${window.location.pathname}?product=${encodeURIComponent(
      String(p.id || '').trim()
    )}`;

    const lines = [
      'الدكتور | AL-DOCTOR MOBILE - السادات',
      orderLink,
      '--- تفاصيل الطلب ---',
      `المنتج: ${p.name}`,
      p.category !== 'accessories'
        ? `المساحة: ${toEnglishDigits(
            chosenStorage || (p.storages && p.storages[0]) || '-'
          )} | الرامات: ${toEnglishDigits(chosenRam || (p.rams && p.rams[0]) || '-')}`
        : `النوع: ${p.subcat || 'إكسسوار إلكتروني'}`,
      `اللون: ${color}`,
      p.category === 'used'
        ? `البطارية: ${toEnglishDigits(p.battery || '-')} | الضريبة: ${p.tax || '-'}`
        : null,
      `الكمية: ${cleanQty}`,
      `السعر: ${totalPrice}`
    ].filter(Boolean);

    recordEvent('whatsapp_order', { productId: p.id, label: p.name });
    window.open(
      `https://wa.me/${waPhone}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  /* صفحة المقارنة */
  function getComparableSections(store) {
    return (store.navSections || []).filter(
      (s) => s.id !== 'home' && s.id !== 'offers' && s.id !== 'follow'
    );
  }

  function getComparablePool(store, sectionId, accSubcat = '') {
    const all = store.products || [];
    if (sectionId === 'phones' || sectionId === 'used') {
      return all.filter((p) => p.category === 'phones' || p.category === 'used');
    }
    if (sectionId === 'accessories') {
      const targetSub = accSubcat || (store.accessorySubcats && store.accessorySubcats[0]) || '';
      return all.filter(
        (p) => p.category === 'accessories' && (!targetSub || p.subcat === targetSub)
      );
    }
    return all.filter((p) => p.category === sectionId);
  }

  function renderGoogleComparePage(store, state) {
    const sections = getComparableSections(store);
    const activeSec =
      state.cmpSection && sections.some((s) => s.id === state.cmpSection)
        ? state.cmpSection
        : sections[0]
        ? sections[0].id
        : 'phones';
    state.cmpSection = activeSec;

    const subcats =
      Array.isArray(store.accessorySubcats) && store.accessorySubcats.length
        ? store.accessorySubcats
        : ['شواحن', 'باور بانك', 'سماعات بلوتوث'];
    const activeSub =
      state.cmpAccSubcat && subcats.includes(state.cmpAccSubcat) ? state.cmpAccSubcat : subcats[0];
    state.cmpAccSubcat = activeSub;

    const ruleText =
      activeSec === 'phones' || activeSec === 'used'
        ? 'متاح لك مقارنة التليفونات الجديدة مع الكسر زيرو'
        : activeSec === 'accessories'
        ? `المقارنة تتم داخل نوع: ${activeSub} فقط`
        : 'المقارنة تتم داخل هذا القسم فقط';

    return `
      <div class="gcmp-shell" id="googleCompareBox">
        <div class="section-header-row">
          <h1 class="section-heading">مقارنة الأجهزة</h1>
          <button type="button" class="btn-details" id="backHomeCmpBtn">← الرجوع للرئيسية</button>
        </div>

        <div class="gcmp-section-tabs">
          ${sections
            .map(
              (s) =>
                `<button type="button" class="gcmp-tab-btn ${
                  activeSec === s.id ? 'is-active' : ''
                }" data-cmp-sec="${s.id}">${s.label}</button>`
            )
            .join('')}
        </div>

        ${
          activeSec === 'accessories'
            ? `
          <div class="gcmp-subcat-bar">
            <span class="gcmp-subcat-label">نوع الإكسسوار:</span>
            ${subcats
              .map(
                (sc) =>
                  `<button type="button" class="gcmp-subcat-chip ${
                    activeSub === sc ? 'is-active' : ''
                  }" data-cmp-sub="${sc}">${sc}</button>`
              )
              .join('')}
          </div>
        `
            : ''
        }

        <div class="gcmp-rule-note">${ruleText}</div>
        <div id="gcmpBodyMount"></div>
      </div>
    `;
  }

  function bindGoogleComparePage(store, state) {
    document.getElementById('backHomeCmpBtn')?.addEventListener('click', () => {
      state.view = 'home';
      renderStorefront(store, state);
    });

    document.querySelectorAll('[data-cmp-sec]').forEach((btn) => {
      btn.onclick = () => {
        state.cmpSection = btn.dataset.cmpSec;
        state.cmpA = null;
        state.cmpB = null;
        renderStorefront(store, state);
      };
    });

    document.querySelectorAll('[data-cmp-sub]').forEach((btn) => {
      btn.onclick = () => {
        state.cmpAccSubcat = btn.dataset.cmpSub;
        state.cmpA = null;
        state.cmpB = null;
        renderStorefront(store, state);
      };
    });

    const mount = document.getElementById('gcmpBodyMount');
    if (!mount) return;

    const pool = getComparablePool(store, state.cmpSection, state.cmpAccSubcat);
    if (!pool.length) {
      mount.innerHTML = `<p class="empty-muted">لا توجد عناصر متاحة للمقارنة في هذا القسم حاليًا.</p>`;
      return;
    }

    const idA =
      state.cmpA && pool.some((x) => x.id === state.cmpA) ? state.cmpA : pool[0].id;
    const idB =
      state.cmpB && pool.some((x) => x.id === state.cmpB)
        ? state.cmpB
        : pool[1]
        ? pool[1].id
        : pool[0].id;

    state.cmpA = idA;
    state.cmpB = idB;

    const a = pool.find((x) => x.id === idA) || pool[0];
    const b = pool.find((x) => x.id === idB) || pool[0];
    const isPhonePair = state.cmpSection === 'phones' || state.cmpSection === 'used';

    mount.innerHTML = `
      <div class="gcmp-selectors-grid">
        <div class="gcmp-device-head">
          <select id="cmpSelA">
            ${pool
              .map(
                (d) =>
                  `<option value="${d.id}" ${d.id === idA ? 'selected' : ''}>${d.name}</option>`
              )
              .join('')}
          </select>
          <div class="gcmp-head-img-wrap">
            ${a.image ? `<img src="${a.image}" alt="${a.name}" />` : '<span>بدون صورة</span>'}
          </div>
          <div class="gcmp-head-price">${egp(a.price)}</div>
          <button type="button" class="btn-order-wa" id="cmpWaA">احجز / اطلب الأول</button>
        </div>

        <div class="gcmp-device-head">
          <select id="cmpSelB">
            ${pool
              .map(
                (d) =>
                  `<option value="${d.id}" ${d.id === idB ? 'selected' : ''}>${d.name}</option>`
              )
              .join('')}
          </select>
          <div class="gcmp-head-img-wrap">
            ${b.image ? `<img src="${b.image}" alt="${b.name}" />` : '<span>بدون صورة</span>'}
          </div>
          <div class="gcmp-head-price">${egp(b.price)}</div>
          <button type="button" class="btn-order-wa" id="cmpWaB">احجز / اطلب الثاني</button>
        </div>
      </div>

      <table class="gcmp-table-clean">
        <tbody>
          <tr>
            <td class="gcmp-spec-key">الحالة</td>
            <td class="gcmp-spec-val">${
              a.category === 'used' ? 'كسر زيرو' : a.category === 'phones' ? 'جديد' : a.subcat || 'إكسسوار'
            }</td>
            <td class="gcmp-spec-val">${
              b.category === 'used' ? 'كسر زيرو' : b.category === 'phones' ? 'جديد' : b.subcat || 'إكسسوار'
            }</td>
          </tr>
          ${
            isPhonePair
              ? `
            <tr>
              <td class="gcmp-spec-key">المساحات</td>
              <td class="gcmp-spec-val">${(a.storages || []).join(' • ') || '-'}</td>
              <td class="gcmp-spec-val">${(b.storages || []).join(' • ') || '-'}</td>
            </tr>
            <tr>
              <td class="gcmp-spec-key">الرامات</td>
              <td class="gcmp-spec-val">${(a.rams || []).join(' • ') || '-'}</td>
              <td class="gcmp-spec-val">${(b.rams || []).join(' • ') || '-'}</td>
            </tr>
            <tr>
              <td class="gcmp-spec-key">البطارية</td>
              <td class="gcmp-spec-val">${a.category === 'used' ? toEnglishDigits(a.battery || '-') : '100%'}</td>
              <td class="gcmp-spec-val">${b.category === 'used' ? toEnglishDigits(b.battery || '-') : '100%'}</td>
            </tr>
            <tr>
              <td class="gcmp-spec-key">الضريبة</td>
              <td class="gcmp-spec-val">${a.category === 'used' ? a.tax || '-' : 'جديد بالكرتونة'}</td>
              <td class="gcmp-spec-val">${b.category === 'used' ? b.tax || '-' : 'جديد بالكرتونة'}</td>
            </tr>
          `
              : `
            <tr>
              <td class="gcmp-spec-key">نوع الإكسسوار</td>
              <td class="gcmp-spec-val">${a.subcat || '-'}</td>
              <td class="gcmp-spec-val">${b.subcat || '-'}</td>
            </tr>
          `
          }
          <tr>
            <td class="gcmp-spec-key">الألوان</td>
            <td class="gcmp-spec-val">${(a.colors || []).join('، ') || '-'}</td>
            <td class="gcmp-spec-val">${(b.colors || []).join('، ') || '-'}</td>
          </tr>
          <tr>
            <td class="gcmp-spec-key">التفاصيل</td>
            <td class="gcmp-spec-val">${a.specs || '-'}</td>
            <td class="gcmp-spec-val">${b.specs || '-'}</td>
          </tr>
        </tbody>
      </table>
    `;

    document.getElementById('cmpSelA').onchange = (e) => {
      state.cmpA = e.target.value;
      bindGoogleComparePage(store, state);
    };
    document.getElementById('cmpSelB').onchange = (e) => {
      state.cmpB = e.target.value;
      bindGoogleComparePage(store, state);
    };
    document.getElementById('cmpWaA').onclick = () => orderOnWhatsapp(store, a);
    document.getElementById('cmpWaB').onclick = () => orderOnWhatsapp(store, b);
  }

  /* رسم الكروت وربط الأحداث */
  function renderCard(store, p, onOpenDetail, selectedColorOverride = null, extraOpts = {}) {
    const favs = getFavs();
    const isFav = favs.includes(p.id);
    const colors = Array.isArray(p.colors) && p.colors.length ? p.colors : ['أسود'];
    const activeColor = selectedColorOverride || colors[0];
    const isNewPhone = p.category === 'phones';
    const isUsed = p.category === 'used';
    const isAcc = p.category === 'accessories';
    const isOffer = Boolean(p.oldPrice);
    const storagesText = (p.storages || []).join(' • ');
    const ramsText = (p.rams || []).join(' • ');

    return `
      <article class="product-card anim-up ${extraOpts.adminMode ? 'is-admin-card' : ''}" data-card-id="${p.id}">
        <span class="badge-tag ${isOffer ? 'badge-tag--sale' : isUsed ? 'badge-tag--gold' : ''}">
          ${isOffer ? 'عرض خاص' : isNewPhone ? 'جديد' : isUsed ? 'كسر زيرو' : p.subcat || 'إكسسوار'}
        </span>

        <div class="thumb-box" data-detail="${p.id}" style="outline: 2px solid ${hexForColor(activeColor)};">
          ${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy" />` : `<span>بدون صورة</span>`}
        </div>

        <h3 class="product-name" data-detail="${p.id}">${p.name}</h3>

        ${
          !isAcc
            ? `
          <div class="product-meta">
            ${storagesText ? `<div><strong>المساحات:</strong> ${toEnglishDigits(storagesText)}</div>` : ''}
            ${ramsText ? `<div><strong>الرامات:</strong> ${toEnglishDigits(ramsText)}</div>` : ''}
            ${
              isUsed
                ? `<div><strong>البطارية:</strong> ${toEnglishDigits(p.battery || '-')}</div><div><strong>الضريبة:</strong> ${p.tax || '-'}</div>`
                : ''
            }
          </div>
        `
            : p.specs
            ? `<div class="product-meta">${p.specs}</div>`
            : ''
        }

        <div class="swatches-list">
          ${colors
            .map(
              (c) => `
            <button
              type="button"
              class="color-pill-chip"
              data-pick-color="${p.id}"
              data-color-val="${c}"
              style="${activeColor === c ? 'border:1px solid var(--accent-dark);background:#ffffff;' : ''}"
            >
              <span class="swatch-dot" style="background:${hexForColor(c)}"></span>
              <span>${c}</span>
            </button>
          `
            )
            .join('')}
        </div>

        <div class="price-line">
          <span class="price-now">${egp(p.price)}</span>
          ${isOffer ? `<span class="price-old-strike">${egp(p.oldPrice)}</span>` : ''}
        </div>

        ${
          extraOpts.customFooter
            ? extraOpts.customFooter
            : `
          <div class="card-foot-actions">
            <button type="button" class="btn-order-wa" data-wa="${p.id}">احجز / اطلب</button>
            ${isOffer ? '' : `<button type="button" class="btn-details" data-compare-item="${p.id}">مقارنة</button>`}
            ${extraOpts.hideFav ? '' : `<button type="button" class="btn-fav" data-fav="${p.id}">${isFav ? '❤️' : '🤍'}</button>`}
          </div>
        `
        }
      </article>
    `;
  }

  function bindCardEvents(container, store, onOpenDetail, onAfterFav, onComparePick = null) {
    if (!container) return;
    const cardColorMap = {};

    container.querySelectorAll('[data-pick-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.pickColor;
        const col = btn.dataset.colorVal;
        cardColorMap[pid] = col;
        const art = container.querySelector(`[data-card-id="${pid}"]`);
        if (art) {
          const box = art.querySelector('.thumb-box');
          if (box) box.style.outline = `2px solid ${hexForColor(col)}`;
          art.querySelectorAll('[data-pick-color]').forEach((chip) => {
            const match = chip.dataset.colorVal === col;
            chip.style.border = match ? '1px solid var(--accent-dark)' : 'none';
            chip.style.background = match ? '#ffffff' : 'var(--bg-soft)';
          });
        }
      });
    });

    container.querySelectorAll('[data-detail]').forEach((el) => {
      el.addEventListener('click', () => {
        const pid = el.dataset.detail;
        const p = getAllComparableItems(store).find((x) => x.id === pid);
        if (p && onOpenDetail) onOpenDetail(p.id, cardColorMap[pid] || null);
      });
    });

    container.querySelectorAll('[data-wa]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.wa;
        const p = getAllComparableItems(store).find((x) => x.id === pid);
        if (p) orderOnWhatsapp(store, p, cardColorMap[pid] || null);
      });
    });

    container.querySelectorAll('[data-compare-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (onComparePick) onComparePick(btn.dataset.compareItem);
      });
    });

    container.querySelectorAll('[data-fav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const added = toggleFav(btn.dataset.fav);
        toast(added ? 'أُضيف إلى المفضلة' : 'أُزيل من المفضلة');
        if (onAfterFav) onAfterFav();
      });
    });
  }

  /* أنيميشن رفع 3 كروت وتبديل الرفع أثناء الحركة */
  function wireSliderElevatedAnimation(sectionEl) {
    const track = sectionEl.querySelector('.h-slider-track');
    if (!track) return;
    const cards = Array.from(track.querySelectorAll('.product-card'));
    if (!cards.length) return;

    const updateElevated = () => {
      const trackRect = track.getBoundingClientRect();
      const center = trackRect.left + trackRect.width / 2;
      const scored = cards
        .map((card) => {
          const r = card.getBoundingClientRect();
          const c = r.left + r.width / 2;
          return { card, dist: Math.abs(c - center) };
        })
        .sort((a, b) => a.dist - b.dist);

      cards.forEach((c) => c.classList.remove('is-elevated', 'is-lowered'));
      scored.forEach((item, idx) => {
        if (idx < 3) item.card.classList.add('is-elevated');
        else item.card.classList.add('is-lowered');
      });
    };

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    track.addEventListener('mousedown', (e) => {
      if (e.target.closest('button, img')) return;
      isDown = true;
      track.classList.add('is-dragging');
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });

    window.addEventListener('mouseup', () => {
      isDown = false;
      track.classList.remove('is-dragging');
    });

    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      track.scrollLeft = scrollLeft - (e.pageX - track.offsetLeft - startX) * 1.4;
    });

    track.addEventListener('scroll', () => requestAnimationFrame(updateElevated), {
      passive: true
    });

    sectionEl.querySelectorAll('[data-slide]').forEach((btn) => {
      btn.addEventListener('click', () => {
        track.scrollBy({
          left: btn.dataset.slide === 'left' ? -300 : 300,
          behavior: 'smooth'
        });
        setTimeout(updateElevated, 260);
      });
    });

    updateElevated();
  }

  function renderTopNav(store, state) {
    const nav = document.getElementById('topNav');
    if (!nav) return;
    const secHtml = (store.navSections || [])
      .map(
        (s) =>
          `<button type="button" class="nav-pill ${
            state.view === s.id && !state.detailId ? 'is-active' : ''
          }" data-view="${s.id}">${s.label}</button>`
      )
      .join('');
    nav.innerHTML = `${secHtml}<a href="#followSection" class="nav-pill">تابعنا</a>`;
    nav.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.view = btn.dataset.view;
        state.detailId = null;
        renderStorefront(store, state);
      });
    });
  }

  function renderFooter(store) {
    const footer = document.getElementById('footerContent');
    if (!footer) return;
    const bookingPhones = Array.isArray(store.contact?.bookingPhones)
      ? store.contact.bookingPhones
      : [];
    const extraPhones = Array.isArray(store.contact?.extraContactPhones)
      ? store.contact.extraContactPhones
      : [];
    const addr = store.contact?.address || 'مدينة السادات';
    const socials = Array.isArray(store.contact?.socials) ? store.contact.socials : [];

    footer.innerHTML = `
      <div id="contactSection">
        <h3 class="footer-heading">تواصل معنا والحجز</h3>
        <p class="footer-addr">${addr}</p>
        <div class="footer-row-wrap">
          ${
            bookingPhones.length
              ? bookingPhones
                  .map(
                    (ph) => `
            <a href="https://wa.me/${normalizeWaPhone(ph)}" target="_blank" rel="noopener noreferrer" class="social-link-chip social--whatsapp">
              ${SOCIAL_SVG.whatsapp}<span>واتساب الطلب</span><strong>${toEnglishDigits(ph)}</strong>
            </a>
          `
                  )
                  .join('')
              : '<span class="empty-muted">لم يُضف رقم واتساب للحجز بعد</span>'
          }
          ${extraPhones
            .map(
              (ph) => `
            <a href="tel:${toEnglishDigits(ph)}" class="social-link-chip social--phone">
              ${SOCIAL_SVG.phone}<span>اتصال</span><strong>${toEnglishDigits(ph)}</strong>
            </a>
          `
            )
            .join('')}
        </div>
      </div>

      <div id="followSection">
        <h3 class="footer-heading">تابعنا</h3>
        <div class="footer-row-wrap">
          ${
            socials.length
              ? socials
                  .map((s) => {
                    const meta = getSocialMeta(s.name);
                    return `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-link-chip ${meta.cls}">${meta.svg}<span>${s.name}</span></a>`;
                  })
                  .join('')
              : '<span class="empty-muted">لا توجد روابط مضافة</span>'
          }
        </div>
      </div>
    `;

    const existingCopy = document.getElementById('footerCopyEl');
    if (!existingCopy) {
      const copyDiv = document.createElement('div');
      copyDiv.id = 'footerCopyEl';
      copyDiv.className = 'footer-copy';
      copyDiv.textContent =
        '© 2026 الدكتور | AL-DOCTOR MOBILE — مدينة السادات. جميع الحقوق محفوظة.';
      document.getElementById('siteFooter')?.appendChild(copyDiv);
    }
  }

  async function hydrateVideoSources(store) {
    const list = (store.videos || []).slice(0, MAX_VIDEOS);
    for (const v of list) {
      if (v.storage === 'idb' && !v._blobUrl) {
        v._blobUrl = await getVideoBlobUrl(v.id);
      }
    }
    return list;
  }

  function wireOrbitScrollEffect() {
    const chips = Array.from(document.querySelectorAll('.orbit-device-chip'));
    if (!chips.length) return;
    requestAnimationFrame(() => {
      chips.forEach((chip, idx) => {
        setTimeout(() => {
          chip.classList.add('is-visible');
          chip.style.transform = `translate(${Number(chip.dataset.dx || 0)}px, ${Number(
            chip.dataset.dy || 0
          )}px)`;
        }, 110 * idx);
      });
    });

    let lastY = window.scrollY;
    let spread = 0;
    window.addEventListener(
      'scroll',
      () => {
        const curY = window.scrollY;
        spread = Math.max(0, Math.min(54, spread + (curY - lastY) * 0.28));
        lastY = curY;
        if (curY < 25) spread = 0;
        chips.forEach((chip) => {
          const dx = Number(chip.dataset.dx || 0);
          const dy = Number(chip.dataset.dy || 0);
          chip.style.transform = `translate(${dx + (dx ? Math.sign(dx) * spread : 0)}px, ${
            dy + (dy ? Math.sign(dy) * spread : 0)
          }px)`;
        });
      },
      { passive: true }
    );
  }

  function wireDoctorLogoHover() {
    const logoMark = document.getElementById('headerDoctorLogo');
    const centerCore = document.getElementById('bannerDoctorCore');
    if (logoMark) {
      logoMark.addEventListener('mouseenter', () => logoMark.classList.add('is-hovered'));
      logoMark.addEventListener('mouseleave', () => logoMark.classList.remove('is-hovered'));
    }
    if (centerCore) {
      centerCore.addEventListener('mouseenter', () => {
        centerCore.style.transform = 'scale(1.12) rotate(-5deg)';
      });
      centerCore.addEventListener('mouseleave', () => {
        centerCore.style.transform = '';
      });
    }
  }

  function renderSliderSection(domId, title, secKey, items) {
    return `
      <section class="section-block" id="${domId}" data-slider-sec="${secKey}">
        <div class="section-header-row">
          <h2 class="section-heading">${title}</h2>
          <button type="button" class="link-more-btn" data-open-sec="${secKey}">عرض الكل</button>
        </div>

        <div class="h-slider-track">
          ${
            items.length
              ? items
                  .map((p) =>
                    renderCard(
                      window.__DOC_STORE__,
                      p,
                      (id, col) => {
                        window.__DOC_STATE__.detailId = id;
                        window.__DOC_STATE__.detailColor = col;
                        renderStorefront(window.__DOC_STORE__, window.__DOC_STATE__);
                      },
                      null,
                      { hideFav: secKey === 'offers' }
                    )
                  )
                  .join('')
              : '<p class="empty-muted">لا توجد عناصر في هذا القسم حاليًا.</p>'
          }
        </div>

        <div class="slider-bottom-nav">
          <button type="button" class="slide-arrow-btn" data-slide="right" title="يمين">›</button>
          <button type="button" class="slide-arrow-btn" data-slide="left" title="يسار">‹</button>
        </div>
      </section>
    `;
  }

  /* عرض صفحات المتجر المختلفة */
  async function renderStorefront(store, state) {
    const main = document.getElementById('mainContainer');
    if (!main) return;
    renderTopNav(store, state);

    const q = (state.search || '').trim().toLowerCase();
    const matchesQuery = (p) =>
      !q ||
      `${p.name} ${(p.storages || []).join(' ')} ${(p.rams || []).join(' ')} ${
        p.specs || ''
      } ${(p.colors || []).join(' ')}`
        .toLowerCase()
        .includes(q);

    const openCompareWithIds = (idA, idB = null) => {
      const target = getAllComparableItems(store).find((x) => x.id === idA);
      if (target) {
        if (target.category === 'phones' || target.category === 'used') {
          state.cmpSection = target.category;
        } else if (target.category === 'accessories') {
          state.cmpSection = 'accessories';
          state.cmpAccSubcat =
            target.subcat || (store.accessorySubcats && store.accessorySubcats[0]);
        } else {
          state.cmpSection = target.category;
        }
      }
      state.view = 'compare';
      state.detailId = null;
      state.cmpA = idA;
      state.cmpB = idB;
      renderStorefront(store, state);
    };

    if (state.detailId) {
      const p = getAllComparableItems(store).find((x) => x.id === state.detailId);
      if (!p) {
        state.detailId = null;
        return renderStorefront(store, state);
      }

      const colors = Array.isArray(p.colors) && p.colors.length ? p.colors : ['أسود'];
      const storages = Array.isArray(p.storages) && p.storages.length ? p.storages : [];
      const rams = Array.isArray(p.rams) && p.rams.length ? p.rams : [];
      let selColor = state.detailColor || colors[0];
      let selStorage = storages[0] || '';
      let selRam = rams[0] || '';
      let qty = 1;

      main.innerHTML = `
        <div class="section-header-row">
          <button type="button" class="btn-details" id="backFromDetailBtn">← رجوع</button>
        </div>
        <div class="full-detail-card" id="detailMount"></div>
      `;

      document.getElementById('backFromDetailBtn').onclick = () => {
        state.detailId = null;
        state.detailColor = null;
        renderStorefront(store, state);
      };

      const drawDetail = () => {
        const mount = document.getElementById('detailMount');
        mount.innerHTML = `
          <h1 class="section-heading">${p.name}</h1>
          <div class="details-split">
            <div class="detail-media-box" style="outline: 3px solid ${hexForColor(selColor)};">
              ${
                p.image
                  ? `<img src="${p.image}" alt="${p.name}" class="detail-media-img" />`
                  : `<span>بدون صورة</span>`
              }
            </div>
            <div>
              <div class="price-line">
                <span class="detail-price-now">${egp(Number(p.price) * qty)}</span>
                ${
                  p.oldPrice
                    ? `<span class="price-old-strike">${egp(Number(p.oldPrice) * qty)}</span>`
                    : ''
                }
              </div>
              <p class="detail-specs-text">${p.specs || ''}</p>
              ${
                p.category === 'used'
                  ? `<div class="detail-used-box">البطارية: <strong>${toEnglishDigits(
                      p.battery || '-'
                    )}</strong> • الضريبة: <strong>${p.tax || '-'}</strong></div>`
                  : ''
              }
              <div class="opt-group">
                <span class="opt-label">الألوان المتوفرة:</span>
                <div class="opt-row">
                  ${colors
                    .map(
                      (c) => `
                    <button type="button" class="opt-chip ${
                      selColor === c ? 'is-selected' : ''
                    }" data-sc="${c}">
                      <span class="swatch-dot" style="background:${hexForColor(c)}"></span>
                      <span>${c}</span>
                    </button>
                  `
                    )
                    .join('')}
                </div>
              </div>
              ${
                storages.length
                  ? `
                <div class="opt-group">
                  <span class="opt-label">المساحة (GB):</span>
                  <div class="opt-row">
                    ${storages
                      .map(
                        (s) => `
                      <button type="button" class="opt-chip ${
                        selStorage === s ? 'is-selected' : ''
                      }" data-ss="${s}">${toEnglishDigits(s)}</button>
                    `
                      )
                      .join('')}
                  </div>
                </div>
              `
                  : ''
              }
              ${
                rams.length
                  ? `
                <div class="opt-group">
                  <span class="opt-label">الرامات (RAM):</span>
                  <div class="opt-row">
                    ${rams
                      .map(
                        (r) => `
                      <button type="button" class="opt-chip ${
                        selRam === r ? 'is-selected' : ''
                      }" data-sr="${r}">${toEnglishDigits(r)}</button>
                    `
                      )
                      .join('')}
                  </div>
                </div>
              `
                  : ''
              }
              <div class="opt-group">
                <span class="opt-label">الكمية:</span>
                <div class="opt-row">
                  <button type="button" class="opt-chip" id="dQtyMinus">-</button>
                  <strong>${toEnglishDigits(qty)}</strong>
                  <button type="button" class="opt-chip" id="dQtyPlus">+</button>
                </div>
              </div>
              <button type="button" class="btn-order-wa detail-wa-full" id="detailWaBtn">احجز / اطلب عبر واتساب</button>
            </div>
          </div>
        `;

        mount.querySelectorAll('[data-sc]').forEach((b) => {
          b.onclick = () => {
            selColor = b.dataset.sc;
            drawDetail();
          };
        });
        mount.querySelectorAll('[data-ss]').forEach((b) => {
          b.onclick = () => {
            selStorage = b.dataset.ss;
            drawDetail();
          };
        });
        mount.querySelectorAll('[data-sr]').forEach((b) => {
          b.onclick = () => {
            selRam = b.dataset.sr;
            drawDetail();
          };
        });
        mount.querySelector('#dQtyMinus')?.addEventListener('click', () => {
          if (qty > 1) {
            qty -= 1;
            drawDetail();
          }
        });
        mount.querySelector('#dQtyPlus')?.addEventListener('click', () => {
          qty += 1;
          drawDetail();
        });
        mount.querySelector('#detailWaBtn')?.addEventListener('click', () => {
          orderOnWhatsapp(store, p, selColor, selStorage, selRam, qty);
        });
      };

      drawDetail();
      return;
    }

    if (state.view === 'compare') {
      main.innerHTML = renderGoogleComparePage(store, state);
      bindGoogleComparePage(store, state);
      return;
    }

    if (state.view === 'favorites') {
      const favIds = getFavs();
      const favItems = getAllComparableItems(store).filter(
        (p) => favIds.includes(p.id) && matchesQuery(p)
      );
      main.innerHTML = `
        <section class="section-block">
          <div class="section-header-row">
            <h1 class="section-heading">المفضلة (${toEnglishDigits(favItems.length)})</h1>
            <button type="button" class="link-more-btn" id="backHomeFavBtn">الرجوع للرئيسية</button>
          </div>
          <div class="products-grid" id="favPageGrid">
            ${
              favItems.length
                ? favItems
                    .map((p) =>
                      renderCard(store, p, (id, col) => {
                        state.detailId = id;
                        state.detailColor = col;
                        renderStorefront(store, state);
                      })
                    )
                    .join('')
                : '<p class="empty-muted">لا توجد منتجات مفضلة حاليًا.</p>'
            }
          </div>
        </section>
      `;
      document.getElementById('backHomeFavBtn').onclick = () => {
        state.view = 'home';
        renderStorefront(store, state);
      };
      bindCardEvents(
        document.getElementById('favPageGrid'),
        store,
        (id, col) => {
          state.detailId = id;
          state.detailColor = col;
          renderStorefront(store, state);
        },
        () => renderStorefront(store, state),
        (pid) => openCompareWithIds(pid)
      );
      return;
    }

    if (state.view === 'offers') {
      const list = (store.offers || []).filter(matchesQuery);
      main.innerHTML = `
        <section class="section-block">
          <div class="section-header-row">
            <h1 class="section-heading">العروض</h1>
            <button type="button" class="link-more-btn" id="backHomeOffersBtn">الرجوع للرئيسية</button>
          </div>
          <div class="products-grid" id="offersGrid">
            ${
              list.length
                ? list
                    .map((p) =>
                      renderCard(
                        store,
                        p,
                        (id, col) => {
                          state.detailId = id;
                          state.detailColor = col;
                          renderStorefront(store, state);
                        },
                        null,
                        { hideFav: true }
                      )
                    )
                    .join('')
                : '<p class="empty-muted">لا توجد عروض متاحة حاليًا.</p>'
            }
          </div>
        </section>
      `;
      document.getElementById('backHomeOffersBtn').onclick = () => {
        state.view = 'home';
        renderStorefront(store, state);
      };
      bindCardEvents(
        document.getElementById('offersGrid'),
        store,
        (id, col) => {
          state.detailId = id;
          state.detailColor = col;
          renderStorefront(store, state);
        },
        () => renderStorefront(store, state)
      );
      return;
    }

    if (state.view !== 'home') {
      const customSec = (store.navSections || []).find((n) => n.id === state.view);
      const titles = {
        phones: 'التليفونات الجديدة',
        used: 'الكسر زيرو',
        accessories: 'الإكسسوارات الإلكترونية'
      };
      const pageTitle = titles[state.view] || (customSec ? customSec.label : state.view);
      const list = store.products.filter((p) => p.category === state.view && matchesQuery(p));
      const favIds = getFavs();
      const secFavs = store.products.filter(
        (p) => p.category === state.view && favIds.includes(p.id)
      );

      main.innerHTML = `
        <section class="section-block">
          <div class="section-header-row">
            <h1 class="section-heading">${pageTitle}</h1>
            <button type="button" class="link-more-btn" id="backHomeFromSecBtn">الرجوع للرئيسية</button>
          </div>
          <div class="products-grid" id="sectionCardsGrid">
            ${
              list.length
                ? list
                    .map((p) =>
                      renderCard(store, p, (id, col) => {
                        state.detailId = id;
                        state.detailColor = col;
                        renderStorefront(store, state);
                      })
                    )
                    .join('')
                : '<p class="empty-muted">لا توجد منتجات في هذا القسم حاليًا.</p>'
            }
          </div>
        </section>

        <section class="section-block">
          <div class="section-header-row">
            <h2 class="section-heading">المفضلة في قسم ${pageTitle}</h2>
          </div>
          <div class="products-grid" id="secFavGrid">
            ${
              secFavs.length
                ? secFavs
                    .map((p) =>
                      renderCard(store, p, (id, col) => {
                        state.detailId = id;
                        state.detailColor = col;
                        renderStorefront(store, state);
                      })
                    )
                    .join('')
                : '<p class="empty-muted">لا توجد عناصر مفضلة في هذا القسم.</p>'
            }
          </div>
        </section>
      `;

      document.getElementById('backHomeFromSecBtn').onclick = () => {
        state.view = 'home';
        renderStorefront(store, state);
      };

      bindCardEvents(
        document.getElementById('sectionCardsGrid'),
        store,
        (id, col) => {
          state.detailId = id;
          state.detailColor = col;
          renderStorefront(store, state);
        },
        () => renderStorefront(store, state),
        (pid) => openCompareWithIds(pid)
      );

      bindCardEvents(
        document.getElementById('secFavGrid'),
        store,
        (id, col) => {
          state.detailId = id;
          state.detailColor = col;
          renderStorefront(store, state);
        },
        () => renderStorefront(store, state),
        (pid) => openCompareWithIds(pid)
      );
      return;
    }

    const newPhones = store.products.filter((p) => p.category === 'phones' && matchesQuery(p));
    const usedPhones = store.products.filter((p) => p.category === 'used' && matchesQuery(p));
    const accs = store.products.filter((p) => p.category === 'accessories' && matchesQuery(p));
    const offersList = (store.offers || []).filter(matchesQuery);
    const vids = await hydrateVideoSources(store);

    main.innerHTML = `
      <section class="hero-banner anim-up">
        <div class="hero-top-bar">
          <span class="hero-tag">الدكتور • السادات</span>
          <div class="hero-cta-row">
            <button type="button" class="btn-primary" data-jump="phones">التليفونات</button>
            <button type="button" class="btn-ghost-light" data-jump="used">الكسر زيرو</button>
            <button type="button" class="btn-ghost-light" data-jump="accessories">الإكسسوارات</button>
            <button type="button" class="btn-ghost-light" data-jump="offers">العروض</button>
          </div>
        </div>
        <div class="doctor-full-stage" id="doctorOrbitStage">
          <div class="doctor-pulse-ring"></div>
          <div class="orbit-device-chip" data-dx="-155" data-dy="-82" style="transform:translate(-260px,-160px);"><span class="iphone-sil-frame"></span><span>iPhone 17</span></div>
          <div class="orbit-device-chip" data-dx="155" data-dy="-82" style="transform:translate(260px,-160px);"><span class="iphone-sil-frame"></span><span>iPhone 18</span></div>
          <div class="orbit-device-chip" data-dx="-160" data-dy="84" style="transform:translate(-260px,160px);"><span class="iphone-sil-frame"></span><span>iPhone Air</span></div>
          <div class="orbit-device-chip" data-dx="160" data-dy="84" style="transform:translate(260px,160px);"><span class="iphone-sil-frame"></span><span>iPhone 16</span></div>
          <div class="doctor-center-core" id="bannerDoctorCore">
            <svg class="doctor-ecg-icon" width="38" height="24" viewBox="0 0 48 30" fill="none" stroke="#111318" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="2 16 12 16 17 5 24 25 30 11 35 16 46 16" />
            </svg>
            <span class="doctor-core-name">الدكتور</span>
          </div>
        </div>
      </section>

      <section class="section-block anim-up">
        <div class="section-header-row">
          <h2 class="section-heading">شوف آخر الأجهزة</h2>
          <span class="section-caption">${toEnglishDigits(vids.length)} / ${MAX_VIDEOS} فيديوهات</span>
        </div>
        <div class="reels-grid">
          ${
            vids.length
              ? vids
                  .map(
                    (v, idx) => `
            <article class="reel-card">
              <div class="reel-poster-wrap" data-play-vid="${idx}">
                <video src="${v.storage === 'idb' ? v._blobUrl || '' : v.src}" preload="metadata" playsinline muted></video>
                <button type="button" class="reel-center-play" aria-label="تشغيل">▶</button>
              </div>
              <div class="reel-title">${v.title}</div>
            </article>
          `
                  )
                  .join('')
              : `<div class="reel-card reel-empty-box">لا توجد فيديوهات مضافة حاليًا (الحد الأقصى ${MAX_VIDEOS} فيديوهات).</div>`
          }
        </div>
      </section>

      ${renderSliderSection('sliderPhones', 'التليفونات الجديدة', 'phones', newPhones)}
      ${renderSliderSection('sliderUsed', 'الكسر زيرو', 'used', usedPhones)}
      ${renderSliderSection('sliderAcc', 'الإكسسوارات الإلكترونية', 'accessories', accs)}
      ${renderSliderSection('sliderOffers', 'العروض', 'offers', offersList)}
    `;

    wireOrbitScrollEffect();
    wireDoctorLogoHover();

    main.querySelectorAll('[data-play-vid]').forEach((wrap) => {
      wrap.addEventListener('click', () => {
        const v = vids[Number(wrap.dataset.playVid)];
        if (v) {
          openVideoPreview(v.title, v.storage === 'idb' ? v._blobUrl || '' : v.src);
        }
      });
    });

    main.querySelectorAll('[data-jump]').forEach((b) => {
      b.onclick = () => {
        state.view = b.dataset.jump;
        renderStorefront(store, state);
      };
    });

    main.querySelectorAll('[data-open-sec]').forEach((b) => {
      b.onclick = () => {
        state.view = b.dataset.openSec;
        renderStorefront(store, state);
      };
    });

    main.querySelectorAll('[data-slider-sec]').forEach((secEl) => {
      wireSliderElevatedAnimation(secEl);
      bindCardEvents(
        secEl,
        store,
        (id, col) => {
          state.detailId = id;
          state.detailColor = col;
          renderStorefront(store, state);
        },
        () => renderStorefront(store, state),
        (pid) => openCompareWithIds(pid)
      );
    });
  }

  function openVideoPreview(title, src) {
    const modal = document.getElementById('videoPlayerModal');
    const vidEl = document.getElementById('videoModalEl');
    const titleEl = document.getElementById('videoModalTitle');
    if (!modal || !vidEl || !titleEl) return;
    titleEl.textContent = title || 'معاينة الفيديو';
    vidEl.src = src || '';
    modal.classList.add('is-open');
    vidEl.play().catch(() => {});
  }

  function closeVideoPreview() {
    const modal = document.getElementById('videoPlayerModal');
    const vidEl = document.getElementById('videoModalEl');
    if (vidEl) {
      vidEl.pause();
      vidEl.src = '';
    }
    if (modal) modal.classList.remove('is-open');
  }

  function filterLogs(logs, wid, period) {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const day = 86400000;
    return (logs || [])
      .filter((l) => l.workerId === wid)
      .filter((l) => {
        const t = new Date(l.at).getTime();
        if (period === 'today') return t >= todayStart;
        if (period === 'yesterday') return t >= todayStart - day && t < todayStart;
        if (period === 'week') return t >= todayStart - 6 * day;
        if (period === 'month') return t >= todayStart - 29 * day;
        return true;
      });
  }

  /* محررات العروض والمنتجات في لوحة الإدارة */
  function openOfferEditorCard(store, offerItem, onDone) {
    document.getElementById('fullEditOfferCard')?.remove();
    const wrap = document.createElement('div');
    wrap.id = 'fullEditOfferCard';
    wrap.innerHTML = `
      <div class="modal-backdrop is-open"></div>
      <div class="mid-edit-card">
        <div class="auth-top">
          <h3 class="auth-heading">تعديل العرض</h3>
          <button type="button" class="close-btn" id="closeEditOfferBtn">✕</button>
        </div>
        <form id="editOfferForm" class="admin-list-stack">
          <div class="field-box">
            <label>اسم المنتج</label>
            <input type="text" class="input-dark" id="eoName" value="${offerItem.name || ''}" required />
          </div>
          <div class="field-box">
            <label>السعر القديم (مشطوب)</label>
            <input type="number" class="input-dark" id="eoOldPrice" value="${offerItem.oldPrice || offerItem.price || 0}" required />
          </div>
          <div class="field-box">
            <label>السعر الجديد (سعر العرض)</label>
            <input type="number" class="input-dark" id="eoNewPrice" value="${offerItem.price || 0}" required />
          </div>
          <div class="field-box">
            <label>الألوان (مفصولة بفاصلة)</label>
            <input type="text" class="input-dark" id="eoColors" value="${(offerItem.colors || []).join('، ')}" />
          </div>
          <div class="field-box">
            <label>رابط الصورة</label>
            <input type="text" class="input-dark" id="eoImg" value="${offerItem.image || ''}" />
          </div>
          <div class="field-box">
            <label>التفاصيل</label>
            <input type="text" class="input-dark" id="eoSpecs" value="${offerItem.specs || ''}" />
          </div>
          <div class="footer-row-wrap">
            <button type="submit" class="admin-btn admin-btn--gold">حفظ التعديل</button>
            <button type="button" class="admin-btn" id="cancelEditOfferBtn">إلغاء</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(wrap);
    const close = () => wrap.remove();
    document.getElementById('closeEditOfferBtn').onclick = close;
    document.getElementById('cancelEditOfferBtn').onclick = close;
    document.getElementById('editOfferForm').onsubmit = (e) => {
      e.preventDefault();
      offerItem.name = document.getElementById('eoName').value.trim() || offerItem.name;
      offerItem.oldPrice = Number(document.getElementById('eoOldPrice').value) || 0;
      offerItem.price = Number(document.getElementById('eoNewPrice').value) || 0;
      offerItem.colors = document
        .getElementById('eoColors')
        .value.split(/[,،]/)
        .map((s) => s.trim())
        .filter(Boolean);
      offerItem.image = document.getElementById('eoImg').value.trim();
      offerItem.specs = document.getElementById('eoSpecs').value.trim();
      saveStore(store);
      close();
      toast('تم تعديل العرض بنجاح');
      if (onDone) onDone();
    };
  }

  function openFullProductEditorCard(store, product, onDone) {
    document.getElementById('fullEditProductCard')?.remove();
    const existingOffer = (store.offers || []).find((o) => o.sourceProductId === product.id);
    const wrap = document.createElement('div');
    wrap.id = 'fullEditProductCard';
    wrap.innerHTML = `
      <div class="modal-backdrop is-open"></div>
      <div class="mid-edit-card">
        <div class="auth-top">
          <h3 class="auth-heading">تعديل بيانات المنتج</h3>
          <button type="button" class="close-btn" id="closeEditProdCardBtn">✕</button>
        </div>
        <form id="fullEditProdForm" class="admin-list-stack">
          <div class="field-box">
            <label>الاسم</label>
            <input type="text" class="input-dark" id="epName" value="${product.name || ''}" required />
          </div>
          <div class="field-box">
            <label>القسم</label>
            <select class="select-dark" id="epCat">
              <option value="phones" ${product.category === 'phones' ? 'selected' : ''}>تليفونات جديدة</option>
              <option value="used" ${product.category === 'used' ? 'selected' : ''}>كسر زيرو</option>
              <option value="accessories" ${product.category === 'accessories' ? 'selected' : ''}>إكسسوارات إلكترونية</option>
            </select>
          </div>
          <div class="field-box">
            <label>المساحات</label>
            <input type="text" class="input-dark" id="epStorages" value="${(product.storages || []).join('، ')}" />
          </div>
          <div class="field-box">
            <label>الرامات</label>
            <input type="text" class="input-dark" id="epRams" value="${(product.rams || []).join('، ')}" />
          </div>
          <div class="field-box">
            <label>السعر (EGP)</label>
            <input type="number" class="input-dark" id="epPrice" value="${product.price || 0}" required />
          </div>
          <div class="field-box">
            <label>الألوان</label>
            <input type="text" class="input-dark" id="epColors" value="${(product.colors || []).join('، ')}" />
          </div>
          <div class="field-box">
            <label>نسبة البطارية (للكسر زيرو)</label>
            <div class="percent-input-group">
              <input type="number" id="epBat" min="1" max="100" value="${stripPercentDigits(product.battery) || 92}" />
              <span class="percent-fixed-sign">%</span>
            </div>
          </div>
          <div class="field-box">
            <label>حالة الضريبة (للكسر زيرو)</label>
            <select class="select-dark" id="epTax">
              <option value="مدفوع الضريبة" ${product.tax === 'مدفوع الضريبة' ? 'selected' : ''}>مدفوع الضريبة</option>
              <option value="عليه ضريبة" ${product.tax === 'عليه ضريبة' ? 'selected' : ''}>عليه ضريبة</option>
            </select>
          </div>
          <div class="field-box">
            <label>رابط الصورة</label>
            <input type="text" class="input-dark" id="epImg" value="${product.image || ''}" />
          </div>
          <div class="field-box">
            <label>التفاصيل</label>
            <input type="text" class="input-dark" id="epSpecs" value="${product.specs || ''}" />
          </div>
          <div class="stat-box">
            <label class="opt-row">
              <input type="checkbox" id="epAddToOffers" ${existingOffer ? 'checked' : ''} />
              <span>إضافة المنتج في خانة العروض</span>
            </label>
            <div id="epOfferPricesBox" class="form-grid-3" style="display:${existingOffer ? 'grid' : 'none'};">
              <div class="field-box">
                <label>السعر القديم (مشطوب)</label>
                <input type="number" class="input-dark" id="epOldPrice" value="${existingOffer ? existingOffer.oldPrice : product.price || 0}" />
              </div>
              <div class="field-box">
                <label>السعر الجديد</label>
                <input type="number" class="input-dark" id="epOfferNewPrice" value="${existingOffer ? existingOffer.price : product.price || 0}" />
              </div>
            </div>
          </div>
          <div class="footer-row-wrap">
            <button type="submit" class="admin-btn admin-btn--gold">حفظ التعديلات</button>
            <button type="button" class="admin-btn" id="cancelEditProdCardBtn">إلغاء</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(wrap);
    const closeCard = () => wrap.remove();
    document.getElementById('closeEditProdCardBtn').onclick = closeCard;
    document.getElementById('cancelEditProdCardBtn').onclick = closeCard;

    const offerChk = document.getElementById('epAddToOffers');
    offerChk.onchange = () => {
      document.getElementById('epOfferPricesBox').style.display = offerChk.checked ? 'grid' : 'none';
    };

    document.getElementById('fullEditProdForm').onsubmit = (e) => {
      e.preventDefault();
      const cat = document.getElementById('epCat').value;
      product.name = document.getElementById('epName').value.trim() || product.name;
      product.category = cat;
      product.storages =
        cat === 'accessories'
          ? []
          : document
              .getElementById('epStorages')
              .value.split(/[,،]/)
              .map((s) => s.trim())
              .filter(Boolean);
      product.rams =
        cat === 'accessories'
          ? []
          : document
              .getElementById('epRams')
              .value.split(/[,،]/)
              .map((s) => s.trim())
              .filter(Boolean);
      product.price = Number(document.getElementById('epPrice').value) || 0;
      product.colors = document
        .getElementById('epColors')
        .value.split(/[,،]/)
        .map((s) => s.trim())
        .filter(Boolean);
      product.battery =
        cat === 'used' ? formatBatteryPercent(document.getElementById('epBat').value) : null;
      product.tax = cat === 'used' ? document.getElementById('epTax').value : null;
      product.image = document.getElementById('epImg').value.trim();
      product.specs = document.getElementById('epSpecs').value.trim();

      store.offers = (store.offers || []).filter((o) => o.sourceProductId !== product.id);
      if (offerChk.checked) {
        store.offers.unshift({
          ...product,
          id: `of-${Date.now()}`,
          sourceProductId: product.id,
          oldPrice: Number(document.getElementById('epOldPrice').value) || product.price,
          price: Number(document.getElementById('epOfferNewPrice').value) || product.price
        });
      }

      saveStore(store);
      closeCard();
      toast('تم حفظ التعديلات بنجاح');
      if (onDone) onDone();
    };
  }

  /* لوحة الإدارة */
  function mountAdmin(store, sess, onLogout) {
    document.body.className = 'admin-mode';
    document.body.innerHTML = `
      <div class="admin-bar">
        <div class="footer-row-wrap">
          <strong>الدكتور | AL-DOCTOR MOBILE</strong>
          <span class="admin-role-chip">${sess.role === 'owner' ? 'المالك' : `عامل: ${sess.name}`}</span>
        </div>
        <div class="footer-row-wrap">
          <button type="button" class="admin-btn" id="viewStoreBtn">صفحة الزباين</button>
          <button type="button" class="admin-btn admin-btn--danger" id="logoutBtn">خروج</button>
        </div>
      </div>

      <div class="admin-shell">
        <aside class="admin-side" id="adminSide">
          <button type="button" class="admin-tab is-active" data-t="stats">البيانات والإحصائيات</button>
          <button type="button" class="admin-tab" data-t="prods">الأجهزة والإكسسوارات</button>
          <button type="button" class="admin-tab" data-t="offersAdmin">العروض</button>
          <button type="button" class="admin-tab" data-t="vids">الفيديوهات (حد 7)</button>
          ${
            sess.role === 'owner'
              ? `
            <button type="button" class="admin-tab" data-t="favs">المفضلات</button>
            <button type="button" class="admin-tab" data-t="navContact">القوائم وتابعنا وأرقام الحجز</button>
            <button type="button" class="admin-tab" data-t="workers">العمال ونشاطهم</button>
            <button type="button" class="admin-tab" data-t="myData">بياناتي</button>
          `
              : ''
          }
        </aside>

        <main class="admin-panel" id="adminMain"></main>
      </div>

      <div class="toast-bar" id="toastBar"></div>
    `;

    document.getElementById('viewStoreBtn').onclick = () => window.location.reload();
    document.getElementById('logoutBtn').onclick = onLogout;

    const main = document.getElementById('adminMain');
    let tab = 'stats';
    let activeWorkerId = null;
    let period = 'today';
    let inspectedLogId = null;
    let offerMode = 'new';
    let prodSecTab = 'phones';

    const drawAdmin = () => {
      document.querySelectorAll('#adminSide .admin-tab').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.t === tab);
      });

      if (tab === 'stats') {
        const evs = JSON.parse(localStorage.getItem(KEYS.EVENTS) || '[]');
        main.innerHTML = `
          <h2 class="section-heading">البيانات والإحصائيات</h2>
          <div class="stats-4">
            <div class="stat-box"><div>المنتجات</div><div class="stat-num">${toEnglishDigits(store.products.length)}</div></div>
            <div class="stat-box"><div>العروض</div><div class="stat-num">${toEnglishDigits(store.offers.length)}</div></div>
            <div class="stat-box"><div>الزيارات</div><div class="stat-num">${toEnglishDigits(evs.filter((e) => e.type === 'visit').length)}</div></div>
            <div class="stat-box"><div>طلبات واتساب</div><div class="stat-num">${toEnglishDigits(evs.filter((e) => e.type === 'whatsapp_order').length)}</div></div>
          </div>
        `;
        return;
      }

      if (tab === 'prods') {
        const secList = [
          { id: 'phones', label: 'التليفونات الجديدة' },
          { id: 'used', label: 'الكسر زيرو' },
          { id: 'accessories', label: 'الإكسسوارات الإلكترونية' },
          ...(store.navSections || []).filter(
            (n) => !['home', 'phones', 'used', 'accessories', 'offers'].includes(n.id)
          )
        ];
        if (!secList.some((s) => s.id === prodSecTab)) prodSecTab = secList[0].id;
        const filteredProds = store.products.filter((p) => p.category === prodSecTab);

        main.innerHTML = `
          <h2 class="section-heading">إضافة منتج جديد</h2>
          <form id="addProdForm">
            <div class="form-grid-3">
              <div class="field-box">
                <label>الاسم</label>
                <input type="text" class="input-dark" id="pName" required />
              </div>
              <div class="field-box">
                <label>القسم</label>
                <select class="select-dark" id="pCat">
                  ${secList.map((s) => `<option value="${s.id}">${s.label}</option>`).join('')}
                </select>
              </div>
              <div class="field-box" id="accSubcatWrap" style="display:none; grid-column: 1 / -1;">
                <label>نوع الإكسسوار الإلكتروني (اختر من الشريط أو أضف نوعًا جديدًا)</label>
                <div class="acc-bar-wrap">
                  <div class="acc-chips-strip" id="accChipsStrip"></div>
                  <div class="acc-add-inline">
                    <input type="text" class="input-dark" id="newAccSubcatInput" placeholder="مثال: جرابات، اسكرينات..." />
                    <button type="button" class="admin-btn admin-btn--gold" id="addAccSubcatBtn">+ إضافة نوع</button>
                  </div>
                  <input type="hidden" id="pSubcat" value="${(store.accessorySubcats && store.accessorySubcats[0]) || 'شواحن'}" />
                </div>
              </div>
              <div class="field-box" id="phoneStorageWrap">
                <label>المساحات (GB)</label>
                <div class="footer-row-wrap">
                  ${(store.presetStorages || ['128GB', '256GB'])
                    .map(
                      (st) => `
                    <label class="opt-row">
                      <input type="checkbox" name="pStorage" value="${st}" ${
                        st === '128GB' || st === '256GB' ? 'checked' : ''
                      } />
                      <span>${st}</span>
                    </label>
                  `
                    )
                    .join('')}
                </div>
              </div>
              <div class="field-box" id="phoneRamWrap">
                <label>الرامات (RAM)</label>
                <div class="footer-row-wrap">
                  ${(store.presetRams || ['6GB RAM', '8GB RAM'])
                    .map(
                      (rm) => `
                    <label class="opt-row">
                      <input type="checkbox" name="pRam" value="${rm}" ${
                        rm === '8GB RAM' ? 'checked' : ''
                      } />
                      <span>${rm}</span>
                    </label>
                  `
                    )
                    .join('')}
                </div>
              </div>
              <div class="field-box">
                <label>السعر (EGP)</label>
                <input type="number" class="input-dark" id="pPrice" min="1" required />
              </div>
              <div class="field-box">
                <label>الألوان (مفصولة بفاصلة)</label>
                <input type="text" class="input-dark" id="pColors" value="أسود، أزرق، فضي" />
              </div>
              <div class="field-box" id="usedBatWrap" style="display:none;">
                <label>نسبة البطارية</label>
                <div class="percent-input-group">
                  <input type="number" id="pBat" min="1" max="100" value="92" />
                  <span class="percent-fixed-sign">%</span>
                </div>
              </div>
              <div class="field-box" id="usedTaxWrap" style="display:none;">
                <label>حالة الضريبة</label>
                <select class="select-dark" id="pTax">
                  <option value="مدفوع الضريبة">مدفوع الضريبة</option>
                  <option value="عليه ضريبة">عليه ضريبة</option>
                </select>
              </div>
              <div class="field-box">
                <label>رابط صورة مباشر</label>
                <input type="text" class="input-dark" id="pImgUrl" placeholder="https://..." />
              </div>
              <div class="field-box">
                <label>أو صورة من الجهاز</label>
                <input type="file" class="input-dark" id="pImgFile" accept="image/*" />
              </div>
            </div>
            <div class="field-box" style="margin-top:10px;">
              <label>التفاصيل</label>
              <input type="text" class="input-dark" id="pSpecs" />
            </div>
            <button type="submit" class="admin-btn admin-btn--gold" style="margin-top:10px;">حفظ المنتج</button>
          </form>

          <hr style="border-color:#262d3d; margin: 26px 0;" />
          <h2 class="section-heading">المنتجات المحفوظة (مقسّمة حسب القسم)</h2>
          <div class="admin-subtabs">
            ${secList
              .map(
                (s) => `
              <button type="button" class="admin-subtab-btn ${
                prodSecTab === s.id ? 'is-active' : ''
              }" data-psec="${s.id}">
                ${s.label} (${toEnglishDigits(
                  store.products.filter((p) => p.category === s.id).length
                )})
              </button>
            `
              )
              .join('')}
          </div>

          <div class="products-grid" style="margin-top:14px;">
            ${
              filteredProds.length
                ? filteredProds
                    .map((p) =>
                      renderCard(store, p, null, null, {
                        adminMode: true,
                        hideFav: true,
                        customFooter: `
                  <div class="card-foot-actions">
                    <button type="button" class="admin-btn admin-btn--gold" style="flex:1;" data-editp="${p.id}">تعديل</button>
                    <button type="button" class="admin-btn admin-btn--danger" data-delp="${p.id}">حذف</button>
                  </div>
                `
                      })
                    )
                    .join('')
                : '<p class="empty-muted">لا توجد منتجات في هذا القسم حاليًا.</p>'
            }
          </div>
        `;

        main.querySelectorAll('[data-psec]').forEach((b) => {
          b.onclick = () => {
            prodSecTab = b.dataset.psec;
            drawAdmin();
          };
        });

        const catSel = document.getElementById('pCat');
        const drawAccStrip = () => {
          const strip = document.getElementById('accChipsStrip');
          const hidden = document.getElementById('pSubcat');
          if (!strip || !hidden) return;
          const list = store.accessorySubcats || ['شواحن', 'باور بانك', 'سماعات بلوتوث'];
          if (!list.includes(hidden.value)) hidden.value = list[0];
          strip.innerHTML = list
            .map(
              (sc) => `
            <button type="button" class="acc-type-chip ${
              hidden.value === sc ? 'is-selected' : ''
            }" data-pick-sub="${sc}">${sc}</button>
          `
            )
            .join('');
          strip.querySelectorAll('[data-pick-sub]').forEach((btn) => {
            btn.onclick = () => {
              hidden.value = btn.dataset.pickSub;
              drawAccStrip();
            };
          });
        };

        const syncFields = () => {
          const v = catSel.value;
          const isAcc = v === 'accessories';
          const isUsed = v === 'used';
          document.getElementById('accSubcatWrap').style.display = isAcc ? 'flex' : 'none';
          document.getElementById('phoneStorageWrap').style.display = isAcc ? 'none' : 'flex';
          document.getElementById('phoneRamWrap').style.display = isAcc ? 'none' : 'flex';
          document.getElementById('usedBatWrap').style.display = isUsed ? 'flex' : 'none';
          document.getElementById('usedTaxWrap').style.display = isUsed ? 'flex' : 'none';
        };

        catSel.onchange = syncFields;
        syncFields();
        drawAccStrip();

        document.getElementById('addAccSubcatBtn').onclick = () => {
          const inp = document.getElementById('newAccSubcatInput');
          const val = (inp.value || '').trim();
          if (!val) return toast('اكتب اسم النوع أولاً');
          if (!store.accessorySubcats.includes(val)) {
            store.accessorySubcats.push(val);
            saveStore(store);
          }
          document.getElementById('pSubcat').value = val;
          inp.value = '';
          drawAccStrip();
          toast(`تمت إضافة نوع: ${val}`);
        };

        document.getElementById('addProdForm').onsubmit = async (e) => {
          e.preventDefault();
          let imgSrc = document.getElementById('pImgUrl').value.trim();
          const file = document.getElementById('pImgFile').files[0];
          if (file) imgSrc = await compressImg(file);

          const cat = catSel.value;
          const isAcc = cat === 'accessories';
          const name = document.getElementById('pName').value.trim();

          const item = {
            id: `p-${Date.now()}`,
            name,
            category: cat,
            subcat: isAcc ? document.getElementById('pSubcat').value : null,
            storages: isAcc
              ? []
              : Array.from(main.querySelectorAll('input[name="pStorage"]:checked')).map(
                  (i) => i.value
                ),
            rams: isAcc
              ? []
              : Array.from(main.querySelectorAll('input[name="pRam"]:checked')).map(
                  (i) => i.value
                ),
            price: Number(document.getElementById('pPrice').value) || 0,
            colors: document
              .getElementById('pColors')
              .value.split(/[,،]/)
              .map((s) => s.trim())
              .filter(Boolean),
            battery:
              cat === 'used' ? formatBatteryPercent(document.getElementById('pBat').value) : null,
            tax: cat === 'used' ? document.getElementById('pTax').value : null,
            specs: document.getElementById('pSpecs').value.trim(),
            image: imgSrc
          };

          store.products.unshift(item);
          prodSecTab = cat;
          if (sess.role === 'worker') {
            addWorkerLog(store, sess, `نشر منتج: ${name}`, cat, {
              type: 'product',
              productId: item.id,
              snapshot: item
            });
          }
          saveStore(store);
          toast('تم حفظ المنتج');
          drawAdmin();
        };

        main.querySelectorAll('[data-editp]').forEach((b) => {
          b.onclick = () => {
            const target = store.products.find((x) => x.id === b.dataset.editp);
            if (target) openFullProductEditorCard(store, target, drawAdmin);
          };
        });

        main.querySelectorAll('[data-delp]').forEach((b) => {
          b.onclick = () => {
            const target = store.products.find((x) => x.id === b.dataset.delp);
            store.products = store.products.filter((x) => x.id !== b.dataset.delp);
            if (sess.role === 'worker' && target) {
              addWorkerLog(store, sess, `حذف منتج: ${target.name}`, target.category, {
                type: 'product',
                productId: target.id,
                snapshot: target
              });
            }
            saveStore(store);
            toast('تم حذف المنتج');
            drawAdmin();
          };
        });
        return;
      }

      if (tab === 'offersAdmin') {
        main.innerHTML = `
          <h2 class="section-heading">إدارة العروض</h2>
          <div class="footer-row-wrap" style="margin:12px 0;">
            <button type="button" class="admin-btn ${
              offerMode === 'new' ? 'admin-btn--gold' : ''
            }" id="modeOfferNew">إضافة عرض جديد</button>
            <button type="button" class="admin-btn ${
              offerMode === 'existing' ? 'admin-btn--gold' : ''
            }" id="modeOfferExisting">إضافة من الموجود (كروت كاملة)</button>
          </div>
          <div id="offerFormMount"></div>
          <hr style="border-color:#262d3d; margin: 22px 0;" />
          <h3 class="footer-heading">العروض الحالية</h3>
          <div class="products-grid" style="margin-top:12px;">
            ${
              store.offers.length
                ? store.offers
                    .map((o) =>
                      renderCard(store, o, null, null, {
                        adminMode: true,
                        hideFav: true,
                        customFooter: `
                  <div class="card-foot-actions">
                    <button type="button" class="admin-btn admin-btn--gold" style="flex:1;" data-editof="${o.id}">تعديل العرض</button>
                    <button type="button" class="admin-btn admin-btn--danger" data-delof="${o.id}">حذف</button>
                  </div>
                `
                      })
                    )
                    .join('')
                : '<p class="empty-muted">لا توجد عروض حاليًا.</p>'
            }
          </div>
        `;

        document.getElementById('modeOfferNew').onclick = () => {
          offerMode = 'new';
          drawAdmin();
        };
        document.getElementById('modeOfferExisting').onclick = () => {
          offerMode = 'existing';
          drawAdmin();
        };
        const mount = document.getElementById('offerFormMount');

        if (offerMode === 'existing') {
          mount.innerHTML = `
            <p class="empty-muted" style="margin-bottom:10px;">اضغط على «إضافة للعرض» على أي كارت لتحويله لعرض وتحديد السعر القديم والجديد:</p>
            <div class="products-grid">
              ${store.products
                .map((p) =>
                  renderCard(store, p, null, null, {
                    adminMode: true,
                    hideFav: true,
                    customFooter: `<div class="card-foot-actions"><button type="button" class="admin-btn admin-btn--gold" style="width:100%;" data-pick-offer="${p.id}">+ إضافة للعرض</button></div>`
                  })
                )
                .join('')}
            </div>
          `;

          mount.querySelectorAll('[data-pick-offer]').forEach((btn) => {
            btn.onclick = () => {
              const base = store.products.find((x) => x.id === btn.dataset.pickOffer);
              if (!base) return;
              const newOffer = {
                ...base,
                id: `of-${Date.now()}`,
                sourceProductId: base.id,
                oldPrice: base.price,
                price: Math.max(1, Math.round(base.price * 0.92))
              };
              store.offers.unshift(newOffer);
              saveStore(store);
              openOfferEditorCard(store, newOffer, drawAdmin);
            };
          });
        } else {
          mount.innerHTML = `
            <form id="offerNewForm">
              <div class="form-grid-3">
                <div class="field-box">
                  <label>اسم المنتج</label>
                  <input type="text" class="input-dark" id="ofName" required />
                </div>
                <div class="field-box">
                  <label>نوع المنتج</label>
                  <select class="select-dark" id="ofCat">
                    <option value="phones">تليفون جديد</option>
                    <option value="used">كسر زيرو</option>
                    <option value="accessories">إكسسوارات إلكترونية</option>
                  </select>
                </div>
                <div class="field-box" id="ofSubcatWrap" style="display:none;">
                  <label>نوع الإكسسوار</label>
                  <select class="select-dark" id="ofSubcat">
                    ${(store.accessorySubcats || ['شواحن', 'باور بانك', 'سماعات بلوتوث'])
                      .map((sc) => `<option value="${sc}">${sc}</option>`)
                      .join('')}
                  </select>
                </div>
                <div class="field-box">
                  <label>السعر القديم (مشطوب)</label>
                  <input type="number" class="input-dark" id="ofOldPrice" required />
                </div>
                <div class="field-box">
                  <label>السعر الجديد</label>
                  <input type="number" class="input-dark" id="ofNewPrice" required />
                </div>
                <div class="field-box">
                  <label>الألوان</label>
                  <input type="text" class="input-dark" id="ofColors" value="أسود، أزرق" />
                </div>
                <div class="field-box">
                  <label>رابط صورة مباشر</label>
                  <input type="text" class="input-dark" id="ofImg" placeholder="https://..." />
                </div>
              </div>
              <button type="submit" class="admin-btn admin-btn--gold" style="margin-top:10px;">إضافة العرض</button>
            </form>
          `;

          const ofCat = document.getElementById('ofCat');
          ofCat.onchange = () => {
            document.getElementById('ofSubcatWrap').style.display =
              ofCat.value === 'accessories' ? 'flex' : 'none';
          };

          document.getElementById('offerNewForm').onsubmit = (e) => {
            e.preventDefault();
            const cat = ofCat.value;
            store.offers.unshift({
              id: `of-${Date.now()}`,
              name: document.getElementById('ofName').value.trim(),
              category: cat,
              subcat: cat === 'accessories' ? document.getElementById('ofSubcat').value : null,
              storages: cat === 'accessories' ? [] : ['128GB'],
              rams: cat === 'accessories' ? [] : ['8GB RAM'],
              oldPrice: Number(document.getElementById('ofOldPrice').value) || 0,
              price: Number(document.getElementById('ofNewPrice').value) || 0,
              colors: document
                .getElementById('ofColors')
                .value.split(/[,،]/)
                .map((s) => s.trim())
                .filter(Boolean),
              image: document.getElementById('ofImg').value.trim()
            });
            saveStore(store);
            toast('تمت إضافة العرض');
            drawAdmin();
          };
        }

        main.querySelectorAll('[data-editof]').forEach((b) => {
          b.onclick = () => {
            const target = store.offers.find((x) => x.id === b.dataset.editof);
            if (target) openOfferEditorCard(store, target, drawAdmin);
          };
        });

        main.querySelectorAll('[data-delof]').forEach((b) => {
          b.onclick = () => {
            store.offers = store.offers.filter((x) => x.id !== b.dataset.delof);
            saveStore(store);
            toast('تم حذف العرض');
            drawAdmin();
          };
        });
        return;
      }

      if (tab === 'vids') {
        main.innerHTML = `
          <h2 class="section-heading">الفيديوهات (${toEnglishDigits(
            store.videos.length
          )} / ${MAX_VIDEOS}) — حد 5MB لكل فيديو</h2>
          <form id="addVidForm" class="form-grid-3">
            <div class="field-box">
              <label>عنوان الفيديو</label>
              <input type="text" class="input-dark" id="vTitle" required />
            </div>
            <div class="field-box">
              <label>ملف فيديو من الجهاز (حد أقصى 5MB)</label>
              <input type="file" class="input-dark" id="vFile" accept="video/*" />
            </div>
            <div class="field-box">
              <label>أو رابط فيديو مباشر (mp4)</label>
              <input type="text" class="input-dark" id="vUrl" placeholder="https://.../video.mp4" />
            </div>
            <div class="field-box">
              <button type="submit" class="admin-btn admin-btn--gold" ${
                store.videos.length >= MAX_VIDEOS ? 'disabled' : ''
              }>إضافة فيديو</button>
            </div>
          </form>
          <div class="products-grid" id="adminVidsGrid" style="margin-top:16px;"></div>
        `;

        (async () => {
          const grid = document.getElementById('adminVidsGrid');
          if (!grid) return;
          const rows = [];
          for (const v of store.videos) {
            const src = v.storage === 'idb' ? await getVideoBlobUrl(v.id) : v.src;
            rows.push(`
              <div class="stat-box">
                <video src="${src}" controls preload="metadata" class="detail-media-img"></video>
                <div class="reel-title">${v.title}</div>
                <button type="button" class="admin-btn admin-btn--danger" data-delv="${v.id}">حذف</button>
              </div>
            `);
          }
          grid.innerHTML = rows.join('');
          grid.querySelectorAll('[data-delv]').forEach((b) => {
            b.onclick = async () => {
              const vidId = b.dataset.delv;
              store.videos = store.videos.filter((x) => x.id !== vidId);
              await deleteVideoBlob(vidId);
              saveStore(store);
              toast('تم حذف الفيديو');
              drawAdmin();
            };
          });
        })();

        document.getElementById('addVidForm').onsubmit = async (e) => {
          e.preventDefault();
          if (store.videos.length >= MAX_VIDEOS) {
            return toast(`الحد الأقصى ${MAX_VIDEOS} فيديوهات`);
          }
          const title = document.getElementById('vTitle').value.trim();
          const file = document.getElementById('vFile').files[0];
          const urlVal = document.getElementById('vUrl').value.trim();
          const vidId = `v-${Date.now()}`;

          if (file) {
            if (file.size > MAX_VIDEO_BYTES) {
              return toast('حجم الفيديو يتجاوز 5 ميجابايت');
            }
            await putVideoBlob(vidId, file);
            const vid = { id: vidId, title, storage: 'idb' };
            store.videos.unshift(vid);
            if (sess.role === 'worker') {
              addWorkerLog(store, sess, `نشر فيديو: ${title}`, 'الفيديوهات', {
                type: 'video',
                videoId: vid.id,
                snapshot: vid
              });
            }
            saveStore(store);
            toast('تم حفظ الفيديو');
            drawAdmin();
            return;
          }

          if (!urlVal) return toast('اختر ملف فيديو أو أدخل رابطًا مباشرًا');
          const vid = { id: vidId, title, storage: 'url', src: urlVal };
          store.videos.unshift(vid);
          if (sess.role === 'worker') {
            addWorkerLog(store, sess, `نشر فيديو: ${title}`, 'الفيديوهات', {
              type: 'video',
              videoId: vid.id,
              snapshot: vid
            });
          }
          saveStore(store);
          toast('تمت إضافة الفيديو');
          drawAdmin();
        };
        return;
      }

      if (tab === 'favs' && sess.role === 'owner') {
        const favIds = getFavs();
        const favProducts = getAllComparableItems(store).filter((p) => favIds.includes(p.id));
        main.innerHTML = `
          <h2 class="section-heading">المفضلات (${toEnglishDigits(favProducts.length)})</h2>
          <div class="products-grid" style="margin-top:14px;">
            ${
              favProducts.length
                ? favProducts
                    .map((p) =>
                      renderCard(store, p, null, null, {
                        adminMode: true,
                        hideFav: true,
                        customFooter: `<div class="card-foot-actions"><button type="button" class="admin-btn admin-btn--danger" style="width:100%;" data-unfav="${p.id}">إزالة من المفضلات</button></div>`
                      })
                    )
                    .join('')
                : '<p class="empty-muted">لا توجد منتجات مفضلة حاليًا.</p>'
            }
          </div>
        `;
        main.querySelectorAll('[data-unfav]').forEach((b) => {
          b.onclick = () => {
            toggleFav(b.dataset.unfav);
            toast('تمت الإزالة من المفضلة');
            drawAdmin();
          };
        });
        return;
      }

      if (tab === 'navContact' && sess.role === 'owner') {
        const socials = store.contact.socials || [];
        const bookingPhones = store.contact.bookingPhones || [];
        const extraPhones = store.contact.extraContactPhones || [];

        main.innerHTML = `
          <h2 class="section-heading">القوائم وتابعنا وأرقام التواصل</h2>

          <h3 class="footer-heading" style="margin-top:14px;">رقم واتساب الطلب والحجز (اللي الزبون هيروحله يطلب الجهاز)</h3>
          <form id="addPhoneForm" class="form-grid-3">
            <div class="field-box">
              <label>رقم واتساب</label>
              <input type="tel" class="input-dark" id="newWaPhone" placeholder="012..." required />
            </div>
            <div class="field-box">
              <button type="submit" class="admin-btn admin-btn--gold">إضافة رقم واتساب</button>
            </div>
          </form>
          <div class="admin-list-stack">
            ${bookingPhones
              .map(
                (ph) => `
              <div class="admin-row-card">
                <strong>${toEnglishDigits(ph)}</strong>
                <button type="button" class="admin-btn admin-btn--danger" data-delph="${ph}">حذف</button>
              </div>
            `
              )
              .join('')}
          </div>

          <h3 class="footer-heading" style="margin-top:20px;">أرقام تواصل إضافية (تظهر تحت في الفوتر)</h3>
          <form id="addExtraPhoneForm" class="form-grid-3">
            <div class="field-box">
              <label>رقم اتصال</label>
              <input type="tel" class="input-dark" id="newExtraPhone" placeholder="010..." required />
            </div>
            <div class="field-box">
              <button type="submit" class="admin-btn admin-btn--gold">إضافة رقم تواصل</button>
            </div>
          </form>
          <div class="admin-list-stack">
            ${extraPhones
              .map(
                (ph) => `
              <div class="admin-row-card">
                <strong>${toEnglishDigits(ph)}</strong>
                <button type="button" class="admin-btn admin-btn--danger" data-delexph="${ph}">حذف</button>
              </div>
            `
              )
              .join('')}
          </div>

          <h3 class="footer-heading" style="margin-top:20px;">مواقع التواصل (تابعنا)</h3>
          <form id="addSocialForm" class="form-grid-3">
            <div class="field-box">
              <label>اسم المنصة</label>
              <input type="text" class="input-dark" id="sName" placeholder="فيسبوك / تيك توك / إنستجرام / واتساب" required />
            </div>
            <div class="field-box">
              <label>الرابط</label>
              <input type="url" class="input-dark" id="sUrl" placeholder="https://..." required />
            </div>
            <div class="field-box">
              <button type="submit" class="admin-btn admin-btn--gold">إضافة موقع</button>
            </div>
          </form>
          <div class="admin-list-stack">
            ${socials
              .map(
                (s) => `
              <div class="admin-row-card">
                <div><strong>${s.name}</strong> — <small>${s.url}</small></div>
                <button type="button" class="admin-btn admin-btn--danger" data-delsoc="${s.id}">حذف</button>
              </div>
            `
              )
              .join('')}
          </div>

          <h3 class="footer-heading" style="margin-top:20px;">القوائم العلوية</h3>
          <form id="addNavForm" class="form-grid-3">
            <div class="field-box">
              <label>اسم القائمة الجديدة</label>
              <input type="text" class="input-dark" id="nLabel" placeholder="مثال: ساعات ذكية" required />
            </div>
            <div class="field-box">
              <button type="submit" class="admin-btn admin-btn--gold">إضافة قائمة</button>
            </div>
          </form>
          <div class="footer-row-wrap" style="margin-top:10px;">
            ${store.navSections
              .map(
                (n) => `
              <div class="admin-row-card">
                <span>${n.label}</span>
                ${
                  !['home', 'phones', 'used', 'accessories', 'offers'].includes(n.id)
                    ? `<button type="button" class="admin-btn admin-btn--danger" data-delnav="${n.id}">×</button>`
                    : ''
                }
              </div>
            `
              )
              .join('')}
          </div>
        `;

        document.getElementById('addPhoneForm').onsubmit = (e) => {
          e.preventDefault();
          const v = toEnglishDigits(document.getElementById('newWaPhone').value.trim());
          if (!v) return;
          store.contact.bookingPhones.push(v);
          saveStore(store);
          toast('تمت إضافة رقم الواتساب');
          drawAdmin();
        };

        main.querySelectorAll('[data-delph]').forEach((b) => {
          b.onclick = () => {
            store.contact.bookingPhones = store.contact.bookingPhones.filter(
              (x) => x !== b.dataset.delph
            );
            saveStore(store);
            toast('تم حذف الرقم');
            drawAdmin();
          };
        });

        document.getElementById('addExtraPhoneForm').onsubmit = (e) => {
          e.preventDefault();
          const v = toEnglishDigits(document.getElementById('newExtraPhone').value.trim());
          if (!v) return;
          store.contact.extraContactPhones.push(v);
          saveStore(store);
          toast('تمت إضافة رقم التواصل');
          drawAdmin();
        };

        main.querySelectorAll('[data-delexph]').forEach((b) => {
          b.onclick = () => {
            store.contact.extraContactPhones = store.contact.extraContactPhones.filter(
              (x) => x !== b.dataset.delexph
            );
            saveStore(store);
            toast('تم حذف الرقم');
            drawAdmin();
          };
        });

        document.getElementById('addSocialForm').onsubmit = (e) => {
          e.preventDefault();
          store.contact.socials.push({
            id: `s-${Date.now()}`,
            name: document.getElementById('sName').value.trim(),
            url: document.getElementById('sUrl').value.trim()
          });
          saveStore(store);
          toast('تمت إضافة الموقع');
          drawAdmin();
        };

        main.querySelectorAll('[data-delsoc]').forEach((b) => {
          b.onclick = () => {
            store.contact.socials = store.contact.socials.filter((x) => x.id !== b.dataset.delsoc);
            saveStore(store);
            toast('تم حذف الموقع');
            drawAdmin();
          };
        });

        document.getElementById('addNavForm').onsubmit = (e) => {
          e.preventDefault();
          const lbl = document.getElementById('nLabel').value.trim();
          if (!lbl) return;
          store.navSections.push({ id: `sec-${Date.now()}`, label: lbl });
          saveStore(store);
          toast('تمت إضافة القائمة');
          drawAdmin();
        };

        main.querySelectorAll('[data-delnav]').forEach((b) => {
          b.onclick = () => {
            store.navSections = store.navSections.filter((x) => x.id !== b.dataset.delnav);
            saveStore(store);
            toast('تم حذف القائمة');
            drawAdmin();
          };
        });
        return;
      }

      if (tab === 'workers' && sess.role === 'owner') {
        if (activeWorkerId) {
          const w = store.workers.find((x) => x.id === activeWorkerId);
          if (!w) {
            activeWorkerId = null;
            return drawAdmin();
          }
          const logs = filterLogs(store.logs, w.id, period);
          const inspected = logs.find((x) => x.id === inspectedLogId);

          main.innerHTML = `
            <div class="section-header-row">
              <h2 class="section-heading">نشاط العامل: ${w.name} (@${w.username})</h2>
              <button type="button" class="admin-btn" id="backWorkersBtn">رجوع</button>
            </div>
            <div class="footer-row-wrap">
              ${[
                ['today', 'اليوم'],
                ['yesterday', 'أمس'],
                ['week', 'أسبوع'],
                ['month', 'شهر']
              ]
                .map(
                  ([k, l]) =>
                    `<button type="button" class="admin-btn ${
                      period === k ? 'admin-btn--gold' : ''
                    }" data-per="${k}">${l}</button>`
                )
                .join('')}
            </div>
            ${
              inspected
                ? renderWorkerItemInspector(store, inspected, () => {
                    inspectedLogId = null;
                    drawAdmin();
                  })
                : ''
            }
            <div class="admin-list-stack">
              ${
                logs.length
                  ? logs
                      .map(
                        (l) => `
                <div class="admin-row-card">
                  <button type="button" class="admin-btn" data-inspect="${l.id}">
                    <strong>${l.action}</strong> <small>(${l.section})</small>
                  </button>
                  <small>${new Date(l.at).toLocaleString('ar-EG')}</small>
                </div>
              `
                      )
                      .join('')
                  : '<p class="empty-muted">لا توجد أنشطة في هذه الفترة.</p>'
              }
            </div>
          `;

          document.getElementById('backWorkersBtn').onclick = () => {
            activeWorkerId = null;
            inspectedLogId = null;
            drawAdmin();
          };
          main.querySelectorAll('[data-per]').forEach((b) => {
            b.onclick = () => {
              period = b.dataset.per;
              inspectedLogId = null;
              drawAdmin();
            };
          });
          main.querySelectorAll('[data-inspect]').forEach((b) => {
            b.onclick = () => {
              inspectedLogId = b.dataset.inspect;
              drawAdmin();
            };
          });
          return;
        }

        main.innerHTML = `
          <h2 class="section-heading">إدارة العمال</h2>
          <form id="addWorkerForm" class="form-grid-3">
            <div class="field-box">
              <label>الاسم</label>
              <input type="text" class="input-dark" id="wName" required />
            </div>
            <div class="field-box">
              <label>اسم المستخدم</label>
              <input type="text" class="input-dark" id="wUser" required />
            </div>
            <div class="field-box">
              <label>كلمة السر</label>
              <input type="password" class="input-dark" id="wPass" required />
            </div>
            <div class="field-box">
              <button type="submit" class="admin-btn admin-btn--gold">إضافة عامل</button>
            </div>
          </form>
          <div class="admin-list-stack">
            ${store.workers
              .map(
                (w) => `
              <div class="admin-row-card">
                <div><strong>${w.name}</strong> <small>(@${w.username})</small></div>
                <div class="footer-row-wrap">
                  <button type="button" class="admin-btn admin-btn--gold" data-actw="${w.id}">النشاط</button>
                  <button type="button" class="admin-btn admin-btn--danger" data-delw="${w.id}">حذف</button>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        `;

        document.getElementById('addWorkerForm').onsubmit = async (e) => {
          e.preventDefault();
          const username = document.getElementById('wUser').value.trim();
          if (store.workers.some((x) => x.username.toLowerCase() === username.toLowerCase())) {
            return toast('اسم المستخدم مستخدم بالفعل');
          }
          store.workers.push({
            id: `w-${Date.now()}`,
            name: document.getElementById('wName').value.trim(),
            username,
            passwordHash: await hashPass(document.getElementById('wPass').value),
            active: true
          });
          saveStore(store);
          toast('تمت إضافة العامل');
          drawAdmin();
        };

        main.querySelectorAll('[data-actw]').forEach((b) => {
          b.onclick = () => {
            activeWorkerId = b.dataset.actw;
            period = 'today';
            inspectedLogId = null;
            drawAdmin();
          };
        });

        main.querySelectorAll('[data-delw]').forEach((b) => {
          b.onclick = () => {
            const wid = b.dataset.delw;
            store.workers = store.workers.filter((x) => x.id !== wid);
            saveStore(store);
            const curW = JSON.parse(localStorage.getItem(KEYS.WORKER_SESS) || 'null');
            if (curW && curW.id === wid) {
              localStorage.removeItem(KEYS.WORKER_SESS);
              return window.location.reload();
            }
            toast('تم حذف العامل وإبطال دخوله');
            drawAdmin();
          };
        });
        return;
      }

      if (tab === 'myData' && sess.role === 'owner') {
        main.innerHTML = `
          <h2 class="section-heading">بياناتي</h2>
          <div class="admin-list-stack">
            <div class="admin-row-card">
              <div>
                <small style="color:#a6b0c3;display:block;">اسم المستخدم</small>
                <strong>${store.owner.username || 'admin'}</strong>
              </div>
              <button type="button" class="admin-btn admin-btn--gold" id="changeOwnerUserBtn">تغيير اسم المستخدم</button>
            </div>
            <div class="admin-row-card">
              <div>
                <small style="color:#a6b0c3;display:block;">رقمي المسجل</small>
                <strong>${toEnglishDigits(store.owner.phone || 'غير مسجل')}</strong>
              </div>
              <button type="button" class="admin-btn admin-btn--gold" id="changeOwnerPhoneBtn">تغيير الرقم</button>
            </div>
          </div>
          <p class="empty-muted" style="margin-top:12px;">سيتم ربط تغيير اسم المستخدم وتغيير الرقم برمز التحقق (OTP) لاحقًا.</p>
        `;

        document.getElementById('changeOwnerUserBtn').onclick = () => {
          const next = prompt('أدخل اسم المستخدم الجديد:', store.owner.username || '');
          if (next && next.trim()) {
            store.owner.username = next.trim();
            saveStore(store);
            toast('تم تحديث اسم المستخدم');
            drawAdmin();
          }
        };

        document.getElementById('changeOwnerPhoneBtn').onclick = () => {
          const next = prompt('أدخل الرقم الجديد:', store.owner.phone || '');
          if (next && next.trim()) {
            store.owner.phone = toEnglishDigits(next.trim());
            saveStore(store);
            toast('تم تحديث الرقم');
            drawAdmin();
          }
        };
      }
    };

    document.querySelectorAll('#adminSide .admin-tab').forEach((b) => {
      b.onclick = () => {
        tab = b.dataset.t;
        activeWorkerId = null;
        inspectedLogId = null;
        drawAdmin();
      };
    });

    drawAdmin();
  }

  function renderWorkerItemInspector(store, logItem, onClose) {
    const snap = logItem.itemData?.snapshot;
    if (!snap) {
      return `
        <div class="admin-row-card">
          <span>${logItem.action}</span>
          <button type="button" class="admin-btn" id="closeInspBtn">إغلاق</button>
        </div>
      `;
    }

    const liveProd = store.products.find((p) => p.id === snap.id);
    setTimeout(() => {
      document.getElementById('closeInspBtn')?.addEventListener('click', onClose);
      document.getElementById('saveInspBtn')?.addEventListener('click', () => {
        const newName = document.getElementById('inspName').value.trim();
        const newPrice = Number(document.getElementById('inspPrice').value) || 0;
        if (liveProd) {
          liveProd.name = newName || liveProd.name;
          liveProd.price = newPrice;
        }
        snap.name = newName || snap.name;
        snap.price = newPrice;
        saveStore(store);
        toast('تم تعديل العنصر');
        onClose();
      });
      document.getElementById('delInspBtn')?.addEventListener('click', () => {
        store.products = store.products.filter((p) => p.id !== snap.id);
        saveStore(store);
        toast('تم حذف العنصر');
        onClose();
      });
    }, 0);

    return `
      <div class="stat-box">
        <div class="auth-top">
          <strong>تفاصيل المنشور</strong>
          <button type="button" class="admin-btn" id="closeInspBtn">إغلاق</button>
        </div>
        <div class="form-grid-3">
          <div class="field-box">
            <label>الاسم</label>
            <input type="text" class="input-dark" id="inspName" value="${snap.name || ''}" />
          </div>
          <div class="field-box">
            <label>السعر</label>
            <input type="number" class="input-dark" id="inspPrice" value="${snap.price || 0}" />
          </div>
        </div>
        <div class="footer-row-wrap" style="margin-top:10px;">
          <button type="button" class="admin-btn admin-btn--gold" id="saveInspBtn">حفظ التعديل</button>
          <button type="button" class="admin-btn admin-btn--danger" id="delInspBtn">حذف المنشور</button>
        </div>
      </div>
    `;
  }

  function renderAuthModalContent(store, mount) {
    mount.innerHTML = `
      <form id="loginForm" class="admin-list-stack">
        <div class="field-box">
          <label>نوع الحساب</label>
          <select id="loginRole" class="select-dark">
            <option value="owner">المالك</option>
            <option value="worker">عامل</option>
          </select>
        </div>
        <div class="field-box" id="workerUserWrap" style="display:none;">
          <label>اسم مستخدم العامل</label>
          <input type="text" id="loginWorkerUser" class="input-dark" />
        </div>
        <div class="field-box">
          <label>كلمة السر (اختياري حاليًا)</label>
          <input type="password" id="loginPassword" class="input-dark" />
        </div>
        <button type="submit" class="admin-btn admin-btn--gold">دخول الصفحة</button>
      </form>
    `;

    document.getElementById('loginRole').onchange = (e) => {
      document.getElementById('workerUserWrap').style.display =
        e.target.value === 'worker' ? 'flex' : 'none';
    };

    document.getElementById('loginForm').onsubmit = async (e) => {
      e.preventDefault();
      const role = document.getElementById('loginRole').value;
      const pass = document.getElementById('loginPassword').value;

      if (role === 'owner') {
        if (pass && store.owner.passwordHash && !(await verifyPass(pass, store.owner.passwordHash))) {
          toast('كلمة السر غير صحيحة');
          return;
        }
        if (pass && !store.owner.initialized) {
          store.owner.passwordHash = await hashPass(pass);
        }
        store.owner.initialized = true;
        saveStore(store);
        localStorage.setItem(KEYS.OWNER_SESS, JSON.stringify({ role: 'owner' }));
        window.location.reload();
        return;
      }

      const u = document.getElementById('loginWorkerUser').value.trim().toLowerCase();
      const w = store.workers.find(
        (x) => x.username.toLowerCase() === u && x.active !== false
      );
      if (!w) {
        toast('اسم مستخدم العامل غير موجود');
        return;
      }
      if (pass && w.passwordHash && !(await verifyPass(pass, w.passwordHash))) {
        toast('كلمة سر العامل غير صحيحة');
        return;
      }
      localStorage.setItem(
        KEYS.WORKER_SESS,
        JSON.stringify({ role: 'worker', id: w.id, name: w.name })
      );
      window.location.reload();
    };
  }

  /* نقطة انطلاق التطبيق */
  document.addEventListener('DOMContentLoaded', async () => {
    const store = await initStore();
    window.__DOC_STORE__ = store;
    recordEvent('visit', { page: 'home' });

    const ownerSess = JSON.parse(localStorage.getItem(KEYS.OWNER_SESS) || 'null');
    const workerRaw = JSON.parse(localStorage.getItem(KEYS.WORKER_SESS) || 'null');
    const validWorker = workerRaw
      ? store.workers.find((w) => w.id === workerRaw.id && w.active !== false)
      : null;
    if (workerRaw && !validWorker) {
      localStorage.removeItem(KEYS.WORKER_SESS);
    }

    if (ownerSess && ownerSess.role === 'owner') {
      return mountAdmin(store, { role: 'owner', ...store.owner }, () => {
        localStorage.removeItem(KEYS.OWNER_SESS);
        window.location.reload();
      });
    }

    if (validWorker) {
      return mountAdmin(store, { role: 'worker', ...validWorker }, () => {
        localStorage.removeItem(KEYS.WORKER_SESS);
        window.location.reload();
      });
    }

    const params = new URLSearchParams(window.location.search);
    const state = {
      view: 'home',
      detailId: params.get('product') || null,
      detailColor: null,
      search: '',
      cmpSection: 'phones',
      cmpAccSubcat: 'شواحن',
      cmpA: null,
      cmpB: null
    };
    window.__DOC_STATE__ = state;

    renderFooter(store);
    await renderStorefront(store, state);
    updateFavBadge(false);

    document.getElementById('brandHomeBtn').onclick = () => {
      state.view = 'home';
      state.detailId = null;
      state.detailColor = null;
      state.search = '';
      document.getElementById('headerSearchInput').value = '';
      renderStorefront(store, state);
    };

    document.getElementById('headerSearchInput').addEventListener('input', (e) => {
      state.search = e.target.value;
      renderStorefront(store, state);
    });

    document.getElementById('openFavPageBtn').onclick = () => {
      state.view = 'favorites';
      state.detailId = null;
      renderStorefront(store, state);
    };

    document.getElementById('openCompareBtn').onclick = () => {
      state.view = 'compare';
      state.detailId = null;
      renderStorefront(store, state);
    };

    document.getElementById('closeVideoModalBtn').onclick = closeVideoPreview;
    document.getElementById('videoPlayerModal').onclick = (e) => {
      if (e.target.id === 'videoPlayerModal') closeVideoPreview();
    };

    const loginModal = document.getElementById('loginModal');
    const authMount = document.getElementById('authViewsMount');
    document.getElementById('openLoginBtn').onclick = () => {
      renderAuthModalContent(store, authMount);
      loginModal.classList.add('is-open');
    };
    document.getElementById('closeLoginBtn').onclick = () => {
      loginModal.classList.remove('is-open');
    };
  });
})();