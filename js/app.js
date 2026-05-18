// ============================================================
//  SIREHCARE – Static App Data Layer
//  Uses localStorage for persistence; demo credentials below
// ============================================================

// ── Demo Credentials ─────────────────────────────────────────
// User  : user1 / password123
// Admin : admin / admin123
const USERS  = [{ id: 1, userId: 'user1',  password: 'password123', name: 'Field User' }];
const ADMINS = [{ id: 1, adminId: 'admin', password: 'admin123',    name: 'Administrator' }];

// ── Reference Data ───────────────────────────────────────────
const ACTIVITIES = [
  { id: 1, name: 'Pruning' },
  { id: 2, name: 'Watering' },
  { id: 3, name: 'Fertilizing' },
  { id: 4, name: 'Pest Control' },
  { id: 5, name: 'Soil Aeration' },
];

const PLOTS = [
  { id: 1, name: 'Plot A', coordinate: '1.4635, 103.6415', color: '#2d7a4f' },
  { id: 2, name: 'Plot B', coordinate: '1.4640, 103.6425', color: '#7a4f2d' },
  { id: 3, name: 'Plot C', coordinate: '1.4625, 103.6430', color: '#2d4f7a' },
];

const LOCATIONS = [
  { id: 1, plotId: 1, name: 'North Entrance' },
  { id: 2, plotId: 1, name: 'South Trail'    },
  { id: 3, plotId: 2, name: 'Main Garden'    },
  { id: 4, plotId: 2, name: 'Pond Side'      },
  { id: 5, plotId: 3, name: 'Hilltop Zone'   },
  { id: 6, plotId: 3, name: 'Rest Area'      },
];

// ── Seed sample records on first load ────────────────────────
function seedData() {
  if (localStorage.getItem('sirehcare_seeded')) return;
  const now = new Date();
  const sample = [
    { id: 1, activityId: 1, plotId: 1, locationId: 1, date: '2024-03-15', time: '08:30', remarks: 'Routine pruning', image: '', createdAt: now.toISOString() },
    { id: 2, activityId: 2, plotId: 2, locationId: 3, date: '2024-03-16', time: '09:00', remarks: 'Morning watering', image: '', createdAt: now.toISOString() },
    { id: 3, activityId: 4, plotId: 3, locationId: 5, date: '2024-03-17', time: '10:15', remarks: 'Aphid treatment',  image: '', createdAt: now.toISOString() },
  ];
  localStorage.setItem('sirehcare_data', JSON.stringify(sample));
  localStorage.setItem('sirehcare_seeded', '1');
}

// ── CRUD helpers ─────────────────────────────────────────────
function getRecords()          { return JSON.parse(localStorage.getItem('sirehcare_data') || '[]'); }
function saveRecords(arr)      { localStorage.setItem('sirehcare_data', JSON.stringify(arr)); }

function addRecord(rec) {
  const arr = getRecords();
  rec.id = arr.length ? Math.max(...arr.map(r => r.id)) + 1 : 1;
  rec.createdAt = new Date().toISOString();
  arr.push(rec);
  saveRecords(arr);
  return rec;
}

function updateRecord(id, updates) {
  const arr = getRecords().map(r => r.id === id ? { ...r, ...updates } : r);
  saveRecords(arr);
}

function deleteRecord(id) {
  saveRecords(getRecords().filter(r => r.id !== id));
}

function getRecord(id) { return getRecords().find(r => r.id === id); }

// ── Lookup helpers ────────────────────────────────────────────
function getActivity(id)  { return ACTIVITIES.find(a => a.id === id) || {}; }
function getPlot(id)      { return PLOTS.find(p => p.id === id) || {}; }
function getLocation(id)  { return LOCATIONS.find(l => l.id === id) || {}; }
function getLocationsForPlot(plotId) { return LOCATIONS.filter(l => l.plotId === plotId); }

// ── Auth helpers ──────────────────────────────────────────────
function getSession()    { return JSON.parse(sessionStorage.getItem('sirehcare_session') || 'null'); }
function setSession(obj) { sessionStorage.setItem('sirehcare_session', JSON.stringify(obj)); }
function clearSession()  { sessionStorage.removeItem('sirehcare_session'); }

function requireUser() {
  const s = getSession();
  if (!s || s.role !== 'user') { location.href = 'user-login.html'; return null; }
  return s;
}
function requireAdmin() {
  const s = getSession();
  if (!s || s.role !== 'admin') { location.href = 'admin-login.html'; return null; }
  return s;
}

function loginUser(userId, password) {
  const u = USERS.find(u => u.userId === userId && u.password === password);
  if (u) { setSession({ role: 'user', id: u.id, name: u.name }); return true; }
  return false;
}
function loginAdmin(adminId, password) {
  const a = ADMINS.find(a => a.adminId === adminId && a.password === password);
  if (a) { setSession({ role: 'admin', id: a.id, name: a.name }); return true; }
  return false;
}

// ── Nav helper: active class ──────────────────────────────────
function highlightNav() {
  const page = location.pathname.split('/').pop();
  document.querySelectorAll('.nav-link').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
}

// ── Format helpers ────────────────────────────────────────────
function fmtDate(d)     { if (!d) return '—'; const dt = new Date(d); return dt.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}); }
function fmtTime(t)     { if (!t) return '—'; return t.slice(0,5); }

// ── Init ──────────────────────────────────────────────────────
seedData();
