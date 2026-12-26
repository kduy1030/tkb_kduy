// =====================================================
// 1. DỮ LIỆU THỜI KHÓA BIỂU & KHUNG GIỜ CHUẨN
// =====================================================
const MORNING_PERIODS = [
  { label: 'Tiết 1 (S)', time: '06:45 - 07:30' },
  { label: 'Tiết 2 (S)', time: '07:30 - 08:15' },
  { label: 'Tiết 3 (S)', time: '08:25 - 09:10' },
  { label: 'Tiết 4 (S)', time: '09:20 - 10:05' },
  { label: 'Tiết 5 (S)', time: '10:15 - 11:00' },
  { label: 'Tiết 6 (S)', time: '11:00 - 11:45' }
];

const AFTERNOON_PERIODS = [
  { label: 'Tiết 1', time: '12:30 - 13:15' },
  { label: 'Tiết 2', time: '13:15 - 14:00' },
  { label: 'Tiết 3', time: '14:10 - 14:55' },
  { label: 'Tiết 4', time: '15:05 - 15:50' },
  { label: 'Tiết 5', time: '16:00 - 16:45' },
  { label: 'Tiết 6', time: '16:45 - 17:30' }
];

const SESSION_BOUNDS = {
  S: { startMin: toMin('06:45'), endMin: toMin('11:45') },
  C: { startMin: toMin('12:30'), endMin: toMin('17:30') }
};

const ALL_WEEKS = [22, 25, 26, 27, 28, 29, 30, 31, 33, 34, 35, 36, 37, 38, 39, 40];
const SELECTABLE_WEEKS = Array.from({ length: 19 }, (_, i) => i + 22);
const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const DAY_NAMES = { T2: 'Thứ 2', T3: 'Thứ 3', T4: 'Thứ 4', T5: 'Thứ 5', T6: 'Thứ 6', T7: 'Thứ 7' };
const WEEK_START_ANCHOR = { week: 22, date: '2027-01-25' };
const DATE_FORMATTER_VN = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Ho_Chi_Minh',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
});

function getTodayVN() {
  const dateParts = Object.fromEntries(DATE_FORMATTER_VN.formatToParts(new Date())
    .filter(part => part.type !== 'literal')
    .map(part => [part.type, Number(part.value)]));
  const weekday = new Date(Date.UTC(dateParts.year, dateParts.month - 1, dateParts.day)).getUTCDay();
  return {
    y: dateParts.year,
    m: dateParts.month,
    d: dateParts.day,
    dayOfWeek: weekday === 0 ? 8 : weekday + 1
  };
}

function getDateForWeekDay(week, day) {
  const [year, month, date] = WEEK_START_ANCHOR.date.split('-').map(Number);
  const timestamp = Date.UTC(year, month - 1, date) + ((week - WEEK_START_ANCHOR.week) * 7 + day - 2) * 86400000;
  const target = new Date(timestamp);
  const dd = String(target.getUTCDate()).padStart(2, '0');
  const mm = String(target.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = target.getUTCFullYear();
  return { short: `${dd}/${mm}`, full: `${dd}/${mm}/${yyyy}` };
}

function getWeekFromDate(dateObj) {
  const [year, month, date] = WEEK_START_ANCHOR.date.split('-').map(Number);
  const anchor = Date.UTC(year, month - 1, date);
  const dateTimestamp = Date.UTC(dateObj.getUTCFullYear(), dateObj.getUTCMonth(), dateObj.getUTCDate());
  return WEEK_START_ANCHOR.week + Math.floor((dateTimestamp - anchor) / (7 * 86400000));
}

let todayVN;
let todayWeek;
let todayDayKey;
let initialWeek;

function updateTodayContext() {
  todayVN = getTodayVN();
  todayWeek = getWeekFromDate(new Date(Date.UTC(todayVN.y, todayVN.m - 1, todayVN.d)));
  todayDayKey = todayVN.dayOfWeek === 8 ? 'all' : `T${todayVN.dayOfWeek}`;
  initialWeek = Math.max(22, Math.min(40, todayWeek));
}

updateTodayContext();

function toMin(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

const SESSIONS = [
  { id: '774626_T2', stt: 1, day: 'T2', shift: 'C', start: '12:30', end: '15:00', room: 'B1-405', classId: '774626', code: 'IT3080', name: 'Mạng máy tính', type: 'TN', weeks: [31,34,36,38,40], weeksText: '31,34,36,38,40' },
  { id: '180583_T3', stt: 2, day: 'T3', shift: 'C', start: '12:30', end: '14:55', room: 'D9-305', classId: '180583', code: 'ED3280', name: 'Tâm lý học ứng dụng', type: 'LT+BT', periodLabel: 'Tiết 1-3 chiều', weeks: [22,26,28,30,33,35,37,39], weeksText: '22,26,28,30,33,35,37,39', colIndex: 0, colCount: 2, isAlt: true },
  { id: '181033_T3', stt: 3, day: 'T3', shift: 'C', start: '15:05', end: '17:30', room: 'D9-301', classId: '181033', code: 'SSH1131', name: 'Chủ nghĩa xã hội khoa học', type: 'BT', periodLabel: 'Tiết 4-6 chiều', weeks: [25,27,29,31,34,36,38,40], weeksText: '25,27,29,31,34,36,38,40', colIndex: 0, colCount: 2, isAlt: true },
  { id: '181030_T3', stt: 4, day: 'T3', shift: 'C', start: '15:05', end: '17:30', room: 'D9-301', classId: '181030', code: 'SSH1131', name: 'Chủ nghĩa xã hội khoa học', type: 'LT', periodLabel: 'Tiết 4-6 chiều', weeks: [22,26,28,30,33,35,37,39], weeksText: '22,26,28,30,33,35,37,39', colIndex: 1, colCount: 2, isAlt: true },
  { id: '178811_T3', stt: 5, day: 'T3', shift: 'S', start: '10:15', end: '11:45', room: 'D9-101', classId: '178811', code: 'IT3070', name: 'Nguyên lý hệ điều hành', type: 'LT+BT', periodLabel: 'Tiết 5-6', weeks: [...ALL_WEEKS], weeksText: '22,25-31,33-40' },
  { id: '178811_T5', stt: 5, day: 'T5', shift: 'S', start: '10:15', end: '11:45', room: 'D9-301', classId: '178811', code: 'IT3070', name: 'Nguyên lý hệ điều hành', type: 'LT+BT', periodLabel: 'Tiết 5-6', weeks: [...ALL_WEEKS], weeksText: '22,25-31,33-40' },
  { id: '774738_T3', stt: 6, day: 'T3', shift: 'S', start: '06:45', end: '07:45', room: 'NTD', classId: '774738', code: 'PE2401', name: 'Bóng bàn 1', type: 'LT+BT', weeks: [...ALL_WEEKS], weeksText: '22,25-31,33-40' },
  { id: '774795_T3', stt: 7, day: 'T3', shift: 'S', start: '08:00', end: '09:00', room: 'NTD', classId: '774795', code: 'PE2501', name: 'Cầu lông 1', type: 'LT+BT', weeks: [...ALL_WEEKS], weeksText: '22,25-31,33-40' },
  { id: '774652_T3', stt: 8, day: 'T3', shift: 'C', start: '12:30', end: '15:00', room: 'B1-208', classId: '774652', code: 'IT3170', name: 'Thuật toán ứng dụng', type: 'TN', weeks: [29,31,34,36,38], weeksText: '29,31,34,36,38', colIndex: 1, colCount: 2, isAlt: true },
  { id: '178808_T4', stt: 9, day: 'T4', shift: 'S', start: '06:45', end: '08:15', room: 'D9-101', classId: '178808', code: 'IT3040', name: 'Kỹ thuật lập trình', type: 'LT+BT', periodLabel: 'Tiết 1-2', weeks: [...ALL_WEEKS], weeksText: '22,25-31,33-40' },
  { id: '178801_T4', stt: 10, day: 'T4', shift: 'S', start: '08:25', end: '10:05', room: 'D9-105', classId: '178801', code: 'IT3160', name: 'Nhập môn Trí tuệ nhân tạo', type: 'LT+BT', periodLabel: 'Tiết 3-4', weeks: [...ALL_WEEKS], weeksText: '22,25-31,33-40' },
  { id: '178821_T4', stt: 11, day: 'T4', shift: 'C', start: '14:10', end: '17:30', room: 'D9-402', classId: '178821', code: 'IT2022', name: 'Thống kê ứng dụng và quy hoạch thực nghiệm', type: 'LT+BT', periodLabel: 'Tiết 3-6 chiều', weeks: [...ALL_WEEKS], weeksText: '22,25-31,33-40' },
  { id: '178806_T4', stt: 12, day: 'T4', shift: 'S', start: '10:15', end: '11:45', room: 'D9-101', classId: '178806', code: 'IT3170', name: 'Thuật toán ứng dụng', type: 'LT+BT', periodLabel: 'Tiết 5-6', weeks: [...ALL_WEEKS], weeksText: '22,25-31,33-40' },
  { id: '178814_T5', stt: 13, day: 'T5', shift: 'S', start: '06:45', end: '09:10', room: 'D9-105', classId: '178814', code: 'IT3080', name: 'Mạng máy tính', type: 'LT+BT', periodLabel: 'Tiết 1-3', weeks: [...ALL_WEEKS], weeksText: '22,25-31,33-40' },
  { id: '180749_T5', stt: 14, day: 'T5', shift: 'C', start: '12:30', end: '14:55', room: 'D9-201', classId: '180749', code: 'SSH1121', name: 'Kinh tế chính trị Mác - Lênin', type: 'BT', periodLabel: 'Tiết 1-3 chiều', weeks: [25,27,29,31,34,36,38,40], weeksText: '25,27,29,31,34,36,38,40', colIndex: 0, colCount: 2, isAlt: true },
  { id: '180746_T5', stt: 15, day: 'T5', shift: 'C', start: '12:30', end: '14:55', room: 'D9-201', classId: '180746', code: 'SSH1121', name: 'Kinh tế chính trị Mác - Lênin', type: 'LT', periodLabel: 'Tiết 1-3 chiều', weeks: [22,26,28,30,33,35,37,39], weeksText: '22,26,28,30,33,35,37,39', colIndex: 1, colCount: 2, isAlt: true },
  { id: '774614_T5', stt: 17, day: 'T5', shift: 'C', start: '15:00', end: '17:30', room: 'B1-204', classId: '774614', code: 'IT3040', name: 'Kỹ thuật lập trình', type: 'TN', weeks: [30,33,35,37,39], weeksText: '30,33,35,37,39' }
];

const isTN = (type) => type === 'TN';
const makeNoteKey = (sessionId, week) => `${sessionId}__w${week}`;
const getSessionById = (id) => SESSIONS.find(s => s.id === id);

// =====================================================
// 2. INDEXEDDB OFFLINE-FIRST (NOTES + PHOTOS STORES)
// =====================================================
const DB_NAME = 'tkb_hust_sync_v2';
const STORE_NOTES = 'notes';
const STORE_PHOTOS = 'photos';
let idb = null;
let idbFallback = false;

const notesMap = new Map();  // key -> note record (includes deleted tombstones)
const photosMap = new Map(); // id  -> photo record (includes deleted tombstones)

function openIDB() {
  return new Promise((resolve) => {
    if (!('indexedDB' in window)) { idbFallback = true; resolve(null); return; }
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NOTES)) db.createObjectStore(STORE_NOTES, { keyPath: 'id' });
        if (!db.objectStoreNames.contains(STORE_PHOTOS)) db.createObjectStore(STORE_PHOTOS, { keyPath: 'id' });
      };
      req.onsuccess = (e) => { idb = e.target.result; resolve(idb); };
      req.onerror = () => { idbFallback = true; resolve(null); };
    } catch (_) { idbFallback = true; resolve(null); }
  });
}

