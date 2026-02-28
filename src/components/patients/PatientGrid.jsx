import { useState, useEffect } from 'react';
import PatientCard from './PatientCard';
import AddPatientModal from './AddPatientModal';
import API from '../../api/axios';

export default function PatientGrid() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    async function fetchPatients() {
        try {
            const res = await API.get('/api/patient/viewAll');
            setPatients(res.data.users);
        } catch (err) { console.log(err); }
        finally { setLoading(false); }
    }

    useEffect(() => { fetchPatients(); }, []);

    return (
        <div>
            <div style={styles.header}>
                <h2 style={styles.title}>
                    Active Patients <span style={styles.count}>{patients.length}</span>
                </h2>
                <button style={styles.addBtn} onClick={() => setShowModal(true)}>+ Add Patient</button>
            </div>

            {loading ? (
                <p style={styles.loading}>Loading patients...</p>
            ) : patients.length === 0 ? (
                <div style={styles.emptyState}>
                    <p style={styles.emptyIcon}>🏥</p>
                    <p style={styles.emptyText}>No patients currently monitored</p>
                    <p style={styles.emptySub}>Click "Add Patient" to begin monitoring</p>
                </div>
            ) : (
                <div style={styles.grid}>
                    {patients.map(p => (
                        <PatientCard key={p._id} patient={p} onDeleted={fetchPatients} />
                    ))}
                </div>
            )}

            {showModal && <AddPatientModal onClose={() => setShowModal(false)} onAdded={fetchPatients} />}
        </div>
    );
}

const styles = {
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
    title: { color: '#0F172A', fontSize: '20px', fontWeight: '700', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' },
    count: { background: '#DBEAFE', color: '#1A6FB5', padding: '2px 10px', borderRadius: '20px', fontSize: '14px', fontWeight: '600' },
    addBtn: { background: 'linear-gradient(135deg, #1A6FB5, #1558A0)', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 18px', cursor: 'pointer', fontWeight: '600', fontSize: '14px' },
    loading: { color: '#64748B', textAlign: 'center', marginTop: '60px' },
    emptyState: { textAlign: 'center', marginTop: '80px' },
    emptyIcon: { fontSize: '48px', marginBottom: '12px' },
    emptyText: { color: '#374151', fontSize: '16px', fontWeight: '600', margin: '0 0 6px' },
    emptySub: { color: '#94A3B8', fontSize: '14px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' },
};