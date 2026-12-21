const ENV = { APP_TITLE: 'SportaSync' };
// URL backend: bisa di-override via env VITE_API_URL (untuk deployment), default localhost untuk development
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const SPORTS = ['Futsal', 'Basket', 'Padel', 'Tenis'];
const SPORT_THEME = {
  Futsal: 'from-emerald-400 to-teal-600',
  Basket: 'from-orange-400 to-rose-500',
  Padel: 'from-sky-400 to-indigo-500',
  Tenis: 'from-lime-300 to-emerald-500'
};
const SPORT_ICON = { Futsal: 'futsal', Basket: 'basket', Padel: 'padel', Tenis: 'tennis' };
const DEFAULT_SLOTS = ['08:00 - 09:00', '09:00 - 10:00', '10:00 - 11:00', '15:00 - 16:00', '16:00 - 17:00', '17:00 - 18:00', '19:00 - 20:00', '20:00 - 21:00'];
const NAV_TABS = ['home', 'catalog', 'schedule', 'orders'];

/* ===================== Ikon SVG ===================== */

const ICONS = {
  bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M13 5v2M13 11v2M13 17v2"/>',
  trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 17v4M17 19h4"/>',
  money: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  futsal: '<circle cx="12" cy="12" r="10"/><path d="M12 8l3.8 2.8-1.4 4.4H9.6l-1.4-4.4z"/><path d="M12 8V2.2M15.8 10.8l5.6-1.8M14.4 15.2l3.4 4.8M9.6 15.2 6.2 20M8.2 10.8 2.6 9"/>',
  basket: '<circle cx="12" cy="12" r="10"/><path d="M12 2v20M2 12h20"/><path d="M4.9 4.9c3.5 3.5 3.5 10.7 0 14.2M19.1 4.9c-3.5 3.5-3.5 10.7 0 14.2"/>',
  padel: '<ellipse cx="9" cy="9" rx="6" ry="7.5" transform="rotate(-45 9 9)"/><path d="m14.5 14.5 5.5 5.5M18 21l3-3"/><path d="M7.5 6.5h.01M10.5 8h.01M6.5 10h.01M9.5 11.5h.01M8.5 8.5h.01"/>',
  tennis: '<circle cx="12" cy="12" r="10"/><path d="M5 4.5c4.5 3.5 4.5 11.5 0 15M19 4.5c-4.5 3.5-4.5 11.5 0 15"/>'
};

const ic = (name, cls = 'w-5 h-5', sw = 2) =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
const sportIc = (sport, cls, sw) => ic(SPORT_ICON[sport] || 'futsal', cls, sw);

/* ===================== State & helper ===================== */

let currentTab = 'home';
let selectedSport = 'Semua';
let searchQuery = '';
let sortBy = 'default';
let activeCourt = null;
let courtsData = [];
let bookingsData = [];
let stats = null;
let adminPin = sessionStorage.getItem('sporta_admin_pin') || '';
let adminError = '';
let adminView = 'bookings';
let schedule = { courtId: null, date: null, booked: [] };
let bookingState = { date: null, startSlot: null, endSlot: null, booked: [] };
let chatHistory = [];
let paymentTimer = null;

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rupiah = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
const todayStr = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
const fmtDate = (s) =>
  new Date(`${s}T00:00:00`).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const getSlots = (court) => {
  try {
    const parsed = JSON.parse(court?.available_slots);
    return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_SLOTS;
  } catch {
    return DEFAULT_SLOTS;
  }
};

async function api(path, { method = 'GET', body, headers = {} } = {}) {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...headers },
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    console.error(err);
    return { ok: false, status: 0, data: { message: 'Tidak bisa terhubung ke server. Pastikan backend menyala.' } };
  }
}

function toast(msg, type = 'ok') {
  const el = document.createElement('div');
  el.className = `fixed top-24 left-1/2 -translate-x-1/2 z-[60] px-5 py-3 rounded-full text-sm font-semibold shadow-xl fadeup ${type === 'ok' ? 'bg-ink text-white' : 'bg-red-600 text-white'}`;
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

/* ===================== Data ===================== */

async function fetchCourts() {
  const r = await api('/api/courts');
  if (r.ok && Array.isArray(r.data)) courtsData = r.data;
}

async function fetchStats() {
  const r = await api('/api/stats');
  if (r.ok) stats = r.data;
}

async function fetchBookings() {
  const r = await api('/api/bookings', { headers: { 'x-admin-pin': adminPin } });
  if (r.status === 401) {
    adminPin = '';
    sessionStorage.removeItem('sporta_admin_pin');
    return false;
  }
  if (r.ok && Array.isArray(r.data)) bookingsData = r.data;
  return r.ok;
}

async function loadAvailability() {
  if (!schedule.courtId) return;
  const r = await api(`/api/availability?court_id=${schedule.courtId}&date=${schedule.date}`);
  schedule.booked = r.ok ? r.data.booked || [] : [];
}

/* ===================== Init & navigasi ===================== */

export async function initApp() {
  const titleEl = document.getElementById('app-title-header');
  if (titleEl) titleEl.innerText = ENV.APP_TITLE;

  schedule.date = todayStr();
  setupNavigation();
  setupSecretAdmin();
  setupChatWidget();

  await Promise.all([fetchCourts(), fetchStats()]);
  switchTab(window.location.hash === '#admin' ? 'admin' : 'home');
}

function setupNavigation() {
  NAV_TABS.forEach((tab) => document.getElementById(`nav-${tab}`)?.addEventListener('click', () => switchTab(tab)));
  document.getElementById('logo-btn')?.addEventListener('click', () => switchTab('home'));
  document.getElementById('close-modal-btn')?.addEventListener('click', closeModal);
  document.getElementById('booking-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'booking-modal') closeModal();
  });
}

// Admin tersembunyi: klik logo 5x berturut-turut, atau buka URL dengan #admin
function setupSecretAdmin() {
  let clickCount = 0;
  let resetTimer;

  document.getElementById('logo-btn')?.addEventListener('click', () => {
    clickCount++;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { clickCount = 0; }, 1500);
    if (clickCount >= 5) {
      clickCount = 0;
      switchTab('admin');
    }
  });

  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#admin') switchTab('admin');
  });
}

function updateNavStyle() {
  NAV_TABS.forEach((t) => {
    const el = document.getElementById(`nav-${t}`);
    if (!el) return;
    el.className =
      'px-3 sm:px-4 py-2 rounded-full whitespace-nowrap transition ' +
      (t === currentTab ? 'bg-ink text-white' : 'text-zinc-600 hover:bg-zinc-100');
  });
}

async function switchTab(tab) {
  currentTab = tab;
  updateNavStyle();

  if (tab !== 'admin' && window.location.hash === '#admin') {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }

  if (tab === 'home') await Promise.all([fetchCourts(), fetchStats()]);
  if (tab === 'catalog') await fetchCourts();
  if (tab === 'schedule') {
    if (!courtsData.length) await fetchCourts();
    if (!schedule.courtId && courtsData[0]) schedule.courtId = courtsData[0].id;
    await loadAvailability();
  }
  if (tab === 'admin' && adminPin) await Promise.all([fetchBookings(), fetchCourts()]);

  renderContent();
  window.scrollTo({ top: 0 });
}

function renderContent() {
  const main = document.getElementById('main-content');
  if (!main) return;
  if (currentTab === 'home') renderHome(main);
  else if (currentTab === 'catalog') renderCatalog(main);
  else if (currentTab === 'schedule') renderSchedule(main);
  else if (currentTab === 'orders') renderOrders(main);
  else if (currentTab === 'admin') renderAdmin(main);
}

/* ===================== Komponen kartu lapangan ===================== */