function idbGetAll(storeName) {
  return new Promise((resolve) => {
    if (!idb || idbFallback) { resolve([]); return; }
    try {
      const tx = idb.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    } catch (_) { resolve([]); }
  });
}

function idbPut(storeName, record) {
  if (storeName === STORE_NOTES) notesMap.set(record.id, record);
  else photosMap.set(record.id, record);
  return new Promise((resolve) => {
    if (!idb || idbFallback) { resolve(); return; }
    try {
      const tx = idb.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch (_) { resolve(); }
  });
}

async function loadLocalData() {
  const [nList, pList] = await Promise.all([idbGetAll(STORE_NOTES), idbGetAll(STORE_PHOTOS)]);
  notesMap.clear();
  photosMap.clear();
  nList.forEach(n => notesMap.set(n.id, n));
  pList.forEach(p => photosMap.set(p.id, p));
}

function activeNotes() {
  return Array.from(notesMap.values()).filter(n => !n.deleted);
}

function getPendingCounts() {
  let n = 0, p = 0;
  for (const rec of notesMap.values()) if (rec.syncState === 'pending') n++;
  for (const rec of photosMap.values()) if (rec.syncState === 'pending') p++;
  return { notes: n, photos: p, total: n + p };
}

// =====================================================
// 3. FIREBASE DYNAMIC MODULE LOADER & SYNC ENGINE
// =====================================================
const LS_CUSTOM_FB = 'tkb_custom_firebase_config';
const LS_WIFI_ONLY = 'tkb_sync_wifi_only';
const LS_LAST_SYNC = 'tkb_last_sync_at';

const fb = {
  modApp: null,
  modAuth: null,
  modFs: null,
  app: null,
  auth: null,
  db: null,
  user: null,
  appId: 'default-app-id',
  configSource: 'none', // 'canvas' | 'custom' | 'none'
  unsubNotes: null,
  unsubPhotos: null,
  isSyncing: false,
  lastSyncAt: Number(localStorage.getItem(LS_LAST_SYNC) || 0),
  wifiOnly: localStorage.getItem(LS_WIFI_ONLY) === '1'
};

function detectFirebaseConfig() {
  if (typeof __firebase_config !== 'undefined' && __firebase_config) {
    try {
      const cfg = typeof __firebase_config === 'string' ? JSON.parse(__firebase_config) : __firebase_config;
      const appId = typeof __app_id !== 'undefined' && __app_id ? __app_id : 'tkb-app';
      return { config: cfg, appId, source: 'canvas' };
    } catch (_) {}
  }
  const raw = localStorage.getItem(LS_CUSTOM_FB);
  if (raw) {
    try {
      const cfg = JSON.parse(raw);
      if (cfg && cfg.apiKey && cfg.projectId) {
        return { config: cfg, appId: 'tkb-personal', source: 'custom' };
      }
    } catch (_) {}
  }
  return {
    config: {
      apiKey: 'AIzaSyDWLpI2GOWGn1X-q29G2aw-tazFL3qn7E8',
      authDomain: 'tkb-kduy.firebaseapp.com',
      projectId: 'tkb-kduy',
      storageBucket: 'tkb-kduy.firebasestorage.app',
      messagingSenderId: '279770384599',
      appId: '1:279770384599:web:8a2dc82f02c6ef91824892'
    },
    appId: 'tkb-app',
    source: 'default'
  };
}

function canUploadPhotosNow() {
  if (!navigator.onLine) return false;
  if (!fb.wifiOnly) return true;
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (!conn || !conn.type) return true; // Safari/iOS/desktop không trả về type -> vẫn đồng bộ khi có mạng
  return conn.type === 'wifi' || conn.type === 'ethernet';
}

async function initFirebase() {
  cleanupListeners();
  const detected = detectFirebaseConfig();
  fb.configSource = detected.source;
  fb.appId = detected.appId;
  document.getElementById('syncConfigSource').textContent =
    detected.source === 'canvas' ? 'Nguồn: Môi trường Canvas' :
    detected.source === 'custom' ? 'Nguồn: Firebase cá nhân' :
    detected.source === 'default' ? 'Nguồn: Cấu hình mặc định' : 'Nguồn: Chỉ lưu cục bộ';

  if (!detected.config) {
    fb.user = null;
    updateSyncUI();
    return;
  }

  try {
    if (!fb.modApp) {
      const [mApp, mAuth, mFs] = await Promise.all([
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js'),
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js')
      ]);
      fb.modApp = mApp;
      fb.modAuth = mAuth;
      fb.modFs = mFs;
    }

    const existingApps = fb.modApp.getApps();
    fb.app = existingApps.find(app =>
      app.options.apiKey === detected.config.apiKey &&
      app.options.projectId === detected.config.projectId
    ) || existingApps.find(app => app.name === detected.appId) ||
      fb.modApp.initializeApp(detected.config, detected.appId);

    fb.auth = fb.modAuth.getAuth(fb.app);
    fb.db = fb.modFs.getFirestore(fb.app);

    fb.modAuth.onAuthStateChanged(fb.auth, async (user) => {
      fb.user = user;
      updateAuthUI();
      if (user) {
        attachRealtimeListeners();
        await syncPendingUp();
      } else {
        cleanupListeners();
        updateSyncUI();
      }
    });

    // Auto sign-in if environment provides custom token
    if (detected.source === 'canvas' && typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
      if (!fb.auth.currentUser) {
        try { await fb.modAuth.signInWithCustomToken(fb.auth, __initial_auth_token); } catch (_) {}
      }
    }
  } catch (err) {
    console.warn('Firebase init skipped (offline/blocked):', err);
    updateSyncUI();
  }
}

function cleanupListeners() {
  if (fb.unsubNotes) { try { fb.unsubNotes(); } catch (_) {} fb.unsubNotes = null; }
  if (fb.unsubPhotos) { try { fb.unsubPhotos(); } catch (_) {} fb.unsubPhotos = null; }
}

function attachRealtimeListeners() {
  cleanupListeners();
  if (!fb.db || !fb.user || !fb.modFs) return;
  const { collection, onSnapshot } = fb.modFs;
  const uid = fb.user.uid;

  const notesCol = collection(fb.db, 'artifacts', fb.appId, 'users', uid, 'notes');
  const photosCol = collection(fb.db, 'artifacts', fb.appId, 'users', uid, 'photos');

  fb.unsubNotes = onSnapshot(notesCol, async (snap) => {
    let updatedCount = 0;
    let openNoteChanged = false;
    for (const ch of snap.docChanges()) {
      const remote = ch.doc.data();
      if (!remote || !remote.id) continue;
      const local = notesMap.get(remote.id);
      if (!local || (remote.updatedAt || 0) > (local.updatedAt || 0)) {
        await idbPut(STORE_NOTES, { ...remote, syncState: 'synced' });
        updatedCount++;
        if (state.editorSession && makeNoteKey(state.editorSession.id, state.editorWeek) === remote.id) {
          openNoteChanged = true;
        }
      }
    }
    if (updatedCount > 0) {
      markSyncedTimestamp();
      renderAll();
      if (openNoteChanged) {
        if (state.editorDirty) {
          document.getElementById('remoteUpdateBanner').classList.add('show');
        } else {
          loadEditorWeek(state.editorWeek);
          showToast('Đã cập nhật ghi chú đang mở từ máy khác', 'success');
        }
      } else {
        showToast(`Đã cập nhật ${updatedCount} ghi chú từ máy khác`, 'success');
      }
    }
    updateSyncUI();
  }, (err) => {
    console.warn('onSnapshot notes error:', err);
    updateSyncUI();
  });

  fb.unsubPhotos = onSnapshot(photosCol, async (snap) => {
    let changed = 0;
    for (const ch of snap.docChanges()) {
      const remote = ch.doc.data();
      if (!remote || !remote.id) continue;
      const local = photosMap.get(remote.id);
      if (!local || (remote.updatedAt || 0) > (local.updatedAt || 0)) {
        await idbPut(STORE_PHOTOS, { ...remote, syncState: 'synced' });
        changed++;
      }
    }
    if (changed > 0) {
      markSyncedTimestamp();
      if (state.editorSession && !state.editorDirty) {
        const cur = notesMap.get(makeNoteKey(state.editorSession.id, state.editorWeek));
        if (cur) {
          state.editorPhotoIds = [...(cur.photoIds || [])];
          renderEditorPhotos();
        }
      }
      renderAll();
    }
    updateSyncUI();
  }, (err) => {
    console.warn('onSnapshot photos error:', err);
  });
}

async function syncPendingUp() {
  if (!fb.db || !fb.user || !navigator.onLine || fb.isSyncing) {
    updateSyncUI();
    return;
  }
  const { doc, setDoc } = fb.modFs;
  const uid = fb.user.uid;
  const allowPhotos = canUploadPhotosNow();

  const pendingNotes = Array.from(notesMap.values()).filter(n => n.syncState === 'pending');
  const pendingPhotos = allowPhotos
    ? Array.from(photosMap.values()).filter(p => p.syncState === 'pending')
    : [];

  if (pendingNotes.length === 0 && pendingPhotos.length === 0) {
    updateSyncUI();
    return;
  }

  fb.isSyncing = true;
  updateSyncUI();

  try {
    for (const p of pendingPhotos) {
      const ref = doc(fb.db, 'artifacts', fb.appId, 'users', uid, 'photos', p.id);
      const payload = {
        id: p.id,
        noteKey: p.noteKey || '',
        dataUrl: p.dataUrl || '',
        mimeType: p.mimeType || 'image/jpeg',
        createdAt: p.createdAt || Date.now(),
        updatedAt: p.updatedAt || Date.now(),
        deleted: !!p.deleted
      };
      await setDoc(ref, payload);
      await idbPut(STORE_PHOTOS, { ...payload, syncState: 'synced' });
    }

    for (const n of pendingNotes) {
      const ref = doc(fb.db, 'artifacts', fb.appId, 'users', uid, 'notes', n.id);
      const payload = {
        id: n.id,
        sessionId: n.sessionId,
        classId: n.classId,
        code: n.code,
        name: n.name,
        type: n.type,
        day: n.day,
        start: n.start,
        end: n.end,
        room: n.room,
        week: n.week,
        session: n.session || '',
        chapter: n.chapter || '',
        content: n.content || '',
        warning: n.warning || '',
        photoIds: Array.isArray(n.photoIds) ? n.photoIds : [],
        updatedAt: n.updatedAt || Date.now(),
        deleted: !!n.deleted
      };
      await setDoc(ref, payload);
      await idbPut(STORE_NOTES, { ...payload, syncState: 'synced' });
    }

    markSyncedTimestamp();
  } catch (err) {
    console.warn('Sync push error:', err);
  } finally {
    fb.isSyncing = false;
    renderAll();
    updateSyncUI();
  }
}

function markSyncedTimestamp() {
  fb.lastSyncAt = Date.now();
  localStorage.setItem(LS_LAST_SYNC, String(fb.lastSyncAt));
}

function updateSyncUI() {
  const badge = document.getElementById('btnOpenSync');
  const label = document.getElementById('syncBadgeText');
  const statusText = document.getElementById('syncModalStatusText');
  const lastTimeText = document.getElementById('syncLastTimeText');

  const counts = getPendingCounts();
  const totalLocalNotes = activeNotes().length;
  const totalLocalPhotos = Array.from(photosMap.values()).filter(p => !p.deleted).length;

  document.getElementById('statNotes').textContent = String(totalLocalNotes);
  document.getElementById('statPhotos').textContent = String(totalLocalPhotos);
  document.getElementById('statPending').textContent = String(counts.total);

  lastTimeText.textContent = fb.lastSyncAt
    ? `Đồng bộ gần nhất: ${formatDateTime(fb.lastSyncAt)}`
    : 'Chưa đồng bộ lần nào';

  badge.classList.remove('synced', 'syncing', 'pending', 'offline');

  if (!fb.user) {
    badge.classList.add('offline');
    const msg = fb.configSource === 'none' ? 'Chỉ lưu trên máy' : 'Chưa đăng nhập';
    label.textContent = msg;
    statusText.textContent = msg;
  } else if (fb.isSyncing) {
    badge.classList.add('syncing');
    label.textContent = 'Đang đồng bộ...';
    statusText.textContent = 'Đang đồng bộ dữ liệu...';
  } else if (!navigator.onLine || counts.total > 0) {
    badge.classList.add('pending');
    const msg = `Chờ mạng (${counts.total} mục)`;
    label.textContent = msg;
    statusText.textContent = !navigator.onLine ? 'Đang mất mạng • Lưu cục bộ' : msg;
  } else {
    badge.classList.add('synced');
    label.textContent = 'Đã đồng bộ';
    statusText.textContent = 'Đã đồng bộ thời gian thực';
  }
}

function updateAuthUI() {
  const loggedOut = document.getElementById('authLoggedOut');
  const loggedIn = document.getElementById('authLoggedIn');
  if (fb.user) {
    loggedOut.classList.add('hidden');
    loggedIn.classList.remove('hidden');
    document.getElementById('authUserEmail').textContent = fb.user.email || fb.user.uid;
  } else {
    loggedOut.classList.remove('hidden');
    loggedIn.classList.add('hidden');
  }
  updateSyncUI();
}

// Auto-sync triggers
window.addEventListener('online', () => {
  syncPendingUp();
  updateSyncUI();
});
window.addEventListener('offline', () => updateSyncUI());
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') syncPendingUp();
});

