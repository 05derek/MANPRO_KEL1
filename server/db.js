import { Sequelize, DataTypes } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

// Koneksi Sequelize ke PostgreSQL
export const sequelize = new Sequelize(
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
export const Court = sequelize.define('Court', {
  name: { type: DataTypes.STRING, allowNull: false },
  sport: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.INTEGER, allowNull: false },
  image: { type: DataTypes.STRING },
  location: { type: DataTypes.STRING },
  facilities: { type: DataTypes.TEXT },
  available_slots: { type: DataTypes.TEXT } // daftar jam dalam format JSON string
});

// Model Booking (Pemesanan)
export const Booking = sequelize.define(
  'Booking',
  {
    user_name: { type: DataTypes.STRING, allowNull: false },
    booking_date: { type: DataTypes.STRING, allowNull: false },
    time_slot: { type: DataTypes.STRING, allowNull: false },
    amount: { type: DataTypes.INTEGER, allowNull: false },
    group_id: { type: DataTypes.STRING, allowNull: true },
    status: { type: DataTypes.STRING, defaultValue: 'Menunggu Pembayaran' }
  },
  {
    // Cegah double-booking di level database
    indexes: [{ unique: true, fields: ['court_id', 'booking_date', 'time_slot'] }]
  }
);

Court.hasMany(Booking, { foreignKey: 'court_id' });
Booking.belongsTo(Court, { foreignKey: 'court_id' });

const DEFAULT_SLOTS = JSON.stringify([
  '08:00 - 09:00',
  '09:00 - 10:00',
  '10:00 - 11:00',
  '15:00 - 16:00',
  '16:00 - 17:00',
  '17:00 - 18:00',
  '19:00 - 20:00',
  '20:00 - 21:00'
]);

// Hubungkan, sinkronkan tabel, dan isi data awal bila kosong
export async function connectDatabase() {
  await sequelize.authenticate();
  await sequelize.sync();

  // Migrasi ringan: tambah kolom group_id untuk mendukung pemesanan multi-jam.
  // Aman dijalankan berulang kali (dilewati jika kolom sudah ada).
  try {
    const table = await sequelize.getQueryInterface().describeTable(Booking.getTableName());
    if (!table.group_id) {
      await sequelize.getQueryInterface().addColumn(Booking.getTableName(), 'group_id', {
        type: DataTypes.STRING,
        allowNull: true
      });
      console.log('Kolom group_id berhasil ditambahkan ke tabel booking.');
    }
  } catch (e) {
    console.warn('Perhatian: tidak bisa menambahkan kolom group_id otomatis:', e.message);
  }

  console.log('Database PostgreSQL berhasil terhubung dan disinkronkan via Sequelize.');

  if ((await Court.count()) === 0) {
    await Court.bulkCreate([
      { name: 'Lapangan Futsal Champion', sport: 'Futsal', price: 120000, location: 'Yogyakarta', facilities: 'Rumput Sintetis, Shower, AC', available_slots: DEFAULT_SLOTS },
      { name: 'Arena Basket Ballerz', sport: 'Basket', price: 100000, location: 'Yogyakarta', facilities: 'Indoor Parquet, Scoreboard LED', available_slots: DEFAULT_SLOTS },
      { name: 'Padel Hub Central', sport: 'Padel', price: 150000, location: 'Yogyakarta', facilities: 'Panoramic Glass, Premium Racket', available_slots: DEFAULT_SLOTS },
      { name: 'Tenis Court Grand', sport: 'Tenis', price: 130000, location: 'Yogyakarta', facilities: 'Hard Court, Floodlight Pro', available_slots: DEFAULT_SLOTS }
    ]);
    console.log('Data awal lapangan berhasil diisi.');
  }
}