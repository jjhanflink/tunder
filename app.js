'use strict';

const DEFAULT_CLIENT_ID = 'c0fb6ebf89914914b29ef805ac0c5989';
const SCOPES = [
  'playlist-read-private',
  'playlist-read-collaborative',
  'playlist-modify-private',
  'playlist-modify-public',
  'user-library-read',
  'streaming',
  'user-read-email',
  'user-read-private',
  'user-read-playback-state',
  'user-modify-playback-state'
].join(' ');

function makeArt(bg1, bg2, label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="26">${label}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

const DEMO_TRACKS = [
  { id: 'd1', uri: 'spotify:track:demo1', title: 'Where You Are', artist: 'John Summit, Hayla', album: 'Comfort in Chaos', year: '2024', added: '2026-09-14', durationMs: 28000, freq: 261.63, art: makeArt('#0ea5e9', '#1e1b4b', 'SUMMIT'), url: 'https://open.spotify.com', artistUrl: 'https://open.spotify.com', albumUrl: 'https://open.spotify.com', genre: 'house' },
  { id: 'd2', uri: 'spotify:track:demo2', title: 'Lucid Dreams', artist: 'Juice WRLD', album: 'Goodbye & Good Riddance', year: '2018', added: '2026-08-02', durationMs: 26000, freq: 293.66, art: makeArt('#7c3aed', '#0f172a', '999'), url: 'https://open.spotify.com', artistUrl: 'https://open.spotify.com', albumUrl: 'https://open.spotify.com', genre: 'hip-hop' },
  { id: 'd3', uri: 'spotify:track:demo3', title: 'Una Velita', artist: 'Omar Courtz', album: 'Primera Musa', year: '2024', added: '2026-11-19', durationMs: 25000, freq: 329.63, art: makeArt('#ec4899', '#1f2937', 'MUSA'), url: 'https://open.spotify.com', artistUrl: 'https://open.spotify.com', albumUrl: 'https://open.spotify.com', genre: 'latin' },
  { id: 'd4', uri: 'spotify:track:demo4', title: 'Essence', artist: 'Wizkid, Tems', album: 'Made in Lagos', year: '2020', added: '2026-07-21', durationMs: 27000, freq: 349.23, art: makeArt('#f59e0b', '#14532d', 'LAGOS'), url: 'https://open.spotify.com', artistUrl: 'https://open.spotify.com', albumUrl: 'https://open.spotify.com', genre: 'afrobeats' },
  { id: 'd5', uri: 'spotify:track:demo5', title: 'Shiver', artist: 'John Summit, HAYLA', album: 'Shiver (Single)', year: '2024', added: '2026-10-05', durationMs: 24000, freq: 392.00, art: makeArt('#0284c7', '#090d16', 'SHIVER'), url: 'https://open.spotify.com', artistUrl: 'https://open.spotify.com', albumUrl: 'https://open.spotify.com', genre: 'house' },
  { id: 'd6', uri: 'spotify:track:demo6', title: 'Snooze', artist: 'SZA', album: 'SOS', year: '2022', added: '2026-06-11', durationMs: 29000, freq: 440.00, art: makeArt('#1d4ed8', '#020617', 'SOS'), url: 'https://open.spotify.com', artistUrl: 'https://open.spotify.com', albumUrl: 'https://open.spotify.com', genre: 'r&b' }
];

const DEMO_SHAZAM = [
  { id: 's1', uri: 'spotify:track:shazam1', title: 'Go Back', artist: 'John Summit, Sub Focus', album: 'Comfort in Chaos', year: '2024', added: '2026-12-10', durationMs: 25000, freq: 311.13, art: makeArt('#10b981', '#064e3b', 'SHAZAM 1'), url: 'https://open.spotify.com', artistUrl: 'https://open.spotify.com', albumUrl: 'https://open.spotify.com', genre: 'house' },
  { id: 's2', uri: 'spotify:track:shazam2', title: 'Armed & Dangerous', artist: 'Juice WRLD', album: 'Armed & Dangerous', year: '2018', added: '2026-12-09', durationMs: 24000, freq: 369.99, art: makeArt('#ef4444', '#450a0a', 'SHAZAM 2'), url: 'https://open.spotify.com', artistUrl: 'https://open.spotify.com', albumUrl: 'https://open.spotify.com', genre: 'hip-hop' }
];

const INITIAL_LIVE_FOLDERS = [
  { id: 'lf_locations', mode: 'live', name: 'Locations (All)', defaultNames: ['Florida', 'Carnival', 'Beach', 'Oak Island', 'Topsail Island', 'Kiawah Island', 'Piedmont Triad'] },
  { id: 'lf_loc_florida', mode: 'live', name: 'Locations > Florida', defaultNames: ['Florida', 'Carnival'] },
  { id: 'lf_loc_beach', mode: 'live', name: 'Locations > Beach', defaultNames: ['Beach', 'Oak Island', 'Topsail Island', 'Kiawah Island'] },
  { id: 'lf_loc_downtown', mode: 'live', name: 'Locations > Downtown', defaultNames: ['Piedmont Triad'] },
  { id: 'lf_cultura', mode: 'live', name: 'Cultura', defaultNames: ['Actual Good Songs', 'Vibe', 'Ball Knowledge Encyclopedia', 'Epic', 'MegaReggaetron', 'Ferda Tailgate', 'Munchie Music', 'Instagram', 'Rock Star Sh*t', 'Car', 'Bass Boosted'] },
  { id: 'lf_artists', mode: 'live', name: 'Artists', defaultNames: ['Juice 999', 'Polo WRLD', 'Planeta Mio', 'AND WUN', 'The Swift Saver', 'The Night Show: Official Setlist', 'EASTer en Miami', 'Upfall ONG', 'Feid Fiend', 'Consolation Funny Money', 'Myke "Twin" Towers', 'Higher than Standards', 'Club Global', 'Slaughter Gang Initiation Soundtrack', 'Lil Rappers', 'Trust Issues', 'Whole Lotta Music', 'Demboyz', "Chef's Make Out Session", 'Simpler Times', 'Let There be Rap', 'BITCHES LUV ME', 'To Pimp Like Me', 'Juice WRLD - Unreleased & Leaks (2026 Collective)', '360º', 'Postworthy', 'Gone Boating', 'Ski Season', 'Ayo and Teo- Sing and Dance', 'Marco Polo', 'YBN Sh*t', 'Unreleased Juice'] },
  {
    id: 'lf_ncsu',
    mode: 'live',
    name: 'NCSU (All)',
    defaultNames: [
      'NC State Pregame',
      'Freshman Year', 'Freshman Year Semester 1', 'Freshman Year Semester 2', 'Freshman Year Winter Break',
      'Sophomore Year', 'Sophomore Year Semester 1', 'Sophomore Year Semester 2', 'Sophomore Year Winter Break',
      'Junior Year', 'Junior Year Semester 1', 'Junior Year Semester 2', 'Junior Year Winter Break',
      'Senior Year', 'Senior Year Semester 1', 'Senior Year Winter Break',
      'BONUS: 2024 Summer', 'BONUS: 2025 Summer', 'BONUS: 2026 Summer', 'NCSU',
      'Time Travel Destination: 2016', 'White Liar', 'brent-o-ween playlist',
      'Chapter Retreat 2025 ⛰️', 'Brent Mansion Background Noise', 'New Brent Playlist'
    ]
  },
  {
    id: 'lf_ncsu_undergrad',
    mode: 'live',
    name: 'NCSU > Undergraduate (All)',
    defaultNames: [
      'Freshman Year', 'Freshman Year Semester 1', 'Freshman Year Semester 2', 'Freshman Year Winter Break',
      'Sophomore Year', 'Sophomore Year Semester 1', 'Sophomore Year Semester 2', 'Sophomore Year Winter Break',
      'Junior Year', 'Junior Year Semester 1', 'Junior Year Semester 2', 'Junior Year Winter Break',
      'Senior Year', 'Senior Year Semester 1', 'Senior Year Winter Break',
      'BONUS: 2024 Summer', 'BONUS: 2025 Summer', 'BONUS: 2026 Summer', 'NCSU'
    ]
  },
  { id: 'lf_ncsu_freshman', mode: 'live', name: 'NCSU > Undergraduate > Freshman Year', defaultNames: ['Freshman Year', 'Freshman Year Semester 1', 'Freshman Year Semester 2', 'Freshman Year Winter Break'] },
  { id: 'lf_ncsu_sophomore', mode: 'live', name: 'NCSU > Undergraduate > Sophomore Year', defaultNames: ['Sophomore Year', 'Sophomore Year Semester 1', 'Sophomore Year Semester 2', 'Sophomore Year Winter Break'] },
  { id: 'lf_ncsu_junior', mode: 'live', name: 'NCSU > Undergraduate > Junior Year', defaultNames: ['Junior Year', 'Junior Year Semester 1', 'Junior Year Semester 2', 'Junior Year Winter Break'] },
  { id: 'lf_ncsu_senior', mode: 'live', name: 'NCSU > Undergraduate > Senior Year', defaultNames: ['Senior Year', 'Senior Year Semester 1', 'Senior Year Winter Break'] },
  { id: 'lf_ncsu_brent', mode: 'live', name: 'NCSU > Brent Mansion', defaultNames: ['Time Travel Destination: 2016', 'White Liar', 'brent-o-ween playlist', 'Chapter Retreat 2025 ⛰️', 'Brent Mansion Background Noise', 'New Brent Playlist'] },
  { id: 'lf_dj', mode: 'live', name: 'DJ (All)', defaultNames: ['Feid Set', 'Brent Halloween Playlist', 'Boy Band Beats', 'Set 2', 'Playa Brent Playlist', 'Música Pa La Playa', 'DJ Red Dot: Best (Trick)Shots', 'Set 9', 'Set 8', 'Set 7', 'Set 6', 'OJA', 'Set 5', 'Set 4', 'Set 3', 'Set 1', 'Freshman Se(T)mester 2', 'Sophomore Se(T)mester 1', 'Junior Se(T)mester 2', 'Junior Se(T)mester 1', 'Summer Se(T)ssion 2', 'Sophomore Se(T)mester 2', 'Summer Se(T)ssion 1', 'Freshman Se(T)mester 1', 'Gig #2: B(OO)rent', 'Gig #1: Playa Brent', 'DJ Mixed', 'Set Stoppers', 'Set Starters', 'Spotify Sorted', 'Rap/HipHop', 'AfroBeats', 'DJ Singles', 'MusiCasa', 'Perreadditions'] },
  { id: 'lf_dj_sets', mode: 'live', name: 'DJ > Sets', defaultNames: ['Feid Set', 'Brent Halloween Playlist', 'Boy Band Beats', 'Set 2', 'Playa Brent Playlist', 'Música Pa La Playa', 'DJ Red Dot: Best (Trick)Shots', 'Set 9', 'Set 8', 'Set 7', 'Set 6', 'OJA', 'Set 5', 'Set 4', 'Set 3', 'Set 1'] },
  { id: 'lf_dj_ncsu_sets', mode: 'live', name: 'DJ > NC State Sets', defaultNames: ['Freshman Se(T)mester 2', 'Sophomore Se(T)mester 1', 'Junior Se(T)mester 2', 'Junior Se(T)mester 1', 'Summer Se(T)ssion 2', 'Sophomore Se(T)mester 2', 'Summer Se(T)ssion 1', 'Freshman Se(T)mester 1'] },
  { id: 'lf_dj_gig_sets', mode: 'live', name: 'DJ > Gig Sets', defaultNames: ['Gig #2: B(OO)rent', 'Gig #1: Playa Brent'] },
  { id: 'lf_dj_set_tools', mode: 'live', name: 'DJ > Set Tools (All)', defaultNames: ['DJ Mixed', 'Set Stoppers', 'Set Starters', 'Spotify Sorted', 'Rap/HipHop', 'AfroBeats', 'DJ Singles', 'MusiCasa', 'Perreadditions'] },
  { id: 'lf_dj_singles', mode: 'live', name: 'DJ > Set Tools > DJ Singles', defaultNames: ['Rap/HipHop', 'AfroBeats', 'DJ Singles', 'MusiCasa', 'Perreadditions'] },
  { id: 'lf_times', mode: 'live', name: 'Times (All)', defaultNames: ['Childhood', 'Crunktion', 'Relajo Reunión', 'Rager Rally', "I'm Just a Chill House Party", 'Party Time', 'Nightlife', 'Your Top Songs 2021', 'Christmas', 'Tennis', 'Your Top Songs 2020', 'Wrestling', 'Quarantine', 'Baseball', 'Camping', 'Summer', 'Graduation'] },
  { id: 'lf_times_party', mode: 'live', name: 'Times > Party Times', defaultNames: ['Crunktion', 'Relajo Reunión', 'Rager Rally', "I'm Just a Chill House Party", 'Party Time'] },
  { id: 'lf_archives', mode: 'live', name: 'ARCHIVES- OUT OF COMMISSION (All)', defaultNames: ['The Boys', 'SHPE GALA 2026', 'ALR SPANISH BANGERS', 'Diles', 'HESS 237 Playlist', 'Numbers', 'My Wrapped Rewind', 'Your Top Songs 2025', 'Your Top Songs 2024', 'Willis Orr', 'Musical Enlightenment'] },
  { id: 'lf_archives_collab', mode: 'live', name: 'ARCHIVES > Collaborative Efforts', defaultNames: ['The Boys', 'SHPE GALA 2026', 'ALR SPANISH BANGERS', 'Diles', 'HESS 237 Playlist'] }
];

const state = {
  mode: 'demo',
  workflow: 'sort',         // 'sort' | 'review'
  activeWorkflow: 'sort',   // workflow of currently running session
  activeSourceId: '',
  clientId: '',
  token: null,
  user: null,
  sdkPlayer: null,
  deviceId: null,
  sdkReady: false,

  demoPlaylists: [
    { id: 'demo_mega', name: 'Ya Boiii Wit Dat Variety', total: 6, url: 'https://open.spotify.com', tracks: [...DEMO_TRACKS] },
    { id: 'demo_shazam', name: 'My Shazam Tracks', total: 2, url: 'https://open.spotify.com', tracks: [...DEMO_SHAZAM] },
    { id: 'demo_bball', name: 'Basketball', total: 1, url: 'https://open.spotify.com', tracks: [DEMO_TRACKS[1]] },
    { id: 'demo_gym', name: 'Gym Rotation', total: 0, url: 'https://open.spotify.com', tracks: [] },
    { id: 'demo_pregame', name: 'Pre-Game Mix', total: 0, url: 'https://open.spotify.com', tracks: [] }
  ],
  livePlaylists: [],
  selectedTargetIds: new Set(['demo_bball']),
  readOrder: 'top',

  folders: {},
  activeFolderEditId: null,

  startTrackIndex: 0,
  startTrackSummary: '#1 — Beginning of queue',
  trackCache: {},
  pickerTracks: [],

  sessions: {},
  activeSessionKey: null,
  baseQueue: [],
  queue: [],
  currentIndex: 0,
  triageOrder: 'top',
  stepDir: 1,
  decidedUris: new Set(),
  unsureTracks: [],
  history: [],
  targetTrackUris: new Set(),
  sourceMeta: { name: '', url: '' },
  reviewingUnsureOnly: false,

  isPlaying: false,
  positionMs: 0,
  durationMs: 30000,
  volume: 0.8,
  muted: false,
  audioCtx: null,
  oscNode: null,
  gainNode: null,
  ticker: null,
  playSeq: 0,
  playDebounceTimer: null,
  cardAdvanceTimer: null,

  tutSlide: 0,
  pendingDupTrack: null
};

const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2800);
}