function courtCard(court) {
  const facilities = String(court.facilities || '')
    .split(',')
    .map((f) => f.trim())
    .filter(Boolean)
    .map((f) => `<span class="text-[11px] bg-cream text-zinc-600 px-2.5 py-1 rounded-full">${esc(f)}</span>`)
    .join('');

  return `
    <div class="group bg-white rounded-3xl border border-black/5 overflow-hidden flex flex-col hover:shadow-2xl hover:-translate-y-1.5 transition duration-300">
      <div class="relative h-44 bg-gradient-to-br ${SPORT_THEME[court.sport] || 'from-zinc-400 to-zinc-600'} flex items-center justify-center text-white">
        ${sportIc(court.sport, 'w-24 h-24 opacity-90 group-hover:scale-110 transition duration-300', 1.2)}
        <span class="absolute top-3 left-3 bg-white/90 backdrop-blur text-ink text-[11px] font-bold px-3 py-1 rounded-full">${esc(court.sport)}</span>
      </div>
      <div class="p-5 flex-grow flex flex-col">
        <h3 class="font-bold text-lg leading-snug">${esc(court.name)}</h3>
        <p class="text-xs text-zinc-500 mt-1 flex items-center gap-1">${ic('pin', 'w-3.5 h-3.5')} ${esc(court.location)}</p>
        <div class="mt-3 flex flex-wrap gap-1.5">${facilities}</div>
        <div class="mt-auto pt-5 flex items-end justify-between">
          <div>
            <span class="text-[11px] text-zinc-500 block">Mulai dari</span>
            <span class="font-extrabold text-lg">${rupiah(court.price)}<span class="text-xs font-medium text-zinc-500"> / jam</span></span>
          </div>
          <button data-court-id="${court.id}" class="bg-ink text-white px-4 py-2.5 rounded-full text-sm font-semibold hover:bg-neon hover:text-ink transition">Pesan</button>
        </div>
      </div>
    </div>`;
}

function bindCourtButtons(root) {
  root.querySelectorAll('[data-court-id]').forEach((btn) => {
    btn.addEventListener('click', () => openBooking(parseInt(btn.dataset.courtId)));
  });
}

/* ===================== Beranda ===================== */

function renderHome(main) {
  const nCourts = stats?.courts ?? courtsData.length;
  const nSports = stats?.sports ?? new Set(courtsData.map((c) => c.sport)).size;
  const nBookings = stats?.bookings ?? 0;
  const countBySport = (s) => courtsData.filter((c) => c.sport === s).length;

  main.innerHTML = `
    <!-- Hero -->
    <section class="max-w-6xl mx-auto px-5 pt-10 lg:pt-16 grid lg:grid-cols-2 gap-12 items-center">
      <div class="fadeup">
        <span class="inline-flex items-center gap-2 bg-white border border-black/5 shadow-sm rounded-full pl-2 pr-4 py-1.5 text-xs font-semibold">
          <span class="bg-neon text-ink rounded-full px-2 py-0.5">BARU</span>
          Booking lapangan + Asisten AI
        </span>
        <h1 class="mt-6 text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.05]">
          Main lebih seru,<br/>
          <span class="relative inline-block">
            <span class="relative z-10">tanpa ribet</span>
            <span class="absolute left-0 right-0 bottom-1 h-4 bg-neon -z-0 rounded"></span>
          </span> booking.
        </h1>
        <p class="mt-6 text-lg text-zinc-600 max-w-lg">
          Pesan lapangan futsal, basket, padel, dan tenis dalam hitungan detik. Tanpa bentrok jadwal, tanpa catatan manual.
        </p>
        <div class="mt-8 flex flex-wrap items-center gap-3">
          <button id="btn-hero-catalog" class="inline-flex items-center gap-2 bg-ink text-white font-bold px-8 py-4 rounded-full shadow-xl shadow-black/20 hover:-translate-y-0.5 hover:bg-zinc-800 transition">
            Cari & Pesan Lapangan ${ic('arrow', 'w-4 h-4', 2.5)}
          </button>
          <button id="btn-hero-schedule" class="inline-flex items-center gap-2 bg-white border border-black/5 font-bold px-7 py-4 rounded-full hover:bg-zinc-100 transition">
            ${ic('calendar', 'w-4 h-4')} Cek Jadwal
          </button>
        </div>
        <div class="mt-12 grid grid-cols-3 gap-4 max-w-md">
          <div><div class="text-3xl font-extrabold">${nCourts}</div><div class="text-xs text-zinc-500 mt-1">Lapangan</div></div>
          <div><div class="text-3xl font-extrabold">${nSports}</div><div class="text-xs text-zinc-500 mt-1">Cabang olahraga</div></div>
          <div><div class="text-3xl font-extrabold">${nBookings}</div><div class="text-xs text-zinc-500 mt-1">Total pesanan</div></div>
        </div>
      </div>

      <div class="relative h-[420px] lg:h-[520px] fadeup">
        <div class="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-ink via-zinc-900 to-emerald-900 overflow-hidden shadow-2xl">
          <div class="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-neon/30 blur-3xl"></div>
          <div class="absolute -bottom-24 -left-10 w-72 h-72 rounded-full bg-emerald-400/20 blur-3xl"></div>
          <div class="absolute inset-0 flex items-center justify-center text-neon/80">${ic('futsal', 'w-56 h-56 md:w-64 md:h-64', 0.7)}</div>
        </div>
        <div class="floaty absolute -left-4 top-10 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
          <div class="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-400 to-rose-500 text-white flex items-center justify-center">${ic('basket', 'w-6 h-6')}</div>
          <div><div class="text-sm font-bold">Arena Basket</div><div class="text-xs text-zinc-500">Slot 19:00 tersedia</div></div>
        </div>
        <div class="floaty-2 absolute -right-3 bottom-16 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
          <div class="w-11 h-11 rounded-xl bg-neon text-ink flex items-center justify-center">${ic('check', 'w-6 h-6', 2.5)}</div>
          <div><div class="text-sm font-bold">Pesanan terkonfirmasi</div><div class="text-xs text-zinc-500">Tanpa bentrok jadwal</div></div>
        </div>
      </div>
    </section>

    <!-- Kategori olahraga -->
    <section class="max-w-6xl mx-auto px-5 mt-24">
      <div class="flex items-end justify-between gap-4">
        <div>
          <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight">Pilih olahragamu</h2>
          <p class="mt-2 text-zinc-600">Empat cabang olahraga, semua bisa dipesan dari satu tempat.</p>
        </div>
      </div>
      <div class="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
        ${SPORTS.map((s) => `
          <button data-sport-go="${s}" class="group text-left rounded-3xl p-6 text-white bg-gradient-to-br ${SPORT_THEME[s]} hover:-translate-y-1 hover:shadow-2xl transition duration-300">
            ${sportIc(s, 'w-12 h-12 group-hover:scale-110 transition', 1.5)}
            <div class="mt-8 text-xl font-extrabold">${s}</div>
            <div class="text-sm opacity-90">${countBySport(s)} lapangan</div>
          </button>
        `).join('')}
      </div>
    </section>

    <!-- Lapangan pilihan -->
    ${courtsData.length ? `
    <section class="max-w-6xl mx-auto px-5 mt-24">
      <div class="flex items-end justify-between gap-4">
        <div>
          <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight">Lapangan pilihan</h2>
          <p class="mt-2 text-zinc-600">Langsung pesan tanpa perlu mencari lagi.</p>
        </div>
        <button id="btn-see-all" class="hidden sm:inline-flex items-center gap-2 text-sm font-bold hover:underline">Lihat semua ${ic('arrow', 'w-4 h-4', 2.5)}</button>
      </div>
      <div id="home-courts" class="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${courtsData.slice(0, 4).map(courtCard).join('')}
      </div>
    </section>` : ''}

    <!-- Cara kerja -->
    <section class="max-w-6xl mx-auto px-5 mt-24">
      <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight">Cara kerja</h2>
      <p class="mt-2 text-zinc-600">Tiga langkah, selesai dalam hitungan menit.</p>
      <div class="mt-8 grid md:grid-cols-3 gap-5">
        ${[
          { n: '01', t: 'Pilih lapangan', d: 'Cari berdasarkan olahraga, nama, atau harga di halaman Katalog.' },
          { n: '02', t: 'Tentukan jadwal', d: 'Pilih tanggal dan jam. Slot yang sudah terisi otomatis ditandai.' },
          { n: '03', t: 'Konfirmasi', d: 'Pesanan langsung tercatat dan bisa dipantau di Pesanan Saya.' }
        ].map((s) => `
          <div class="bg-white rounded-3xl p-7 border border-black/5">
            <div class="text-5xl font-extrabold text-neon" style="-webkit-text-stroke:1.5px #0B0F0E">${s.n}</div>
            <h3 class="mt-4 font-bold text-lg">${s.t}</h3>
            <p class="mt-2 text-sm text-zinc-600 leading-relaxed">${s.d}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- Fitur -->
    <section class="max-w-6xl mx-auto px-5 mt-24">
      <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight">Kenapa SportaSync</h2>
      <div class="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        ${[
          { i: 'bolt', t: 'Booking instan', d: 'Pilih lapangan, tanggal, dan jam. Pesanan langsung tersimpan di database.' },
          { i: 'shield', t: 'Anti double-booking', d: 'Slot yang sudah dipesan ditolak otomatis, jadi tidak ada jadwal yang bentrok.' },
          { i: 'calendar', t: 'Cek jadwal langsung', d: 'Lihat slot kosong dan terisi per lapangan di tanggal yang kamu mau.' },
          { i: 'ticket', t: 'Pesanan Saya', d: 'Pantau semua pesananmu dan batalkan kapan saja sebelum hari bermain.' },
          { i: 'sparkle', t: 'Asisten AI', d: 'Bingung memilih? Tanya asisten AI lewat bubble chat di kiri bawah.' },
          { i: 'money', t: 'Harga transparan', d: 'Harga per jam tertera jelas di setiap lapangan, tanpa biaya tersembunyi.' }
        ].map((f) => `
          <div class="bg-white rounded-3xl p-7 border border-black/5 hover:shadow-xl hover:-translate-y-1 transition">
            <div class="w-12 h-12 rounded-2xl bg-ink text-neon flex items-center justify-center">${ic(f.i, 'w-6 h-6')}</div>
            <h3 class="mt-5 font-bold text-lg">${f.t}</h3>
            <p class="mt-2 text-sm text-zinc-600 leading-relaxed">${f.d}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- FAQ -->
    <section class="max-w-3xl mx-auto px-5 mt-24">
      <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-center">Pertanyaan umum</h2>
      <div class="mt-8 space-y-3">
        ${[
          { q: 'Bagaimana cara memesan lapangan?', a: 'Buka Katalog, pilih lapangan, tekan Pesan, lalu isi nama, tanggal, dan jam. Pesanan langsung terkonfirmasi.' },
          { q: 'Bagaimana kalau slot sudah dipesan orang lain?', a: 'Slot yang terisi ditandai dan tidak bisa dipilih. Kamu bisa memilih jam lain atau lapangan lain.' },
          { q: 'Bisakah saya membatalkan pesanan?', a: 'Bisa. Buka Pesanan Saya, masukkan nama yang sama seperti saat memesan, lalu tekan Batalkan pada pesanan yang masih akan datang.' },
          { q: 'Apa yang bisa ditanyakan ke Asisten AI?', a: 'Rekomendasi lapangan, harga, fasilitas, dan cara memesan. Klik bubble chat di kiri bawah untuk mulai.' }
        ].map((f) => `
          <details class="group bg-white rounded-2xl border border-black/5 px-6 py-5">
            <summary class="flex items-center justify-between cursor-pointer font-bold list-none">
              ${f.q}
              <span class="ml-4 shrink-0 w-7 h-7 rounded-full bg-cream flex items-center justify-center text-lg group-open:rotate-45 transition">+</span>
            </summary>
            <p class="mt-3 text-sm text-zinc-600 leading-relaxed">${f.a}</p>
          </details>
        `).join('')}
      </div>
    </section>

    <!-- CTA -->
    <section class="max-w-6xl mx-auto px-5 mt-24">
      <div class="relative overflow-hidden rounded-[2.5rem] bg-ink text-white px-8 py-14 md:px-16 text-center">
        <div class="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-neon/25 blur-3xl"></div>
        <h2 class="relative text-3xl md:text-5xl font-extrabold tracking-tight">Siap main hari ini?</h2>
        <p class="relative mt-4 text-zinc-400 max-w-xl mx-auto">Amankan slot favoritmu sebelum diambil orang lain.</p>
        <button id="btn-cta" class="relative mt-8 inline-flex items-center gap-2 bg-neon text-ink font-bold px-8 py-4 rounded-full hover:scale-105 transition">
          Mulai Pesan ${ic('arrow', 'w-4 h-4', 2.5)}
        </button>
      </div>
    </section>
  `;

  document.getElementById('btn-hero-catalog')?.addEventListener('click', () => switchTab('catalog'));
  document.getElementById('btn-hero-schedule')?.addEventListener('click', () => switchTab('schedule'));
  document.getElementById('btn-see-all')?.addEventListener('click', () => switchTab('catalog'));
  document.getElementById('btn-cta')?.addEventListener('click', () => switchTab('catalog'));
  main.querySelectorAll('[data-sport-go]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSport = btn.dataset.sportGo;
      switchTab('catalog');
    });
  });
  const homeCourts = document.getElementById('home-courts');
  if (homeCourts) bindCourtButtons(homeCourts);
}