// =====================================================
// 4. STATE, TOAST & UTILS
// =====================================================
const state = {
  view: window.innerWidth < 768 ? 'list' : 'grid',
  week: initialWeek,
  day: todayDayKey,
  editorSession: null,
  editorWeek: null,
  editorPhotoIds: [],
  editorDirty: false,
  pendingAction: null,
  lastEditedWeekBySession: {},
  lightboxIndex: 0,
  lbZoom: 1
};

function showToast(msg, variant = '') {
  const el = document.createElement('div');
  el.className = `toast ${variant}`;
  el.textContent = msg;
  document.getElementById('toastContainer').appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.2s';
    setTimeout(() => el.remove(), 220);
  }, 2500);
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function formatTime(ts) {
  return ts ? new Date(ts).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) : '';
}
function formatDateTime(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  return `${d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })} ${d.toLocaleDateString('vi-VN')}`;
}

// =====================================================
// 5. RENDER TIMETABLE (LIST + GRID)
// =====================================================
const btnViewList = document.getElementById('btnViewList');
const btnViewGrid = document.getElementById('btnViewGrid');
const listViewContainer = document.getElementById('listViewContainer');
const gridViewContainer = document.getElementById('gridViewContainer');

function applyView(mode) {
  state.view = mode;
  const isList = mode === 'list';
  listViewContainer.classList.toggle('hidden', !isList);
  gridViewContainer.classList.toggle('hidden', isList);
  btnViewList.classList.toggle('active', isList);
  btnViewGrid.classList.toggle('active', !isList);
}
btnViewList.addEventListener('click', () => applyView('list'));
btnViewGrid.addEventListener('click', () => applyView('grid'));