function formatTime(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}

function getRedirectUri() {
  return window.location.origin + window.location.pathname;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

/* ---------- Workflow Switcher (Sort vs Playlist Review) ---------- */
function setWorkflow(wf) {
  state.workflow = wf;
  const isReview = wf === 'review';

  $('tabSortBtn').classList.toggle('active', !isReview);
  $('tabReviewBtn').classList.toggle('active', isReview);

  $('sourceSectionTitle').textContent = isReview ? 'Choose Playlist to Review' : '1. Choose Source';
  $('reviewIntroText').classList.toggle('hidden', !isReview);
  $('sourceTypeFieldWrap').classList.toggle('hidden', isReview);
  $('sourcePlaylistLabel').textContent = isReview ? 'Playlist to Audit' : 'Source Playlist';
  $('reviewStartWrap').classList.toggle('hidden', !isReview);
  $('destinationCard').classList.toggle('hidden', isReview);
  $('sessionsPanelTitle').textContent = isReview ? 'Saved Reviews & Unsure Piles' : 'Saved Sessions & Unsure Piles';

  if (isReview) {
    $('sourceTypeSelect').value = 'playlist';
    $('sourcePlaylistWrap').classList.remove('hidden');
    $('sourceGenreWrap').classList.add('hidden');
    $('startSongSection').classList.remove('hidden');
  }

  $('setupError').classList.add('hidden');
  $('reviewSetupError').classList.add('hidden');
  resetStartingPosition();
  renderSessionsList();
}

function syncTriageActionLabels() {
  const isReview = state.activeWorkflow === 'review';
  $('stampAdd').textContent = isReview ? 'KEEP' : 'ADD';
  $('stampSkip').textContent = isReview ? 'DELETE' : 'SKIP';
  $('btnAdd').textContent = isReview ? 'Keep →' : 'Add →';
  $('btnSkip').textContent = isReview ? '← Delete' : '← Skip';
}

/* ---------- Storage & Cloud Sync ---------- */
function ensureSeedFolders() {
  let changed = false;
  if (!Object.values(state.folders).some(f => f.mode === 'demo')) {
    state.folders.demo_f1 = { id: 'demo_f1', mode: 'demo', name: 'Workouts & Sports', playlistIds: ['demo_bball', 'demo_gym'] };
    state.folders.demo_f2 = { id: 'demo_f2', mode: 'demo', name: 'DJ & Parties', playlistIds: ['demo_pregame', 'demo_mega'] };
    changed = true;
  }
  const hasFullLiveSeed = Object.keys(state.folders).some(k => k.startsWith('lf_'));
  if (!hasFullLiveSeed) {
    for (const [k, v] of Object.entries(state.folders)) {
      if (v.mode === 'live' && (!v.playlistIds || v.playlistIds.length === 0)) {
        delete state.folders[k];
      }
    }
    for (const f of INITIAL_LIVE_FOLDERS) {
      state.folders[f.id] = {
        id: f.id,
        mode: 'live',
        name: f.name,
        defaultNames: [...f.defaultNames],
        playlistIds: [],
        hydrated: false
      };
    }
    changed = true;
  } else {
    for (const f of INITIAL_LIVE_FOLDERS) {
      if (f.id.startsWith('lf_ncsu') && state.folders[f.id]) {
        const existingNames = state.folders[f.id].defaultNames || [];
        if (existingNames.length !== f.defaultNames.length) {
          state.folders[f.id].defaultNames = [...f.defaultNames];
          state.folders[f.id].hydrated = false;
          changed = true;
        }
      }
    }
  }
  if (changed) {
    try { localStorage.setItem('tunder_folders_v2', JSON.stringify(state.folders)); } catch (e) {}
  }
}

function hydrateSeedFoldersWithLivePlaylists() {
  if (!state.livePlaylists.length) return;
  const byName = new Map();
  for (const p of state.livePlaylists) {
    const key = p.name.trim().toLowerCase();
    if (!byName.has(key)) byName.set(key, []);
    byName.get(key).push(p.id);
  }

  let updated = false;
  for (const f of Object.values(state.folders)) {
    if (f.mode === 'live' && Array.isArray(f.defaultNames) && !f.hydrated) {
      const matchedIds = new Set(f.playlistIds || []);
      for (const rawName of f.defaultNames) {
        const ids = byName.get(rawName.trim().toLowerCase());
        if (ids) ids.forEach(id => matchedIds.add(id));
      }
      f.playlistIds = [...matchedIds];
      f.hydrated = true;
      updated = true;
    }
  }

  if (state.folders.lf_ncsu) {
    const ncsuSet = new Set(state.folders.lf_ncsu.playlistIds || []);
    for (const p of state.livePlaylists) {
      if (/\b(ncsu|nc state)\b/i.test(p.name) && !ncsuSet.has(p.id)) {
        ncsuSet.add(p.id);
        updated = true;
      }
    }
    state.folders.lf_ncsu.playlistIds = [...ncsuSet];
  }

  if (updated) {
    try { localStorage.setItem('tunder_folders_v2', JSON.stringify(state.folders)); } catch (e) {}
  }
}

function loadLocalState() {
  try {
    state.clientId = localStorage.getItem('tunder_client_id') || DEFAULT_CLIENT_ID;
    $('clientIdInput').value = state.clientId;
    const savedSessions = localStorage.getItem('tunder_sessions_v2');
    if (savedSessions) state.sessions = JSON.parse(savedSessions);
    const savedFolders = localStorage.getItem('tunder_folders_v2');
    if (savedFolders) state.folders = JSON.parse(savedFolders);
    ensureSeedFolders();

    const sbUrl = localStorage.getItem('tunder_sb_url') || '';
    const sbKey = localStorage.getItem('tunder_sb_key') || '';
    $('sbUrlInput').value = sbUrl;
    $('sbKeyInput').value = sbKey;
    if (sbUrl && sbKey) $('sbStatus').textContent = 'Configured';
  } catch (e) {
    ensureSeedFolders();
  }
}

function saveSessions() {
  try {
    localStorage.setItem('tunder_sessions_v2', JSON.stringify(state.sessions));
    localStorage.setItem('tunder_folders_v2', JSON.stringify(state.folders));
  } catch (e) {}
  pushCloudSync();
}

function saveFolders() {
  try {
    localStorage.setItem('tunder_folders_v2', JSON.stringify(state.folders));
  } catch (e) {}
  pushCloudSync();
}

async function pushCloudSync() {
  const sbUrl = $('sbUrlInput').value.trim();
  const sbKey = $('sbKeyInput').value.trim();
  if (!sbUrl || !sbKey) return;
  const uid = state.user?.id || 'demo_local_user';
  try {
    $('syncIndicator').textContent = 'Syncing...';
    const res = await fetch(`${sbUrl}/rest/v1/tunder_sessions`, {
      method: 'POST',
      headers: {
        'apikey': sbKey,
        'Authorization': `Bearer ${sbKey}`,
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates'
      },
      body: JSON.stringify({
        user_id: uid,
        payload: { sessions: state.sessions, folders: state.folders }
      })
    });
    $('syncIndicator').textContent = res.ok ? '☁ Synced' : 'Sync Error';
  } catch (e) {
    $('syncIndicator').textContent = 'Offline';
  }
}

async function pullCloudSync() {
  const sbUrl = $('sbUrlInput').value.trim();
  const sbKey = $('sbKeyInput').value.trim();
  if (!sbUrl || !sbKey) return;
  const uid = state.user?.id || 'demo_local_user';
  try {
    const res = await fetch(`${sbUrl}/rest/v1/tunder_sessions?user_id=eq.${encodeURIComponent(uid)}&select=payload`, {
      headers: { 'apikey': sbKey, 'Authorization': `Bearer ${sbKey}` }
    });
    if (res.ok) {
      const rows = await res.json();
      if (rows.length && rows[0].payload) {
        const p = rows[0].payload;
        if (p.sessions || p.folders) {
          if (p.sessions) state.sessions = { ...state.sessions, ...p.sessions };
          if (p.folders) state.folders = { ...state.folders, ...p.folders };
        } else {
          state.sessions = { ...state.sessions, ...p };
        }
        ensureSeedFolders();
        hydrateSeedFoldersWithLivePlaylists();
        localStorage.setItem('tunder_sessions_v2', JSON.stringify(state.sessions));
        localStorage.setItem('tunder_folders_v2', JSON.stringify(state.folders));
        renderFolderDropdowns();
        renderLibrarySelectors();
        $('syncIndicator').textContent = '☁ Synced';
        $('sbStatus').textContent = 'Synced ✓';
      }
    }
  } catch (e) {}
}

/* ---------- Spotify PKCE OAuth ---------- */
function generateRandomString(len) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const arr = new Uint8Array(len);
  crypto.getRandomValues(arr);
  return Array.from(arr, (x) => chars[x % chars.length]).join('');
}

async function sha256(plain) {
  const data = new TextEncoder().encode(plain);
  return crypto.subtle.digest('SHA-256', data);
}