/* ===================== Katalog ===================== */

function getFilteredCourts() {
  const q = searchQuery.trim().toLowerCase();
  let list = courtsData.filter((c) => {
    const okSport = selectedSport === 'Semua' || c.sport === selectedSport;
    const okQuery = !q || [c.name, c.location, c.facilities, c.sport].some((v) => String(v || '').toLowerCase().includes(q));
    return okSport && okQuery;
  });
  if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
  if (sortBy === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function renderCatalog(main) {
  main.innerHTML = `
    <div class="max-w-6xl mx-auto px-5 pt-8 fadeup">
      <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight">Katalog Lapangan</h1>
      <p class="mt-3 text-zinc-600">Cari lapangan, bandingkan harga, lalu pesan.</p>

      <div class="mt-8 flex flex-col md:flex-row gap-3">
        <div class="relative flex-grow">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">${ic('search', 'w-5 h-5')}</span>
          <input id="catalog-search" type="text" value="${esc(searchQuery)}" placeholder="Cari nama, lokasi, atau fasilitas..." class="w-full bg-white border border-black/5 rounded-full pl-12 pr-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-ink"/>
        </div>
        <select id="catalog-sort" class="bg-white border border-black/5 rounded-full px-5 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-ink">
          <option value="default" ${sortBy === 'default' ? 'selected' : ''}>Urutkan: Rekomendasi</option>
          <option value="price-asc" ${sortBy === 'price-asc' ? 'selected' : ''}>Harga terendah</option>
          <option value="price-desc" ${sortBy === 'price-desc' ? 'selected' : ''}>Harga tertinggi</option>
          <option value="name" ${sortBy === 'name' ? 'selected' : ''}>Nama A-Z</option>
        </select>
      </div>

      <div id="catalog-chips" class="mt-5 flex gap-2 overflow-x-auto pb-2"></div>
      <p id="catalog-count" class="mt-3 text-sm text-zinc-500"></p>
      <div id="catalog-grid" class="mt-4"></div>
    </div>
  `;

  document.getElementById('catalog-search').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    updateCatalog();
  });
  document.getElementById('catalog-sort').addEventListener('change', (e) => {
    sortBy = e.target.value;
    updateCatalog();
  });
  updateCatalog();
}

