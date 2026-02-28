import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import API from '../api/axios';

export default function AdminPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAdd, setShowAdd] = useState(false);
    const [newName, setNewName] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [error, setError] = useState('');

    async function fetchUsers() {
        try {
            const res = await API.get('/api/auth/viewAll');
            setUsers(res.data.users);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { fetchUsers(); }, []);

    async function handleAdd(e) {
        e.preventDefault();
        setError('');
        try {
            await API.post('/api/auth/register-user', { name: newName, password: newPassword });
            setNewName(''); setNewPassword(''); setShowAdd(false);
            fetchUsers();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add user');
        }
    }

    async function handleDelete(userId) {
        if (!confirm('Delete this user?')) return;
        try {
            await API.delete(`/api/auth/delete-user/${userId}`);
            fetchUsers();
        } catch (err) { console.log(err); }
    }

    return (
        <div style={styles.container}>
            <Navbar />
            <div style={styles.content}>
                <div style={styles.header}>
                    <h2 style={styles.title}>User Management</h2>
                    <button style={styles.addBtn} onClick={() => setShowAdd(!showAdd)}>
                        {showAdd ? '✕ Cancel' : '+ Add User'}
                    </button>
                </div>

                {showAdd && (
                    <form onSubmit={handleAdd} style={styles.addForm}>
                        <input style={styles.input} placeholder="Username" value={newName} onChange={(e) => setNewName(e.target.value)} required />
                        <input style={styles.input} type="password" placeholder="Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                        {error && <p style={styles.error}>{error}</p>}
                        <button style={styles.submitBtn} type="submit">Create User</button>
                    </form>
                )}

                {loading ? (
                    <p style={styles.loading}>Loading users...</p>
                ) : (
                    <div style={styles.table}>
                        <div style={styles.tableHeader}>
                            <span>Name</span><span>Role</span><span>Created</span><span>Action</span>
                        </div>
                        {users.map((u) => (
                            <div key={u._id} style={styles.tableRow}>
                                <span style={styles.name}>{u.name}</span>
                                <span style={{ ...styles.role, background: u.role === 'Admin' ? '#FEF9C3' : '#DBEAFE', color: u.role === 'Admin' ? '#A16207' : '#1A6FB5' }}>
                                    {u.role}
                                </span>
                                <span style={styles.date}>{new Date(u.createdAt).toLocaleDateString()}</span>
                                <button style={styles.deleteBtn} onClick={() => handleDelete(u._id)}>Delete</button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: { minHeight: '100vh', background: '#F0F4F8', fontFamily: "'Inter', sans-serif" },
    content: { padding: '32px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
    title: { color: '#0F172A', fontSize: '22px', fontWeight: '700', margin: 0 },
    addBtn: { background: 'linear-gradient(135deg, #1A6FB5, #1558A0)', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 18px', cursor: 'pointer', fontWeight: '600' },
    addForm: { background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '20px', display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
    input: { background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '10px 14px', color: '#0F172A', fontSize: '14px', outline: 'none' },
    submitBtn: { background: '#16A34A', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 18px', cursor: 'pointer', fontWeight: '600' },
    error: { color: '#DC2626', fontSize: '13px', margin: 0, width: '100%' },
    loading: { color: '#64748B', textAlign: 'center', marginTop: '60px' },
    table: { background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
    tableHeader: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '14px 20px', background: '#F8FAFC', color: '#64748B', fontSize: '12px', fontWeight: '600', letterSpacing: '0.5px', textTransform: 'uppercase', borderBottom: '1px solid #E2E8F0' },
    tableRow: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '16px 20px', borderTop: '1px solid #F1F5F9', alignItems: 'center' },
    name: { color: '#0F172A', fontWeight: '500' },
    role: { display: 'inline-block', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', width: 'fit-content' },
    date: { color: '#64748B', fontSize: '13px' },
    deleteBtn: { background: '#FEE2E2', color: '#DC2626', border: '1px solid #FECACA', borderRadius: '6px', padding: '6px 12px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' },
};