function base64urlencode(buf) {
  return btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function startSpotifyLogin() {
  const cid = $('clientIdInput').value.trim();
  if (!cid) {
    showToast('Enter your Spotify Client ID first.');
    return;
  }
  state.clientId = cid;
  localStorage.setItem('tunder_client_id', cid);

  const verifier = generateRandomString(64);
  const challenge = base64urlencode(await sha256(verifier));
  localStorage.setItem('tunder_pkce_verifier', verifier);

  const params = new URLSearchParams({
    client_id: cid,
    response_type: 'code',
    redirect_uri: getRedirectUri(),
    code_challenge_method: 'S256',
    code_challenge: challenge,
    scope: SCOPES
  });
  window.location.href = `https://accounts.spotify.com/authorize?${params.toString()}`;
}

async function handleOAuthCallback() {
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  const err = params.get('error');
  if (err) {
    showToast(`Spotify login canceled: ${err}`);
    window.history.replaceState({}, document.title, getRedirectUri());
    return;
  }
  if (!code) return;

  const verifier = localStorage.getItem('tunder_pkce_verifier');
  const cid = localStorage.getItem('tunder_client_id') || DEFAULT_CLIENT_ID;
  if (!verifier) return;

  try {
    const res = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: cid,
        grant_type: 'authorization_code',
        code,
        redirect_uri: getRedirectUri(),
        code_verifier: verifier
      })
    });
    const data = await res.json();
    if (data.access_token) {
      saveTokenData(data);
      window.history.replaceState({}, document.title, getRedirectUri());
      switchMode('live');
      await initLiveSpotify();
      showToast('Connected to Spotify!');
    } else {
      showToast('Token exchange failed. Check Redirect URI.');
    }
  } catch (e) {
    showToast('Network error during Spotify login.');
  }
}

function saveTokenData(data) {
  const tokenObj = {
    access_token: data.access_token,
    refresh_token: data.refresh_token || state.token?.refresh_token,
    expires_at: Date.now() + (data.expires_in - 60) * 1000
  };
  state.token = tokenObj;
  localStorage.setItem('tunder_spotify_token', JSON.stringify(tokenObj));
}

async function getValidAccessToken() {
  if (!state.token) {
    const saved = localStorage.getItem('tunder_spotify_token');
    if (saved) state.token = JSON.parse(saved);
  }
  if (!state.token) return null;
  if (Date.now() < state.token.expires_at) return state.token.access_token;

  if (!state.token.refresh_token) return null;
  try {
    const res = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: state.clientId,
        grant_type: 'refresh_token',
        refresh_token: state.token.refresh_token
      })
    });
    const data = await res.json();
    if (data.access_token) {
      saveTokenData(data);
      return data.access_token;
    }
  } catch (e) {}
  return null;
}

async function spotifyFetch(url, options = {}, retries = 3) {
  const token = await getValidAccessToken();
  if (!token) throw new Error('Not authenticated with Spotify.');
  const res = await fetch(url, {
    ...options,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  if (res.status === 429 && retries > 0) {
    const waitSec = Math.min(10, Number(res.headers.get('Retry-After')) || 2);
    await new Promise(r => setTimeout(r, waitSec * 1000));
    return spotifyFetch(url, options, retries - 1);
  }
  return res;
}

/* ---------- Live Spotify Library & Parallel Paginated Fetching ---------- */
async function initLiveSpotify() {
  const token = await getValidAccessToken();
  if (!token) {
    $('liveDisconnectedView').classList.remove('hidden');
    $('liveConnectedView').classList.add('hidden');
    $('spotifyUserBadge').classList.add('hidden');
    renderFolderDropdowns();
    renderLibrarySelectors();
    return;
  }

  try {
    const meRes = await spotifyFetch('https://api.spotify.com/v1/me');
    if (!meRes.ok) throw new Error('Session expired');
    state.user = await meRes.json();

    $('liveDisconnectedView').classList.add('hidden');
    $('liveConnectedView').classList.remove('hidden');
    $('spotifyUserBadge').classList.remove('hidden');
    $('spotifyUserName').textContent = state.user.display_name || state.user.id;

    await fetchLivePlaylists();
    await pullCloudSync();
    loadSpotifySDK();
  } catch (e) {
    showToast('Please reconnect Spotify.');
  }
}

async function fetchLivePlaylists() {
  const items = [];
  let nextUrl = 'https://api.spotify.com/v1/me/playlists?limit=50';
  while (nextUrl) {
    const res = await spotifyFetch(nextUrl);
    if (!res.ok) break;
    const data = await res.json();
    for (const p of (data.items || [])) {
      if (!p) continue;
      const count = (p.items && typeof p.items.total === 'number')
        ? p.items.total
        : (p.tracks && typeof p.tracks.total === 'number' ? p.tracks.total : 0);
      items.push({
        id: p.id,
        name: p.name,
        total: count,
        url: p.external_urls?.spotify || 'https://open.spotify.com',
        ownerId: p.owner?.id
      });
    }
    nextUrl = data.next;
  }
  state.livePlaylists = items;
  state.trackCache = {};
  hydrateSeedFoldersWithLivePlaylists();
  if (items.length && ![...state.selectedTargetIds].some(id => items.some(p => p.id === id))) {
    state.selectedTargetIds = new Set([items[0].id]);
  }
  renderFolderDropdowns();
  renderLibrarySelectors();
}

function parseSpotifyTrack(rawItem, playlistFallbackUrl) {
  const t = rawItem?.item || rawItem?.track || rawItem;
  if (!t || !t.uri || t.is_local) return null;
  const artists = (t.artists || []).map(a => a.name).join(', ') || 'Unknown Artist';
  const primaryArtistUrl = t.artists?.[0]?.external_urls?.spotify || 'https://open.spotify.com';
  const albumName = t.album?.name || 'Single';
  const albumUrl = t.album?.external_urls?.spotify || 'https://open.spotify.com';
  const year = (t.album?.release_date || '').slice(0, 4) || '—';
  const added = rawItem?.added_at ? rawItem.added_at.slice(0, 10) : 'Spotify';
  const art = t.album?.images?.[0]?.url || makeArt('#1db954', '#0f172a', '♪');

  return {
    id: t.id || t.uri,
    uri: t.uri,
    title: t.name,
    artist: artists,
    album: albumName,
    year,
    added,
    durationMs: t.duration_ms || 30000,
    art,
    url: t.external_urls?.spotify || playlistFallbackUrl || 'https://open.spotify.com',
    artistUrl: primaryArtistUrl,
    albumUrl
  };
}

async function fetchAllPagesParallel(baseUrl, pageSize, fallbackUrl, onProgress) {
  const firstRes = await spotifyFetch(`${baseUrl}?limit=${pageSize}&offset=0`);
  if (!firstRes.ok) return { ok: false, status: firstRes.status, tracks: [] };
  const firstData = await firstRes.json();
  const total = typeof firstData.total === 'number' ? firstData.total : (firstData.items?.length || 0);

  const pages = [firstData.items || []];
  let loadedCount = pages[0].length;
  if (onProgress) onProgress(loadedCount, total);

  const offsets = [];
  for (let off = pageSize; off < total; off += pageSize) {
    offsets.push(off);
  }

  const BATCH_SIZE = 3;
  for (let i = 0; i < offsets.length; i += BATCH_SIZE) {
    const chunk = offsets.slice(i, i + BATCH_SIZE);
    const results = await Promise.all(chunk.map(async (off) => {
      const r = await spotifyFetch(`${baseUrl}?limit=${pageSize}&offset=${off}`);
      if (!r.ok) throw new Error(`Spotify error ${r.status} loading tracks`);
      const d = await r.json();
      return d.items || [];
    }));
    for (const rows of results) {
      pages.push(rows);
      loadedCount += rows.length;
    }
    if (onProgress) onProgress(Math.min(loadedCount, total), total);
  }

  const tracks = [];
  for (const rows of pages) {
    for (const row of rows) {
      const parsed = parseSpotifyTrack(row, fallbackUrl);
      if (parsed) tracks.push(parsed);
    }
  }
  return { ok: true, status: 200, tracks };
}

async function fetchLivePlaylistTracks(playlistId, playlistUrl, onProgress) {
  if (state.trackCache[playlistId]) {
    return [...state.trackCache[playlistId]];
  }
  let res = await fetchAllPagesParallel(
    `https://api.spotify.com/v1/playlists/${playlistId}/items`,
    100,
    playlistUrl,
    onProgress
  );
  if (!res.ok && (res.status === 404 || res.status === 405)) {
    res = await fetchAllPagesParallel(
      `https://api.spotify.com/v1/playlists/${playlistId}/tracks`,
      100,
      playlistUrl,
      onProgress
    );
  }
  if (!res.ok) throw new Error(`Spotify error ${res.status} loading tracks`);
  state.trackCache[playlistId] = res.tracks;
  return [...res.tracks];
}

async function fetchLiveLikedTracks(onProgress) {
  if (state.trackCache['liked_songs']) {
    return [...state.trackCache['liked_songs']];
  }
  const res = await fetchAllPagesParallel(
    'https://api.spotify.com/v1/me/tracks',
    50,
    'https://open.spotify.com/collection/tracks',
    onProgress
  );
  if (!res.ok) throw new Error(`Spotify error ${res.status} loading Liked Songs`);
  state.trackCache['liked_songs'] = res.tracks;
  return [...res.tracks];
}

async function fetchLiveGenreTracks(genre, onProgress) {
  const clean = genre.trim();
  const seenUris = new Set();
  const tracks = [];
  const PAGE_SIZE = 10;
  const TARGET_PAGES = 5;

  async function runPagedSearch(rawQuery) {
    const q = encodeURIComponent(rawQuery);
    for (let page = 0; page < TARGET_PAGES; page++) {
      const offset = page * PAGE_SIZE;
      const res = await spotifyFetch(`https://api.spotify.com/v1/search?q=${q}&type=track&limit=${PAGE_SIZE}&offset=${offset}`);
      if (!res.ok) {
        if (page === 0 && tracks.length === 0) {
          throw new Error(`Genre search failed (${res.status})`);
        }
        break;
      }
      const data = await res.json();
      const items = data.tracks?.items || [];
      if (!items.length) break;
      for (const item of items) {
        const parsed = parseSpotifyTrack(item, 'https://open.spotify.com');
        if (parsed && !seenUris.has(parsed.uri)) {
          seenUris.add(parsed.uri);
          tracks.push(parsed);
        }
      }
      if (onProgress) onProgress(tracks.length, TARGET_PAGES * PAGE_SIZE);
      if (items.length < PAGE_SIZE || tracks.length >= TARGET_PAGES * PAGE_SIZE) break;
    }
  }

  await runPagedSearch(`genre:"${clean}"`);
  if (tracks.length < 10) {
    await runPagedSearch(clean);
  }
  if (!tracks.length) {
    throw new Error(`No tracks found for "${clean}". Try another genre or keyword.`);
  }
  return tracks;
}

async function addTrackToSpotifyPlaylists(trackUri, targetIds, position = null) {
  for (const pid of targetIds) {
    const payload = { uris: [trackUri] };
    if (typeof position === 'number' && position >= 0) payload.position = position;

    let res = await spotifyFetch(`https://api.spotify.com/v1/playlists/${pid}/items`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    if (!res.ok && (res.status === 404 || res.status === 405)) {
      res = await spotifyFetch(`https://api.spotify.com/v1/playlists/${pid}/tracks`, {
        method: 'POST',
        body: JSON.stringify(payload)
      });
    }
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error?.message || `Failed to add track (${res.status})`);
    }
    const pl = state.livePlaylists.find(p => p.id === pid);
    if (pl) pl.total += 1;
    delete state.trackCache[pid];
  }
  renderLibrarySelectors();
}

async function removeTrackFromSpotifyPlaylists(trackUri, targetIds) {
  for (const pid of targetIds) {
    let res = await spotifyFetch(`https://api.spotify.com/v1/playlists/${pid}/items`, {
      method: 'DELETE',
      body: JSON.stringify({ items: [{ uri: trackUri }] })
    });
    if (!res.ok && (res.status === 404 || res.status === 405)) {
      res = await spotifyFetch(`https://api.spotify.com/v1/playlists/${pid}/tracks`, {
        method: 'DELETE',
        body: JSON.stringify({ tracks: [{ uri: trackUri }] })
      });
    }
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error?.message || `Failed to remove track (${res.status})`);
    }
    const pl = state.livePlaylists.find(p => p.id === pid);
    if (pl && pl.total > 0) pl.total -= 1;
    delete state.trackCache[pid];
  }
  renderLibrarySelectors();
}