function weekHasNote(w) {
  for (const n of notesMap.values()) if (!n.deleted && n.week === w) return true;
  return false;
}
function weekHasPending(w) {
  for (const n of notesMap.values()) if (!n.deleted && n.week === w && n.syncState === 'pending') return true;
  return false;
}
function countNotesInWeek(w) {
  let c = 0;
  for (const n of notesMap.values()) if (!n.deleted && n.week === w) c++;
  return c;
}
function getSessionNoteStats(sessionId) {
  let count = 0, pending = false;
  for (const n of notesMap.values()) {
    if (!n.deleted && n.sessionId === sessionId) {
      count++;
      if (n.syncState === 'pending') pending = true;
    }
  }
  return { count, pending };
}

function renderWeekPills() {
  const wrap = document.getElementById('weekPills');
  wrap.innerHTML = '';
  ['all', ...SELECTABLE_WEEKS].forEach(w => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `week-pill ${state.week === w ? 'active' : ''}`;
    const has = w !== 'all' && weekHasNote(w);
    const pend = w !== 'all' && weekHasPending(w);
    btn.innerHTML = `${w === 'all' ? 'Tất cả' : `T${w}`}${has ? `<span class="note-dot ${pend ? 'pending' : ''}"></span>` : ''}`;
    btn.addEventListener('click', () => { state.week = w; renderAll(); });
    wrap.appendChild(btn);
  });
}

function getFilteredSessions() {
  return state.week === 'all' ? SESSIONS : SESSIONS.filter(s => s.weeks.includes(state.week));
}

function renderWeekDates() {
  const dateRange = document.getElementById('weekDateRange');
  const todayButton = document.getElementById('btnToday');
  const formattedToday = getDateForWeekDay(todayWeek, todayVN.dayOfWeek);
  todayButton.title = todayWeek < 22 || todayWeek > 40
    ? `Hôm nay: ${formattedToday.full} (ngoài tuần 22–40)`
    : `Hôm nay: ${formattedToday.full}`;
  dateRange.textContent = state.week === 'all'
    ? ''
    : `${getDateForWeekDay(state.week, 2).short} – ${getDateForWeekDay(state.week, 8).full}`;
  dateRange.title = state.week === 'all' ? '' : `Tuần ${state.week}`;
  document.querySelectorAll('.grid-header [data-day]').forEach(header => {
    const day = DAYS.indexOf(header.dataset.day) + 2;
    const dateLabel = header.querySelector('small');
    dateLabel.textContent = state.week === 'all' ? '' : getDateForWeekDay(state.week, day).short;
    header.classList.toggle('today', state.week === todayWeek && header.dataset.day === todayDayKey);
  });
}

document.getElementById('btnToday').addEventListener('click', () => {
  updateTodayContext();
  state.week = initialWeek;
  state.day = todayDayKey;
  renderAll();
});

function renderDayTabs(filtered) {
  const wrap = document.getElementById('dayTabs');
  wrap.innerHTML = '';
  const tabs = [{ key: 'all', label: 'Tất cả', count: filtered.length }];
  DAYS.forEach(d => tabs.push({ key: d, label: d, count: filtered.filter(s => s.day === d).length }));

  tabs.forEach(t => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const dayIndex = DAYS.indexOf(t.key);
    const dateLabel = state.week !== 'all' && dayIndex >= 0
      ? ` · ${getDateForWeekDay(state.week, dayIndex + 2).short}`
      : '';
    const isToday = state.week === todayWeek
      && (t.key === todayDayKey || (todayDayKey === 'all' && t.key === 'all'));
    btn.className = `day-tab ${state.day === t.key ? 'active' : ''} ${isToday ? 'today' : ''}`;
    btn.innerHTML = `<span>${t.label}${dateLabel}</span>${t.count > 0 ? `<span class="day-tab-count">${t.count}</span>` : '<span class="day-tab-dot"></span>'}`;
    btn.addEventListener('click', () => {
      state.day = t.key;
      renderDayTabs(filtered);
      renderListView(filtered);
    });
    wrap.appendChild(btn);
  });
}