function updateCatalog() {
  const chips = document.getElementById('catalog-chips');
  const grid = document.getElementById('catalog-grid');
  const count = document.getElementById('catalog-count');
  if (!chips || !grid || !count) return;

  chips.innerHTML = ['Semua', ...SPORTS].map((s) => `
    <button data-sport="${s}" class="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition ${selectedSport === s ? 'bg-ink text-white' : 'bg-white text-zinc-600 border border-black/5 hover:bg-zinc-100'}">
      ${s === 'Semua' ? '' : sportIc(s, 'w-4 h-4')}${s}
    </button>
  `).join('');
  chips.querySelectorAll('[data-sport]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSport = btn.dataset.sport;
      updateCatalog();
    });
  });

  const list = getFilteredCourts();
  count.textContent = `${list.length} lapangan ditemukan`;

  if (!list.length) {
    grid.innerHTML = `<div class="bg-white p-14 rounded-3xl text-center text-zinc-500 border border-black/5">
      ${courtsData.length ? 'Tidak ada lapangan yang cocok dengan pencarianmu.' : 'Belum ada data lapangan yang termuat. Pastikan server backend menyala.'}
    </div>`;
    return;
  }
  grid.innerHTML = `<div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">${list.map(courtCard).join('')}</div>`;
  bindCourtButtons(grid);
}

/* ===================== Cek Jadwal ===================== */

