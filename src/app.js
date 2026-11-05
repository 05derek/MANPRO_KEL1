// Konfigurasi langsung di dalam app.js (tanpa perlu file config.js terpisah)
const ENV = {
  APP_TITLE: "SportaSync",
  GROUP_NAME: "Kelompok 1 - Kelas A",
  DEVELOPER_NAME: "Derek Dzakir Cadudasa",
  DEVELOPER_NIM: "20240140018",
  UNIVERSITY: "Universitas Muhammadiyah Yogyakarta"
};

let currentTab = 'home';
let selectedSport = 'Semua';
let activeCourt = null;
let courtsData = [];
let bookingsData = [];

export async function initApp() {
  const titleEl = document.getElementById('app-title-header');
  if (titleEl) titleEl.innerText = ENV.APP_TITLE;
  
  const creditsEl = document.getElementById('footer-credits');
  if (creditsEl) creditsEl.innerHTML = `&copy; 2026 ${ENV.APP_TITLE} &middot; ${ENV.GROUP_NAME} &middot; ${ENV.DEVELOPER_NAME} (${ENV.DEVELOPER_NIM})`;

  await fetchCourts();
  await fetchBookings();
  setupNavigation();
  renderContent();
}

async function fetchCourts() {
  try {
    const res = await fetch('http://localhost:5000/api/courts');
    courtsData = await res.json();
  } catch (err) {
    console.error('Gagal memuat data lapangan:', err);
  }
}

async function fetchBookings() {
  try {
    const res = await fetch('http://localhost:5000/api/bookings');
    bookingsData = await res.json();
  } catch (err) {
    console.error('Gagal memuat data pesanan:', err);
  }
}

function setupNavigation() {
  ['home', 'catalog', 'chatbot', 'admin', 'team'].forEach(tab => {
    document.getElementById(`nav-${tab}`)?.addEventListener('click', () => switchTab(tab));
  });

  document.getElementById('logo-btn')?.addEventListener('click', () => switchTab('home'));
  document.getElementById('footer-home')?.addEventListener('click', () => switchTab('home'));
  document.getElementById('footer-catalog')?.addEventListener('click', () => switchTab('catalog'));
  document.getElementById('footer-admin')?.addEventListener('click', () => switchTab('admin'));
  document.getElementById('close-modal-btn')?.addEventListener('click', closeModal);
}

function switchTab(tab) {
  currentTab = tab;
  ['home', 'catalog', 'chatbot', 'admin', 'team'].forEach(t => {
    const el = document.getElementById(`nav-${t}`);
    if (el) {
      el.className = (t === tab) ? "text-emerald-400 font-bold border-b-2 border-emerald-400 pb-1" : "hover:text-emerald-300 transition";
    }
  });
  if (tab === 'catalog') fetchCourts();
  if (tab === 'admin') fetchBookings();
  renderContent();
}