function renderListView(filtered) {
  const wrap = document.getElementById('listViewContent');
  wrap.innerHTML = '';
  const days = state.day === 'all' ? DAYS : [state.day];
  let any = false;

  days.forEach(day => {
    const items = filtered.filter(s => s.day === day).sort((a, b) => toMin(a.start) - toMin(b.start));
    if (!items.length) return;
    any = true;

    const group = document.createElement('div');
    const isToday = state.week === todayWeek && day === todayDayKey;
    group.className = `list-group ${isToday ? 'today' : ''}`;
    const dayIndex = DAYS.indexOf(day);
    const dateLabel = state.week === 'all' ? '' : `<span class="list-group-date">${getDateForWeekDay(state.week, dayIndex + 2).short}</span>`;
    group.innerHTML = `<div class="list-group-header"><h2 class="list-group-title">${DAY_NAMES[day]}${dateLabel}</h2><span class="list-group-count">${items.length} lớp</span></div>`;
    const cards = document.createElement('div');
    cards.className = 'list-cards';

    items.forEach(s => {
      const cat = isTN(s.type) ? 'tn' : 'lt';
      let noteChip = `<span class="chip chip-note">Ghi chú</span>`;

      if (state.week !== 'all') {
        const note = notesMap.get(makeNoteKey(s.id, state.week));
        if (note && !note.deleted) {
          const pCount = (note.photoIds || []).filter(id => {
            const pr = photosMap.get(id);
            return pr && !pr.deleted;
          }).length;
          const isPend = note.syncState === 'pending';
          const parts = [];
          if (note.session) parts.push(note.session);
          if (pCount > 0) parts.push(`${pCount} ảnh`);
          noteChip = `<span class="chip ${isPend ? 'chip-note-pending' : 'chip-note-saved'}">${isPend ? '⏳' : '☁️'} ${parts.length ? escapeHtml(parts.join(' • ')) : 'Đã ghi chú'}</span>`;
        }
      } else {
        const st = getSessionNoteStats(s.id);
        if (st.count > 0) {
          noteChip = `<span class="chip ${st.pending ? 'chip-note-pending' : 'chip-note-saved'}">${st.pending ? '⏳' : '☁️'} ${st.count} tuần</span>`;
        }
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'list-card';
      btn.innerHTML = `
        <div class="list-card-bar ${cat}"></div>
        <div class="list-card-time">
          <span class="t-start">${s.start}</span>
          <span class="t-sep">đến</span>
          <span class="t-end">${s.end}</span>
          <span class="t-shift">${s.shift === 'S' ? 'Sáng' : 'Chiều'}</span>
        </div>
        <div class="list-card-body">
          <div class="list-card-top">
            <div class="list-card-name">${escapeHtml(s.name)}</div>
            <span class="type-badge ${cat}">${s.type}</span>
          </div>
          <div class="list-card-meta">
            <span>Phòng: <strong>${s.room}</strong></span>
            <span>Mã lớp: <strong>${s.classId}</strong></span>
            ${s.periodLabel ? `<span>${s.periodLabel}</span>` : ''}
          </div>
          <div class="list-card-foot">
            <div style="display:flex; flex-wrap:wrap; gap:5px;">
              <span class="chip">Tuần: ${s.weeksText}</span>
              ${state.week === 'all' && s.isAlt ? '<span class="chip chip-alt">Khác tuần</span>' : ''}
            </div>
            ${noteChip}
          </div>
        </div>
      `;
      btn.addEventListener('click', () => openNoteEditor(s));
      cards.appendChild(btn);
    });

    group.appendChild(cards);
    wrap.appendChild(group);
  });

  if (!any) {
    wrap.innerHTML = `<div class="empty-box">${state.day === 'all' ? `Không có lịch học trong tuần ${state.week}.` : `${DAY_NAMES[state.day]} không có lịch học.`}</div>`;
  }
}

function renderGrid(gridId, shiftKey, periods, filtered) {
  const grid = document.getElementById(gridId);
  const timeCol = grid.firstElementChild;
  timeCol.innerHTML = '';
  periods.forEach(p => {
    const d = document.createElement('div');
    d.className = 'time-tick';
    d.innerHTML = `<span class="p-name">${p.label}</span><span class="p-time">${p.time}</span>`;
    timeCol.appendChild(d);
  });
  while (grid.children.length > 1) grid.removeChild(grid.lastElementChild);

  const bounds = SESSION_BOUNDS[shiftKey];
  const total = bounds.endMin - bounds.startMin;

  DAYS.forEach(day => {
    const col = document.createElement('div');
    const isToday = state.week === todayWeek && day === todayDayKey;
    col.className = `day-col ${isToday ? 'today' : ''}`;
    for (let i = 0; i < 6; i++) {
      const line = document.createElement('div');
      line.className = 'day-line';
      line.style.top = `${(i / 6) * 100}%`;
      line.style.height = `${100 / 6}%`;
      col.appendChild(line);
    }

    filtered.filter(s => s.day === day && s.shift === shiftKey).forEach(s => {
      const sm = toMin(s.start), em = toMin(s.end);
      const topPct = Math.max(0, ((sm - bounds.startMin) / total) * 100);
      const heightPct = Math.max(11, ((em - sm) / total) * 100);
      const split = state.week === 'all' && s.colCount === 2;
      const cat = isTN(s.type) ? 'tn' : 'lt';
      const compact = split || (em - sm <= 65);

      let badges = '';
      if (state.week !== 'all') {
        const note = notesMap.get(makeNoteKey(s.id, state.week));
        if (note && !note.deleted) {
          const pCount = (note.photoIds || []).filter(id => {
            const pr = photosMap.get(id);
            return pr && !pr.deleted;
          }).length;
          const pend = note.syncState === 'pending';
          const parts = [];
          if (note.session) parts.push(`${pend ? '⏳' : '☁️'} ${escapeHtml(note.session)}`);
          else parts.push(pend ? '⏳ Chờ' : '☁️');
          if (pCount > 0) parts.push(`📷 ${pCount}`);
          badges = `<div class="cb-badges"><span class="cb-note-pill ${pend ? 'pending' : ''}">${parts.join(' • ')}</span></div>`;
        }
      } else {
        const st = getSessionNoteStats(s.id);
        if (st.count > 0) {
          badges = `<div class="cb-badges"><span class="cb-note-pill ${st.pending ? 'pending' : ''}">${st.pending ? '⏳' : '☁️'} ${st.count} tuần</span></div>`;
        }
      }

      const block = document.createElement('button');
      block.type = 'button';
      block.className = `class-block ${cat} ${compact ? 'compact' : ''}`;
      block.style.top = `calc(${topPct}% + 2px)`;
      block.style.height = `calc(${heightPct}% - 4px)`;
      block.style.left = `calc(${split ? s.colIndex * 50 : 0}% + 2px)`;
      block.style.width = `calc(${split ? 50 : 100}% - 4px)`;
      block.innerHTML = `
        <div class="cb-time">${s.start} - ${s.end} • ${s.room}</div>
        <div class="cb-title">${s.classId} • ${escapeHtml(s.name)} • ${s.type}</div>
        ${state.week === 'all' ? `<div class="cb-weeks">Tuần ${s.weeksText}</div>` : ''}
        ${badges}
      `;
      block.addEventListener('click', () => openNoteEditor(s));
      col.appendChild(block);
    });
    grid.appendChild(col);
  });
}

function renderAll() {
  updateTodayContext();
  const badge = document.getElementById('totalNotesBadge');
  const total = activeNotes().length;
  badge.textContent = String(total);
  badge.classList.toggle('hidden', total === 0);

  renderWeekPills();
  renderWeekDates();
  const filtered = getFilteredSessions();
  renderDayTabs(filtered);
  renderListView(filtered);
  renderGrid('morningGrid', 'S', MORNING_PERIODS, filtered);
  renderGrid('afternoonGrid', 'C', AFTERNOON_PERIODS, filtered);

  const status = document.getElementById('filterStatus');
  if (state.week === 'all') {
    status.textContent = 'Đang hiển thị: Tất cả các tuần';
  } else {
    const nc = countNotesInWeek(state.week);
    status.textContent = nc > 0 ? `Tuần ${state.week} • ${nc} ghi chú` : `Đang hiển thị: Tuần ${state.week}`;
  }
  updateSyncUI();
}

// =====================================================
// 6. NOTE EDITOR MODAL
// =====================================================
const noteModal = document.getElementById('noteModal');
const inputSessionTitle = document.getElementById('inputSessionTitle');
const inputChapter = document.getElementById('inputChapter');
const inputContent = document.getElementById('inputContent');
const inputAttention = document.getElementById('inputAttention');
const btnSuggestSession = document.getElementById('btnSuggestSession');
const editorWeekStrip = document.getElementById('editorWeekStrip');
const editorWeekMeta = document.getElementById('editorWeekMeta');
const btnPrevWeek = document.getElementById('btnPrevWeek');
const btnNextWeek = document.getElementById('btnNextWeek');
const saveStatus = document.getElementById('saveStatus');
const btnDeleteNote = document.getElementById('btnDeleteNote');
const deleteConfirmGroup = document.getElementById('deleteConfirmGroup');
const unsavedBanner = document.getElementById('unsavedBanner');
const remoteUpdateBanner = document.getElementById('remoteUpdateBanner');

function openNoteEditor(session, explicitWeek = null) {
  state.editorSession = session;
  if (explicitWeek && session.weeks.includes(explicitWeek)) state.editorWeek = explicitWeek;
  else if (state.week !== 'all' && session.weeks.includes(state.week)) state.editorWeek = state.week;
  else if (state.lastEditedWeekBySession[session.id] && session.weeks.includes(state.lastEditedWeekBySession[session.id])) {
    state.editorWeek = state.lastEditedWeekBySession[session.id];
  } else state.editorWeek = session.weeks[0];

  const cat = isTN(session.type) ? 'tn' : 'lt';
  document.getElementById('noteModalTitle').textContent = session.name;
  document.getElementById('noteModalMeta').innerHTML = `
    <span class="type-badge ${cat}" style="border-color:rgba(255,255,255,0.4);">${session.type}</span>
    <span>Mã lớp: <strong>${session.classId}</strong></span><span>•</span>
    <span>${DAY_NAMES[session.day]} (${session.start} - ${session.end})</span><span>•</span>
    <span>${session.room}</span>
  `;
  unsavedBanner.classList.remove('show');
  remoteUpdateBanner.classList.remove('show');
  loadEditorWeek(state.editorWeek);
  noteModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeNoteEditor(force = false) {
  if (!force && state.editorDirty) {
    showUnsavedBanner('Bạn có thay đổi chưa lưu trước khi đóng.', () => closeNoteEditor(true));
    return;
  }
  noteModal.classList.remove('open');
  document.body.style.overflow = '';
  state.editorSession = null;
  state.editorDirty = false;
  unsavedBanner.classList.remove('show');
  remoteUpdateBanner.classList.remove('show');
  resetDeleteConfirm();
}

function showUnsavedBanner(text, fn) {
  document.getElementById('unsavedBannerText').textContent = text;
  state.pendingAction = fn;
  unsavedBanner.classList.add('show');
}

document.getElementById('btnDiscardSwitch').addEventListener('click', () => {
  const fn = state.pendingAction;
  state.editorDirty = false;
  unsavedBanner.classList.remove('show');
  if (fn) fn();
});
document.getElementById('btnSaveAndSwitch').addEventListener('click', async () => {
  const fn = state.pendingAction;
  await saveCurrentNote();
  unsavedBanner.classList.remove('show');
  if (fn) fn();
});
document.getElementById('btnLoadRemoteUpdate').addEventListener('click', () => {
  remoteUpdateBanner.classList.remove('show');
  loadEditorWeek(state.editorWeek);
});

function attemptSwitchWeek(w) {
  if (w === state.editorWeek) return;
  if (state.editorDirty) showUnsavedBanner(`Lưu thay đổi Tuần ${state.editorWeek} trước khi chuyển sang Tuần ${w}?`, () => loadEditorWeek(w));
  else loadEditorWeek(w);
}

function loadEditorWeek(week) {
  const s = state.editorSession;
  state.editorWeek = week;
  state.editorDirty = false;
  remoteUpdateBanner.classList.remove('show');
  resetDeleteConfirm();

  const idx = s.weeks.indexOf(week);
  editorWeekMeta.textContent = `Tuần ${week} (Buổi ${idx + 1}/${s.weeks.length})`;
  btnSuggestSession.textContent = `Gợi ý: Buổi ${idx + 1}`;
  btnSuggestSession.dataset.suggest = `Buổi ${idx + 1}`;
  btnPrevWeek.disabled = idx <= 0;
  btnNextWeek.disabled = idx >= s.weeks.length - 1;

  editorWeekStrip.innerHTML = '';
  s.weeks.forEach(w => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const rec = notesMap.get(makeNoteKey(s.id, w));
    const has = rec && !rec.deleted;
    btn.className = `week-pill ${w === week ? 'active' : ''}`;
    btn.innerHTML = `T${w}${has ? `<span class="note-dot ${rec.syncState === 'pending' ? 'pending' : ''}"></span>` : ''}`;
    btn.addEventListener('click', () => attemptSwitchWeek(w));
    editorWeekStrip.appendChild(btn);
  });

  const existing = notesMap.get(makeNoteKey(s.id, week));
  if (existing && !existing.deleted) {
    inputSessionTitle.value = existing.session || '';
    inputChapter.value = existing.chapter || '';
    inputContent.value = existing.content || '';
    inputAttention.value = existing.warning || '';
    state.editorPhotoIds = (existing.photoIds || []).filter(id => {
      const p = photosMap.get(id);
      return p && !p.deleted;
    });
    btnDeleteNote.classList.remove('hidden');
    saveStatus.textContent = `${existing.syncState === 'pending' ? 'Chờ đồng bộ' : 'Đã đồng bộ'} • ${formatTime(existing.updatedAt)}`;
    saveStatus.className = `save-status ${existing.syncState === 'pending' ? 'dirty' : 'saved'}`;
  } else {
    inputSessionTitle.value = '';
    inputChapter.value = '';
    inputContent.value = '';
    inputAttention.value = '';
    state.editorPhotoIds = [];
    btnDeleteNote.classList.add('hidden');
    saveStatus.textContent = 'Chưa có ghi chú';
    saveStatus.className = 'save-status';
  }
  renderEditorPhotos();
}

function markDirty() {
  if (!state.editorSession) return;
  state.editorDirty = true;
  saveStatus.textContent = 'Chưa lưu thay đổi';
  saveStatus.className = 'save-status dirty';
}
[inputSessionTitle, inputChapter, inputContent, inputAttention].forEach(el => el.addEventListener('input', markDirty));
btnSuggestSession.addEventListener('click', () => {
  inputSessionTitle.value = btnSuggestSession.dataset.suggest || '';
  markDirty();
  inputSessionTitle.focus();
});
btnPrevWeek.addEventListener('click', () => {
  const idx = state.editorSession.weeks.indexOf(state.editorWeek);
  if (idx > 0) attemptSwitchWeek(state.editorSession.weeks[idx - 1]);
});
btnNextWeek.addEventListener('click', () => {
  const idx = state.editorSession.weeks.indexOf(state.editorWeek);
  if (idx < state.editorSession.weeks.length - 1) attemptSwitchWeek(state.editorSession.weeks[idx + 1]);
});

async function saveCurrentNote() {
  const s = state.editorSession;
  if (!s) return;
  const week = state.editorWeek;
  const id = makeNoteKey(s.id, week);
  const now = Date.now();

  const record = {
    id,
    sessionId: s.id,
    classId: s.classId,
    code: s.code,
    name: s.name,
    type: s.type,
    day: s.day,
    start: s.start,
    end: s.end,
    room: s.room,
    week,
    session: inputSessionTitle.value.trim(),
    chapter: inputChapter.value.trim(),
    content: inputContent.value.trim(),
    warning: inputAttention.value.trim(),
    photoIds: [...state.editorPhotoIds],
    updatedAt: now,
    deleted: false,
    syncState: 'pending'
  };

  await idbPut(STORE_NOTES, record);
  state.editorDirty = false;
  state.lastEditedWeekBySession[s.id] = week;
  btnDeleteNote.classList.remove('hidden');
  saveStatus.textContent = `Đã lưu cục bộ • ${formatTime(now)}`;
  saveStatus.className = 'save-status saved';
  renderAll();
  showToast(`Đã lưu ghi chú • ${s.classId} • Tuần ${week}`, 'success');
  await syncPendingUp();
}

document.getElementById('btnSaveNote').addEventListener('click', saveCurrentNote);
document.getElementById('btnCloseNoteModal').addEventListener('click', () => closeNoteEditor(false));
document.getElementById('btnCloseNoteFooter').addEventListener('click', () => closeNoteEditor(false));
noteModal.addEventListener('click', (e) => { if (e.target === noteModal) closeNoteEditor(false); });

function resetDeleteConfirm() {
  deleteConfirmGroup.classList.add('hidden');
  deleteConfirmGroup.style.display = 'none';
  if (state.editorSession) {
    const rec = notesMap.get(makeNoteKey(state.editorSession.id, state.editorWeek));
    if (rec && !rec.deleted) btnDeleteNote.classList.remove('hidden');
  }
}
btnDeleteNote.addEventListener('click', () => {
  btnDeleteNote.classList.add('hidden');
  deleteConfirmGroup.classList.remove('hidden');
  deleteConfirmGroup.style.display = 'inline-flex';
});
document.getElementById('btnCancelDelete').addEventListener('click', resetDeleteConfirm);
document.getElementById('btnConfirmDelete').addEventListener('click', async () => {
  const s = state.editorSession;
  const w = state.editorWeek;
  const id = makeNoteKey(s.id, w);
  const now = Date.now();
  const existing = notesMap.get(id);
  if (existing) {
    // Tombstone soft delete for photos
    for (const pid of (existing.photoIds || [])) {
      const pr = photosMap.get(pid);
      if (pr) await idbPut(STORE_PHOTOS, { ...pr, deleted: true, dataUrl: '', updatedAt: now, syncState: 'pending' });
    }
    await idbPut(STORE_NOTES, { ...existing, deleted: true, photoIds: [], updatedAt: now, syncState: 'pending' });
  }
  resetDeleteConfirm();
  loadEditorWeek(w);
  renderAll();
  showToast(`Đã xóa ghi chú • ${s.classId} • Tuần ${w}`);
  await syncPendingUp();
});

// =====================================================
// 7. ẢNH VỞ GHI (NÉN <= 680 KB CHO FIRESTORE)
// =====================================================
const inputCamera = document.getElementById('inputCamera');
const inputGallery = document.getElementById('inputGallery');
const photoDropzone = document.getElementById('photoDropzone');
const photoProcessing = document.getElementById('photoProcessing');
const photoGrid = document.getElementById('photoGrid');

document.getElementById('btnCamera').addEventListener('click', () => inputCamera.click());
document.getElementById('btnGallery').addEventListener('click', () => inputGallery.click());
inputCamera.addEventListener('change', (e) => { if (e.target.files?.length) handleImageFiles(e.target.files); e.target.value = ''; });
inputGallery.addEventListener('change', (e) => { if (e.target.files?.length) handleImageFiles(e.target.files); e.target.value = ''; });

photoDropzone.addEventListener('dragover', (e) => { e.preventDefault(); photoDropzone.classList.add('dragover'); });
photoDropzone.addEventListener('dragleave', () => photoDropzone.classList.remove('dragover'));
photoDropzone.addEventListener('drop', (e) => { e.preventDefault(); photoDropzone.classList.remove('dragover'); if (e.dataTransfer?.files?.length) handleImageFiles(e.dataTransfer.files); });

document.addEventListener('paste', (e) => {
  if (!noteModal.classList.contains('open')) return;
  const items = (e.clipboardData || {}).items || [];
  const files = [];
  for (const item of items) {
    if (item.type?.startsWith('image/')) {
      const f = item.getAsFile();
      if (f) files.push(f);
    }
  }
  if (files.length) { e.preventDefault(); handleImageFiles(files); }
});

function compressImageToSafeDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const MAX_DIM = 1280;
        let { width, height } = img;
        if (width > MAX_DIM || height > MAX_DIM) {
          const r = Math.min(MAX_DIM / width, MAX_DIM / height);
          width = Math.round(width * r);
          height = Math.round(height * r);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        let q = 0.72;
        let dataUrl = canvas.toDataURL('image/jpeg', q);
        const MAX_LEN = 680 * 1024; // ~680 KB base64 safe under 1 MiB Firestore limit
        while (dataUrl.length > MAX_LEN && q > 0.35) {
          q = +(q - 0.08).toFixed(2);
          dataUrl = canvas.toDataURL('image/jpeg', q);
        }
        resolve(dataUrl);
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function handleImageFiles(fileList) {
  if (!state.editorSession) return;
  const imgs = Array.from(fileList).filter(f => f.type?.startsWith('image/'));
  if (!imgs.length) { showToast('Vui lòng chọn tệp ảnh hợp lệ.', 'warn'); return; }

  photoProcessing.classList.add('show');
  const noteKey = makeNoteKey(state.editorSession.id, state.editorWeek);
  let added = 0;

  for (const f of imgs) {
    try {
      const dataUrl = await compressImageToSafeDataUrl(f);
      const now = Date.now();
      const pid = 'p_' + now + '_' + Math.random().toString(36).slice(2, 7);
      const photoRec = {
        id: pid,
        noteKey,
        dataUrl,
        mimeType: 'image/jpeg',
        createdAt: now,
        updatedAt: now,
        deleted: false,
        syncState: 'pending'
      };
      await idbPut(STORE_PHOTOS, photoRec);
      state.editorPhotoIds.push(pid);
      added++;
    } catch (_) {
      showToast('Không thể nén một ảnh.', 'warn');
    }
  }

  photoProcessing.classList.remove('show');
  if (added > 0) {
    renderEditorPhotos();
    markDirty();
    showToast(`Đã thêm ${added} ảnh vở ghi`);
  }
}

function renderEditorPhotos() {
  photoGrid.innerHTML = '';
  state.editorPhotoIds.forEach((pid, idx) => {
    const p = photosMap.get(pid);
    if (!p || p.deleted) return;
    const card = document.createElement('div');
    card.className = 'photo-thumb';
    card.innerHTML = `
      <img src="${p.dataUrl}" alt="Ảnh vở ghi ${idx + 1}" />
      <div class="photo-thumb-meta">
        <span>#${idx + 1} ${p.syncState === 'pending' ? '⏳' : '☁️'}</span>
        <span>${formatTime(p.createdAt)}</span>
      </div>
      <button type="button" class="photo-del-btn" aria-label="Xóa ảnh">×</button>
    `;
    card.querySelector('img').addEventListener('click', () => openLightbox(pid));
    card.querySelector('.photo-del-btn').addEventListener('click', async (e) => {
      e.stopPropagation();
      const currentIndex = state.editorPhotoIds.indexOf(pid);
      if (currentIndex < 0) return;
      state.editorPhotoIds.splice(currentIndex, 1);
      renderEditorPhotos();
      markDirty();
      try {
        await idbPut(STORE_PHOTOS, { ...p, deleted: true, dataUrl: '', updatedAt: Date.now(), syncState: 'pending' });
        syncPendingUp();
      } catch (err) {
        console.warn('Lưu trạng thái xóa ảnh thất bại:', err);
      }
    });
    photoGrid.appendChild(card);
  });
}

// =====================================================
// 8. LIGHTBOX
// =====================================================
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbTitle = document.getElementById('lbTitle');
const lbStage = lightbox.querySelector('.lightbox-stage');

function openLightbox(pid) {
  const idx = state.editorPhotoIds.indexOf(pid);
  if (idx < 0) return;
  state.lightboxIndex = idx;
  state.lbZoom = 1;
  updateLightbox();
  lightbox.style.pointerEvents = 'auto';
  document.body.style.overflow = 'hidden';
  lightbox.classList.add('open');
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.style.pointerEvents = 'none';
  document.body.style.overflow = '';
}
function updateLightbox() {
  const ids = state.editorPhotoIds;
  if (!ids.length) { closeLightbox(); return; }
  if (state.lightboxIndex < 0) state.lightboxIndex = ids.length - 1;
  if (state.lightboxIndex >= ids.length) state.lightboxIndex = 0;
  const p = photosMap.get(ids[state.lightboxIndex]);
  if (!p) { closeLightbox(); return; }
  lbImage.src = p.dataUrl;
  lbImage.style.transform = `scale(${state.lbZoom})`;
  lbTitle.textContent = `Ảnh ${state.lightboxIndex + 1}/${ids.length} • ${formatTime(p.createdAt)}`;
}

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox || e.target === lbStage) closeLightbox();
});

