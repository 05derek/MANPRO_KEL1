import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Sequelize, DataTypes } from 'sequelize';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Inisialisasi Koneksi Sequelize ke PostgreSQL
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: false
  }
);

// Model Court (Lapangan)
const Court = sequelize.define('Court', {
  name: { type: DataTypes.STRING, allowNull: false },
  sport: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.INTEGER, allowNull: false },
  image: { type: DataTypes.STRING },
  location: { type: DataTypes.STRING },
  facilities: { type: DataTypes.TEXT },
  available_slots: { type: DataTypes.TEXT } // Menyimpan daftar jam dalam format JSON string
});

// Model Booking (Pemesanan)
const Booking = sequelize.define('Booking', {
  user_name: { type: DataTypes.STRING, allowNull: false },
  booking_date: { type: DataTypes.STRING, allowNull: false },
  time_slot: { type: DataTypes.STRING, allowNull: false },
  amount: { type: DataTypes.INTEGER, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: 'Terkonfirmasi' }
});

Court.hasMany(Booking, { foreignKey: 'court_id' });
Booking.belongsTo(Court, { foreignKey: 'court_id' });

// API 1: Ambil semua data lapangan
app.get('/api/courts', async (req, res) => {
  try {
    const courts = await Court.findAll();
    res.json(courts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API 2: Buat Pesanan Baru (Mencegah Double-Booking)
app.post('/api/bookings', async (req, res) => {
  try {
    const { court_id, user_name, booking_date, time_slot, amount } = req.body;

    const existingBooking = await Booking.findOne({
      where: { court_id, booking_date, time_slot }
    });

    if (existingBooking) {
      return res.status(400).json({ success: false, message: 'Maaf, slot waktu ini sudah dipesan orang lain!' });
    }

    const newBooking = await Booking.create({
      court_id,
      user_name,
      booking_date,
      time_slot,
      amount
    });

    res.json({ success: true, data: newBooking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API 3: Ambil daftar pesanan untuk Admin
app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      include: [{ model: Court, attributes: ['name', 'sport'] }],
      order: [['id', 'DESC']]
    });
    
    const formatted = bookings.map(b => ({
      id: b.id,
      court: b.Court ? b.Court.name : 'Lapangan',
      sport: b.Court ? b.Court.sport : '-',
      time: b.time_slot,
      user: b.user_name,
      status: b.status,
      amount: b.amount
    }));

    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API 4: Asisten AI terhubung langsung ke Google Gemini API
app.post('/api/ai-chat', async (req, res) => {
  try {
    const { message } = req.body;
    const apiKey = process.env.SPORTASYNC_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ success: false, reply: "API Key belum dikonfigurasi di file .env." });
    }

    // Panggil API Google Gemini
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    
    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Anda adalah Asisten Virtual SportaSync, platform booking lapangan olahraga (Futsal, Basket, Padel, Tenis) di Yogyakarta. Jawablah pertanyaan pengguna berikut dengan ramah dan ringkas dalam Bahasa Indonesia: ${message}`
          }]
        }]
      })
    });

    const data = await response.json();
    
    if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
      const reply = data.candidates[0].content.parts[0].text;
      res.json({ success: true, reply });
    } else {
      res.json({ success: true, reply: "Halo! Saya Asisten AI SportaSync. Ada yang bisa saya bantu terkait jadwal atau pemesanan lapangan?" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, reply: "Maaf, terjadi kesalahan saat menghubungi layanan AI." });
  }
});

// Sync Database dan Seed Data
const PORT = process.env.PORT || 5000;
sequelize.sync({ force: true }).then(async () => {
  console.log('📦 Database PostgreSQL berhasil disinkronkan via Sequelize!');

  const count = await Court.count();
  if (count === 0) {
    const defaultSlots = JSON.stringify([
      "08:00 - 09:00", "09:00 - 10:00", "10:00 - 11:00", "15:00 - 16:00",
      "16:00 - 17:00", "17:00 - 18:00", "19:00 - 20:00", "20:00 - 21:00"
    ]);

    await Court.bulkCreate([
      { name: 'Lapangan Futsal Champion', sport: 'Futsal', price: 120000, image: '⚽', location: 'Yogyakarta', facilities: 'Rumput Sintetis, Shower, AC', available_slots: defaultSlots },
      { name: 'Arena Basket Ballerz', sport: 'Basket', price: 100000, image: '🏀', location: 'Yogyakarta', facilities: 'Indoor Parquet, Scoreboard LED', available_slots: defaultSlots },
      { name: 'Padel Hub Central', sport: 'Padel', price: 150000, image: '🎾', location: 'Yogyakarta', facilities: 'Panoramic Glass, Premium Racket', available_slots: defaultSlots },
      { name: 'Tenis Court Grand', sport: 'Tenis', price: 130000, image: '🎾', location: 'Yogyakarta', facilities: 'Hard Court, Floodlight Pro', available_slots: defaultSlots }
    ]);
    console.log('🌱 Data awal lapangan & jam operasional berhasil diisi otomatis!');
  }

  app.listen(PORT, () => {
    console.log(`🚀 Server backend berjalan di http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Gagal terhubung ke database:', err);
}); 