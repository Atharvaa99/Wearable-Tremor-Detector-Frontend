import { useState, useEffect } from 'react';
import DeviceRow from './DeviceRow';
import API from '../../api/axios';

export default function DeviceTable() {
    const [devices, setDevices] = useState([]);
    const [loading, setLoading] = useState(true);

    async function fetchDevices() {
        try {
            const res = await API.get('/api/device/viewAll');
            setDevices(res.data.devices);
        } catch (err) { console.log(err); }
        finally { setLoading(false); }
    }

    useEffect(() => { fetchDevices(); }, []);

    return (
        <div>
            <div style={styles.header}>
                <h2 style={styles.title}>
                    Registered Devices <span style={styles.count}>{devices.length}</span>
                </h2>
            </div>

            {loading ? (
                <p style={styles.loading}>Loading devices...</p>
            ) : devices.length === 0 ? (
                <div style={styles.emptyState}>
                    <p style={styles.emptyIcon}>📡</p>
                    <p style={styles.emptyText}>No devices registered</p>
                    <p style={styles.emptySub}>Devices will appear here once connected</p>
                </div>
            ) : (
                <div style={styles.table}>
                    <div style={styles.tableHeader}>
                        <span>Device ID</span>
                        <span>Type</span>
                        <span>Patient</span>
                        <span>Status</span>
                        <span>Last Updated</span>
                        <span>Action</span>
                    </div>
                    {devices.map(d => (
                        <DeviceRow key={d._id} device={d} onDeleted={fetchDevices} />
                    ))}
                </div>
            )}
        </div>
    );
}

const styles = {
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
    title: { color: '#0F172A', fontSize: '20px', fontWeight: '700', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' },
    count: { background: '#DBEAFE', color: '#1A6FB5', padding: '2px 10px', borderRadius: '20px', fontSize: '14px', fontWeight: '600' },
    loading: { color: '#64748B', textAlign: 'center', marginTop: '60px' },
    emptyState: { textAlign: 'center', marginTop: '80px' },
    emptyIcon: { fontSize: '48px', marginBottom: '12px' },
    emptyText: { color: '#374151', fontSize: '16px', fontWeight: '600', margin: '0 0 6px' },
    emptySub: { color: '#94A3B8', fontSize: '14px' },
    table: { background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
    tableHeader: { display: 'grid', gridTemplateColumns: '2fr 1fr 1.5fr 1fr 1.5fr 1fr', padding: '14px 20px', background: '#F8FAFC', color: '#64748B', fontSize: '12px', fontWeight: '600', letterSpacing: '0.5px', textTransform: 'uppercase', borderBottom: '1px solid #E2E8F0' },
};