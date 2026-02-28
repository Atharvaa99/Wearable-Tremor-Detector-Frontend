import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleLogin(e) {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const role = await login(name, password);
            if (role === 'Admin') navigate('/admin');
            else navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <span style={styles.icon}>🏥</span>
                    <h1 style={styles.title}>TremorWatch</h1>
                    <p style={styles.subtitle}>Nursing Monitoring System</p>
                </div>

                <form onSubmit={handleLogin} style={styles.form}>
                    <div style={styles.field}>
                        <label style={styles.label}>Username</label>
                        <input
                            style={styles.input}
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div style={styles.field}>
                        <label style={styles.label}>Password</label>
                        <input
                            style={styles.input}
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    {error && <p style={styles.error}>{error}</p>}
                    <button style={{ ...styles.button, opacity: loading ? 0.7 : 1 }} type="submit" disabled={loading}>
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>
            </div>
        </div>
    );
}

const styles = {
    container: { minHeight: '100vh', background: 'linear-gradient(135deg, #E8F4FD 0%, #DBEAFE 50%, #EFF6FF 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter', sans-serif" },
    card: { background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '48px 40px', width: '100%', maxWidth: '420px', boxShadow: '0 10px 40px rgba(26,111,181,0.12)' },
    header: { textAlign: 'center', marginBottom: '36px' },
    icon: { fontSize: '48px' },
    title: { color: '#0F172A', fontSize: '26px', fontWeight: '800', margin: '8px 0 4px', letterSpacing: '-0.5px' },
    subtitle: { color: '#64748B', fontSize: '14px', margin: 0 },
    form: { display: 'flex', flexDirection: 'column', gap: '20px' },
    field: { display: 'flex', flexDirection: 'column', gap: '6px' },
    label: { color: '#374151', fontSize: '13px', fontWeight: '600' },
    input: { background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '12px 16px', color: '#0F172A', fontSize: '15px', outline: 'none' },
    error: { color: '#DC2626', fontSize: '13px', textAlign: 'center', background: '#FEF2F2', padding: '8px', borderRadius: '8px', margin: 0 },
    button: { background: 'linear-gradient(135deg, #1A6FB5, #1558A0)', color: '#ffffff', border: 'none', borderRadius: '10px', padding: '14px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginTop: '8px' },
};