/* ---------- Spotify Web Playback SDK ---------- */
function loadSpotifySDK() {
  if (window.Spotify || document.getElementById('spotify-sdk-script')) return;
  window.onSpotifyWebPlaybackSDKReady = () => {
    const player = new Spotify.Player({
      name: 'Tunder Web Player',
      getOAuthToken: async (cb) => {
        const t = await getValidAccessToken();
        if (t) cb(t);
      },
      volume: state.volume
    });

    player.addListener('ready', ({ device_id }) => {
      state.deviceId = device_id;
      state.sdkReady = true;
      $('sdkStatusText').textContent = 'Web Player: Ready ✓';
      $('playerEngineLabel').textContent = 'Spotify SDK';
      showToast('Spotify Web Player ready!');
    });

    player.addListener('not_ready', () => {
      state.sdkReady = false;
      $('sdkStatusText').textContent = 'Web Player: Offline';
    });

    player.addListener('player_state_changed', (s) => {
      if (!s) return;
      if ($('triageView').classList.contains('hidden')) return;
      const activeTrack = state.queue[state.currentIndex];
      const sdkTrack = s.track_window?.current_track;
      if (activeTrack && sdkTrack) {
        const uriMatch = sdkTrack.uri === activeTrack.uri ||
          sdkTrack.linked_from?.uri === activeTrack.uri ||
          sdkTrack.name === activeTrack.title;
        if (!uriMatch) return;
      }
      state.isPlaying = !s.paused;
      state.positionMs = s.position;
      state.durationMs = s.duration || state.durationMs;
      updatePlayerUI();
    });

    player.addListener('initialization_error', ({ message }) => showToast(message));
    player.addListener('authentication_error', ({ message }) => showToast(message));
    player.addListener('account_error', () => showToast('Spotify Premium required for Web Playback.'));

    state.sdkPlayer = player;
    player.connect();
  };

  const script = document.createElement('script');
  script.id = 'spotify-sdk-script';
  script.src = 'https://sdk.scdn.co/spotify-player.js';
  document.body.appendChild(script);
}

async function activateMobileAndTransferPlayer() {
  if (state.sdkPlayer) {
    await state.sdkPlayer.activateElement().catch(() => {});
  }
  if (!state.deviceId) {
    loadSpotifySDK();
    showToast('Initializing Spotify Web Player...');
    return;
  }
  await spotifyFetch('https://api.spotify.com/v1/me/player', {
    method: 'PUT',
    body: JSON.stringify({ device_ids: [state.deviceId], play: false })
  }).catch(() => {});
  $('sdkStatusText').textContent = 'Web Player: Connected & Active ✓';
  showToast('Audio unlocked & connected!');
}

/* ---------- Debounced & Sequence-Guarded Audio Playback ---------- */
function pauseSpotifyPlayback() {
  if (state.sdkPlayer) {
    state.sdkPlayer.pause().catch(() => {});
  }
  if (state.mode === 'live' && state.deviceId && state.token) {
    spotifyFetch(`https://api.spotify.com/v1/me/player/pause?device_id=${encodeURIComponent(state.deviceId)}`, {
      method: 'PUT'
    }).catch(() => {});
  }
}

function stopAudioEngine(pauseSpotify = false) {
  clearInterval(state.ticker);
  clearTimeout(state.playDebounceTimer);
  state.isPlaying = false;
  if (state.oscNode) {
    try { state.oscNode.stop(); } catch (e) {}
    state.oscNode = null;
  }
  if (pauseSpotify) {
    state.playSeq += 1;
    pauseSpotifyPlayback();
    updatePlayerUI();
  }
}

function playCurrentTrack(startPosMs = 0, immediate = false) {
  const track = state.queue[state.currentIndex];
  if (!track) return;

  const seq = ++state.playSeq;
  stopAudioEngine(false);
  state.positionMs = startPosMs;
  state.durationMs = track.durationMs || 30000;
  updatePlayerUI();

  const executePlay = async () => {
    if (seq !== state.playSeq || $('triageView').classList.contains('hidden')) return;

    if (state.mode === 'live') {
      if (!state.deviceId) return;
      try {
        const res = await spotifyFetch(`https://api.spotify.com/v1/me/player/play?device_id=${state.deviceId}`, {
          method: 'PUT',
          body: JSON.stringify({ uris: [track.uri], position_ms: startPosMs })
        });
        if (seq !== state.playSeq || $('triageView').classList.contains('hidden')) {
          if (res.ok && $('triageView').classList.contains('hidden')) {
            pauseSpotifyPlayback();
          }
          return;
        }
        if (res.ok) {
          state.isPlaying = true;
          updatePlayerUI();
          startProgressTicker(seq);
        }
      } catch (e) {}
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!state.audioCtx) state.audioCtx = new AudioCtx();
      if (state.audioCtx.state === 'suspended') await state.audioCtx.resume();
      if (seq !== state.playSeq || $('triageView').classList.contains('hidden')) return;

      const osc = state.audioCtx.createOscillator();
      const gain = state.audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(track.freq || 320, state.audioCtx.currentTime);
      gain.gain.setValueAtTime((state.muted ? 0 : state.volume) * 0.08, state.audioCtx.currentTime);
      osc.connect(gain);
      gain.connect(state.audioCtx.destination);
      osc.start();
      state.oscNode = osc;
      state.gainNode = gain;
    } catch (e) {}

    if (seq !== state.playSeq || $('triageView').classList.contains('hidden')) {
      stopAudioEngine(false);
      return;
    }
    state.isPlaying = true;
    updatePlayerUI();
    startProgressTicker(seq);
  };

  if (immediate) {
    executePlay();
  } else {
    const delay = state.mode === 'live' ? 300 : 90;
    state.playDebounceTimer = setTimeout(executePlay, delay);
  }
}

function startProgressTicker(seq) {
  clearInterval(state.ticker);
  state.ticker = setInterval(async () => {
    if (!state.isPlaying || seq !== state.playSeq) return;
    if (state.mode === 'live' && state.sdkPlayer) {
      const s = await state.sdkPlayer.getCurrentState();
      if (!s || seq !== state.playSeq) return;
      const activeTrack = state.queue[state.currentIndex];
      const sdkTrack = s.track_window?.current_track;
      if (activeTrack && sdkTrack) {
        const uriMatch = sdkTrack.uri === activeTrack.uri ||
          sdkTrack.linked_from?.uri === activeTrack.uri ||
          sdkTrack.name === activeTrack.title;
        if (!uriMatch) return;
      }
      state.positionMs = s.position;
      state.durationMs = s.duration || state.durationMs;
      state.isPlaying = !s.paused;
    } else {
      state.positionMs += 250;
      if (state.positionMs >= state.durationMs) {
        state.positionMs = 0;
      }
    }
    updatePlayerUI();
  }, 250);
}

async function togglePlayPause() {
  if (state.mode === 'live' && state.sdkPlayer && state.deviceId) {
    const s = await state.sdkPlayer.getCurrentState();
    const activeTrack = state.queue[state.currentIndex];
    const sdkUri = s?.track_window?.current_track?.uri;
    if (!s || (activeTrack && sdkUri !== activeTrack.uri)) {
      playCurrentTrack(state.positionMs, true);
      return;
    }
    await state.sdkPlayer.togglePlay();
    state.isPlaying = !state.isPlaying;
    updatePlayerUI();
    return;
  }
  if (state.isPlaying) {
    stopAudioEngine(false);
    updatePlayerUI();
  } else {
    playCurrentTrack(state.positionMs, true);
  }
}

async function seekToRatio(ratio) {
  const targetMs = Math.floor(ratio * state.durationMs);
  state.positionMs = targetMs;
  if (state.mode === 'live' && state.sdkPlayer && state.deviceId) {
    await state.sdkPlayer.seek(targetMs);
  }
  updatePlayerUI();
}

async function updateVolume(val) {
  state.volume = Math.max(0, Math.min(1, val));
  state.muted = state.volume === 0;
  if (state.mode === 'live' && state.sdkPlayer) {
    await state.sdkPlayer.setVolume(state.muted ? 0 : state.volume);
  }
  if (state.gainNode && state.audioCtx) {
    state.gainNode.gain.setValueAtTime((state.muted ? 0 : state.volume) * 0.08, state.audioCtx.currentTime);
  }
  $('btnMute').textContent = state.muted ? '🔇' : '🔊';
}

function updatePlayerUI() {
  $('btnPlayPause').textContent = state.isPlaying ? '⏸' : '▶';
  $('currentTimeText').textContent = formatTime(state.positionMs);
  $('totalTimeText').textContent = formatTime(state.durationMs);
  const ratio = state.durationMs > 0 ? Math.min(1000, Math.floor((state.positionMs / state.durationMs) * 1000)) : 0;
  $('seekSlider').value = ratio;
}

/* ---------- Custom Tunder Folders ---------- */
function getModeFolders() {
  return Object.values(state.folders).filter(f => f.mode === state.mode);
}

function renderFolderDropdowns() {
  const folders = getModeFolders();
  [$('sourceFolderFilter'), $('targetFolderFilter')].forEach(sel => {
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = '<option value="all">Folder: All</option>';
    for (const f of folders) {
      const opt = document.createElement('option');
      opt.value = f.id;
      opt.textContent = `📁 ${f.name} (${(f.playlistIds || []).length})`;
      sel.appendChild(opt);
    }
    if (prev === 'all' || folders.some(f => f.id === prev)) {
      sel.value = prev;
    } else {
      sel.value = 'all';
    }
  });
}

function openFolderModal() {
  const folders = getModeFolders();
  if (!state.activeFolderEditId || !state.folders[state.activeFolderEditId] || state.folders[state.activeFolderEditId].mode !== state.mode) {
    state.activeFolderEditId = folders[0]?.id || null;
  }
  $('folderPlaylistSearch').value = '';
  $('bulkFolderPasteInput').value = '';
  renderFolderModalContent();
  $('folderModal').classList.add('open');
}

function renderFolderModalContent() {
  const folders = getModeFolders();
  const pillsWrap = $('folderPillsList');
  pillsWrap.innerHTML = '';

  if (!folders.length) {
    pillsWrap.innerHTML = '<div class="subtext">No folders yet. Type a name above and click + Add.</div>';
    $('folderAssignArea').classList.add('hidden');
    return;
  }

  for (const f of folders) {
    const isAct = f.id === state.activeFolderEditId;
    const pill = document.createElement('div');
    pill.className = `folder-pill ${isAct ? 'active' : ''}`;
    pill.innerHTML = `
      <span>📁 ${escapeHtml(f.name)} (${(f.playlistIds || []).length})</span>
      <button type="button" class="folder-del" title="Delete folder">✕</button>
    `;
    pill.addEventListener('click', (e) => {
      if (e.target.classList.contains('folder-del')) return;
      state.activeFolderEditId = f.id;
      renderFolderModalContent();
    });
    pill.querySelector('.folder-del').addEventListener('click', (e) => {
      e.stopPropagation();
      delete state.folders[f.id];
      if (state.activeFolderEditId === f.id) {
        const remaining = getModeFolders();
        state.activeFolderEditId = remaining[0]?.id || null;
      }
      saveFolders();
      renderFolderDropdowns();
      renderLibrarySelectors();
      renderFolderModalContent();
      showToast(`Deleted folder "${f.name}"`);
    });
    pillsWrap.appendChild(pill);
  }

  const activeFolder = state.folders[state.activeFolderEditId];
  if (!activeFolder) {
    $('folderAssignArea').classList.add('hidden');
    return;
  }

  $('folderAssignArea').classList.remove('hidden');
  $('activeFolderLabel').textContent = activeFolder.name;
  $('activeFolderCount').textContent = `${(activeFolder.playlistIds || []).length} assigned`;

  const q = $('folderPlaylistSearch').value.trim().toLowerCase();
  const allPlaylists = getActivePlaylists();
  const assignList = $('folderAssignList');
  assignList.innerHTML = '';

  const filtered = allPlaylists
    .filter(p => !q || p.name.toLowerCase().includes(q))
    .sort((a, b) => {
      const aIn = (activeFolder.playlistIds || []).includes(a.id);
      const bIn = (activeFolder.playlistIds || []).includes(b.id);
      return Number(bIn) - Number(aIn);
    });

  if (!filtered.length) {
    assignList.innerHTML = `<div class="subtext" style="padding:8px;">${allPlaylists.length ? 'No matching playlists.' : 'Connect Live Spotify first to see your playlists here.'}</div>`;
    return;
  }

  for (const p of filtered) {
    const assigned = (activeFolder.playlistIds || []).includes(p.id);
    const row = document.createElement('div');
    row.className = `target-item ${assigned ? 'selected' : ''}`;
    row.innerHTML = `
      <div class="target-left">
        <input type="checkbox" ${assigned ? 'checked' : ''} tabindex="-1" style="accent-color:var(--green);width:16px;height:16px;pointer-events:none;">
        <span class="target-name">${escapeHtml(p.name)}</span>
      </div>
      <span class="target-count">${p.total.toLocaleString()}</span>
    `;
    row.addEventListener('click', () => {
      activeFolder.playlistIds = activeFolder.playlistIds || [];
      const idx = activeFolder.playlistIds.indexOf(p.id);
      if (idx === -1) activeFolder.playlistIds.push(p.id);
      else activeFolder.playlistIds.splice(idx, 1);
      saveFolders();
      renderFolderDropdowns();
      renderLibrarySelectors();
      renderFolderModalContent();
    });
    assignList.appendChild(row);
  }
}

