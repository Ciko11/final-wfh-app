<<<<<<< HEAD
# WFH Attendance App

Aplikasi Absensi Work From Home berbasis web.

## Tech Stack
- **Backend**: NestJS + TypeORM + MySQL
- **Frontend**: React.js + TypeScript

## Fitur
- Login & autentikasi JWT
- Absensi check-in dengan foto & lokasi GPS
- Absensi check-out
- Dashboard monitoring admin
- Manajemen data karyawan (CRUD)

## Cara Menjalankan

### 1. Clone Repository
```bash
git clone https://github.com/Ciko11/whp-app.git
cd whp-app
```

### 2. Setup Database
Buat database MySQL bernama `wfh-app`

### 3. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit file .env sesuaikan password MySQL
npm run start:dev
```

### 4. Jalankan Seeder (Data Awal)
```bash
npm run seed
```

### 5. Setup Frontend
```bash
cd ../frontend
npm install
npm start
```

## Default Login
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@wfh.com | admin123 |
| Karyawan | karyawan@wfh.com | karyawan123 |

## Struktur Project
```
wfh-app/
├── backend/    ← NestJS API
└── frontend/   ← React.js
```
=======
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
>>>>>>> 921992f (Initialize project using Create React App)
