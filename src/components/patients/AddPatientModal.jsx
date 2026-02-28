import { useState } from 'react';
import API from '../../api/axios';

export default function AddPatientModal({ onClose, onAdded }) {
    const [name, setName] = useState('');
    const [deviceId, setDeviceId] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await API.post('/api/patient/create-patient', { name, deviceId });
            onAdded();
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add patient');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>
                <div style={styles.header}>
                    <h3 style={styles.title}>Add New Patient</h3>
                    <button style={styles.closeBtn} onClick={onClose}>✕</button>
                </div>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.field}>
                        <label style={styles.label}>Patient Name</label>
                        <input style={styles.input} placeholder="Enter patient name" value={name} onChange={(e) => setName(e.target.value)} required />
                    </div>
                    <div style={styles.field}>
                        <label style={styles.label}>Device ID</label>
                        <input style={styles.input} placeholder="Enter device ID" value={deviceId} onChange={(e) => setDeviceId(e.target.value)} required />
                    </div>
                    {error && <p style={styles.error}>{error}</p>}
                    <div style={styles.actions}>
                        <button type="button" style={styles.cancelBtn} onClick={onClose}>Cancel</button>
                        <button type="submit" style={styles.submitBtn} disabled={loading}>
                            {loading ? 'Adding...' : 'Add Patient'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

const styles = {
    overlay: { position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' },
    modal: { background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '28px', width: '100%', maxWidth: '400px', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
    title: { color: '#0F172A', fontSize: '18px', fontWeight: '700', margin: 0 },
    closeBtn: { background: '#F1F5F9', border: 'none', color: '#64748B', fontSize: '16px', cursor: 'pointer', borderRadius: '6px', padding: '4px 8px' },
    form: { display: 'flex', flexDirection: 'column', gap: '16px' },
    field: { display: 'flex', flexDirection: 'column', gap: '6px' },
    label: { color: '#374151', fontSize: '13px', fontWeight: '600' },
    input: { background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '11px 14px', color: '#0F172A', fontSize: '14px', outline: 'none' },
    error: { color: '#DC2626', fontSize: '13px', background: '#FEF2F2', padding: '8px', borderRadius: '8px', margin: 0 },
    actions: { display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' },
    cancelBtn: { background: '#F1F5F9', border: '1px solid #E2E8F0', color: '#64748B', borderRadius: '8px', padding: '9px 18px', cursor: 'pointer', fontSize: '14px' },
    submitBtn: { background: 'linear-gradient(135deg, #1A6FB5, #1558A0)', color: '#fff', border: 'none', borderRadius: '8px', padding: '9px 18px', cursor: 'pointer', fontSize: '14px', fontWeight: '600' },
};