/* ---------- Library, Source/Dest Search, Sorting & Selected Popover ---------- */
function getActivePlaylists() {
  return state.mode === 'live' ? state.livePlaylists : state.demoPlaylists;
}

function filterAndSortPlaylists(list, { folderId, query, sortMode, selectedSet }) {
  let out = [...list];
  if (folderId && folderId !== 'all' && state.folders[folderId]) {
    const allowed = new Set(state.folders[folderId].playlistIds || []);
    out = out.filter(p => allowed.has(p.id));
  }
  if (query) {
    const q = query.toLowerCase();
    out = out.filter(p => p.name.toLowerCase().includes(q));
  }
  if (sortMode === 'az') {
    out.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortMode === 'za') {
    out.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortMode === 'count') {
    out.sort((a, b) => b.total - a.total);
  } else if (sortMode === 'selected' && selectedSet) {
    out.sort((a, b) => Number(selectedSet.has(b.id)) - Number(selectedSet.has(a.id)));
  }
  return out;
}

function resetStartingPosition() {
  state.startTrackIndex = 0;
  state.startTrackSummary = '#1 — Beginning of queue';
  $('startSongDisplay').textContent = state.startTrackSummary;
  $('resetStartSongBtn').classList.add('hidden');
}

function renderLibrarySelectors() {
  const allPlaylists = getActivePlaylists();

  const srcSelect = $('sourcePlaylistSelect');
  const prevSrc = srcSelect.value;
  const filteredSrc = filterAndSortPlaylists(allPlaylists, {
    folderId: $('sourceFolderFilter')?.value || 'all',
    query: ($('sourcePlaylistSearch')?.value || '').trim(),
    sortMode: $('sourcePlaylistSort')?.value || 'default'
  });

  srcSelect.innerHTML = '';
  if (!filteredSrc.length) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = allPlaylists.length ? 'No matching playlists in this filter' : (state.mode === 'live' ? 'Connect Spotify to load playlists' : 'No playlists');
    srcSelect.appendChild(opt);
  } else {
    for (const p of filteredSrc) {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = `${p.name} (${p.total.toLocaleString()} tracks)`;
      srcSelect.appendChild(opt);
    }
    if (filteredSrc.some(p => p.id === prevSrc)) {
      srcSelect.value = prevSrc;
    } else if (prevSrc !== srcSelect.value) {
      resetStartingPosition();
    }
  }

  const filteredTargets = filterAndSortPlaylists(allPlaylists, {
    folderId: $('targetFolderFilter')?.value || 'all',
    query: ($('targetPlaylistSearch')?.value || '').trim(),
    sortMode: $('targetPlaylistSort')?.value || 'selected',
    selectedSet: state.selectedTargetIds
  });

  const targetContainer = $('targetPlaylistsList');
  targetContainer.innerHTML = '';
  if (!filteredTargets.length) {
    targetContainer.innerHTML = `<div class="subtext" style="padding:10px;text-align:center;">${allPlaylists.length ? 'No matching destination playlists.' : 'No playlists loaded yet.'}</div>`;
  } else {
    for (const p of filteredTargets) {
      const isSel = state.selectedTargetIds.has(p.id);
      const div = document.createElement('div');
      div.className = `target-item ${isSel ? 'selected' : ''}`;
      div.innerHTML = `
        <div class="target-left">
          <input type="checkbox" ${isSel ? 'checked' : ''} tabindex="-1" style="accent-color:var(--green);width:16px;height:16px;pointer-events:none;">
          <span class="target-name">${escapeHtml(p.name)}</span>
        </div>
        <span class="target-count">${p.total.toLocaleString()} tracks</span>
      `;
      div.addEventListener('click', () => {
        if (state.selectedTargetIds.has(p.id)) state.selectedTargetIds.delete(p.id);
        else state.selectedTargetIds.add(p.id);
        renderLibrarySelectors();
      });
      targetContainer.appendChild(div);
    }
  }

  updateSelectedTargetUI();
  renderSessionsList();
}

function updateSelectedTargetUI() {
  const allPlaylists = getActivePlaylists();
  const selectedList = [...state.selectedTargetIds]
    .map(id => allPlaylists.find(p => p.id === id))
    .filter(Boolean);

  const pill = $('selectedTargetCount');
  pill.textContent = `${selectedList.length} selected`;
  pill.title = selectedList.length
    ? `Selected: ${selectedList.map(p => p.name).join(', ')}`
    : 'No destination playlists selected';

  const popList = $('selectedPopoverList');
  popList.innerHTML = '';
  if (!selectedList.length) {
    popList.innerHTML = '<div class="subtext" style="font-size:0.78rem;">No destination playlists selected yet.</div>';
    return;
  }
  for (const pl of selectedList) {
    const row = document.createElement('div');
    row.className = 'selected-pop-item';
    row.innerHTML = `
      <span>${escapeHtml(pl.name)}</span>
      <button type="button" class="selected-pop-remove" title="Unselect">✕</button>
    `;
    row.querySelector('button').addEventListener('click', (e) => {
      e.stopPropagation();
      state.selectedTargetIds.delete(pl.id);
      renderLibrarySelectors();
    });
    popList.appendChild(row);
  }
}

/* ---------- Starting Song Browser Modal (Loads ALL Tracks At Once) ---------- */
async function openStartingSongPicker() {
  const srcType = state.workflow === 'review' ? 'playlist' : $('sourceTypeSelect').value;
  if (srcType === 'genre') {
    showToast('Starting song picker applies to Playlists and Liked Songs.');
    return;
  }
  if (state.mode === 'live' && !state.token) {
    showToast('Connect your Spotify account first.');
    return;
  }

  $('startSongModal').classList.add('open');
  $('pickerSearchInput').value = '';
  $('pickerTrackList').innerHTML = '';
  $('pickerTrackList').scrollTop = 0;
  $('pickerLoadingText').classList.remove('hidden');
  $('pickerLoadingText').textContent = 'Loading all songs...';
  $('pickerOrderHint').textContent = state.readOrder === 'top'
    ? 'Order: Ascending (Top → Bottom — #1 is top of list)'
    : 'Order: Descending (Bottom → Top — #1 is bottom/oldest song)';

  try {
    let rawTracks = [];
    if (state.mode === 'demo') {
      if (srcType === 'playlist') {
        const pid = $('sourcePlaylistSelect').value;
        const pl = state.demoPlaylists.find(p => p.id === pid);
        rawTracks = [...(pl?.tracks || [])];
      } else {
        rawTracks = [...DEMO_TRACKS];
      }
    } else {
      if (srcType === 'playlist') {
        const pid = $('sourcePlaylistSelect').value;
        const pl = state.livePlaylists.find(p => p.id === pid);
        if (!pl) throw new Error('Select a valid source playlist first.');
        rawTracks = await fetchLivePlaylistTracks(pid, pl.url, (loaded, total) => {
          $('pickerLoadingText').textContent = `Loading all songs (${loaded.toLocaleString()} / ${total.toLocaleString()})...`;
        });
      } else {
        rawTracks = await fetchLiveLikedTracks((loaded, total) => {
          $('pickerLoadingText').textContent = `Loading all Liked Songs (${loaded.toLocaleString()} / ${total.toLocaleString()})...`;
        });
      }
    }

    if (state.readOrder === 'bottom') rawTracks.reverse();
    state.pickerTracks = rawTracks;
    $('pickerLoadingText').classList.add('hidden');
    $('pickerOrderHint').textContent = `${state.readOrder === 'top' ? 'Ascending (Top → Bottom)' : 'Descending (Bottom → Top)'} · ${rawTracks.length.toLocaleString()} songs loaded`;
    renderPickerTrackRows();
  } catch (e) {
    $('pickerLoadingText').classList.add('hidden');
    showToast(e.message || 'Could not load tracks.');
    $('startSongModal').classList.remove('open');
  }
}

function renderPickerTrackRows() {
  const list = $('pickerTrackList');
  const q = $('pickerSearchInput').value.trim().toLowerCase();
  list.innerHTML = '';

  const matches = [];
  state.pickerTracks.forEach((t, idx) => {
    if (!q || t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q)) {
      matches.push({ track: t, index: idx });
    }
  });

  if (!matches.length) {
    list.innerHTML = '<div class="subtext" style="text-align:center;padding:12px 0;">No matching songs found.</div>';
    return;
  }

  const frag = document.createDocumentFragment();
  for (const item of matches) {
    const { track, index } = item;
    const row = document.createElement('button');
    row.type = 'button';
    row.className = `picker-track-row ${index === state.startTrackIndex ? 'selected' : ''}`;
    row.innerHTML = `
      <span class="picker-num">#${index + 1}</span>
      <img class="picker-thumb" src="${track.art}" alt="" loading="lazy">
      <div class="picker-meta">
        <div class="picker-title">${escapeHtml(track.title)}</div>
        <div class="picker-artist">${escapeHtml(track.artist)} · ${escapeHtml(track.year)}</div>
      </div>
    `;
    row.addEventListener('click', () => {
      state.startTrackIndex = index;
      state.startTrackSummary = `#${index + 1} — ${track.title} (${track.artist})`;
      $('startSongDisplay').textContent = state.startTrackSummary;
      if (index > 0) $('resetStartSongBtn').classList.remove('hidden');
      else $('resetStartSongBtn').classList.add('hidden');
      $('startSongModal').classList.remove('open');
      showToast(`Starting at #${index + 1}: ${track.title}`);
    });
    frag.appendChild(row);
  }
  list.appendChild(frag);
}

/* ---------- In-Session Queue Ordering & Step Direction ---------- */
function sortTracksByOrder(tracks, orderMode) {
  const arr = [...tracks];
  if (orderMode === 'bottom') {
    arr.reverse();
  } else if (orderMode === 'shuffle') {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } else if (orderMode === 'artist_az') {
    arr.sort((a, b) => a.artist.localeCompare(b.artist) || a.title.localeCompare(b.title));
  } else if (orderMode === 'title_az') {
    arr.sort((a, b) => a.title.localeCompare(b.title));
  } else if (orderMode === 'year_new') {
    arr.sort((a, b) => (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0));
  } else if (orderMode === 'year_old') {
    arr.sort((a, b) => (parseInt(a.year, 10) || 9999) - (parseInt(b.year, 10) || 9999));
  }
  return arr;
}

function applyInSessionOrderChange(newOrder) {
  state.triageOrder = newOrder;
  const remaining = state.baseQueue.filter(t => !state.decidedUris.has(t.uri));
  const pool = remaining.length ? remaining : [...state.baseQueue];
  state.queue = sortTracksByOrder(pool, newOrder);
  state.currentIndex = state.stepDir === -1 ? Math.max(0, state.queue.length - 1) : 0;
  persistActiveSession();
  renderCurrentCard();

  const label = $('triageOrderSelect').selectedOptions[0]?.textContent || newOrder;
  showToast(`Switched to ${label}`);
}

function updateStepDirUI() {
  const btn = $('triageStepDirBtn');
  if (state.stepDir === 1) {
    btn.textContent = 'Swipe: ↓ Next';
    btn.classList.remove('reverse');
  } else {
    btn.textContent = 'Swipe: ↑ Prev';
    btn.classList.add('reverse');
  }
}