document.getElementById('lbZoomIn').addEventListener('click', () => { state.lbZoom = Math.min(3, +(state.lbZoom + 0.25).toFixed(2)); lbImage.style.transform = `scale(${state.lbZoom})`; });
document.getElementById('lbZoomOut').addEventListener('click', () => { state.lbZoom = Math.max(0.5, +(state.lbZoom - 0.25).toFixed(2)); lbImage.style.transform = `scale(${state.lbZoom})`; });
document.getElementById('lbZoomReset').addEventListener('click', () => { state.lbZoom = 1; lbImage.style.transform = `scale(1)`; });
document.getElementById('lbRotate').addEventListener('click', () => {
  const pid = state.editorPhotoIds[state.lightboxIndex];
  const p = photosMap.get(pid);
  if (!p) return;
  const img = new Image();
  img.onload = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = img.height;
    canvas.height = img.width;
    const ctx = canvas.getContext('2d');
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(Math.PI / 2);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
    const newUrl = canvas.toDataURL('image/jpeg', 0.72);
    try {
      const savePromise = idbPut(STORE_PHOTOS, { ...p, dataUrl: newUrl, updatedAt: Date.now(), syncState: 'pending' });
      lbImage.src = newUrl;
      renderEditorPhotos();
      markDirty();
      showToast('Đã xoay ảnh 90°');
      await savePromise;
      syncPendingUp();
    } catch (err) {
      console.warn('Lưu ảnh đã xoay thất bại:', err);
    }
  };
  img.src = p.dataUrl;
});
document.getElementById('lbDownload').addEventListener('click', () => {
  const p = photosMap.get(state.editorPhotoIds[state.lightboxIndex]);
  if (!p) return;
  const a = document.createElement('a');
  a.href = p.dataUrl;
  a.download = `vo-ghi-t${state.editorWeek}.jpg`;
  a.click();
});
document.getElementById('lbDelete').addEventListener('click', async () => {
  const pid = state.editorPhotoIds[state.lightboxIndex];
  const currentIndex = state.editorPhotoIds.indexOf(pid);
  const p = photosMap.get(pid);
  if (currentIndex < 0) return;
  state.editorPhotoIds.splice(currentIndex, 1);
  state.lightboxIndex = currentIndex;
  renderEditorPhotos();
  markDirty();
  updateLightbox();
  if (p) {
    try {
      await idbPut(STORE_PHOTOS, { ...p, deleted: true, dataUrl: '', updatedAt: Date.now(), syncState: 'pending' });
      syncPendingUp();
    } catch (err) {
      console.warn('Lưu trạng thái xóa ảnh thất bại:', err);
    }
  }
});
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => { state.lightboxIndex--; state.lbZoom = 1; updateLightbox(); });
document.getElementById('lbNext').addEventListener('click', () => { state.lightboxIndex++; state.lbZoom = 1; updateLightbox(); });

