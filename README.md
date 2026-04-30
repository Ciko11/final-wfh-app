# 🏠 WFH Attendance App

Aplikasi Absensi Work From Home berbasis web yang memungkinkan karyawan melakukan absensi dengan capture foto dan lokasi GPS secara real-time.

## 📋 Fitur

- 🔐 Login & autentikasi JWT
- 📸 Absensi check-in dengan capture foto via webcam
- 📍 Capture lokasi GPS otomatis saat absensi
- 🚪 Absensi check-out
- 📊 Dashboard monitoring absensi (Admin)
- 👥 Manajemen data karyawan - CRUD (Admin)
- ⏰ Deteksi keterlambatan otomatis (batas jam 09.00)

## 🛠 Tech Stack

| Bagian | Teknologi |
|--------|-----------|
| Backend | NestJS + TypeScript |
| ORM | TypeORM |
| Database | MySQL |
| Auth | JWT + Passport |
| Frontend | React.js + TypeScript |
| HTTP Client | Axios |

## 📁 Struktur Project


## 🚀 Cara Menjalankan

### Prasyarat
- Node.js v18+
- MySQL / XAMPP
- npm

### 1. Clone Repository
```bash
git clone https://github.com/Ciko11/whp-app.git
cd whp-app
```

### 2. Setup Database
Buat database MySQL:
```sql
CREATE DATABASE `wfh-app` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Setup Backend
```bash
cd backend
npm install
```

Buat file `.env` di folder `backend/`:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=
DB_NAME=wfh-app
JWT_SECRET=wfh-super-secret-key-2024
JWT_EXPIRES_IN=24h
```

Jalankan backend:
```bash
npm run start:dev
```
Backend berjalan di `http://localhost:3000`

### 4. Setup Frontend
```bash
cd ../frontend
npm install
npm start
```
Frontend berjalan di `http://localhost:3001`

## 🔑 Default Login

| Role | Email | Password |
|------|-------|----------|
| Admin HRD | admin@wfh.com | admin123 |
| Karyawan | budi@wfh.com | budi123 |

> Buat akun admin terlebih dahulu via `POST /auth/register`

## 📡 API Endpoints

| Method | Endpoint | Deskripsi | Auth |
|--------|----------|-----------|------|
| POST | /auth/register | Register user | - |
| POST | /auth/login | Login | - |
| GET | /auth/profile | Profile user | JWT |
| GET | /employees | List karyawan | JWT |
| POST | /employees | Tambah karyawan | Admin |
| PUT | /employees/:id | Update karyawan | Admin |
| DELETE | /employees/:id | Hapus karyawan | Admin |
| POST | /attendance/check-in | Check-in + foto | JWT |
| POST | /attendance/check-out | Check-out | JWT |
| GET | /attendance | List absensi | JWT |

## 📸 Screenshot

### Halaman Login
- Form login dengan email & password
- Auto redirect ke dashboard sesuai role

### Halaman Absensi (Karyawan)
- Tampil jam real-time & tanggal
- Capture lokasi GPS otomatis
- Webcam untuk foto bukti kerja
- Status absensi hari ini

### Dashboard Admin
- Summary total absensi, tepat waktu, terlambat
- Filter berdasarkan tanggal
- Tabel lengkap dengan link foto & lokasi Google Maps

### Manajemen Karyawan
- Tabel data karyawan
- Form tambah karyawan baru
- Edit inline data karyawan
- Hapus karyawan

## 👤 Author

**Ciko** - [GitHub](https://github.com/Ciko11)