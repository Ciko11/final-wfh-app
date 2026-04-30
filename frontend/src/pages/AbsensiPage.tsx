import React, { useState, useRef, useEffect } from 'react';
import Webcam from 'react-webcam';
import dayjs from 'dayjs';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AbsensiPage() {
    const { user } = useAuth();
    const webcamRef = useRef<Webcam>(null);
    const [photo, setPhoto] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
    const [todayAttendance, setTodayAttendance] = useState<any>(null);
    const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
    const [locationName, setLocationName] = useState<string>('');
    const [locationStatus, setLocationStatus] = useState<'loading' | 'success' | 'error'>('loading');
    const [time, setTime] = useState(dayjs().format('HH:mm:ss'));

    useEffect(() => {
        const timer = setInterval(() => setTime(dayjs().format('HH:mm:ss')), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        fetchTodayAttendance();
        getLocation();
    }, []);

    const getLocation = () => {
        setLocationStatus('loading');
        setLocationName('Mengambil lokasi...');

        if (!navigator.geolocation) {
            setLocationStatus('error');
            setLocationName('GPS tidak tersedia di browser ini');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
                setLocationName(`${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`);
                setLocationStatus('success');
            },
            (err) => {
                setLocationStatus('error');
                if (err.code === 1) {
                    setLocationName('Izin lokasi ditolak — aktifkan di browser');
                } else if (err.code === 2) {
                    setLocationName('Lokasi tidak tersedia');
                } else {
                    setLocationName('Timeout mengambil lokasi');
                }
            },
            { timeout: 15000, maximumAge: 0, enableHighAccuracy: true }
        );
    };

    const fetchTodayAttendance = async () => {
        try {
            const res = await api.get('/attendance');
            const today = dayjs().format('YYYY-MM-DD');
            const todayRecord = res.data.find((a: any) =>
                dayjs(a.checkInTime).format('YYYY-MM-DD') === today
            );
            setTodayAttendance(todayRecord || null);
        } catch { }
    };

    const capturePhoto = () => {
        // Cek lokasi sebelum izinkan capture foto
        if (locationStatus === 'loading') {
            setMessage({ text: '⏳ Tunggu sebentar, lokasi sedang diambil...', type: 'error' });
            return;
        }
        if (locationStatus === 'error') {
            const confirm = window.confirm(
                'Lokasi tidak berhasil didapat. Lanjutkan absensi tanpa lokasi?'
            );
            if (!confirm) return;
        }
        const img = webcamRef.current?.getScreenshot();
        if (img) {
            setMessage(null);
            setPhoto(img);
        }
    };

    const handleCheckIn = async () => {
        if (!photo) return setMessage({ text: 'Ambil foto terlebih dahulu!', type: 'error' });

        // Validasi lokasi sekali lagi sebelum submit
        if (locationStatus === 'loading') {
            setMessage({ text: '⏳ Lokasi masih diproses, tunggu sebentar...', type: 'error' });
            return;
        }

        setLoading(true);
        try {
            const blob = await fetch(photo).then(r => r.blob());
            const formData = new FormData();
            formData.append('photo', blob, `checkin-${Date.now()}.jpg`);
            if (location) {
                formData.append('latitude', location.lat.toString());
                formData.append('longitude', location.lng.toString());
                formData.append('locationAddress', locationName);
            }
            await api.post('/attendance/check-in', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setMessage({ text: 'Check-in berhasil! Selamat bekerja 🎉', type: 'success' });
            setPhoto(null);
            fetchTodayAttendance();
        } catch (err: any) {
            setMessage({ text: err.response?.data?.message || 'Gagal check-in', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const handleCheckOut = async () => {
        setLoading(true);
        try {
            await api.post('/attendance/check-out');
            setMessage({ text: 'Check-out berhasil! Terima kasih 👋', type: 'success' });
            fetchTodayAttendance();
        } catch (err: any) {
            setMessage({ text: err.response?.data?.message || 'Gagal check-out', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    // Warna & icon status lokasi
    const locationStyle = {
        loading: { bg: '#fffbeb', color: '#b7791f', icon: '⏳' },
        success: { bg: '#f0fff4', color: '#276749', icon: '📍' },
        error: { bg: '#fff5f5', color: '#c53030', icon: '⚠️' },
    }[locationStatus];

    return (
        <div style={styles.container}>
            {/* Header Info */}
            <div style={styles.infoCard}>
                <div>
                    <h2 style={styles.name}>{user?.employee?.fullName || user?.email}</h2>
                    <p style={styles.dept}>{user?.employee?.department} — {user?.employee?.position}</p>
                </div>
                <div style={styles.timeBox}>
                    <div style={styles.time}>{time}</div>
                    <div style={styles.date}>{dayjs().format('dddd, DD MMMM YYYY')}</div>
                </div>
            </div>

            {/* Status Lokasi */}
            <div style={{ ...styles.locationCard, background: locationStyle.bg }}>
                <span style={{ fontSize: 16 }}>{locationStyle.icon}</span>
                <span style={{ ...styles.locationText, color: locationStyle.color, flex: 1 }}>
                    {locationName}
                </span>
                {locationStatus !== 'loading' && (
                    <button onClick={getLocation} style={styles.retryLocBtn}>
                        🔄 Refresh
                    </button>
                )}
                {locationStatus === 'loading' && (
                    <span style={{ fontSize: 12, color: '#b7791f' }}>Harap tunggu...</span>
                )}
            </div>

            {/* Peringatan jika lokasi belum dapat */}
            {locationStatus === 'loading' && !todayAttendance && (
                <div style={styles.warningBox}>
                    ⏳ Sistem sedang mengambil lokasi Anda. Tombol absensi akan aktif setelah lokasi berhasil didapat.
                </div>
            )}

            {locationStatus === 'error' && !todayAttendance && (
                <div style={styles.errorBox}>
                    ⚠️ Lokasi tidak dapat diambil. Pastikan izin lokasi sudah diaktifkan di browser, lalu klik <strong>🔄 Refresh</strong>.
                    <br />Anda tetap bisa absen tanpa lokasi jika diperlukan.
                </div>
            )}

            {/* Status Absensi Hari Ini */}
            {todayAttendance && (
                <div style={styles.statusCard}>
                    <h3 style={styles.statusTitle}>Status Hari Ini</h3>
                    <div style={styles.statusRow}>
                        <span>Check-in:</span>
                        <span style={styles.statusValue}>
                            {dayjs(todayAttendance.checkInTime).format('HH:mm')} —
                            <span style={{ color: todayAttendance.status === 'late' ? '#e53e3e' : '#38a169', marginLeft: 4 }}>
                                {todayAttendance.status === 'late' ? 'Terlambat' : 'Tepat Waktu'}
                            </span>
                        </span>
                    </div>
                    {todayAttendance.checkOutTime && (
                        <div style={styles.statusRow}>
                            <span>Check-out:</span>
                            <span style={styles.statusValue}>{dayjs(todayAttendance.checkOutTime).format('HH:mm')}</span>
                        </div>
                    )}
                </div>
            )}

            {/* Kamera */}
            {!todayAttendance && (
                <div style={styles.cameraSection}>
                    {!photo ? (
                        <>
                            <Webcam
                                ref={webcamRef}
                                screenshotFormat="image/jpeg"
                                style={styles.webcam}
                                videoConstraints={{ facingMode: 'user' }}
                            />
                            <button
                                onClick={capturePhoto}
                                style={{
                                    ...styles.captureBtn,
                                    opacity: locationStatus === 'loading' ? 0.6 : 1,
                                    cursor: locationStatus === 'loading' ? 'not-allowed' : 'pointer',
                                }}
                            >
                                {locationStatus === 'loading' ? '⏳ Menunggu Lokasi...' : '📸 Ambil Foto'}
                            </button>
                            {locationStatus === 'loading' && (
                                <p style={{ fontSize: 13, color: '#b7791f', margin: 0 }}>
                                    Tombol akan aktif setelah lokasi berhasil didapat
                                </p>
                            )}
                        </>
                    ) : (
                        <>
                            <img src={photo} alt="preview" style={styles.webcam} />
                            <div style={styles.btnRow}>
                                <button onClick={() => setPhoto(null)} style={styles.retakeBtn}>
                                    🔄 Ulangi
                                </button>
                                <button onClick={handleCheckIn} style={styles.checkinBtn} disabled={loading}>
                                    {loading ? 'Mengirim...' : '✅ Check-in'}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            )}

            {/* Tombol Check-out */}
            {todayAttendance && !todayAttendance.checkOutTime && (
                <div style={styles.checkoutSection}>
                    <button onClick={handleCheckOut} style={styles.checkoutBtn} disabled={loading}>
                        {loading ? 'Memproses...' : '🚪 Check-out Sekarang'}
                    </button>
                </div>
            )}

            {/* Selesai hari ini */}
            {todayAttendance?.checkOutTime && (
                <div style={{ ...styles.statusCard, background: '#f0fff4', textAlign: 'center' }}>
                    <p style={{ color: '#38a169', fontSize: 16, fontWeight: 600, margin: 0 }}>
                        ✅ Absensi hari ini sudah lengkap!
                    </p>
                </div>
            )}

            {/* Message */}
            {message && (
                <div style={{
                    ...styles.message,
                    background: message.type === 'success' ? '#f0fff4' : '#fff5f5',
                    color: message.type === 'success' ? '#38a169' : '#e53e3e'
                }}>
                    {message.text}
                </div>
            )}
        </div>
    );
}

const styles: Record<string, React.CSSProperties> = {
    container: { maxWidth: 600, margin: '24px auto', padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 16 },
    infoCard: { background: 'white', borderRadius: 12, padding: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    name: { margin: 0, fontSize: 20, fontWeight: 700, color: '#1a1a2e' },
    dept: { margin: '4px 0 0', color: '#666', fontSize: 14 },
    timeBox: { textAlign: 'right' },
    time: { fontSize: 28, fontWeight: 700, color: '#667eea', fontFamily: 'monospace' },
    date: { fontSize: 13, color: '#666' },
    locationCard: { borderRadius: 12, padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    locationText: { fontSize: 14 },
    retryLocBtn: { padding: '4px 10px', fontSize: 12, border: '1px solid #ccc', borderRadius: 6, cursor: 'pointer', background: 'white' },
    warningBox: { background: '#fffbeb', border: '1px solid #f6e05e', borderRadius: 10, padding: '12px 16px', fontSize: 14, color: '#744210' },
    errorBox: { background: '#fff5f5', border: '1px solid #feb2b2', borderRadius: 10, padding: '12px 16px', fontSize: 14, color: '#742a2a', lineHeight: 1.6 },
    statusCard: { background: 'white', borderRadius: 12, padding: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    statusTitle: { margin: '0 0 12px', fontSize: 16, fontWeight: 600 },
    statusRow: { display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f0f0f0' },
    statusValue: { fontWeight: 600 },
    cameraSection: { background: 'white', borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    webcam: { width: '100%', maxWidth: 480, borderRadius: 8 },
    captureBtn: { padding: '12px 32px', background: '#667eea', color: 'white', border: 'none', borderRadius: 8, fontSize: 16, fontWeight: 600 },
    btnRow: { display: 'flex', gap: 12, width: '100%', maxWidth: 480 },
    retakeBtn: { flex: 1, padding: '12px', background: '#f0f0f0', border: 'none', borderRadius: 8, fontSize: 15, cursor: 'pointer' },
    checkinBtn: { flex: 2, padding: '12px', background: '#38a169', color: 'white', border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: 'pointer' },
    checkoutSection: { display: 'flex', justifyContent: 'center' },
    checkoutBtn: { padding: '14px 48px', background: '#e53e3e', color: 'white', border: 'none', borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: 'pointer' },
    message: { padding: '14px 20px', borderRadius: 8, fontWeight: 500, textAlign: 'center' },
};