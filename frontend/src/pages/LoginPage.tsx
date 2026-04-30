import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await api.post('/auth/login', { email, password });
            login(res.data.access_token, res.data.user);
            if (res.data.user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/absensi');
            }
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login gagal');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h1 style={styles.title}>🏠 WFH Attendance</h1>
                    <p style={styles.subtitle}>Sistem Absensi Work From Home</p>
                </div>

                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            style={styles.input}
                            placeholder="email@perusahaan.com"
                            required
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            style={styles.input}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {error && <div style={styles.error}>{error}</div>}

                    <button type="submit" style={styles.button} disabled={loading}>
                        {loading ? 'Memproses...' : 'Masuk'}
                    </button>
                </form>
            </div>
        </div>
    );
}

const styles: Record<string, React.CSSProperties> = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    card: {
        background: 'white',
        borderRadius: 16,
        padding: '40px',
        width: '100%',
        maxWidth: 400,
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
    },
    header: { textAlign: 'center', marginBottom: 32 },
    title: { fontSize: 28, fontWeight: 700, color: '#1a1a2e', margin: 0 },
    subtitle: { color: '#666', marginTop: 8 },
    form: { display: 'flex', flexDirection: 'column', gap: 16 },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: 6 },
    label: { fontSize: 14, fontWeight: 600, color: '#333' },
    input: {
        padding: '12px 16px',
        borderRadius: 8,
        border: '1.5px solid #e0e0e0',
        fontSize: 15,
        outline: 'none',
    },
    error: {
        background: '#fff0f0',
        color: '#e53e3e',
        padding: '10px 16px',
        borderRadius: 8,
        fontSize: 14,
    },
    button: {
        padding: '14px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        borderRadius: 8,
        fontSize: 16,
        fontWeight: 600,
        cursor: 'pointer',
        marginTop: 8,
    },
};