// =====================================================
// 9. SYNC MODAL EVENTS
// =====================================================
const syncModal = document.getElementById('syncModal');
const toggleWifiOnly = document.getElementById('toggleWifiOnly');
toggleWifiOnly.checked = fb.wifiOnly;
toggleWifiOnly.addEventListener('change', () => {
  fb.wifiOnly = toggleWifiOnly.checked;
  localStorage.setItem(LS_WIFI_ONLY, fb.wifiOnly ? '1' : '0');
  showToast(fb.wifiOnly ? 'Đã bật: chỉ tự đồng bộ ảnh khi có Wi-Fi' : 'Đã tắt giới hạn Wi-Fi cho ảnh');
  syncPendingUp();
});

document.getElementById('btnOpenSync').addEventListener('click', () => {
  updateSyncUI();
  syncModal.classList.add('open');
  document.body.style.overflow = 'hidden';
});
const closeSyncModal = () => { syncModal.classList.remove('open'); document.body.style.overflow = ''; };
document.getElementById('btnCloseSync').addEventListener('click', closeSyncModal);
document.getElementById('btnCloseSyncFooter').addEventListener('click', closeSyncModal);
syncModal.addEventListener('click', (e) => { if (e.target === syncModal) closeSyncModal(); });

document.getElementById('btnSyncNow').addEventListener('click', async () => {
  if (!fb.user) { showToast('Vui lòng đăng nhập trước khi đồng bộ.', 'warn'); return; }
  await syncPendingUp();
  showToast('Đã kiểm tra và đồng bộ xong', 'success');
});

document.getElementById('btnEmailLogin').addEventListener('click', async () => {
  if (!fb.auth || !fb.modAuth) { showToast('Chưa cấu hình Firebase.', 'warn'); return; }
  const email = document.getElementById('authEmail').value.trim();
  const pass = document.getElementById('authPassword').value;
  try {
    await fb.modAuth.signInWithEmailAndPassword(fb.auth, email, pass);
    showToast('Đăng nhập thành công!', 'success');
  } catch (e) { showToast('Lỗi đăng nhập: ' + (e.message || e.code), 'warn'); }
});

document.getElementById('btnEmailSignup').addEventListener('click', async () => {
  if (!fb.auth || !fb.modAuth) { showToast('Chưa cấu hình Firebase.', 'warn'); return; }
  const email = document.getElementById('authEmail').value.trim();
  const pass = document.getElementById('authPassword').value;
  try {
    await fb.modAuth.createUserWithEmailAndPassword(fb.auth, email, pass);
    showToast('Đã tạo tài khoản và đăng nhập!', 'success');
  } catch (e) { showToast('Lỗi tạo tài khoản: ' + (e.message || e.code), 'warn'); }
});

document.getElementById('btnGoogleLogin').addEventListener('click', async () => {
  if (!fb.auth || !fb.modAuth) { showToast('Chưa cấu hình Firebase.', 'warn'); return; }
  try {
    const provider = new fb.modAuth.GoogleAuthProvider();
    await fb.modAuth.signInWithPopup(fb.auth, provider);
    showToast('Đăng nhập Google thành công!', 'success');
  } catch (_) {
    showToast('Trình duyệt chặn popup Google, hãy dùng Email & Mật khẩu.', 'warn');
  }
});

document.getElementById('btnLogout').addEventListener('click', async () => {
  if (fb.auth && fb.modAuth) {
    await fb.modAuth.signOut(fb.auth);
    showToast('Đã đăng xuất');
  }
});