function renderSessionsList() {
  const list = $('sessionsList');
  list.innerHTML = '';
  const entries = Object.entries(state.sessions).filter(([, s]) =>
    s.mode === state.mode && (s.workflow || 'sort') === state.workflow
  );

  if (!entries.length) {
    list.innerHTML = state.workflow === 'review'
      ? '<div class="subtext">No saved playlist reviews yet in this mode. Pick a playlist above to audit it!</div>'
      : '<div class="subtext">No saved sessions yet in this mode. Start sorting a playlist above!</div>';
    return;
  }

  for (const [key, sess] of entries) {
    const total = sess.totalTracks || 0;
    const idx = sess.currentIndex || 0;
    const unsureCount = (sess.unsureTracks || []).length;
    const isPassDone = total > 0 && idx >= total;
    const isFinished = isPassDone && unsureCount === 0;
    const isReview = (sess.workflow || 'sort') === 'review';

    const routeText = isReview
      ? `${escapeHtml(sess.sourceName)} · Playlist Review`
      : `${escapeHtml(sess.sourceName)} → ${escapeHtml(sess.targetNames.join(', '))}`;

    let badgeHtml = '';
    let actionHtml = '';

    if (isFinished) {
      badgeHtml = `<span class="badge badge-finished">✓ Finished</span>`;
      actionHtml = `
        <span class="status-pill-done">Finished</span>
        <button class="btn btn-secondary btn-sm" data-act="restart" data-key="${escapeHtml(key)}">↻ Restart</button>
        <button class="btn btn-danger btn-sm" data-act="delete" data-key="${escapeHtml(key)}">Delete</button>
      `;
    } else if (isPassDone && unsureCount > 0) {
      badgeHtml = `<span class="badge badge-unsure">${unsureCount} Unsure Left</span>`;
      actionHtml = `
        <button class="btn btn-primary btn-sm" data-act="review-unsure" data-key="${escapeHtml(key)}">Review ${unsureCount} Unsure</button>
        <button class="btn btn-secondary btn-sm" data-act="restart" data-key="${escapeHtml(key)}">↻ Restart</button>
        <button class="btn btn-danger btn-sm" data-act="delete" data-key="${escapeHtml(key)}">Delete</button>
      `;
    } else {
      badgeHtml = `<span class="badge badge-progress">Song ${Math.min(idx + 1, total)} of ${total} · ${unsureCount} Unsure</span>`;
      actionHtml = `
        <button class="btn btn-primary btn-sm" data-act="resume" data-key="${escapeHtml(key)}">Resume</button>
        <button class="btn btn-danger btn-sm" data-act="delete" data-key="${escapeHtml(key)}">Delete</button>
      `;
    }

    const row = document.createElement('div');
    row.className = 'session-item';
    row.innerHTML = `
      <div class="session-top">
        <div class="session-route">${routeText}</div>
        ${badgeHtml}
      </div>
      <div class="row-gap" style="flex-wrap:wrap;">${actionHtml}</div>
    `;
    list.appendChild(row);
  }

  list.querySelectorAll('button[data-act]').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.act;
      const key = btn.dataset.key;
      if (act === 'delete') {
        delete state.sessions[key];
        saveSessions();
        renderSessionsList();
        showToast('Session deleted.');
      } else if (act === 'restart') {
        launchFromSession(key, { restart: true, customStartIndex: 0 });
      } else if (act === 'review-unsure') {
        launchFromSession(key, { unsureOnly: true });
      } else if (act === 'resume') {
        launchFromSession(key, {});
      }
    });
  });
}

/* ---------- Starting & Running a Sort or Review Session ---------- */
async function startNewSession() {
  const errEl = $('setupError');
  errEl.classList.add('hidden');

  if (state.mode === 'live' && !state.token) {
    errEl.textContent = 'Connect your Spotify account above first.';
    errEl.classList.remove('hidden');
    return;
  }

  const targetIds = [...state.selectedTargetIds];
  if (!targetIds.length) {
    errEl.textContent = 'Select at least one destination playlist.';
    errEl.classList.remove('hidden');
    return;
  }

  const srcType = $('sourceTypeSelect').value;
  let sourceId = '';
  let sourceName = '';
  let sourceUrl = 'https://open.spotify.com';

  if (srcType === 'playlist') {
    sourceId = $('sourcePlaylistSelect').value;
    const pl = getActivePlaylists().find(p => p.id === sourceId);
    if (!pl) {
      errEl.textContent = 'Please select a valid source playlist.';
      errEl.classList.remove('hidden');
      return;
    }
    sourceName = pl.name;
    sourceUrl = pl.url;
  } else if (srcType === 'liked') {
    sourceId = 'liked_songs';
    sourceName = 'Liked Songs';
    sourceUrl = 'https://open.spotify.com/collection/tracks';
  } else {
    const g = $('genreInput').value.trim() || 'latin';
    sourceId = `genre:${g.toLowerCase()}`;
    sourceName = `Genre: ${g}`;
  }

  const targetNames = targetIds.map(id => getActivePlaylists().find(p => p.id === id)?.name || id);
  const sessionKey = `${state.mode}::sort::${sourceId}::${targetIds.slice().sort().join(',')}::${state.readOrder}`;
  const chosenStartIdx = srcType === 'genre' ? 0 : state.startTrackIndex;

  state.sessions[sessionKey] = {
    mode: state.mode,
    workflow: 'sort',
    srcType,
    sourceId,
    sourceName,
    sourceUrl,
    targetIds,
    targetNames,
    readOrder: state.readOrder,
    currentIndex: chosenStartIdx,
    totalTracks: 0,
    unsureTracks: []
  };

  await launchFromSession(sessionKey, { restart: true, customStartIndex: chosenStartIdx });
}

async function startReviewSession() {
  const errEl = $('reviewSetupError');
  errEl.classList.add('hidden');

  if (state.mode === 'live' && !state.token) {
    errEl.textContent = 'Connect your Spotify account above first.';
    errEl.classList.remove('hidden');
    return;
  }

  const sourceId = $('sourcePlaylistSelect').value;
  const pl = getActivePlaylists().find(p => p.id === sourceId);
  if (!pl) {
    errEl.textContent = 'Please select a valid playlist to review.';
    errEl.classList.remove('hidden');
    return;
  }

  const sessionKey = `${state.mode}::review::${sourceId}::${state.readOrder}`;
  const chosenStartIdx = state.startTrackIndex;

  state.sessions[sessionKey] = {
    mode: state.mode,
    workflow: 'review',
    srcType: 'playlist',
    sourceId,
    sourceName: pl.name,
    sourceUrl: pl.url,
    targetIds: [],
    targetNames: [],
    readOrder: state.readOrder,
    currentIndex: chosenStartIdx,
    totalTracks: 0,
    unsureTracks: []
  };

  await launchFromSession(sessionKey, { restart: true, customStartIndex: chosenStartIdx });
}

async function launchFromSession(sessionKey, opts = {}) {
  const sess = state.sessions[sessionKey];
  if (!sess) return;

  state.activeSessionKey = sessionKey;
  state.activeWorkflow = sess.workflow || 'sort';
  state.activeSourceId = sess.sourceId;
  state.selectedTargetIds = new Set(sess.targetIds || []);
  state.readOrder = sess.readOrder || 'top';
  state.triageOrder = state.readOrder;
  state.stepDir = 1;
  state.decidedUris = new Set();
  state.sourceMeta = { name: sess.sourceName, url: sess.sourceUrl };
  state.history = [];
  state.reviewingUnsureOnly = Boolean(opts.unsureOnly);

  syncTriageActionLabels();
  $('triageOrderSelect').value = state.triageOrder;
  updateStepDirUI();

  $('setupView').classList.add('hidden');
  $('liveSetupCard').classList.add('hidden');
  $('completeView').classList.add('hidden');
  $('triageView').classList.remove('hidden');
  $('loadingBanner').classList.remove('hidden');
  $('cardStage').classList.add('hidden');

  try {
    state.targetTrackUris = new Set();
    if (state.activeWorkflow === 'sort') {
      if (state.mode === 'demo') {
        for (const tid of sess.targetIds) {
          const pl = state.demoPlaylists.find(p => p.id === tid);
          (pl?.tracks || []).forEach(t => state.targetTrackUris.add(t.uri));
        }
      } else {
        for (const tid of sess.targetIds) {
          const existing = await fetchLivePlaylistTracks(tid, '').catch(() => []);
          existing.forEach(t => state.targetTrackUris.add(t.uri));
        }
      }
    }

    if (opts.unsureOnly) {
      state.baseQueue = [...(sess.unsureTracks || [])];
      state.queue = [...state.baseQueue];
      state.currentIndex = 0;
      state.unsureTracks = [];
      $('triageOrderSelect').value = 'top';
    } else {
      let loadedTracks = [];
      if (state.mode === 'demo') {
        if (sess.srcType === 'playlist') {
          const pl = state.demoPlaylists.find(p => p.id === sess.sourceId);
          loadedTracks = [...(pl?.tracks || [])];
        } else if (sess.srcType === 'liked') {
          loadedTracks = [...DEMO_TRACKS];
        } else {
          const g = sess.sourceId.replace('genre:', '');
          const filtered = DEMO_TRACKS.filter(t => t.genre === g);
          loadedTracks = filtered.length ? filtered : [...DEMO_TRACKS];
        }
      } else {
        if (sess.srcType === 'playlist') {
          loadedTracks = await fetchLivePlaylistTracks(sess.sourceId, sess.sourceUrl, (c, total) => {
            $('loadingStatusText').textContent = `Loaded ${c.toLocaleString()} / ${total.toLocaleString()} tracks...`;
          });
        } else if (sess.srcType === 'liked') {
          loadedTracks = await fetchLiveLikedTracks((c, total) => {
            $('loadingStatusText').textContent = `Loaded ${c.toLocaleString()} / ${total.toLocaleString()} Liked Songs...`;
          });
        } else {
          const g = sess.sourceId.replace('genre:', '');
          loadedTracks = await fetchLiveGenreTracks(g, (c, total) => {
            $('loadingStatusText').textContent = `Loaded ${c} / ${total} "${g}" tracks...`;
          });
        }
      }

      if (!loadedTracks.length) {
        throw new Error('This playlist has 0 tracks to review.');
      }

      state.baseQueue = [...loadedTracks];
      state.queue = sortTracksByOrder(state.baseQueue, state.triageOrder);
      sess.totalTracks = state.queue.length;

      if (opts.restart) {
        const startIdx = Math.min(opts.customStartIndex || 0, Math.max(0, state.queue.length - 1));
        sess.currentIndex = startIdx;
        sess.unsureTracks = [];
      }
      state.currentIndex = sess.currentIndex || 0;
      state.unsureTracks = [...(sess.unsureTracks || [])];
      saveSessions();
    }

    $('loadingBanner').classList.add('hidden');
    $('cardStage').classList.remove('hidden');
    renderCurrentCard();
  } catch (e) {
    $('loadingBanner').classList.add('hidden');
    showToast(e.message || 'Could not load tracks.');
    exitToSetup();
  }
}

function renderCurrentCard() {
  const total = state.queue.length;
  $('unsureCounterBadge').textContent = `${state.unsureTracks.length} Unsure`;

  if (state.currentIndex >= total || state.currentIndex < 0) {
    stopAudioEngine(true);
    showPassCompleteScreen();
    return;
  }

  const track = state.queue[state.currentIndex];
  $('progressCounterText').textContent = `Song ${state.currentIndex + 1} of ${total}`;
  const pct = state.stepDir === 1
    ? Math.round((state.currentIndex / Math.max(1, total)) * 100)
    : Math.round(((total - 1 - state.currentIndex) / Math.max(1, total)) * 100);
  $('progressBarFill').style.width = `${pct}%`;

  const card = $('swipeCard');
  card.style.transform = 'translate(0px, 0px) rotate(0deg)';
  card.style.opacity = '1';
  resetSwipeVisuals();

  const prefix = state.activeWorkflow === 'review' ? 'Reviewing' : 'Source';
  $('cardSourceLink').textContent = `${prefix}: ${state.sourceMeta.name}`;
  $('cardSourceLink').href = state.sourceMeta.url || 'https://open.spotify.com';
  $('cardCoverImg').src = track.art;
  $('cardTrackTitle').textContent = track.title;
  $('cardArtistLink').textContent = track.artist;
  $('cardArtistLink').href = track.artistUrl || track.url;
  $('cardAlbumLink').textContent = track.album;
  $('cardAlbumLink').href = track.albumUrl || track.url;
  $('cardYearBadge').textContent = `Released: ${track.year}`;
  $('cardAddedBadge').textContent = `Added: ${track.added}`;

  playCurrentTrack(0, false);
}

