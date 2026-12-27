(function () {
  const DB_NAME = 'baraem_library_db';
  const DB_VERSION = 1;
  const STORE = 'items';

  const SECTION_TREE = [
    {
      id: 'learn', label: '١. هيّا بنا نتعلّم',
      subs: [
        { id: 'learn', label: 'القسم الرئيسي (هيّا بنا نتعلّم)' },
        { id: 'learn_ar_letters', label: 'الحروف العربية' },
        { id: 'learn_en_letters', label: 'الحروف الإنجليزية' },
        { id: 'learn_ar_numbers', label: 'الأرقام العربية' },
        { id: 'learn_en_numbers', label: 'الأرقام الإنجليزية' },
        { id: 'learn_colors', label: 'الألوان' },
        { id: 'learn_shapes', label: 'الأشكال' },
        { id: 'learn_fruits', label: 'الفواكه' },
        { id: 'learn_animals', label: 'الحيوانات والطيور' }
      ]
    },
    {
      id: 'quran', label: '٢. معلّم القرآن',
      subs: [
        { id: 'quran', label: 'القسم الرئيسي (معلّم القرآن)' },
        { id: 'quran_mushaf', label: 'المصحف الملوّن' },
        { id: 'quran_tasmee', label: 'اختبر حفظك' },
        { id: 'quran_words', label: 'لعبة الكلمات' },
        { id: 'quran_tajweed', label: 'التجويد البسيط' }
      ]
    },
    {
      id: 'deen', label: '٣. اعرف دينك',
      subs: [
        { id: 'deen', label: 'القسم الرئيسي (اعرف دينك)' },
        { id: 'deen_islam', label: 'أركان الإسلام' },
        { id: 'deen_iman', label: 'أركان الإيمان' },
        { id: 'deen_wudu', label: 'تعلّم الوضوء' },
        { id: 'deen_prayer', label: 'تعلّم الصلاة' },
        { id: 'deen_manners', label: 'أخلاق المسلم' },
        { id: 'deen_events', label: 'الأعياد والمناسبات' }
      ]
    },
    {
      id: 'stories', label: '٤. قصص القرآن',
      subs: [
        { id: 'stories_prophets', label: 'قصص الأنبياء' },
        { id: 'stories_animals', label: 'قصص الحيوان في القرآن' },
        { id: 'stories_women', label: 'قصص النساء في القرآن' },
        { id: 'stories_wonders', label: 'قصص وعجائب في القرآن' }
      ]
    },
    {
      id: 'dhikr', label: '٥. ذكري وتسبيحي',
      subs: [
        { id: 'dhikr', label: 'القسم الرئيسي (ذكري وتسبيحي)' },
        { id: 'dhikr_morning', label: 'أذكار الصباح' },
        { id: 'dhikr_evening', label: 'أذكار المساء' },
        { id: 'dhikr_sleep', label: 'أذكار النوم' },
        { id: 'dhikr_misc', label: 'أذكار متنوعة' },
        { id: 'dhikr_daily', label: 'الذكر اليومي' },
        { id: 'dhikr_subhati', label: 'سبحتي' }
      ]
    },
    {
      id: 'tasks', label: '٦. مهامي اليومية',
      subs: [{ id: 'tasks', label: 'مهامي اليومية' }]
    },
    {
      id: 'knowledge', label: '٧. كنوز المعرفة',
      subs: [
        { id: 'knowledge', label: 'القسم الرئيسي (كنوز المعرفة)' },
        { id: 'know_hadith', label: 'أحاديث الرسول ﷺ' },
        { id: 'know_asma', label: 'أسماء الله الحسنى' },
        { id: 'know_lesson', label: 'قصة وعبرة' },
        { id: 'know_fact', label: 'معلومة جديدة' }
      ]
    },
    {
      id: 'quiz', label: '٨. أسئلة ومسابقات',
      subs: [
        { id: 'quiz_q', label: 'قسم الأسئلة' },
        { id: 'quiz_contest', label: 'قسم المسابقات بجائزة' }
      ]
    },
    {
      id: 'games', label: '٩. ألغاز وألعاب',
      subs: [{ id: 'games', label: 'الألعاب والألغاز' }]
    },
    {
      id: 'nasheed', label: '١٠. أناشيد إسلامية',
      subs: [{ id: 'nasheed', label: 'أناشيد إسلامية' }]
    }
  ];

  const SECTIONS = SECTION_TREE.flatMap(main =>
    main.subs.map(s => ({ id: s.id, label: `${main.label} ← ${s.label}` }))
  );

  const TYPE_META = {
    pdf:   { icon: '📕', label: 'كتاب PDF',       accept: 'application/pdf,.pdf', btn: 'اقرأ الكتاب' },
    video: { icon: '🎬', label: 'فيديو كرتون',    accept: 'video/*',              btn: 'شاهد الفيديو' },
    audio: { icon: '🎵', label: 'أنشودة / صوت',   accept: 'audio/*,.mp3,.m4a,.wav', btn: 'استمع الآن' },
    image: { icon: '🖼️', label: 'صورة',           accept: 'image/*',              btn: 'افتح الصورة' },
    text:  { icon: '📝', label: 'ذكر / نص',       accept: '',                     btn: 'اقرأ النص' }
  };

  const SCREEN_TO_SECTION = {
    'learn-hub-screen': 'learn',
    'quran-hub-screen': 'quran',
    'deen-hub-screen': 'deen',
    'adhkar-screen': 'dhikr',
    'tasks-screen': 'tasks',
    'knowledge-hub-screen': 'knowledge',
    'nasheed-screen': 'nasheed'
  };

  let dbPromise = null;
  let activeBlobUrl = null;
  let activeStorySectionId = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('المتصفح لا يدعم التخزين المحلي للملفات الكبيرة'));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE)) {
          const store = db.createObjectStore(STORE, { keyPath: 'id' });
          store.createIndex('section', 'section', { unique: false });
        }
      };
      req.onsuccess = (e) => resolve(e.target.result);
      req.onerror = () => reject(req.error || new Error('تعذّر فتح ذاكرة التطبيق'));
    });
    return dbPromise;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatSize(bytes) {
    if (!bytes) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function sectionLabel(id) {
    const found = SECTIONS.find(s => s.id === id);
    return found ? found.label : id;
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  async function getAllItems() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).getAll();
      req.onsuccess = () => {
        const list = req.result || [];
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    });
  }

  async function getItemById(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function getBySection(sectionId) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const idx = tx.objectStore(STORE).index('section');
      const req = idx.getAll(sectionId);
      req.onsuccess = () => {
        const list = req.result || [];
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    });
  }

  async function putItem(item) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(item);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error('فشل الحفظ في الذاكرة'));
    });
  }

  async function deleteItem(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  function onMainCatChange() {
    const mainSel = document.getElementById('lib-main-cat-select');
    const secSel = document.getElementById('lib-section-select');
    if (!mainSel || !secSel) return;
    const cat = SECTION_TREE.find(c => c.id === mainSel.value) || SECTION_TREE[0];
    secSel.innerHTML = cat.subs.map(s => `<option value="${s.id}">${esc(s.label)}</option>`).join('');
    renderParentList();
  }

  function populateParentUI() {
    const mainSel = document.getElementById('lib-main-cat-select');
    if (mainSel && !mainSel.options.length) {
      mainSel.innerHTML = SECTION_TREE.map(c => `<option value="${c.id}">${esc(c.label)}</option>`).join('');
      onMainCatChange();
    } else {
      const secSel = document.getElementById('lib-section-select');
      if (secSel && !secSel.options.length) onMainCatChange();
    }
    const typeSel = document.getElementById('lib-type-select');
    if (typeSel && !typeSel.options.length) {
      typeSel.innerHTML = Object.entries(TYPE_META).map(([k, m]) => `<option value="${k}">${m.icon} ${esc(m.label)}</option>`).join('');
    }
    onTypeChange();
    renderParentList();
  }

  function onTypeChange() {
    const typeSel = document.getElementById('lib-type-select');
    const fileWrap = document.getElementById('lib-file-wrap');
    const fileInput = document.getElementById('lib-file-input');
    const textWrap = document.getElementById('lib-text-wrap');
    if (!typeSel) return;
    const t = typeSel.value;
    const meta = TYPE_META[t] || TYPE_META.pdf;
    if (t === 'text') {
      if (fileWrap) fileWrap.style.display = 'none';
      if (textWrap) textWrap.style.display = 'block';
    } else {
      if (fileWrap) fileWrap.style.display = 'block';
      if (textWrap) textWrap.style.display = 'none';
      if (fileInput) fileInput.setAttribute('accept', meta.accept);
    }
  }

  function onFilePicked() {
    const fileInput = document.getElementById('lib-file-input');
    const titleInput = document.getElementById('lib-title-input');
    const typeSel = document.getElementById('lib-type-select');
    const info = document.getElementById('lib-file-info');
    const f = fileInput && fileInput.files && fileInput.files[0];
    if (!f) {
      if (info) info.textContent = '';
      return;
    }
    if (info) info.textContent = `الملف المختار: ${f.name} (${formatSize(f.size)})`;
    // Auto-fill title if empty
    if (titleInput && !titleInput.value.trim()) {
      titleInput.value = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
    }
    // Auto-detect type
    if (typeSel) {
      if (f.type === 'application/pdf' || /\.pdf$/i.test(f.name)) typeSel.value = 'pdf';
      else if (f.type.startsWith('video/')) typeSel.value = 'video';
      else if (f.type.startsWith('audio/')) typeSel.value = 'audio';
      else if (f.type.startsWith('image/')) typeSel.value = 'image';
      onTypeChange();
    }
  }

  async function saveFromForm() {
    const secSel = document.getElementById('lib-section-select');
    const typeSel = document.getElementById('lib-type-select');
    const titleInput = document.getElementById('lib-title-input');
    const fileInput = document.getElementById('lib-file-input');
    const textInput = document.getElementById('lib-text-input');
    const saveBtn = document.getElementById('lib-save-btn');

    const section = secSel ? secSel.value : 'learn';
    const type = typeSel ? typeSel.value : 'pdf';
    const title = titleInput ? titleInput.value.trim() : '';

    if (!title) {
      toast('من فضلك اكتب عنواناً واضحاً للمحتوى');
      return;
    }

    let item = {
      id: 'lib_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      section,
      type,
      title,
      createdAt: Date.now()
    };

    if (type === 'text') {
      const txt = textInput ? textInput.value.trim() : '';
      if (!txt) {
        toast('من فضلك اكتب الذكر أو النص المراد حفظه');
        return;
      }
      item.text = txt;
      item.size = txt.length * 2;
    } else {
      const file = fileInput && fileInput.files && fileInput.files[0];
      if (!file) {
        toast('من فضلك اختر ملفاً من هاتفك أولاً');
        return;
      }
      item.blob = file;
      item.mime = file.type || (type === 'pdf' ? 'application/pdf' : '');
      item.size = file.size;
      item.fileName = file.name;
    }

    try {
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = '⏳ جاري الحفظ في الذاكرة...';
      }
      await putItem(item);
      if (titleInput) titleInput.value = '';
      if (fileInput) fileInput.value = '';
      if (textInput) textInput.value = '';
      const info = document.getElementById('lib-file-info');
      if (info) info.textContent = '';
      toast('تم الحفظ بدون إنترنت بنجاح! ✅');
      await renderParentList();
      await refreshAllSlots();
    } catch (e) {
      toast('تعذّر الحفظ — تأكد من وجود مساحة كافية على الهاتف');
    } finally {
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.textContent = '💾 حفظ في ذاكرة التطبيق (بدون إنترنت)';
      }
    }
  }

  async function renderParentList() {
    const listEl = document.getElementById('lib-parent-list');
    const summaryEl = document.getElementById('lib-storage-summary');
    if (!listEl) return;
    try {
      let items = (await getAllItems()).filter(x => x.section !== '_sys_audio');
      const filterOnly = document.getElementById('lib-filter-only');
      const secSel = document.getElementById('lib-section-select');
      if (filterOnly && filterOnly.checked && secSel && secSel.value) {
        items = items.filter(x => x.section === secSel.value);
      }
      const totalBytes = items.reduce((sum, x) => sum + (x.size || 0), 0);
      if (summaryEl) {
        summaryEl.textContent = items.length
          ? `المحفوظ في ذاكرة التطبيق: ${items.length} عناصر (${formatSize(totalBytes)}) — تعمل بدون إنترنت`
          : 'لا توجد ملفات مضافة بعد — أضف كتباً أو فيديوهات أو أناشيد لتعمل بدون إنترنت.';
      }
      if (!items.length) {
        listEl.innerHTML = '';
        return;
      }
      listEl.innerHTML = items.map(it => {
        const meta = TYPE_META[it.type] || TYPE_META.pdf;
        return `
          <div class="lib-item-row">
            <div class="lib-item-info">
              <div class="lib-item-title">${meta.icon} ${esc(it.title)}</div>
              <div class="lib-item-meta">${esc(sectionLabel(it.section))} • ${esc(meta.label)}${it.size ? ' • ' + formatSize(it.size) : ''}</div>
            </div>
            <div class="lib-item-actions">
              <button type="button" class="lib-mini-btn" onclick="ParentLib.openViewer('${it.id}')">فتح</button>
              <button type="button" class="lib-mini-btn danger" onclick="ParentLib.confirmDelete('${it.id}')">حذف</button>
            </div>
          </div>`;
      }).join('');
    } catch (e) {
      if (summaryEl) summaryEl.textContent = 'المتصفح لا يدعم حفظ الملفات الكبيرة محلياً.';
      listEl.innerHTML = '';
    }
  }

  async function confirmDelete(id) {
    if (!confirm('هل تريد حذف هذا المحتوى من ذاكرة التطبيق؟')) return;
    await deleteItem(id);
    toast('تم الحذف');
    await renderParentList();
    await refreshAllSlots();
  }

  async function renderSlot(slotId, sectionId) {
    const el = document.getElementById(slotId);
    if (!el || !sectionId) return;
    try {
      const items = await getBySection(sectionId);
      if (!items.length) {
        el.innerHTML = '';
        return;
      }
      el.innerHTML = `
        <div class="lib-slot-box">
          <div class="lib-slot-head">🎁 مكتبة بابا وماما <span class="lib-offline-pill">بدون نت ✓</span></div>
          <div class="lib-slot-grid">
            ${items.map(it => {
              const meta = TYPE_META[it.type] || TYPE_META.pdf;
              return `
                <button type="button" class="lib-kid-card" onclick="ParentLib.openViewer('${it.id}')">
                  <span class="lib-kid-ico">${meta.icon}</span>
                  <span class="lib-kid-title">${esc(it.title)}</span>
                  <span class="lib-kid-action">${meta.btn}</span>
                </button>`;
            }).join('')}
          </div>
        </div>`;
    } catch (e) {
      el.innerHTML = '';
    }
  }

  async function refreshAllSlots() {
    for (const [screenId, sectionId] of Object.entries(SCREEN_TO_SECTION)) {
      await renderSlot(`lib-slot-${sectionId}`, sectionId);
    }
    if (activeStorySectionId) {
      await renderSlot('lib-slot-stories-topic', activeStorySectionId);
    }
  }

  async function onShowScreen(screenId) {
    const sectionId = SCREEN_TO_SECTION[screenId];
    if (sectionId) {
      await renderSlot(`lib-slot-${sectionId}`, sectionId);
    }
    if (screenId === 'parent-screen') {
      populateParentUI();
    }
  }

  async function onOpenStoryCategory(catId) {
    activeStorySectionId = `stories_${catId}`;
    await renderSlot('lib-slot-stories-topic', activeStorySectionId);
  }

  async function openViewer(id) {
    const item = await getItemById(id);
    if (!item) {
      toast('لم يُعثر على الملف');
      return;
    }
    const modal = document.getElementById('media-viewer-modal');
    const titleEl = document.getElementById('mv-title');
    const bodyEl = document.getElementById('mv-body');
    if (!modal || !bodyEl) return;

    cleanupBlob();
    const meta = TYPE_META[item.type] || TYPE_META.pdf;
    if (titleEl) titleEl.textContent = `${meta.icon} ${item.title}`;

    if (item.type === 'text') {
      bodyEl.innerHTML = `
        <div class="mv-text-card">
          <p class="mv-text-content">${esc(item.text)}</p>
        </div>`;
    } else if (item.blob) {
      activeBlobUrl = URL.createObjectURL(item.blob);
      if (item.type === 'pdf') {
        bodyEl.innerHTML = `
          <div class="mv-pdf-wrap">
            <iframe src="${activeBlobUrl}" class="mv-pdf-frame" title="${esc(item.title)}"></iframe>
            <div class="mv-pdf-fallback">
              <a href="${activeBlobUrl}" target="_blank" rel="noopener" class="big-btn" style="text-decoration:none; text-align:center;">📄 فتح الكتاب بملء الشاشة</a>
              <a href="${activeBlobUrl}" download="${esc(item.fileName || item.title + '.pdf')}" class="big-btn soft" style="text-decoration:none; text-align:center;">⬇️ تحميل نسخة</a>
            </div>
          </div>`;
      } else if (item.type === 'video') {
        bodyEl.innerHTML = `
          <video src="${activeBlobUrl}" class="mv-video" controls playsinline autoplay></video>`;
      } else if (item.type === 'audio') {
        bodyEl.innerHTML = `
          <div class="mv-audio-card">
            <div style="font-size:74px; margin-bottom:10px;">🎵</div>
            <div style="font-weight:800; font-size:18px; color:var(--emerald); margin-bottom:14px;">${esc(item.title)}</div>
            <audio src="${activeBlobUrl}" controls autoplay style="width:100%;"></audio>
          </div>`;
      } else if (item.type === 'image') {
        bodyEl.innerHTML = `
          <img src="${activeBlobUrl}" alt="${esc(item.title)}" class="mv-image">`;
      }
    } else {
      bodyEl.innerHTML = `<div class="mv-text-card"><p class="mv-text-content">تعذّر عرض الملف.</p></div>`;
    }

    modal.style.display = 'flex';
  }

  function cleanupBlob() {
    if (activeBlobUrl) {
      URL.revokeObjectURL(activeBlobUrl);
      activeBlobUrl = null;
    }
  }

  function closeViewer() {
    const modal = document.getElementById('media-viewer-modal');
    const bodyEl = document.getElementById('mv-body');
    if (bodyEl) bodyEl.innerHTML = '';
    if (modal) modal.style.display = 'none';
    cleanupBlob();
  }

  
  // --- Offline Custom Audio Storage (reuses IndexedDB `items` store with `_sys_audio` section) ---
  let currentAudioEl = null;

  async function saveAudioByKey(key, blob) {
    if (!key || !blob) return;
    await putItem({
      id: 'aud_' + key,
      section: '_sys_audio',
      type: 'audio',
      title: key,
      blob,
      mime: blob.type || 'audio/mpeg',
      size: blob.size || 0,
      fileName: blob.name || (key + '.mp3'),
      createdAt: Date.now()
    });
  }

  async function hasAudioKey(key) {
    try {
      const it = await getItemById('aud_' + key);
      return !!(it && it.blob);
    } catch (e) {
      return false;
    }
  }

  async function deleteAudioByKey(key) {
    try {
      await deleteItem('aud_' + key);
    } catch (e) {}
  }

  async function playAudioByKey(key) {
    try {
      const it = await getItemById('aud_' + key);
      if (!it || !it.blob) return false;
      if (currentAudioEl) {
        try { currentAudioEl.pause(); } catch (e) {}
        currentAudioEl = null;
      }
      const url = URL.createObjectURL(it.blob);
      const audio = new Audio(url);
      currentAudioEl = audio;
      audio.onended = () => { URL.revokeObjectURL(url); if (currentAudioEl === audio) currentAudioEl = null; };
      audio.onerror = () => { URL.revokeObjectURL(url); if (currentAudioEl === audio) currentAudioEl = null; };
      await audio.play();
      return true;
    } catch (e) {
      return false;
    }
  }

  async function listSystemAudioKeys() {
    try {
      const items = await getBySection('_sys_audio');
      return new Set(items.map(x => x.title));
    } catch (e) {
      return new Set();
    }
  }


  async function saveImageByKey(key, blob) {
    if (!key || !blob) return;
    await putItem({
      id: 'img_' + key,
      section: '_sys_audio',
      type: 'image',
      title: key,
      blob,
      mime: blob.type || 'image/jpeg',
      size: blob.size || 0,
      fileName: blob.name || (key + '.jpg'),
      createdAt: Date.now()
    });
  }

  async function getImageBlobUrl(key) {
    try {
      const it = await getItemById('img_' + key);
      if (!it || !it.blob) return '';
      return URL.createObjectURL(it.blob);
    } catch (e) {
      return '';
    }
  }

  async function deleteImageByKey(key) {
    try { await deleteItem('img_' + key); } catch (e) {}
  }

  function registerCustomSection(sec) {
    if (!sec || !sec.id) return;
    const exists = SECTION_TREE.find(c => c.id === sec.id);
    if (!exists) {
      SECTION_TREE.push({ id: sec.id, label: `⭐ ${sec.name}`, subs: [{ id: sec.id, label: sec.name }] });
      SECTIONS.push({ id: sec.id, label: sec.name });
      const mainSel = document.getElementById('lib-main-cat-select');
      if (mainSel) mainSel.innerHTML = SECTION_TREE.map(c => `<option value="${c.id}">${esc(c.label)}</option>`).join('');
    }
  }

  window.ParentLib = {
    populateParentUI,
    onMainCatChange,
    onTypeChange,
    onFilePicked,
    saveFromForm,
    confirmDelete,
    onShowScreen,
    onOpenStoryCategory,
    openViewer,
    closeViewer,
    refreshAllSlots,
    saveAudioByKey,
    hasAudioKey,
    deleteAudioByKey,
    playAudioByKey,
    listSystemAudioKeys,
    saveImageByKey,
    getImageBlobUrl,
    deleteImageByKey,
    registerCustomSection,
    renderSlot
  };
})();
