import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import api from '../services/api';

export default function AdminDashboard() {
    const [attendances, setAttendances] = useState<any[]>([]);
    const [date, setDate] = useState(dayjs().format('YYYY-MM-DD'));
    const [loading, setLoading] = useState(false);

    useEffect(() => { fetchAttendances(); }, [date]);

    const fetchAttendances = async () => {
        setLoading(true);
        try {
            const res = await api.get('/attendance', {
                params: { startDate: date, endDate: date },
            });
            setAttendances(res.data);
        } catch { } finally {
            setLoading(false);
        }
    };

    const present = attendances.filter(a => a.status === 'present').length;
    const late = attendances.filter(a => a.status === 'late').length;

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Dashboard Monitoring Absensi</h2>

            {/* Summary */}
            <div style={styles.summaryGrid}>
                <div style={styles.card}>
                    <p style={styles.cardLabel}>Total Absensi</p>
                    <p style={styles.cardValue}>{attendances.length}</p>
                </div>
                <div style={{ ...styles.card, background: '#f0fff4' }}>
                    <p style={styles.cardLabel}>Tepat Waktu</p>
                    <p style={{ ...styles.cardValue, color: '#38a169' }}>{present}</p>
                </div>
                <div style={{ ...styles.card, background: '#fff5f5' }}>
                    <p style={styles.cardLabel}>Terlambat</p>
                    <p style={{ ...styles.cardValue, color: '#e53e3e' }}>{late}</p>
                </div>
            </div>

            {/* Filter */}
            <div style={styles.filterRow}>
                <label style={styles.filterLabel}>Tanggal:</label>
                <input
                    type="date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    style={styles.dateInput}
                />
            </div>

            {/* Tabel */}
            <div style={styles.tableWrapper}>
                {loading ? (
                    <p style={{ textAlign: 'center', padding: 40, color: '#666' }}>Memuat data...</p>
                ) : attendances.length === 0 ? (
                    <p style={{ textAlign: 'center', padding: 40, color: '#666' }}>Tidak ada data absensi</p>
                ) : (
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.thead}>
                                <th style={styles.th}>Nama</th>
                                <th style={styles.th}>Check-in</th>
                                <th style={styles.th}>Check-out</th>
                                <th style={styles.th}>Status</th>
                                <th style={styles.th}>Lokasi</th>
                                <th style={styles.th}>Foto</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attendances.map((a) => (
                                <tr key={a.id} style={styles.tr}>
                                    <td style={styles.td}>{a.employee?.fullName || '-'}</td>
                                    <td style={styles.td}>{dayjs(a.checkInTime).format('HH:mm')}</td>
                                    <td style={styles.td}>{a.checkOutTime ? dayjs(a.checkOutTime).format('HH:mm') : '-'}</td>
                                    <td style={styles.td}>
                                        <span style={{ ...styles.badge, background: a.status === 'present' ? '#f0fff4' : '#fff5f5', color: a.status === 'present' ? '#38a169' : '#e53e3e' }}>
                                            {a.status === 'present' ? 'Tepat Waktu' : 'Terlambat'}
                                        </span>
                                    </td>
                                    <td style={styles.td}>
                                        {a.latitude ? (
                                            <a href={`https://maps.google.com/?q=${a.latitude},${a.longitude}`} target="_blank" rel="noreferrer" style={{ color: '#667eea', fontSize: 13 }}>
                                                Lihat Map
                                            </a>
                                        ) : '-'}
                                    </td>
                                    <td style={styles.td}>
                                        <a href={`http://localhost:3000/${a.photoPath}`} target="_blank" rel="noreferrer" style={{ color: '#667eea', fontSize: 13 }}>
                                            Lihat Foto
                                        </a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

const styles: Record<string, React.CSSProperties> = {
    container: { maxWidth: 1000, margin: '24px auto', padding: '0 16px' },
    title: { fontSize: 22, fontWeight: 700, marginBottom: 20, color: '#1a1a2e' },
    summaryGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 20 },
    card: { background: 'white', borderRadius: 12, padding: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', textAlign: 'center' },
    cardLabel: { margin: 0, fontSize: 14, color: '#666' },
    cardValue: { margin: '8px 0 0', fontSize: 32, fontWeight: 700, color: '#1a1a2e' },
    filterRow: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 },
    filterLabel: { fontWeight: 600, color: '#333' },
    dateInput: { padding: '8px 12px', borderRadius: 8, border: '1.5px solid #e0e0e0', fontSize: 14 },
    tableWrapper: { background: 'white', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', overflow: 'hidden' },
    table: { width: '100%', borderCollapse: 'collapse' },
    thead: { background: '#f8f9fa' },
    th: { padding: '12px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600, color: '#666', borderBottom: '1px solid #e0e0e0' },
    tr: { borderBottom: '1px solid #f0f0f0' },
    td: { padding: '12px 16px', fontSize: 14, color: '#333' },
    badge: { padding: '4px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 },
};