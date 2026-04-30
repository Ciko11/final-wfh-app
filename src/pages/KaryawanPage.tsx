import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function KaryawanPage() {
    const [employees, setEmployees] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [form, setForm] = useState({
        email: '', password: '', nik: '', fullName: '',
        department: '', position: '', phone: '',
    });
    const [editForm, setEditForm] = useState({
        fullName: '', department: '', position: '', phone: '',
    });
    const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

    useEffect(() => { fetchEmployees(); }, []);

    const fetchEmployees = async () => {
        setLoading(true);
        try {
            const res = await api.get('/employees');
            setEmployees(res.data);
        } catch { } finally { setLoading(false); }
    };

    const handleSubmitAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const regRes = await api.post('/auth/register', {
                email: form.email, password: form.password, role: 'employee',
            });
            await api.post('/employees', {
                userId: regRes.data.user.id,
                nik: form.nik,
                fullName: form.fullName,
                department: form.department,
                position: form.position,
                phone: form.phone,
            });
            setMessage({ text: 'Karyawan berhasil ditambahkan!', type: 'success' });
            setShowForm(false);
            setForm({ email: '', password: '', nik: '', fullName: '', department: '', position: '', phone: '' });
            fetchEmployees();
        } catch (err: any) {
            setMessage({ text: err.response?.data?.message || 'Gagal menambahkan', type: 'error' });
        }
    };

    const handleEditClick = (emp: any) => {
        setEditingId(emp.id);
        setEditForm({
            fullName: emp.fullName,
            department: emp.department || '',
            position: emp.position || '',
            phone: emp.phone || '',
        });
    };

    const handleSubmitEdit = async (e: React.FormEvent, id: number) => {
        e.preventDefault();
        try {
            await api.put(`/employees/${id}`, editForm);
            setMessage({ text: 'Data karyawan berhasil diupdate!', type: 'success' });
            setEditingId(null);
            fetchEmployees();
        } catch (err: any) {
            setMessage({ text: err.response?.data?.message || 'Gagal update', type: 'error' });
        }
    };

    const handleDelete = async (id: number, name: string) => {
        if (!window.confirm(`Hapus karyawan ${name}?`)) return;
        try {
            await api.delete(`/employees/${id}`);
            setMessage({ text: 'Karyawan berhasil dihapus!', type: 'success' });
            fetchEmployees();
        } catch (err: any) {
            setMessage({ text: err.response?.data?.message || 'Gagal hapus', type: 'error' });
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Manajemen Karyawan</h2>
                <button onClick={() => { setShowForm(!showForm); setEditingId(null); }} style={styles.addBtn}>
                    {showForm ? '✕ Batal' : '+ Tambah Karyawan'}
                </button>
            </div>

            {message && (
                <div style={{ ...styles.message, background: message.type === 'success' ? '#f0fff4' : '#fff5f5', color: message.type === 'success' ? '#38a169' : '#e53e3e' }}>
                    {message.text}
                    <button onClick={() => setMessage(null)} style={styles.closeMsg}>✕</button>
                </div>
            )}

            {/* Form Tambah */}
            {showForm && (
                <form onSubmit={handleSubmitAdd} style={styles.form}>
                    <h3 style={{ margin: '0 0 16px', fontSize: 16 }}>Tambah Karyawan Baru</h3>
                    <div style={styles.formGrid}>
                        {[
                            { key: 'email', label: 'Email', type: 'email' },
                            { key: 'password', label: 'Password', type: 'password' },
                            { key: 'nik', label: 'NIK', type: 'text' },
                            { key: 'fullName', label: 'Nama Lengkap', type: 'text' },
                            { key: 'department', label: 'Departemen', type: 'text' },
                            { key: 'position', label: 'Jabatan', type: 'text' },
                            { key: 'phone', label: 'No. HP', type: 'text' },
                        ].map(f => (
                            <div key={f.key} style={styles.inputGroup}>
                                <label style={styles.label}>{f.label}</label>
                                <input
                                    type={f.type}
                                    value={(form as any)[f.key]}
                                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                                    style={styles.input}
                                    required
                                />
                            </div>
                        ))}
                    </div>
                    <button type="submit" style={styles.submitBtn}>Simpan Karyawan</button>
                </form>
            )}

            {/* Tabel */}
            <div style={styles.tableWrapper}>
                {loading ? (
                    <p style={{ textAlign: 'center', padding: 40, color: '#666' }}>Memuat data...</p>
                ) : (
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.thead}>
                                <th style={styles.th}>NIK</th>
                                <th style={styles.th}>Nama</th>
                                <th style={styles.th}>Departemen</th>
                                <th style={styles.th}>Jabatan</th>
                                <th style={styles.th}>No. HP</th>
                                <th style={styles.th}>Status</th>
                                <th style={styles.th}>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.map(emp => (
                                <React.Fragment key={emp.id}>
                                    {/* Row Normal */}
                                    <tr style={styles.tr}>
                                        <td style={styles.td}>{emp.nik}</td>
                                        <td style={styles.td}>{emp.fullName}</td>
                                        <td style={styles.td}>{emp.department || '-'}</td>
                                        <td style={styles.td}>{emp.position || '-'}</td>
                                        <td style={styles.td}>{emp.phone || '-'}</td>
                                        <td style={styles.td}>
                                            <span style={styles.badgeActive}>Aktif</span>
                                        </td>
                                        <td style={styles.td}>
                                            <div style={styles.actionRow}>
                                                <button
                                                    onClick={() => editingId === emp.id ? setEditingId(null) : handleEditClick(emp)}
                                                    style={styles.editBtn}
                                                >
                                                    {editingId === emp.id ? 'Batal' : '✏️ Edit'}
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(emp.id, emp.fullName)}
                                                    style={styles.deleteBtn}
                                                >
                                                    🗑️ Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>

                                    {/* Row Form Edit (inline) */}
                                    {editingId === emp.id && (
                                        <tr style={{ background: '#f8f9ff' }}>
                                            <td colSpan={7} style={{ padding: '16px 20px' }}>
                                                <form onSubmit={e => handleSubmitEdit(e, emp.id)}>
                                                    <p style={{ margin: '0 0 12px', fontWeight: 600, fontSize: 14, color: '#667eea' }}>
                                                        Edit Data: {emp.fullName}
                                                    </p>
                                                    <div style={styles.editGrid}>
                                                        <div style={styles.inputGroup}>
                                                            <label style={styles.label}>Nama Lengkap</label>
                                                            <input
                                                                value={editForm.fullName}
                                                                onChange={e => setEditForm({ ...editForm, fullName: e.target.value })}
                                                                style={styles.input}
                                                                required
                                                            />
                                                        </div>
                                                        <div style={styles.inputGroup}>
                                                            <label style={styles.label}>Departemen</label>
                                                            <input
                                                                value={editForm.department}
                                                                onChange={e => setEditForm({ ...editForm, department: e.target.value })}
                                                                style={styles.input}
                                                            />
                                                        </div>
                                                        <div style={styles.inputGroup}>
                                                            <label style={styles.label}>Jabatan</label>
                                                            <input
                                                                value={editForm.position}
                                                                onChange={e => setEditForm({ ...editForm, position: e.target.value })}
                                                                style={styles.input}
                                                            />
                                                        </div>
                                                        <div style={styles.inputGroup}>
                                                            <label style={styles.label}>No. HP</label>
                                                            <input
                                                                value={editForm.phone}
                                                                onChange={e => setEditForm({ ...editForm, phone: e.target.value })}
                                                                style={styles.input}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                                                        <button type="submit" style={styles.saveEditBtn}>
                                                            💾 Simpan Perubahan
                                                        </button>
                                                        <button type="button" onClick={() => setEditingId(null)} style={styles.cancelEditBtn}>
                                                            Batal
                                                        </button>
                                                    </div>
                                                </form>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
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
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    title: { fontSize: 22, fontWeight: 700, margin: 0, color: '#1a1a2e' },
    addBtn: { padding: '10px 20px', background: '#667eea', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 },
    message: { padding: '12px 16px', borderRadius: 8, marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    closeMsg: { background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: 'inherit' },
    form: { background: 'white', borderRadius: 12, padding: 24, marginBottom: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    formGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 20 },
    editGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: 6 },
    label: { fontSize: 13, fontWeight: 600, color: '#333' },
    input: { padding: '10px 14px', borderRadius: 8, border: '1.5px solid #e0e0e0', fontSize: 14, outline: 'none' },
    submitBtn: { padding: '12px 32px', background: '#38a169', color: 'white', border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: 'pointer' },
    tableWrapper: { background: 'white', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', overflow: 'hidden' },
    table: { width: '100%', borderCollapse: 'collapse' },
    thead: { background: '#f8f9fa' },
    th: { padding: '12px 16px', textAlign: 'left' as const, fontSize: 13, fontWeight: 600, color: '#666', borderBottom: '1px solid #e0e0e0' },
    tr: { borderBottom: '1px solid #f0f0f0' },
    td: { padding: '12px 16px', fontSize: 14, color: '#333' },
    badgeActive: { padding: '4px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: '#f0fff4', color: '#38a169' },
    actionRow: { display: 'flex', gap: 8 },
    editBtn: { padding: '6px 12px', background: '#ebf4ff', color: '#3182ce', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 13, fontWeight: 500 },
    deleteBtn: { padding: '6px 12px', background: '#fff5f5', color: '#e53e3e', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 13, fontWeight: 500 },
    saveEditBtn: { padding: '8px 20px', background: '#667eea', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600, fontSize: 14 },
    cancelEditBtn: { padding: '8px 20px', background: '#f0f0f0', color: '#666', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 14 },
};