document.getElementById('btnSaveFirebaseConfig').addEventListener('click', async () => {
  const raw = document.getElementById('inputCustomFirebaseConfig').value.trim();
  try {
    const cfg = JSON.parse(raw);
    if (!cfg.apiKey || !cfg.projectId) throw new Error('Thiếu apiKey/projectId');
    localStorage.setItem(LS_CUSTOM_FB, JSON.stringify(cfg));
    showToast('Đã lưu cấu hình Firebase, đang kết nối...', 'success');
    await initFirebase();
  } catch (_) {
    showToast('JSON firebaseConfig không hợp lệ.', 'warn');
  }
});

document.getElementById('btnClearFirebaseConfig').addEventListener('click', async () => {
  localStorage.removeItem(LS_CUSTOM_FB);
  document.getElementById('inputCustomFirebaseConfig').value = '';
  showToast('Đã xóa cấu hình Firebase cá nhân');
  await initFirebase();
});

// =====================================================
// 10. NOTEBOOK & JSON BACKUP
// =====================================================
const notebookModal = document.getElementById('notebookModal');
const nbSearch = document.getElementById('nbSearch');
const nbCourseFilter = document.getElementById('nbCourseFilter');

function populateCourseFilter() {
  const seen = new Map();
  SESSIONS.forEach(s => { if (!seen.has(s.code)) seen.set(s.code, s.name); });
  nbCourseFilter.innerHTML = '<option value="all">Tất cả môn</option>';
  for (const [code, name] of seen.entries()) {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = `${code} - ${name}`;
    nbCourseFilter.appendChild(opt);
  }
}

function renderNotebookList() {
  const q = nbSearch.value.trim().toLowerCase();
  const code = nbCourseFilter.value;
  let arr = activeNotes();
  if (code !== 'all') arr = arr.filter(n => n.code === code);
  if (q) {
    arr = arr.filter(n => `${n.name} ${n.code} ${n.classId} tuần ${n.week} t${n.week} ${n.session} ${n.chapter} ${n.content} ${n.warning}`.toLowerCase().includes(q));
  }
  arr.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  document.getElementById('nbCountText').textContent = `${arr.length} ghi chú`;

  const listEl = document.getElementById('nbList');
  listEl.innerHTML = '';
  if (!arr.length) { listEl.innerHTML = `<div class="empty-box">Chưa có ghi chú phù hợp.</div>`; return; }

  arr.forEach(n => {
    const cat = isTN(n.type) ? 'tn' : 'lt';
    const thumbs = (n.photoIds || []).map(pid => photosMap.get(pid)).filter(p => p && !p.deleted).slice(0, 5)
      .map(p => `<img src="${p.dataUrl}" alt="Ảnh" />`).join('');
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'nb-card';
    card.innerHTML = `
      <div class="nb-card-head">
        <div class="nb-card-title">${escapeHtml(n.name)} <span style="font-weight:500;color:#64748b;">(${n.classId})</span></div>
        <div style="display:flex;gap:6px;align-items:center;">
          <span class="chip">Tuần ${n.week} • ${n.day}</span>
          <span class="type-badge ${cat}">${n.type}</span>
        </div>
      </div>
      <div style="font-size:12px;color:#334155;">${n.session ? `<strong>${escapeHtml(n.session)}</strong>` : ''} ${n.chapter ? `• ${escapeHtml(n.chapter)}` : ''}</div>
      ${n.content ? `<p class="nb-snippet">${escapeHtml(n.content)}</p>` : ''}
      ${n.warning ? `<p class="nb-att"><strong>Chú ý:</strong> ${escapeHtml(n.warning)}</p>` : ''}
      ${thumbs ? `<div class="nb-thumbs">${thumbs}</div>` : ''}
    `;
    card.addEventListener('click', () => {
      const s = getSessionById(n.sessionId);
      if (!s) return;
      closeNotebookModal();
      openNoteEditor(s, n.week);
    });
    listEl.appendChild(card);
  });
}

function openNotebookModal() { renderNotebookList(); notebookModal.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeNotebookModal() { notebookModal.classList.remove('open'); document.body.style.overflow = ''; }
document.getElementById('btnOpenNotebook').addEventListener('click', openNotebookModal);
document.getElementById('btnCloseNotebook').addEventListener('click', closeNotebookModal);
document.getElementById('btnCloseNotebookFooter').addEventListener('click', closeNotebookModal);
notebookModal.addEventListener('click', (e) => { if (e.target === notebookModal) closeNotebookModal(); });
nbSearch.addEventListener('input', renderNotebookList);
nbCourseFilter.addEventListener('change', renderNotebookList);

function exportBackupJson() {
  const data = {
    version: 2,
    exportedAt: new Date().toISOString(),
    notes: Array.from(notesMap.values()),
    photos: Array.from(photosMap.values())
  };
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `tkb-ghi-chu-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Đã xuất tệp sao lưu .json', 'success');
}

const inputImportJson = document.getElementById('inputImportJson');
inputImportJson.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  e.target.value = '';
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    let count = 0;
    for (const p of (parsed.photos || [])) {
      if (p && p.id) await idbPut(STORE_PHOTOS, { ...p, syncState: 'pending' });
    }
    for (const n of (parsed.notes || [])) {
      if (n && n.id) { await idbPut(STORE_NOTES, { ...n, syncState: 'pending' }); count++; }
    }
    renderAll();
    renderNotebookList();
    syncPendingUp();
    showToast(`Đã nhập ${count} ghi chú`, 'success');
  } catch (_) {
    showToast('Tệp sao lưu JSON không hợp lệ.', 'warn');
  }
});

document.getElementById('btnExportJson').addEventListener('click', exportBackupJson);
document.getElementById('btnExportJsonSync').addEventListener('click', exportBackupJson);
document.getElementById('btnImportJson').addEventListener('click', () => inputImportJson.click());
document.getElementById('btnImportJsonSync').addEventListener('click', () => inputImportJson.click());

// =====================================================
// 11. INFO MODAL & KEYBOARD SHORTCUTS
// =====================================================
const infoModal = document.getElementById('infoModal');
function populateInfoModal() {
  const tbody = document.getElementById('infoTableBody');
  const cards = document.getElementById('infoCardsBody');
  tbody.innerHTML = ''; cards.innerHTML = '';
  [...SESSIONS].sort((a, b) => a.stt - b.stt || a.day.localeCompare(b.day)).forEach(s => {
    const cat = isTN(s.type) ? 'tn' : 'lt';
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${s.stt}</td>
      <td><strong>${s.day} (${s.shift})</strong></td>
      <td style="white-space:nowrap;">${s.periodLabel ? `${s.periodLabel}<br>` : ''}${s.start} - ${s.end}</td>
      <td>${s.weeksText}</td>
      <td><strong>${s.room}</strong></td>
      <td>${s.classId}</td>
      <td>${s.code}</td>
      <td><strong>${escapeHtml(s.name)}</strong></td>
      <td><span class="type-badge ${cat}">${s.type}</span></td>
      <td><span class="chip chip-note-saved">Đã đăng ký</span></td>
    `;
    tbody.appendChild(tr);

    const c = document.createElement('div');
    c.className = 'info-card';
    c.innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
        <strong>#${s.stt} ${escapeHtml(s.name)}</strong>
        <span class="type-badge ${cat}">${s.type}</span>
      </div>
      <div style="color:#475569;">${s.day} (${s.shift}) • ${s.start} - ${s.end} • Phòng <strong>${s.room}</strong></div>
      <div style="color:#64748b;">Mã lớp: ${s.classId} • Mã HP: ${s.code} • Tuần: ${s.weeksText}</div>
    `;
    cards.appendChild(c);
  });
}

document.getElementById('btnOpenInfo').addEventListener('click', () => { infoModal.classList.add('open'); document.body.style.overflow = 'hidden'; });
const closeInfoModal = () => { infoModal.classList.remove('open'); document.body.style.overflow = ''; };
document.getElementById('btnCloseInfo').addEventListener('click', closeInfoModal);
document.getElementById('btnCloseInfoFooter').addEventListener('click', closeInfoModal);
infoModal.addEventListener('click', (e) => { if (e.target === infoModal) closeInfoModal(); });

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's' && noteModal.classList.contains('open')) {
    e.preventDefault(); saveCurrentNote();
  } else if (e.key === 'Escape') {
    if (lightbox.classList.contains('open')) closeLightbox();
    else if (noteModal.classList.contains('open')) closeNoteEditor(false);
    else if (syncModal.classList.contains('open')) closeSyncModal();
    else if (notebookModal.classList.contains('open')) closeNotebookModal();
    else if (infoModal.classList.contains('open')) closeInfoModal();
  }
});

// =====================================================
// 12. KHỞI ĐỘNG ỨNG DỤNG
// =====================================================
async function boot() {
  applyView(state.view);
  populateCourseFilter();
  populateInfoModal();
  const savedCustom = localStorage.getItem(LS_CUSTOM_FB);
  if (savedCustom) document.getElementById('inputCustomFirebaseConfig').value = savedCustom;
  await openIDB();
  await loadLocalData();
  renderAll();
  await initFirebase();
}

boot();
  
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.warn('Đăng ký Service Worker thất bại:', err);
    });
  });
}