async function renderContent() {
  const main = document.getElementById('main-content');
  if (!main) return;

  if (currentTab === 'home') {
    main.innerHTML = `
      <section class="bg-gradient-to-br from-forest-950 via-forest-900 to-emerald-950 text-white py-20 px-4 text-center">
        <div class="max-w-4xl mx-auto space-y-6">
          <span class="bg-emerald-600/30 border border-emerald-500/50 text-emerald-300 text-xs px-4 py-1.5 rounded-full uppercase tracking-widest font-semibold">
            Manajemen Proyek &middot; Platform Web Terintegrasi
          </span>
          <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight">Pemesanan Lapangan Olahraga + Asisten Virtual AI</h1>
          <p class="text-lg text-slate-300 max-w-2xl mx-auto">Solusi terpusat untuk mengatasi masalah pemesanan manual, bentrok jadwal, dan rekap pendapatan.</p>
          <div class="pt-4 flex flex-wrap justify-center gap-4">
            <button id="btn-hero-catalog" class="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-8 py-3 rounded-xl shadow-lg transition">Cari & Pesan Lapangan</button>
            <button id="btn-hero-chat" class="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-3 rounded-xl transition">Tanya Asisten AI</button>
          </div>
        </div>
      </section>
    `;
    document.getElementById('btn-hero-catalog')?.addEventListener('click', () => switchTab('catalog'));
    document.getElementById('btn-hero-chat')?.addEventListener('click', () => switchTab('chatbot'));

  } else if (currentTab === 'catalog') {
    const filtered = selectedSport === 'Semua' ? courtsData : courtsData.filter(c => c.sport === selectedSport);
    main.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 class="text-3xl font-bold text-forest-900">Katalog Lapangan Olahraga</h1>
            <p class="text-slate-600">Pilih kategori dan tentukan jadwal bermain Anda.</p>
          </div>
          <div class="flex gap-2 overflow-x-auto pb-2">
            ${['Semua', 'Futsal', 'Basket', 'Padel', 'Tenis'].map(sport => `
              <button data-sport="${sport}" class="btn-filter px-4 py-2 rounded-xl text-sm font-semibold transition ${selectedSport === sport ? 'bg-forest-900 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'}">${sport}</button>
            `).join('')}
          </div>
        </div>
        ${filtered.length === 0 ? `<div class="bg-white p-12 rounded-2xl text-center text-slate-500 border border-slate-200">Belum ada data lapangan yang termuat dari database. Pastikan server backend menyala.</div>` : `
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            ${filtered.map(court => `
              <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                <div class="h-40 bg-forest-800 flex items-center justify-center text-6xl">${court.image || '⚽'}</div>
                <div class="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <span class="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md uppercase">${court.sport}</span>
                    <h3 class="font-bold text-lg text-slate-800 mt-2">${court.name}</h3>
                    <p class="text-xs text-slate-500 mt-1">📍 ${court.location}</p>
                    <p class="text-xs text-slate-600 mt-3 bg-slate-50 p-2 rounded-lg border border-slate-100">${court.facilities}</p>
                  </div>
                  <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span class="text-xs text-slate-500 block">Mulai dari</span>
                      <span class="font-bold text-forest-900 text-lg">Rp ${court.price.toLocaleString('id-ID')}</span>
                    </div>
                    <button data-court-id="${court.id}" class="btn-book bg-forest-900 hover:bg-forest-800 text-white px-4 py-2 rounded-xl text-sm font-medium transition">Pesan Slot</button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;

    document.querySelectorAll('.btn-filter').forEach(btn => {
      btn.addEventListener('click', (e) => {
        selectedSport = e.target.getAttribute('data-sport');
        renderContent();
      });
    });

    document.querySelectorAll('.btn-book').forEach(btn => {
      btn.addEventListener('click', (e) => {
        openBooking(parseInt(e.target.getAttribute('data-court-id')));
      });
    });

  } else if (currentTab === 'chatbot') {
    main.innerHTML = `
      <div class="max-w-4xl mx-auto px-4 py-10">
        <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[600px]">
          <div class="bg-forest-900 text-white p-4 flex items-center space-x-3">
            <div class="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center font-bold">🤖</div>
            <div>
              <h3 class="font-bold">Asisten AI SportaSync</h3>
              <p class="text-xs text-emerald-300">Tanya jadwal, rekomendasi, atau informasi lapangan</p>
            </div>
          </div>
          
          <div id="chat-messages" class="flex-grow p-6 overflow-y-auto space-y-4 bg-slate-50 text-sm">
            <div class="flex items-start space-x-3">
              <div class="w-8 h-8 rounded-full bg-forest-900 text-white flex items-center justify-center text-xs font-bold">AI</div>
              <div class="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 max-w-md text-slate-700">
                Halo! Saya Asisten AI SportaSync. Ada yang bisa saya bantu seputar pemesanan lapangan?
              </div>
            </div>
          </div>

          <div class="p-4 bg-white border-t border-slate-200 flex gap-2">
            <input type="text" id="chat-input" placeholder="Ketik pertanyaan..." class="flex-grow border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-900"/>
            <button id="btn-send-chat" class="bg-forest-900 hover:bg-forest-800 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition">Kirim</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-send-chat')?.addEventListener('click', sendChatMessage);
    document.getElementById('chat-input')?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendChatMessage();
    });

  } else if (currentTab === 'admin') {
    main.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-forest-900">Dashboard Admin Pengelola</h1>
          <p class="text-slate-600">Rekap pendapatan harian dan pencegahan double-booking dari Database PostgreSQL.</p>
        </div>
        <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div class="p-6 border-b border-slate-200 flex items-center justify-between">
            <h3 class="font-bold text-lg text-slate-800">Daftar Pemesanan Lapangan Aktif</h3>
            <span class="text-xs bg-emerald-50 text-emerald-700 font-semibold px-3 py-1 rounded-full">Sequelize ORM Sync</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                  <th class="p-4">ID</th>
                  <th class="p-4">Pemesan</th>
                  <th class="p-4">Lapangan</th>
                  <th class="p-4">Jadwal Waktu</th>
                  <th class="p-4">Nominal</th>
                  <th class="p-4">Status</th>
                </tr>
              </thead>
              <tbody class="text-sm divide-y divide-slate-100">
                ${bookingsData.length === 0 ? `<tr><td colspan="6" class="p-4 text-center text-slate-400">Belum ada pesanan aktif.</td></tr>` : 
                  bookingsData.map(b => `
                    <tr class="hover:bg-slate-50">
                      <td class="p-4 font-medium text-slate-800">#${b.id}</td>
                      <td class="p-4 text-slate-700">${b.user}</td>
                      <td class="p-4 text-slate-700 font-semibold">${b.court}</td>
                      <td class="p-4 text-slate-600">${b.time}</td>
                      <td class="p-4 font-semibold text-forest-900">Rp ${b.amount.toLocaleString('id-ID')}</td>
                      <td class="p-4"><span class="bg-emerald-100 text-emerald-800 text-xs font-medium px-2.5 py-1 rounded-full">${b.status}</span></td>
                    </tr>
                  `).join('')
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  } else if (currentTab === 'team') {
    main.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="text-center mb-12">
          <span class="text-xs bg-emerald-100 text-emerald-800 font-semibold px-3 py-1 rounded-full uppercase tracking-wider">${ENV.GROUP_NAME}</span>
          <h1 class="text-3xl font-bold text-forest-900 mt-2">Tim Proyek ${ENV.APP_TITLE}</h1>
          <p class="text-slate-600 mt-1">${ENV.UNIVERSITY} &middot; Teknik Informatika</p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          ${[
            { name: ENV.DEVELOPER_NAME, nim: ENV.DEVELOPER_NIM, role: 'Front-End Developer' },
            { name: 'Abdullah Fattah', nim: '20250140008', role: 'Project Manager' },
            { name: 'Bima Baraja', nim: '20240140015', role: 'UI/UX Designer' },
            { name: 'Muhammad Daffa Marlan', nim: '20240140078', role: 'System Analyst' },
            { name: 'Rakha Miftahu Zahran', nim: '20240140053', role: 'Back-End Developer' },
            { name: 'Muhammad Adrian Pasha', nim: '20250140031', role: 'System Analyst' },
            { name: 'Muhammad Aqeel Nufail', nim: '20250140027', role: 'UI/UX Designer' },
            { name: 'Faiz Rizky Kurniawan', nim: '20240140012', role: 'Back-End Developer' },
          ].map(m => `
            <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-center">
              <div class="w-16 h-16 bg-forest-100 text-forest-800 rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">${m.name.charAt(0)}</div>
              <h3 class="font-bold text-slate-800">${m.name}</h3>
              <p class="text-xs text-slate-500 mt-1">${m.nim}</p>
              <span class="inline-block mt-3 bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">${m.role}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
}

async function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const container = document.getElementById('chat-messages');
  const text = input?.value.trim();
  if (!text || !container) return;

  container.innerHTML += `
    <div class="flex items-start justify-end space-x-3">
      <div class="bg-emerald-600 text-white p-4 rounded-2xl shadow-sm max-w-md">${text}</div>
    </div>
  `;
  input.value = '';
  container.scrollTop = container.scrollHeight;

  try {
    const res = await fetch('http://localhost:5000/api/ai-chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    });
    const data = await res.json();

    container.innerHTML += `
      <div class="flex items-start space-x-3">
        <div class="w-8 h-8 rounded-full bg-forest-900 text-white flex items-center justify-center text-xs font-bold">AI</div>
        <div class="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 max-w-md text-slate-700">${data.reply}</div>
      </div>
    `;
    container.scrollTop = container.scrollHeight;
  } catch (err) {
    console.error(err);
  }
}

function openBooking(courtId) {
  activeCourt = courtsData.find(c => c.id === courtId);
  if (!activeCourt) return;

  const modal = document.getElementById('booking-modal');
  const modalBody = document.getElementById('modal-body');
  if (!modal || !modalBody) return;

  let timeSlots = ["08:00 - 09:00", "09:00 - 10:00", "10:00 - 11:00", "15:00 - 16:00", "16:00 - 17:00", "17:00 - 18:00", "19:00 - 20:00", "20:00 - 21:00"];
  if (activeCourt.available_slots) {
    try { timeSlots = JSON.parse(activeCourt.available_slots); } catch(e){}
  }

  modalBody.innerHTML = `
    <span class="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md uppercase">Pemesanan Slot</span>
    <h2 class="text-2xl font-bold text-forest-900 mt-2">${activeCourt.name}</h2>
    <p class="text-slate-500 text-sm">${activeCourt.facilities}</p>
    <form id="booking-form" class="mt-6 space-y-4">
      <div>
        <label class="block text-xs font-semibold text-slate-600 uppercase mb-1">Nama Pemesan</label>
        <input type="text" id="book-name" value="${ENV.DEVELOPER_NAME}" required class="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm"/>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-semibold text-slate-600 uppercase mb-1">Tanggal</label>
          <input type="date" id="book-date" value="2026-06-15" class="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm"/>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 uppercase mb-1">Pilih Jam / Slot</label>
          <select id="book-time" class="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm">
            ${timeSlots.map(slot => `<option value="${slot}">${slot}</option>`).join('')}
          </select>
        </div>
      </div>
      <button type="submit" class="w-full bg-forest-900 hover:bg-forest-800 text-white font-semibold py-3 rounded-xl transition mt-4">Kirim ke Database PostgreSQL</button>
    </form>
  `;
  modal.classList.remove('hidden');

  document.getElementById('booking-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('book-name').value;
    const date = document.getElementById('book-date').value;
    const time = document.getElementById('book-time').value;

    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          court_id: activeCourt.id,
          user_name: name,
          booking_date: date,
          time_slot: time,
          amount: activeCourt.price
        })
      });

      const result = await response.json();
      if (result.success) {
        alert('Pesanan berhasil disimpan ke PostgreSQL!');
        closeModal();
        switchTab('admin');
      } else {
        alert(result.message);
      }
    } catch (err) {
      alert('Terjadi kesalahan koneksi ke server backend.');
    }
  });
}

function closeModal() {
  document.getElementById('booking-modal')?.classList.add('hidden');
}