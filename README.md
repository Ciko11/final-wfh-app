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

## 🚀 Cara Menjalankan

### Prasyarat
- Node.js v18+
- MySQL / XAMPP
- npm

### 1. Clone Repository
```bash
git clone https://github.com/Ciko11/final-wfh-app.git
cd final-wfh-app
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

### 4. Jalankan Seeder (Data Awal)

Seeder akan membuat akun admin dan karyawan demo secara otomatis.

Pastikan backend sudah pernah dijalankan minimal sekali agar tabel terbuat, lalu jalankan:

```bash
cd backend
npx ts-node src/database/seed.ts
```

Atau jika sudah ditambahkan di `package.json`:
```bash
npm run seed
```

Seeder akan membuat:

| Role | Email | Password |
|------|-------|----------|
| Admin HRD | admin@wfh.com | admin123 |
| Karyawan Demo | karyawan@wfh.com | karyawan123 |

> Jika akun sudah ada sebelumnya, seeder akan skip dan tidak membuat duplikat.

### 5. Setup Frontend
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
| Karyawan | karyawan@wfh.com | karyawan123 |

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

## 👤 Author

**Ciko** - [GitHub](https://github.com/Ciko11)