/* ---------- Decisions, Duplicate Check & Universal Undo ---------- */
async function handleDecision(action, bypassDupCheck = false) {
  if (state.currentIndex >= state.queue.length || state.currentIndex < 0) return;
  const track = state.queue[state.currentIndex];
  const isReview = state.activeWorkflow === 'review';
  const targetIds = [...state.selectedTargetIds];

  if (!isReview && action === 'add' && !bypassDupCheck && state.targetTrackUris.has(track.uri)) {
    state.pendingDupTrack = track;
    const names = targetIds.map(id => getActivePlaylists().find(p => p.id === id)?.name || 'Playlist').join(', ');
    $('dupSongName').textContent = track.title;
    $('dupPlaylistNames').textContent = names;
    $('dupModal').classList.add('open');
    return;
  }

  clearTimeout(state.cardAdvanceTimer);
  animateCardOut(action);

  let removedIndex = -1;

  if (isReview) {
    if (action === 'add') {
      showToast(`Kept "${track.title}"`);
    } else if (action === 'skip') {
      try {
        if (state.mode === 'demo') {
          const pl = state.demoPlaylists.find(p => p.id === state.activeSourceId);
          if (pl) {
            removedIndex = pl.tracks.findIndex(t => t.uri === track.uri);
            if (removedIndex !== -1) pl.tracks.splice(removedIndex, 1);
            pl.total = pl.tracks.length;
          }
          renderLibrarySelectors();
        } else {
          removedIndex = state.baseQueue.findIndex(t => t.uri === track.uri);
          await removeTrackFromSpotifyPlaylists(track.uri, [state.activeSourceId]);
        }
        showToast(`Deleted "${track.title}" from playlist`);
      } catch (e) {
        showToast(e.message || 'Error removing song from playlist.');
        renderCurrentCard();
        return;
      }
    } else if (action === 'unsure') {
      if (!state.unsureTracks.some(t => t.uri === track.uri)) {
        state.unsureTracks.push(track);
      }
      showToast('Moved to Unsure pile');
    }
  } else {
    if (action === 'add') {
      try {
        if (state.mode === 'demo') {
          for (const tid of targetIds) {
            const pl = state.demoPlaylists.find(p => p.id === tid);
            if (pl) {
              pl.tracks.push(track);
              pl.total = pl.tracks.length;
            }
          }
          renderLibrarySelectors();
        } else {
          await addTrackToSpotifyPlaylists(track.uri, targetIds);
        }
        state.targetTrackUris.add(track.uri);
        showToast(`Added "${track.title}"`);
      } catch (e) {
        showToast(e.message || 'Error adding song to Spotify.');
        renderCurrentCard();
        return;
      }
    } else if (action === 'unsure') {
      if (!state.unsureTracks.some(t => t.uri === track.uri)) {
        state.unsureTracks.push(track);
      }
      showToast('Moved to Unsure pile');
    }
  }

  state.decidedUris.add(track.uri);
  state.history.push({
    workflow: state.activeWorkflow,
    sourceId: state.activeSourceId,
    removedIndex,
    index: state.currentIndex,
    action,
    track,
    targetIds
  });

  state.currentIndex += state.stepDir;
  persistActiveSession();
  state.cardAdvanceTimer = setTimeout(renderCurrentCard, 130);
}

async function undoLastDecision() {
  if (!state.history.length) {
    showToast('Nothing to undo');
    return;
  }
  clearTimeout(state.cardAdvanceTimer);
  const last = state.history.pop();
  state.decidedUris.delete(last.track.uri);

  if (last.workflow === 'review') {
    if (last.action === 'skip') {
      try {
        if (state.mode === 'demo') {
          const pl = state.demoPlaylists.find(p => p.id === last.sourceId);
          if (pl) {
            const pos = last.removedIndex >= 0 ? Math.min(last.removedIndex, pl.tracks.length) : pl.tracks.length;
            pl.tracks.splice(pos, 0, last.track);
            pl.total = pl.tracks.length;
          }
          renderLibrarySelectors();
        } else {
          await addTrackToSpotifyPlaylists(last.track.uri, [last.sourceId], last.removedIndex >= 0 ? last.removedIndex : null);
        }
      } catch (e) {
        showToast(e.message || 'Could not restore deleted song.');
      }
    } else if (last.action === 'unsure') {
      state.unsureTracks = state.unsureTracks.filter(t => t.uri !== last.track.uri);
    }
  } else {
    if (last.action === 'add') {
      if (state.mode === 'demo') {
        for (const tid of last.targetIds) {
          const pl = state.demoPlaylists.find(p => p.id === tid);
          if (pl) {
            const pos = pl.tracks.findIndex(t => t.uri === last.track.uri);
            if (pos !== -1) pl.tracks.splice(pos, 1);
            pl.total = pl.tracks.length;
          }
        }
        renderLibrarySelectors();
      } else {
        await removeTrackFromSpotifyPlaylists(last.track.uri, last.targetIds);
      }
      state.targetTrackUris.delete(last.track.uri);
    } else if (last.action === 'unsure') {
      state.unsureTracks = state.unsureTracks.filter(t => t.uri !== last.track.uri);
    }
  }

  state.currentIndex = Math.max(0, Math.min(last.index, state.queue.length - 1));
  persistActiveSession();
  renderCurrentCard();
  showToast(`Undid: ${last.track.title}`);
}

function persistActiveSession() {
  const sess = state.sessions[state.activeSessionKey];
  if (!sess) return;
  if (state.reviewingUnsureOnly) {
    const remaining = state.stepDir === 1
      ? state.queue.slice(Math.max(0, state.currentIndex))
      : state.queue.slice(0, Math.max(0, state.currentIndex + 1));
    sess.unsureTracks = [...state.unsureTracks, ...remaining];
  } else {
    sess.currentIndex = state.currentIndex < 0 ? state.queue.length : state.currentIndex;
    sess.unsureTracks = [...state.unsureTracks];
  }
  saveSessions();
}

function showPassCompleteScreen() {
  stopAudioEngine(true);
  $('triageView').classList.add('hidden');
  $('completeView').classList.remove('hidden');
  $('progressBarFill').style.width = '100%';

  const isReview = state.activeWorkflow === 'review';
  const count = state.unsureTracks.length;
  if (count > 0) {
    $('completeHeading').textContent = isReview ? 'Review Pass Done!' : 'First Pass Done!';
    $('completeSubtext').textContent = `You have ${count} song(s) in your Unsure pile. Want to review them now?`;
    $('unsureSection').classList.remove('hidden');
    $('completeUnsureCount').textContent = count;
    const list = $('unsureTrackList');
    list.innerHTML = '';
    for (const t of state.unsureTracks) {
      const row = document.createElement('div');
      row.className = 'unsure-row';
      row.innerHTML = `<strong>${escapeHtml(t.title)}</strong><span style="color:var(--muted);">${escapeHtml(t.artist)}</span>`;
      list.appendChild(row);
    }
  } else {
    $('completeHeading').textContent = isReview ? 'Playlist Review Complete!' : 'All Songs Sorted!';
    $('completeSubtext').textContent = '0 Unsure songs remaining — this session is marked Finished.';
    $('unsureSection').classList.add('hidden');
  }
}

function exitToSetup() {
  clearTimeout(state.cardAdvanceTimer);
  $('triageView').classList.add('hidden');
  $('completeView').classList.add('hidden');
  $('setupView').classList.remove('hidden');
  stopAudioEngine(true);
  if (state.mode === 'live') $('liveSetupCard').classList.remove('hidden');
  renderLibrarySelectors();
}

/* ---------- Tinder Swipe Physics & Tint ---------- */
function resetSwipeVisuals() {
  $('tintOverlay').style.opacity = '0';
  $('stampAdd').style.opacity = '0';
  $('stampSkip').style.opacity = '0';
  $('stampUnsure').style.opacity = '0';
  $('swipeCard').style.borderColor = 'var(--border)';
}

function animateCardOut(action) {
  const card = $('swipeCard');
  if (action === 'add') {
    card.style.transform = 'translate(360px, 20px) rotate(18deg)';
  } else if (action === 'skip') {
    card.style.transform = 'translate(-360px, 20px) rotate(-18deg)';
  } else {
    card.style.transform = 'translate(0px, -320px) scale(0.92)';
  }
  card.style.opacity = '0';
}

function initSwipeGestures() {
  const card = $('swipeCard');
  let startX = 0, startY = 0, curX = 0, curY = 0, dragging = false;

  card.addEventListener('pointerdown', (e) => {
    if (e.target.tagName === 'A') return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    curX = 0;
    curY = 0;
    card.classList.add('dragging');
    card.setPointerCapture(e.pointerId);
  });

  card.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    curX = e.clientX - startX;
    curY = e.clientY - startY;
    const rot = curX * 0.05;
    card.style.transform = `translate(${curX}px, ${curY}px) rotate(${rot}deg)`;

    resetSwipeVisuals();
    const tint = $('tintOverlay');
    if (curY < -55 && Math.abs(curY) > Math.abs(curX)) {
      const strength = Math.min(1, Math.abs(curY) / 130);
      tint.style.background = 'rgba(245, 158, 11, 0.25)';
      tint.style.opacity = strength;
      $('stampUnsure').style.opacity = strength;
      card.style.borderColor = 'var(--amber)';
    } else if (curX > 25) {
      const strength = Math.min(1, curX / 130);
      tint.style.background = 'rgba(29, 185, 84, 0.25)';
      tint.style.opacity = strength;
      $('stampAdd').style.opacity = strength;
      card.style.borderColor = 'var(--green)';
    } else if (curX < -25) {
      const strength = Math.min(1, Math.abs(curX) / 130);
      tint.style.background = 'rgba(255, 77, 109, 0.25)';
      tint.style.opacity = strength;
      $('stampSkip').style.opacity = strength;
      card.style.borderColor = 'var(--red)';
    }
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    card.classList.remove('dragging');
    if (curY < -95 && Math.abs(curY) > Math.abs(curX)) {
      handleDecision('unsure');
    } else if (curX > 95) {
      handleDecision('add');
    } else if (curX < -95) {
      handleDecision('skip');
    } else {
      card.style.transform = 'translate(0px, 0px) rotate(0deg)';
      resetSwipeVisuals();
    }
  };

  card.addEventListener('pointerup', endDrag);
  card.addEventListener('pointercancel', endDrag);
}

/* ---------- Mode Switching & Tutorial ---------- */
function switchMode(newMode) {
  state.mode = newMode;
  resetStartingPosition();
  $('modeDemoBtn').classList.toggle('active', newMode === 'demo');
  $('modeLiveBtn').classList.toggle('active', newMode === 'live');
  $('liveSetupCard').classList.toggle('hidden', newMode !== 'live');
  $('playerEngineLabel').textContent = newMode === 'live' ? (state.sdkReady ? 'Spotify SDK' : 'Web API') : 'Preview';

  if (newMode === 'live') {
    initLiveSpotify();
  } else {
    state.selectedTargetIds = new Set(['demo_bball']);
    renderFolderDropdowns();
    renderLibrarySelectors();
  }
}

function updateTutorialSlide(idx) {
  state.tutSlide = Math.max(0, Math.min(2, idx));
  [0, 1, 2].forEach(i => {
    $(`tutSlide${i}`).classList.toggle('hidden', i !== state.tutSlide);
  });
  $('tutDots').querySelectorAll('.tut-dot').forEach((d, i) => {
    d.classList.toggle('active', i === state.tutSlide);
  });
  $('tutPrevBtn').disabled = state.tutSlide === 0;
  $('tutNextBtn').textContent = state.tutSlide === 2 ? 'Done ✓' : 'Next →';
}