function renderSchedule(main) {
  const court = courtsData.find((c) => c.id === schedule.courtId);
  const slots = court ? getSlots(court) : [];
  const free = slots.filter((s) => !schedule.booked.includes(s)).length;

  main.innerHTML = `
    <div class="max-w-4xl mx-auto px-5 pt-8 fadeup">
      <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight">Cek Jadwal</h1>
      <p class="mt-3 text-zinc-600">Lihat slot kosong sebelum memesan.</p>

      ${!courtsData.length ? `
        <div class="mt-8 bg-white p-14 rounded-3xl text-center text-zinc-500 border border-black/5">Belum ada data lapangan. Pastikan server backend menyala.</div>
      ` : `
        <div class="mt-8 grid sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-zinc-500 uppercase mb-1.5">Lapangan</label>
            <select id="sch-court" class="w-full bg-white border border-black/5 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-ink">
              ${courtsData.map((c) => `<option value="${c.id}" ${c.id === schedule.courtId ? 'selected' : ''}>${esc(c.name)} (${esc(c.sport)})</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-zinc-500 uppercase mb-1.5">Tanggal</label>
            <input id="sch-date" type="date" value="${schedule.date}" min="${todayStr()}" class="w-full bg-white border border-black/5 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-ink"/>
          </div>
        </div>

        <div class="mt-6 bg-white rounded-3xl border border-black/5 p-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="font-bold text-lg">${esc(court?.name)}</h3>
              <p class="text-sm text-zinc-500">${fmtDate(schedule.date)}</p>
            </div>
            <span class="text-xs font-bold bg-neon/60 px-3 py-1.5 rounded-full">${free} dari ${slots.length} slot tersedia</span>
          </div>
          <div class="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
            ${slots.map((s) => {
              const taken = schedule.booked.includes(s);
              return taken
                ? `<div class="rounded-2xl bg-zinc-100 text-zinc-400 px-3 py-4 text-center text-sm font-semibold line-through">${esc(s)}<div class="text-[10px] mt-1 font-bold uppercase" style="text-decoration:none">Terisi</div></div>`
                : `<button data-slot="${esc(s)}" class="rounded-2xl bg-cream hover:bg-ink hover:text-white px-3 py-4 text-center text-sm font-semibold transition">${esc(s)}<div class="text-[10px] mt-1 font-bold uppercase opacity-60">Tersedia</div></button>`;
            }).join('')}
          </div>
          <p class="mt-5 text-xs text-zinc-500">Klik slot yang tersedia untuk langsung memesan.</p>
        </div>
      `}
    </div>
  `;

  document.getElementById('sch-court')?.addEventListener('change', async (e) => {
    schedule.courtId = parseInt(e.target.value);
    await loadAvailability();
    renderContent();
  });
  document.getElementById('sch-date')?.addEventListener('change', async (e) => {
    if (!e.target.value) return;
    schedule.date = e.target.value;
    await loadAvailability();
    renderContent();
  });
  main.querySelectorAll('[data-slot]').forEach((btn) => {
    btn.addEventListener('click', () => openBooking(schedule.courtId, schedule.date, btn.dataset.slot));
  });
}

/* ===================== Pesanan Saya ===================== */

function renderOrders(main) {
  const saved = localStorage.getItem('sporta_name') || '';
  main.innerHTML = `
    <div class="max-w-3xl mx-auto px-5 pt-8 fadeup">
      <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight">Pesanan Saya</h1>
      <p class="mt-3 text-zinc-600">Masukkan nama yang kamu pakai saat memesan.</p>

      <form id="orders-form" class="mt-8 flex gap-3">
        <div class="relative flex-grow">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">${ic('user', 'w-5 h-5')}</span>
          <input id="orders-name" type="text" value="${esc(saved)}" placeholder="Nama pemesan" required class="w-full bg-white border border-black/5 rounded-full pl-12 pr-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-ink"/>
        </div>
        <button type="submit" class="bg-ink text-white font-bold px-7 rounded-full hover:bg-zinc-800 transition">Cari</button>
      </form>

      <div id="orders-result" class="mt-6"></div>
    </div>
  `;

  document.getElementById('orders-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('orders-name').value.trim();
    if (name) searchOrders(name);
  });
  if (saved) searchOrders(saved);
}

async function searchOrders(name) {
  const box = document.getElementById('orders-result');
  if (!box) return;
  box.innerHTML = `<p class="text-sm text-zinc-500">Memuat pesanan...</p>`;

  const r = await api(`/api/my-bookings?name=${encodeURIComponent(name)}`);
  if (!r.ok) {
    box.innerHTML = `<div class="bg-white p-10 rounded-3xl text-center text-zinc-500 border border-black/5">${esc(r.data.message || 'Gagal memuat pesanan.')}</div>`;
    return;
  }

  const list = r.data;
  if (!list.length) {
    box.innerHTML = `<div class="bg-white p-14 rounded-3xl text-center text-zinc-500 border border-black/5">Belum ada pesanan atas nama <b>${esc(name)}</b>.</div>`;
    return;
  }

  const today = todayStr();
  box.innerHTML = `<div class="space-y-4">${list.map((b) => {
    const upcoming = b.date >= today;
    return `
      <div class="bg-white rounded-3xl border border-black/5 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div class="w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br ${SPORT_THEME[b.sport] || 'from-zinc-400 to-zinc-600'} text-white flex items-center justify-center">${sportIc(b.sport, 'w-8 h-8', 1.5)}</div>
        <div class="flex-grow min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="font-bold">${esc(b.court)}</h3>
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${upcoming ? 'bg-neon/60' : 'bg-zinc-100 text-zinc-500'}">${upcoming ? esc(b.status) : 'Selesai'}</span>
          </div>
          <p class="text-sm text-zinc-500 mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span class="inline-flex items-center gap-1">${ic('calendar', 'w-3.5 h-3.5')} ${fmtDate(b.date)}</span>
            <span class="inline-flex items-center gap-1">${ic('clock', 'w-3.5 h-3.5')} ${esc(b.time)}</span>
          </p>
        </div>
        <div class="flex sm:flex-col items-center sm:items-end justify-between gap-2">
          <span class="font-extrabold">${rupiah(b.amount)}</span>
          ${upcoming ? `<button data-cancel="${b.id}" class="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-full transition">${ic('trash', 'w-3.5 h-3.5')} Batalkan</button>` : ''}
        </div>
      </div>`;
  }).join('')}</div>`;

  box.querySelectorAll('[data-cancel]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Batalkan pesanan ini?')) return;
      const res = await api(`/api/bookings/${btn.dataset.cancel}`, { method: 'DELETE', body: { user_name: name } });
      if (res.ok) {
        toast('Pesanan dibatalkan');
        fetchStats();
        searchOrders(name);
      } else {
        toast(res.data.message || 'Gagal membatalkan pesanan', 'err');
      }
    });
  });
}

/* ===================== Admin (tersembunyi) ===================== */

function renderAdmin(main) {
  if (!adminPin) {
    main.innerHTML = `
      <div class="max-w-sm mx-auto px-5 pt-16 fadeup">
        <div class="bg-white rounded-3xl border border-black/5 p-8 text-center shadow-sm">
          <div class="w-14 h-14 mx-auto rounded-2xl bg-ink text-neon flex items-center justify-center">${ic('lock', 'w-7 h-7')}</div>
          <h1 class="mt-5 text-2xl font-extrabold">Akses Pengelola</h1>
          <p class="mt-1 text-sm text-zinc-500">Masukkan PIN untuk melanjutkan.</p>
          <form id="admin-form" class="mt-6 space-y-3">
            <input id="admin-pin" type="password" placeholder="PIN admin" required class="w-full bg-cream rounded-full px-5 py-3.5 text-sm text-center focus:outline-none focus:ring-2 focus:ring-ink"/>
            ${adminError ? `<p class="text-xs font-semibold text-red-600">${esc(adminError)}</p>` : ''}
            <button type="submit" class="w-full bg-ink text-white font-bold py-3.5 rounded-full hover:bg-zinc-800 transition">Masuk</button>
          </form>
        </div>
      </div>
    `;
    document.getElementById('admin-pin')?.focus();
    document.getElementById('admin-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const pin = document.getElementById('admin-pin').value;
      const r = await api('/api/admin/login', { method: 'POST', body: { pin } });
      if (r.ok) {
        adminPin = pin;
        adminError = '';
        sessionStorage.setItem('sporta_admin_pin', pin);
        switchTab('admin');
      } else {
        adminError = r.data.message || 'PIN salah.';
        renderContent();
      }
    });
    return;
  }

  const tabCls = (v) =>
    'px-5 py-2.5 rounded-full text-sm font-semibold transition ' +
    (adminView === v ? 'bg-ink text-white' : 'bg-white border border-black/5 text-zinc-600 hover:bg-zinc-100');

  main.innerHTML = `
    <div class="max-w-6xl mx-auto px-5 pt-8 fadeup">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span class="text-xs font-bold bg-ink text-neon px-3 py-1 rounded-full">ADMIN</span>
          <h1 class="mt-3 text-4xl font-extrabold tracking-tight">Dashboard Pengelola</h1>
          <p class="mt-2 text-zinc-600">Kelola lapangan dan pantau pesanan.</p>
        </div>
        <button id="btn-admin-exit" class="bg-ink text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-zinc-800 transition">Keluar</button>
      </div>

      <div class="mt-8 flex gap-2">
        <button id="adm-tab-bookings" class="${tabCls('bookings')}">Pesanan</button>
        <button id="adm-tab-courts" class="${tabCls('courts')}">Lapangan</button>
      </div>

      <div id="admin-body" class="mt-6"></div>
    </div>
  `;

  document.getElementById('btn-admin-exit')?.addEventListener('click', () => {
    adminPin = '';
    sessionStorage.removeItem('sporta_admin_pin');
    switchTab('home');
  });
  document.getElementById('adm-tab-bookings')?.addEventListener('click', () => { adminView = 'bookings'; renderContent(); });
  document.getElementById('adm-tab-courts')?.addEventListener('click', () => { adminView = 'courts'; renderContent(); });

  const body = document.getElementById('admin-body');
  if (adminView === 'courts') renderAdminCourts(body);
  else renderAdminBookings(body);
}

function renderAdminBookings(body) {
  const total = bookingsData.reduce((s, b) => s + (b.amount || 0), 0);
  const perCourt = {};
  bookingsData.forEach((b) => {
    perCourt[b.court] = perCourt[b.court] || { count: 0, revenue: 0 };
    perCourt[b.court].count++;
    perCourt[b.court].revenue += b.amount || 0;
  });
  const rows = Object.entries(perCourt).sort((a, b) => b[1].revenue - a[1].revenue);
  const maxRev = rows[0]?.[1].revenue || 1;
  const top = rows.slice().sort((a, b) => b[1].count - a[1].count)[0];

  body.innerHTML = `
    <div class="flex justify-end">
      <button id="btn-export" class="inline-flex items-center gap-2 bg-white border border-black/5 hover:bg-zinc-100 text-sm font-semibold px-5 py-2.5 rounded-full transition">${ic('download', 'w-4 h-4')} Ekspor CSV</button>
    </div>

    <div class="mt-4 grid sm:grid-cols-3 gap-5">
      <div class="bg-ink text-white rounded-3xl p-6">
        <div class="text-sm text-zinc-400">Total pesanan</div>
        <div class="text-4xl font-extrabold mt-2">${bookingsData.length}</div>
      </div>
      <div class="bg-neon text-ink rounded-3xl p-6">
        <div class="text-sm text-ink/60">Total pendapatan</div>
        <div class="text-3xl lg:text-4xl font-extrabold mt-2">${rupiah(total)}</div>
      </div>
      <div class="bg-white border border-black/5 rounded-3xl p-6">
        <div class="text-sm text-zinc-500">Lapangan terlaris</div>
        <div class="text-xl font-extrabold mt-2">${top ? esc(top[0]) : '-'}</div>
        <div class="text-xs text-zinc-500 mt-1">${top ? top[1].count + ' pesanan' : ''}</div>
      </div>
    </div>

    ${rows.length ? `
    <div class="mt-6 bg-white rounded-3xl border border-black/5 p-6">
      <h3 class="font-bold text-lg">Pendapatan per lapangan</h3>
      <div class="mt-5 space-y-4">
        ${rows.map(([name, v]) => `
          <div>
            <div class="flex justify-between text-sm mb-1.5"><span class="font-semibold">${esc(name)}</span><span class="text-zinc-500">${rupiah(v.revenue)} &middot; ${v.count} pesanan</span></div>
            <div class="h-2.5 bg-cream rounded-full overflow-hidden"><div class="h-full bg-ink rounded-full" style="width:${Math.max(4, (v.revenue / maxRev) * 100)}%"></div></div>
          </div>
        `).join('')}
      </div>
    </div>` : ''}

    <div class="mt-6 bg-white rounded-3xl border border-black/5 overflow-hidden">
      <div class="px-6 py-5 border-b border-zinc-100"><h3 class="font-bold text-lg">Daftar Pemesanan</h3></div>
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="text-zinc-500 text-xs uppercase tracking-wider bg-cream">
              <th class="p-4">ID</th><th class="p-4">Pemesan</th><th class="p-4">Lapangan</th><th class="p-4">Jadwal</th><th class="p-4">Nominal</th><th class="p-4">Status</th><th class="p-4"></th>
            </tr>
          </thead>
          <tbody class="text-sm divide-y divide-zinc-100">
            ${bookingsData.length === 0
              ? `<tr><td colspan="7" class="p-8 text-center text-zinc-400">Belum ada pesanan.</td></tr>`
              : bookingsData.map((b) => `
                <tr class="hover:bg-cream/60">
                  <td class="p-4 font-semibold">#${b.id}</td>
                  <td class="p-4">${esc(b.user)}</td>
                  <td class="p-4 font-semibold">${esc(b.court)}</td>
                  <td class="p-4 text-zinc-600 whitespace-nowrap">${esc(b.date)}<br/><span class="text-xs">${esc(b.time)}</span></td>
                  <td class="p-4 font-semibold">${rupiah(b.amount)}</td>
                  <td class="p-4"><span class="bg-neon/60 text-xs font-bold px-3 py-1 rounded-full">${esc(b.status)}</span></td>
                  <td class="p-4 text-right"><button data-del="${b.id}" aria-label="Hapus" class="text-red-500 hover:bg-red-50 p-2 rounded-full transition">${ic('trash', 'w-4 h-4')}</button></td>
                </tr>
              `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById('btn-export')?.addEventListener('click', exportCSV);
  body.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm(`Hapus pesanan #${btn.dataset.del}?`)) return;
      const r = await api(`/api/admin/bookings/${btn.dataset.del}`, { method: 'DELETE', headers: { 'x-admin-pin': adminPin } });
      if (r.ok) {
        toast('Pesanan dihapus');
        await fetchBookings();
        renderContent();
      } else {
        toast(r.data.message || 'Gagal menghapus', 'err');
      }
    });
  });
}

