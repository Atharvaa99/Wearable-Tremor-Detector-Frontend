import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        await logout();
        navigate('/login');
    }

    return (
        <div style={styles.nav}>
            <div style={styles.left}>
                <span style={styles.icon}>🏥</span>
                <span style={styles.brand}>TremorWatch</span>
            </div>
            <div style={styles.right}>
                <span style={styles.userInfo}>
                    <span style={styles.roleBadge}>{user?.role}</span>
                    {user?.name}
                </span>
                <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
            </div>
        </div>
    );
}

const styles = {
    nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 32px', background: '#FFFFFF', borderBottom: '1px solid #E2E8F0', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', fontFamily: "'Inter', sans-serif" },
    left: { display: 'flex', alignItems: 'center', gap: '10px' },
    icon: { fontSize: '24px' },
    brand: { color: '#0F172A', fontSize: '18px', fontWeight: '700', letterSpacing: '-0.3px' },
    right: { display: 'flex', alignItems: 'center', gap: '16px' },
    userInfo: { color: '#64748B', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' },
    roleBadge: { background: '#DBEAFE', color: '#1A6FB5', padding: '2px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: '600' },
    logoutBtn: { background: '#FEE2E2', color: '#DC2626', border: '1px solid #FECACA', borderRadius: '8px', padding: '7px 14px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' },
};