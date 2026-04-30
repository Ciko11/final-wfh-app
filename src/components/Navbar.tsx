import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <nav style={styles.nav}>
            <div style={styles.brand}>🏠 WFH Attendance</div>
            <div style={styles.menu}>
                {isAdmin ? (
                    <>
                        <button
                            style={{ ...styles.menuBtn, ...(location.pathname === '/admin' ? styles.active : {}) }}
                            onClick={() => navigate('/admin')}
                        >
                            Dashboard
                        </button>
                        <button
                            style={{ ...styles.menuBtn, ...(location.pathname === '/karyawan' ? styles.active : {}) }}
                            onClick={() => navigate('/karyawan')}
                        >
                            Karyawan
                        </button>
                    </>
                ) : (
                    <button
                        style={{ ...styles.menuBtn, ...(location.pathname === '/absensi' ? styles.active : {}) }}
                        onClick={() => navigate('/absensi')}
                    >
                        Absensi
                    </button>
                )}
            </div>
            <div style={styles.userInfo}>
                <span style={styles.userName}>
                    {user?.employee?.fullName || user?.email}
                </span>
                <button onClick={logout} style={styles.logoutBtn}>Keluar</button>
            </div>
        </nav>
    );
}

const styles: Record<string, React.CSSProperties> = {
    nav: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        height: 60,
        background: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
    },
    brand: { fontSize: 18, fontWeight: 700, color: '#667eea' },
    menu: { display: 'flex', gap: 8 },
    menuBtn: {
        padding: '8px 16px',
        border: 'none',
        borderRadius: 8,
        cursor: 'pointer',
        background: 'transparent',
        color: '#666',
        fontWeight: 500,
    },
    active: { background: '#f0f0ff', color: '#667eea' },
    userInfo: { display: 'flex', alignItems: 'center', gap: 12 },
    userName: { fontSize: 14, color: '#333', fontWeight: 500 },
    logoutBtn: {
        padding: '6px 14px',
        border: '1.5px solid #e0e0e0',
        borderRadius: 8,
        cursor: 'pointer',
        background: 'transparent',
        color: '#666',
        fontSize: 13,
    },
};