// Tab Lapangan: HANYA ada di dashboard admin (tambah & hapus lapangan)
function renderAdminCourts(body) {
  const inputCls = 'w-full bg-cream border border-transparent focus:border-ink focus:outline-none rounded-2xl px-4 py-3 text-sm';
  const label = 'block text-xs font-bold text-zinc-500 uppercase mb-1.5';

  body.innerHTML = `
    <div class="grid lg:grid-cols-5 gap-6">
      <form id="court-form" class="lg:col-span-2 bg-white rounded-3xl border border-black/5 p-6 space-y-4 h-fit">
        <h3 class="font-bold text-lg">Tambah Lapangan Baru</h3>
        <div>
          <label class="${label}">Nama Lapangan</label>
          <input id="cf-name" type="text" required placeholder="Contoh: Lapangan Futsal Garuda" class="${inputCls}"/>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="${label}">Olahraga</label>
            <select id="cf-sport" class="${inputCls}">
              ${SPORTS.map((s) => `<option value="${s}">${s}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="${label}">Harga / jam</label>
            <input id="cf-price" type="number" min="1" step="1000" required placeholder="120000" class="${inputCls}"/>
          </div>
        </div>
        <div>
          <label class="${label}">Lokasi</label>
          <input id="cf-location" type="text" placeholder="Yogyakarta" class="${inputCls}"/>
        </div>
        <div>
          <label class="${label}">Fasilitas (pisahkan dengan koma)</label>
          <input id="cf-facilities" type="text" placeholder="Shower, AC, Parkir" class="${inputCls}"/>
        </div>
        <div>
          <label class="${label}">Slot jam (satu baris satu slot)</label>
          <textarea id="cf-slots" rows="6" class="${inputCls}">${DEFAULT_SLOTS.join('\n')}</textarea>
        </div>
        <button type="submit" id="cf-submit" class="w-full bg-ink text-white font-bold py-3.5 rounded-full hover:bg-zinc-800 transition">Tambah Lapangan</button>
      </form>

      <div class="lg:col-span-3 bg-white rounded-3xl border border-black/5 overflow-hidden h-fit">
        <div class="px-6 py-5 border-b border-zinc-100"><h3 class="font-bold text-lg">Daftar Lapangan (${courtsData.length})</h3></div>
        <div class="divide-y divide-zinc-100">
          ${courtsData.length === 0
            ? `<p class="p-8 text-center text-zinc-400 text-sm">Belum ada lapangan.</p>`
            : courtsData.map((c) => `
              <div class="p-4 flex items-center gap-4">
                <div class="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br ${SPORT_THEME[c.sport] || 'from-zinc-400 to-zinc-600'} text-white flex items-center justify-center">${sportIc(c.sport, 'w-7 h-7', 1.5)}</div>
                <div class="flex-grow min-w-0">
                  <div class="font-bold truncate">${esc(c.name)}</div>
                  <div class="text-xs text-zinc-500">${esc(c.sport)} &middot; ${rupiah(c.price)} / jam &middot; ${esc(c.location)}</div>
                </div>
                <button data-del-court="${c.id}" aria-label="Hapus lapangan" class="text-red-500 hover:bg-red-50 p-2 rounded-full transition">${ic('trash', 'w-4 h-4')}</button>
              </div>
            `).join('')}
        </div>
      </div>
    </div>
  `;

  document.getElementById('court-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('cf-submit');
    btn.disabled = true;
    btn.textContent = 'Menyimpan...';

    const r = await api('/api/admin/courts', {
      method: 'POST',
      headers: { 'x-admin-pin': adminPin },
      body: {
        name: document.getElementById('cf-name').value,
        sport: document.getElementById('cf-sport').value,
        price: document.getElementById('cf-price').value,
        location: document.getElementById('cf-location').value,
        facilities: document.getElementById('cf-facilities').value,
        slots: document.getElementById('cf-slots').value.split('\n')
      }
    });

    if (r.ok && r.data.success) {
      toast('Lapangan berhasil ditambahkan');
      await Promise.all([fetchCourts(), fetchStats()]);
      renderContent();
    } else {
      toast(r.data.message || 'Gagal menambah lapangan', 'err');
      btn.disabled = false;
      btn.textContent = 'Tambah Lapangan';
    }
  });

  body.querySelectorAll('[data-del-court]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Hapus lapangan ini?')) return;
      const r = await api(`/api/admin/courts/${btn.dataset.delCourt}`, { method: 'DELETE', headers: { 'x-admin-pin': adminPin } });
      if (r.ok) {
        toast('Lapangan dihapus');
        await Promise.all([fetchCourts(), fetchStats()]);
        renderContent();
      } else {
        toast(r.data.message || 'Gagal menghapus lapangan', 'err');
      }
    });
  });
}

function exportCSV() {
  const rows = [
    ['ID', 'Pemesan', 'Lapangan', 'Tanggal', 'Jam', 'Nominal', 'Status'],
    ...bookingsData.map((b) => [b.id, b.user, b.court, b.date, b.time, b.amount, b.status])
  ];
  const csv = rows.map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = 'pesanan-sportasync.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ===================== Asisten AI (bubble chat) ===================== */

function setupChatWidget() {
  const bubble = document.getElementById('ai-bubble');
  const chat = document.getElementById('ai-chat');

  bubble?.addEventListener('click', () => {
    chat?.classList.toggle('hidden');
    if (!chat?.classList.contains('hidden')) document.getElementById('chat-input')?.focus();
  });
  document.getElementById('ai-close')?.addEventListener('click', () => chat?.classList.add('hidden'));
  document.getElementById('chat-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    sendChatMessage();
  });
  document.querySelectorAll('[data-q]').forEach((btn) => {
    btn.addEventListener('click', () => sendChatMessage(btn.dataset.q));
  });
}

function addChatMessage(text, role) {
  const container = document.getElementById('chat-messages');
  if (!container) return null;

  const row = document.createElement('div');
  const bubble = document.createElement('div');
  bubble.textContent = text;

  if (role === 'user') {
    row.className = 'flex items-start justify-end';
    bubble.className = 'bg-ink text-white p-3 rounded-2xl rounded-tr-sm max-w-[85%] whitespace-pre-wrap';
    row.appendChild(bubble);
  } else {
    row.className = 'flex items-start gap-2';
    const avatar = document.createElement('div');
    avatar.className = 'w-7 h-7 shrink-0 rounded-full bg-ink text-neon flex items-center justify-center text-[10px] font-bold';
    avatar.textContent = 'AI';
    bubble.className = 'bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm max-w-[85%] text-zinc-700 whitespace-pre-wrap';
    row.appendChild(avatar);
    row.appendChild(bubble);
  }

  container.appendChild(row);
  container.scrollTop = container.scrollHeight;
  return { row, bubble };
}

async function sendChatMessage(override) {
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('btn-send-chat');
  const text = (override ?? input?.value ?? '').trim();
  if (!text) return;

  document.getElementById('chat-suggest')?.classList.add('hidden');
  addChatMessage(text, 'user');
  if (input) input.value = '';
  if (sendBtn) sendBtn.disabled = true;

  const loading = addChatMessage('Sedang mengetik...', 'bot');
  const history = chatHistory.slice(-10);

  const r = await api('/api/ai-chat', { method: 'POST', body: { message: text, history } });
  const reply = r.data.reply || r.data.message || 'AI tidak mengembalikan jawaban.';
  if (loading) loading.bubble.textContent = reply;

  if (r.ok) {
    chatHistory.push({ role: 'user', content: text }, { role: 'assistant', content: reply });
  }
  if (sendBtn) sendBtn.disabled = false;
  const container = document.getElementById('chat-messages');
  if (container) container.scrollTop = container.scrollHeight;
}

/* ===================== Pemesanan (modal) ===================== */

async function openBooking(courtId, presetDate, presetSlot) {
  activeCourt = courtsData.find((c) => c.id === courtId);
  if (!activeCourt) return;

  bookingState = { date: presetDate || todayStr(), startSlot: presetSlot || null, endSlot: presetSlot || null, booked: [] };
  renderBookingModal();
  document.getElementById('booking-modal')?.classList.remove('hidden');
  await refreshModalSlots();
}

function renderBookingModal() {
  const modalBody = document.getElementById('modal-body');
  if (!modalBody || !activeCourt) return;

  const inputCls = 'w-full bg-cream border border-transparent focus:border-ink focus:outline-none rounded-2xl px-4 py-3 text-sm';

  modalBody.innerHTML = `
    <div class="flex items-center gap-4 pr-10">
      <div class="w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br ${SPORT_THEME[activeCourt.sport] || 'from-zinc-400 to-zinc-600'} text-white flex items-center justify-center">${sportIc(activeCourt.sport, 'w-8 h-8', 1.5)}</div>
      <div>
        <span class="text-[11px] font-bold bg-ink text-neon px-3 py-1 rounded-full uppercase">${esc(activeCourt.sport)}</span>
        <h2 class="text-xl font-extrabold mt-1.5 leading-tight">${esc(activeCourt.name)}</h2>
      </div>
    </div>
    <p class="text-zinc-500 text-sm mt-3">${esc(activeCourt.facilities)}</p>

    <form id="booking-form" class="mt-5 space-y-4">
      <div>
        <label class="block text-xs font-bold text-zinc-500 uppercase mb-1.5">Nama Pemesan</label>
        <input type="text" id="book-name" value="${esc(localStorage.getItem('sporta_name') || '')}" placeholder="Nama lengkap" required class="${inputCls}"/>
      </div>
      <div>
        <label class="block text-xs font-bold text-zinc-500 uppercase mb-1.5">Tanggal</label>
        <input type="date" id="book-date" value="${bookingState.date}" min="${todayStr()}" required class="${inputCls}"/>
      </div>
      <div>
        <label class="block text-xs font-bold text-zinc-500 uppercase mb-1.5">Jam Mulai</label>
        <select id="slot-start" class="${inputCls}"></select>
      </div>
      <div>
        <label class="block text-xs font-bold text-zinc-500 uppercase mb-1.5">Jam Selesai</label>
        <select id="slot-end" class="${inputCls}"></select>
      </div>
      <p id="slot-summary" class="text-xs text-zinc-500"></p>
      <div class="flex items-center justify-between pt-2">
        <span class="text-sm text-zinc-500">Total</span>
        <span id="book-total" class="text-2xl font-extrabold">${rupiah(activeCourt.price)}</span>
      </div>
      <button type="submit" id="book-submit" class="w-full bg-ink hover:bg-zinc-800 text-white font-bold py-4 rounded-full transition">Konfirmasi Pesanan</button>
    </form>
  `;

  paintSlots();

  document.getElementById('book-date').addEventListener('change', async (e) => {
    if (!e.target.value) return;
    bookingState.date = e.target.value;
    bookingState.startSlot = null;
    bookingState.endSlot = null;
    await refreshModalSlots();
  });
  document.getElementById('slot-start').addEventListener('change', (e) => {
    bookingState.startSlot = e.target.value || null;
    bookingState.endSlot = null;
    paintSlots();
  });
  document.getElementById('slot-end').addEventListener('change', (e) => {
    bookingState.endSlot = e.target.value || null;
    paintSlots();
  });
  document.getElementById('booking-form').addEventListener('submit', submitBooking);
}

function selectedSlots() {
  const slots = getSlots(activeCourt);
  const a = slots.indexOf(bookingState.startSlot);
  const b = slots.indexOf(bookingState.endSlot);
  if (a < 0 || b < 0 || b < a) return [];
  return slots.slice(a, b + 1);
}

// Rentang slot yang saling menyambung mulai dari startSlot (berhenti saat ada jeda jam)
function contiguousRunFrom(startSlot) {
  const slots = getSlots(activeCourt);
  const idx = slots.indexOf(startSlot);
  if (idx < 0) return [];
  const run = [slots[idx]];
  for (let i = idx + 1; i < slots.length; i++) {
    const prevEnd = run[run.length - 1].split(' - ')[1];
    const curStart = slots[i].split(' - ')[0];
    if (curStart !== prevEnd) break;
    run.push(slots[i]);
  }
  return run;
}

async function refreshModalSlots() {
  const r = await api(`/api/availability?court_id=${activeCourt.id}&date=${bookingState.date}`);
  bookingState.booked = r.ok ? r.data.booked || [] : [];
  if (bookingState.startSlot && bookingState.booked.includes(bookingState.startSlot)) {
    bookingState.startSlot = null;
    bookingState.endSlot = null;
  } else if (bookingState.endSlot && bookingState.booked.includes(bookingState.endSlot)) {
    bookingState.endSlot = null;
  }
  paintSlots();
}

function paintSlots() {
  const startSel = document.getElementById('slot-start');
  const endSel = document.getElementById('slot-end');
  if (!startSel || !endSel || !activeCourt) return;

  const slots = getSlots(activeCourt);
  const isTaken = (s) => bookingState.booked.includes(s);

  // Jam mulai: semua slot, yang terisi dinonaktifkan
  startSel.innerHTML = `<option value="">-- Pilih jam mulai --</option>` +
    slots.map((s) =>
      `<option value="${esc(s)}" ${bookingState.startSlot === s ? 'selected' : ''} ${isTaken(s) ? 'disabled' : ''}>${esc(s)}${isTaken(s) ? ' (terisi)' : ''}</option>`
    ).join('');

  // Jam selesai: hanya slot yang menyambung dari jam mulai, dan tidak melewati slot terisi
  const run = bookingState.startSlot ? contiguousRunFrom(bookingState.startSlot) : [];
  endSel.innerHTML = `<option value="">-- Pilih jam selesai --</option>` +
    run.map((s) => {
      const idx = run.indexOf(s);
      const spanTaken = run.slice(0, idx + 1).some(isTaken);
      return `<option value="${esc(s)}" ${bookingState.endSlot === s ? 'selected' : ''} ${spanTaken ? 'disabled' : ''}>${esc(s)}${spanTaken ? ' (terisi)' : ''}</option>`;
    }).join('');
  endSel.disabled = !run.length;

  const chosen = selectedSlots();
  const hours = chosen.length;
  const summary = document.getElementById('slot-summary');
  const totalEl = document.getElementById('book-total');
  if (summary) {
    summary.textContent = hours
      ? `${hours} jam · ${chosen[0].split(' - ')[0]} - ${chosen[chosen.length - 1].split(' - ')[1]}`
      : 'Minimal 1 jam. Pilih jam mulai lalu jam selesai.';
  }
  if (totalEl) totalEl.textContent = rupiah(activeCourt.price * hours);
}

async function submitBooking(e) {
  e.preventDefault();
  const name = document.getElementById('book-name').value.trim();
  if (!name) return toast('Nama pemesan wajib diisi', 'err');

  const slots = selectedSlots();
  if (!slots.length) return toast('Pilih jam mulai dan jam selesai (minimal 1 jam)', 'err');
  if (slots.some((s) => bookingState.booked.includes(s))) {
    toast('Ada jam yang sudah dipesan di rentang tersebut', 'err');
    await refreshModalSlots();
    return;
  }

  const btn = document.getElementById('book-submit');
  btn.disabled = true;
  btn.textContent = 'Memproses...';

  const r = await api('/api/bookings', {
    method: 'POST',
    body: {
      court_id: activeCourt.id,
      user_name: name,
      booking_date: bookingState.date,
      time_slots: slots
    }
  });

  if (r.ok && r.data.success) {
    localStorage.setItem('sporta_name', name);
    fetchStats();
    showTicket(r.data.data);
    initPayment(r.data.data.id, r.data.data.amount);
  } else {
    toast(r.data.message || 'Gagal menyimpan pesanan', 'err');
    btn.disabled = false;
    btn.textContent = 'Konfirmasi Pesanan';
    await refreshModalSlots();
  }
}

function showTicket(b) {
  const modalBody = document.getElementById('modal-body');
  if (!modalBody) return;

  modalBody.innerHTML = `
    <div class="text-center">
      <div class="w-16 h-16 mx-auto rounded-full bg-neon text-ink flex items-center justify-center">${ic('check', 'w-8 h-8', 3)}</div>
      <h2 class="mt-4 text-2xl font-extrabold">Pesanan Dibuat</h2>
      <p class="text-sm text-zinc-500 mt-1">Kode pesanan #${b.id}</p>
    </div>
    <div class="mt-6 bg-cream rounded-2xl p-5 space-y-3 text-sm">
      <div class="flex justify-between gap-4"><span class="text-zinc-500">Lapangan</span><span class="font-bold text-right">${esc(b.court)}</span></div>
      <div class="flex justify-between gap-4"><span class="text-zinc-500">Tanggal</span><span class="font-bold text-right">${fmtDate(b.date)}</span></div>
      <div class="flex justify-between gap-4"><span class="text-zinc-500">Jam</span><span class="font-bold">${esc(b.time)}</span></div>
      <div class="flex justify-between gap-4"><span class="text-zinc-500">Atas nama</span><span class="font-bold">${esc(b.user)}</span></div>
      <div class="flex justify-between gap-4 pt-3 border-t border-zinc-200"><span class="text-zinc-500">Total</span><span class="font-extrabold text-base">${rupiah(b.amount)}</span></div>
    </div>

    <div id="payment-box" class="mt-5 bg-white rounded-2xl border border-black/5 p-5 text-center">
      <div class="text-sm text-zinc-500">Menyiapkan pembayaran...</div>
    </div>

    <div class="mt-6 grid grid-cols-2 gap-3">
      <button id="ticket-orders" class="bg-ink text-white font-bold py-3.5 rounded-full hover:bg-zinc-800 transition">Lihat Pesanan</button>
      <button id="ticket-close" class="bg-cream font-bold py-3.5 rounded-full hover:bg-zinc-200 transition">Selesai</button>
    </div>
  `;

  document.getElementById('ticket-close')?.addEventListener('click', closeModal);
  document.getElementById('ticket-orders')?.addEventListener('click', () => {
    closeModal();
    switchTab('orders');
  });
}

/* ===================== Pembayaran (Midtrans QRIS) ===================== */

function clearPaymentTimer() {
  if (paymentTimer) {
    clearInterval(paymentTimer);
    paymentTimer = null;
  }
}

function initPayment(orderId, amount) {
  clearPaymentTimer();
  const box = document.getElementById('payment-box');
  if (!box) return;

  api('/api/payments/qris', {
    method: 'POST',
    body: { order_id: orderId, gross_amount: amount }
  }).then((r) => {
    if (r.ok && r.data.success && r.data.data.qr_image) {
      renderPaymentQR(box, r.data.data);
      pollPaymentStatus(orderId);
    } else {
      renderPaymentError(box, (r.data && r.data.message) || 'Gagal membuat pembayaran.');
    }
  });
}

function renderPaymentQR(box, data) {
  box.innerHTML = `
    <div class="text-sm font-bold text-ink mb-1">Scan QR untuk membayar</div>
    <div class="text-xs text-zinc-500 mb-3">GoPay &middot; OVO &middot; DANA &middot; ShopeePay &middot; LinkAja &middot; m-banking</div>
    <img src="${data.qr_image}" alt="QRIS" class="w-52 h-52 mx-auto rounded-xl border border-zinc-100"/>
    <div class="mt-3 text-sm font-bold">${rupiah(Number(data.gross_amount))}</div>
    <div class="text-xs text-zinc-500 mt-1">Status: <span id="pay-status" class="font-semibold">Menunggu Pembayaran</span></div>
    <div class="text-[11px] text-zinc-400 mt-2">QR berlaku sekitar 15 menit. Status akan ter-update otomatis setelah kamu membayar.</div>
  `;
}

function renderPaymentError(box, msg) {
  box.innerHTML = `
    <div class="text-sm font-semibold text-red-600">Pembayaran belum bisa dibuat</div>
    <div class="text-xs text-zinc-500 mt-1">${esc(msg)}</div>
  `;
}

function paymentStatusLabel(st) {
  const m = {
    settlement: 'Lunas',
    capture: 'Lunas',
    pending: 'Menunggu Pembayaran',
    expire: 'Kadaluarsa',
    deny: 'Gagal',
    cancel: 'Dibatalkan',
    failure: 'Gagal'
  };
  return m[st] || 'Menunggu Pembayaran';
}

function pollPaymentStatus(orderId) {
  clearPaymentTimer();
  let attempts = 0;
  const MAX_ATTEMPTS = 225; // 225 x 4 detik = 15 menit
  paymentTimer = setInterval(async () => {
    attempts++;
    if (attempts > MAX_ATTEMPTS) {
      clearPaymentTimer();
      return;
    }
    const r = await api(`/api/payments/status/${orderId}`);
    if (!r.ok || !r.data.success) return;

    const st = r.data.data.transaction_status;
    const el = document.getElementById('pay-status');
    if (el) el.textContent = paymentStatusLabel(st);

    const box = document.getElementById('payment-box');
    if (st === 'settlement' || st === 'capture') {
      clearPaymentTimer();
      if (box) {
        box.innerHTML = `
          <div class="w-14 h-14 mx-auto rounded-full bg-neon text-ink flex items-center justify-center">${ic('check', 'w-7 h-7', 3)}</div>
          <div class="mt-2 text-sm font-bold">Pembayaran Berhasil</div>
          <div class="text-xs text-zinc-500 mt-1">Pesanan kamu sudah Lunas. Sampai jumpa di lapangan!</div>
        `;
      }
    } else if (st === 'expire' || st === 'deny' || st === 'cancel' || st === 'failure') {
      clearPaymentTimer();
      if (box) {
        const txt = st === 'expire' ? 'QR kadaluarsa. Silakan buat ulang pesanan.' : 'Pembayaran gagal atau dibatalkan.';
        box.innerHTML = `
          <div class="text-sm font-semibold text-red-600">${txt}</div>
          <div class="text-xs text-zinc-500 mt-1">Kamu bisa memesan ulang lewat Katalog.</div>
        `;
      }
    }
  }, 4000);
}

function closeModal() {
  clearPaymentTimer();
  document.getElementById('booking-modal')?.classList.add('hidden');
  if (currentTab === 'schedule') loadAvailability().then(renderContent);
}