/* ---------- Wire Events & Global Keyboard Isolation ---------- */
function initApp() {
  $('redirectUriText').textContent = getRedirectUri();
  loadLocalState();
  initSwipeGestures();
  setWorkflow('sort');
  renderFolderDropdowns();
  renderLibrarySelectors();

  if (!localStorage.getItem('tunder_seen_tutorial')) {
    $('tutorialModal').classList.add('open');
    localStorage.setItem('tunder_seen_tutorial', '1');
  }

  $('tabSortBtn').addEventListener('click', () => setWorkflow('sort'));
  $('tabReviewBtn').addEventListener('click', () => setWorkflow('review'));

  $('modeDemoBtn').addEventListener('click', () => { exitToSetup(); switchMode('demo'); });
  $('modeLiveBtn').addEventListener('click', () => { exitToSetup(); switchMode('live'); });

  $('copyUriBtn').addEventListener('click', () => {
    navigator.clipboard?.writeText(getRedirectUri());
    showToast('Redirect URI copied!');
  });
  $('connectSpotifyBtn').addEventListener('click', startSpotifyLogin);
  $('refreshPlaylistsBtn').addEventListener('click', async () => {
    await fetchLivePlaylists();
    showToast('Library refreshed');
  });
  $('disconnectSpotifyBtn').addEventListener('click', () => {
    stopAudioEngine(true);
    localStorage.removeItem('tunder_spotify_token');
    localStorage.removeItem('tunder_pkce_verifier');
    state.token = null;
    state.user = null;
    state.livePlaylists = [];
    state.trackCache = {};
    initLiveSpotify();
    showToast('Disconnected & local Spotify tokens wiped.');
  });
  $('connectPlayerBtn').addEventListener('click', activateMobileAndTransferPlayer);

  // Source & Destination search/folder/sort controls
  $('sourceTypeSelect').addEventListener('change', (e) => {
    const v = e.target.value;
    $('sourcePlaylistWrap').classList.toggle('hidden', v !== 'playlist');
    $('sourceGenreWrap').classList.toggle('hidden', v !== 'genre');
    $('startSongSection').classList.toggle('hidden', v === 'genre');
    resetStartingPosition();
  });
  $('sourcePlaylistSearch').addEventListener('input', renderLibrarySelectors);
  $('sourceFolderFilter').addEventListener('change', renderLibrarySelectors);
  $('sourcePlaylistSort').addEventListener('change', renderLibrarySelectors);
  $('sourcePlaylistSelect').addEventListener('change', resetStartingPosition);

  $('targetPlaylistSearch').addEventListener('input', renderLibrarySelectors);
  $('targetFolderFilter').addEventListener('change', renderLibrarySelectors);
  $('targetPlaylistSort').addEventListener('change', renderLibrarySelectors);

  // In-Session Order & Step Direction controls
  $('triageOrderSelect').addEventListener('change', (e) => {
    e.currentTarget.blur();
    applyInSessionOrderChange(e.target.value);
  });
  $('triageStepDirBtn').addEventListener('click', (e) => {
    e.currentTarget.blur();
    state.stepDir = state.stepDir === 1 ? -1 : 1;
    updateStepDirUI();
    showToast(state.stepDir === 1 ? 'Swipes now move forward (Next)' : 'Swipes now move backward (Previous)');
  });

  // Folder Modal events
  $('folderModalBtn').addEventListener('click', openFolderModal);
  $('openFoldersFromSrcBtn').addEventListener('click', openFolderModal);
  $('closeFolderModalBtn').addEventListener('click', () => $('folderModal').classList.remove('open'));
  $('folderPlaylistSearch').addEventListener('input', renderFolderModalContent);
  $('createFolderBtn').addEventListener('click', () => {
    const name = $('newFolderNameInput').value.trim();
    if (!name) return;
    const id = 'f_' + Date.now();
    state.folders[id] = { id, mode: state.mode, name, playlistIds: [], hydrated: true };
    state.activeFolderEditId = id;
    $('newFolderNameInput').value = '';
    saveFolders();
    renderFolderDropdowns();
    renderFolderModalContent();
    showToast(`Created folder "${name}"`);
  });

  $('bulkFolderMatchBtn').addEventListener('click', () => {
    const activeFolder = state.folders[state.activeFolderEditId];
    if (!activeFolder) return;
    const rawLines = $('bulkFolderPasteInput').value
      .split('\n')
      .map(s => s.trim().toLowerCase())
      .filter(Boolean);
    if (!rawLines.length) {
      showToast('Paste at least one playlist name first.');
      return;
    }
    const allPlaylists = getActivePlaylists();
    activeFolder.playlistIds = activeFolder.playlistIds || [];
    let matchedCount = 0;
    for (const p of allPlaylists) {
      if (rawLines.includes(p.name.toLowerCase()) && !activeFolder.playlistIds.includes(p.id)) {
        activeFolder.playlistIds.push(p.id);
        matchedCount++;
      }
    }
    $('bulkFolderPasteInput').value = '';
    saveFolders();
    renderFolderDropdowns();
    renderLibrarySelectors();
    renderFolderModalContent();
    showToast(`Matched & added ${matchedCount} playlist(s) to "${activeFolder.name}"`);
  });

  // Genre chips active highlight + sync with text input
  const genreChips = document.querySelectorAll('.chip[data-genre]');
  genreChips.forEach(c => {
    c.addEventListener('click', () => {
      $('genreInput').value = c.dataset.genre;
      genreChips.forEach(x => x.classList.toggle('active', x === c));
    });
  });
  $('genreInput').addEventListener('input', (e) => {
    const val = e.target.value.trim().toLowerCase();
    genreChips.forEach(x => x.classList.toggle('active', x.dataset.genre.toLowerCase() === val));
  });

  $('orderTopBtn').addEventListener('click', () => {
    state.readOrder = 'top';
    $('orderTopBtn').classList.add('active');
    $('orderBottomBtn').classList.remove('active');
    resetStartingPosition();
  });
  $('orderBottomBtn').addEventListener('click', () => {
    state.readOrder = 'bottom';
    $('orderBottomBtn').classList.add('active');
    $('orderTopBtn').classList.remove('active');
    resetStartingPosition();
  });

  $('openStartPickerBtn').addEventListener('click', openStartingSongPicker);
  $('resetStartSongBtn').addEventListener('click', () => {
    resetStartingPosition();
    showToast('Reset to #1');
  });
  $('closeStartPickerBtn').addEventListener('click', () => $('startSongModal').classList.remove('open'));
  $('pickerSearchInput').addEventListener('input', renderPickerTrackRows);

  // Hover & click popover for "X selected" destination pill
  const selWrap = $('selectedTargetWrap');
  const selPop = $('selectedTargetsPopover');
  $('selectedTargetCount').addEventListener('click', (e) => {
    e.stopPropagation();
    selPop.classList.toggle('hidden');
  });
  selWrap.addEventListener('mouseenter', () => selPop.classList.remove('hidden'));
  selWrap.addEventListener('mouseleave', () => selPop.classList.add('hidden'));
  $('closeSelectedPopoverBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    selPop.classList.add('hidden');
  });
  document.addEventListener('click', (e) => {
    if (!selWrap.contains(e.target)) selPop.classList.add('hidden');
  });

  $('createPlaylistBtn').addEventListener('click', async () => {
    const name = $('newPlaylistName').value.trim();
    if (!name) return;
    if (state.mode === 'demo') {
      const id = 'demo_' + Date.now();
      state.demoPlaylists.push({ id, name, total: 0, url: 'https://open.spotify.com', tracks: [] });
      state.selectedTargetIds.add(id);
      $('newPlaylistName').value = '';
      renderLibrarySelectors();
      showToast(`Created "${name}"`);
    } else {
      if (!state.user) return showToast('Connect Spotify first.');
      try {
        const res = await spotifyFetch('https://api.spotify.com/v1/me/playlists', {
          method: 'POST',
          body: JSON.stringify({ name, public: false, description: 'Created with Tunder' })
        });
        if (!res.ok) throw new Error(`Could not create playlist (${res.status})`);
        const created = await res.json();
        state.livePlaylists.unshift({ id: created.id, name: created.name, total: 0, url: created.external_urls?.spotify || 'https://open.spotify.com' });
        state.selectedTargetIds.add(created.id);
        $('newPlaylistName').value = '';
        renderLibrarySelectors();
        showToast(`Created "${name}" on Spotify`);
      } catch (e) {
        showToast(e.message);
      }
    }
  });

  $('startSessionBtn').addEventListener('click', startNewSession);
  $('startReviewBtn').addEventListener('click', startReviewSession);
  $('backToSetupBtn').addEventListener('click', exitToSetup);
  $('finishToMenuBtn').addEventListener('click', exitToSetup);

  $('reviewUnsureBtn').addEventListener('click', () => {
    launchFromSession(state.activeSessionKey, { unsureOnly: true });
  });
  $('saveUnsureLaterBtn').addEventListener('click', () => {
    persistActiveSession();
    exitToSetup();
    showToast('Unsure pile saved for later.');
  });

  $('btnSkip').addEventListener('click', () => handleDecision('skip'));
  $('btnUnsure').addEventListener('click', () => handleDecision('unsure'));
  $('btnUndo').addEventListener('click', undoLastDecision);
  $('btnAdd').addEventListener('click', () => handleDecision('add'));

  $('btnPlayPause').addEventListener('click', (e) => { e.currentTarget.blur(); togglePlayPause(); });
  $('btnPrevTrack').addEventListener('click', (e) => {
    e.currentTarget.blur();
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderCurrentCard();
    } else {
      playCurrentTrack(0, true);
    }
  });
  $('btnNextTrack').addEventListener('click', (e) => {
    e.currentTarget.blur();
    if (state.currentIndex < state.queue.length - 1) {
      state.currentIndex += 1;
      renderCurrentCard();
    } else {
      showToast('Already at the last track in queue');
    }
  });

  $('seekSlider').addEventListener('input', (e) => seekToRatio(Number(e.target.value) / 1000));
  $('seekSlider').addEventListener('pointerup', (e) => e.currentTarget.blur());
  $('btnMute').addEventListener('click', (e) => {
    e.currentTarget.blur();
    const nextVol = state.muted ? 0.8 : 0;
    $('volumeSlider').value = nextVol * 100;
    updateVolume(nextVol);
  });
  $('volumeSlider').addEventListener('input', (e) => updateVolume(Number(e.target.value) / 100));
  $('volumeSlider').addEventListener('pointerup', (e) => e.currentTarget.blur());

  // Duplicate Modal
  $('dupSkipBtn').addEventListener('click', () => {
    $('dupModal').classList.remove('open');
    state.pendingDupTrack = null;
    handleDecision('skip');
  });
  $('dupAddAnywayBtn').addEventListener('click', () => {
    $('dupModal').classList.remove('open');
    state.pendingDupTrack = null;
    handleDecision('add', true);
  });

  // Tutorial Modal
  $('tutorialBtn').addEventListener('click', () => { updateTutorialSlide(0); $('tutorialModal').classList.add('open'); });
  $('tutCloseBtn').addEventListener('click', () => $('tutorialModal').classList.remove('open'));
  $('tutPrevBtn').addEventListener('click', () => updateTutorialSlide(state.tutSlide - 1));
  $('tutNextBtn').addEventListener('click', () => {
    if (state.tutSlide === 2) $('tutorialModal').classList.remove('open');
    else updateTutorialSlide(state.tutSlide + 1);
  });

  // Sync Modal
  $('syncModalBtn').addEventListener('click', () => $('syncModal').classList.add('open'));
  $('syncCloseBtn').addEventListener('click', () => $('syncModal').classList.remove('open'));
  $('sbSaveBtn').addEventListener('click', async () => {
    localStorage.setItem('tunder_sb_url', $('sbUrlInput').value.trim());
    localStorage.setItem('tunder_sb_key', $('sbKeyInput').value.trim());
    await pullCloudSync();
    await pushCloudSync();
    showToast('Cloud sync updated');
  });
  $('exportJsonBtn').addEventListener('click', () => {
    const payload = { sessions: state.sessions, folders: state.folders };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'tunder_backup.json';
    a.click();
  });
  $('importJsonInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (imported.sessions || imported.folders) {
          if (imported.sessions) state.sessions = { ...state.sessions, ...imported.sessions };
          if (imported.folders) state.folders = { ...state.folders, ...imported.folders };
        } else {
          state.sessions = { ...state.sessions, ...imported };
        }
        ensureSeedFolders();
        hydrateSeedFoldersWithLivePlaylists();
        saveSessions();
        renderFolderDropdowns();
        renderLibrarySelectors();
        showToast('Backup imported!');
      } catch (err) {
        showToast('Invalid JSON backup file');
      }
    };
    reader.readAsText(file);
  });

  window.addEventListener('pagehide', () => stopAudioEngine(true));

  // Global Capture-Phase Keyboard Handler
  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' && document.activeElement.type !== 'range') return;
    if (tag === 'TEXTAREA' || tag === 'SELECT') return;
    if ($('triageView').classList.contains('hidden')) return;
    if ($('dupModal').classList.contains('open')) return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      e.stopPropagation();
      if (document.activeElement) document.activeElement.blur();
      undoLastDecision();
      return;
    }

    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', ' '].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      if (document.activeElement) document.activeElement.blur();
      if (e.key === 'ArrowRight') handleDecision('add');
      else if (e.key === 'ArrowLeft') handleDecision('skip');
      else if (e.key === 'ArrowUp') handleDecision('unsure');
      else if (e.key === ' ') togglePlayPause();
    }
  }, true);

  handleOAuthCallback();
}

initApp();
