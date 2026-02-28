import API from '../../api/axios';

export default function DeviceRow({ device, onDeleted }) {
    async function handleDelete() {
        if (!confirm(`Delete device ${device.deviceId}?`)) return;
        try {
            await API.delete(`/api/device/delete-device/${device.deviceId}`);
            onDeleted();
        } catch (err) { console.log(err); }
    }

    const isActive = device.status === 'ACTIVE';

    return (
        <div style={styles.row}>
            <span style={styles.deviceId}>{device.deviceId}</span>
            <span style={styles.type}>{device.type}</span>
            <span style={styles.patient}>{device.patientName}</span>
            <span style={{ ...styles.status, color: isActive ? '#16A34A' : '#94A3B8', background: isActive ? '#F0FDF4' : '#F8FAFC', border: `1px solid ${isActive ? '#BBF7D0' : '#E2E8F0'}` }}>
                {isActive ? '● Active' : '○ Inactive'}
            </span>
            <span style={styles.date}>{new Date(device.updatedAt).toLocaleString()}</span>
            <button style={styles.deleteBtn} onClick={handleDelete}>Delete</button>
        </div>
    );
}

const styles = {
    row: { display: 'grid', gridTemplateColumns: '2fr 1fr 1.5fr 1fr 1.5fr 1fr', padding: '16px 20px', borderTop: '1px solid #F1F5F9', alignItems: 'center' },
    deviceId: { color: '#0F172A', fontWeight: '600', fontSize: '14px' },
    type: { color: '#64748B', fontSize: '13px' },
    patient: { color: '#64748B', fontSize: '13px' },
    status: { display: 'inline-block', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', width: 'fit-content' },
    date: { color: '#94A3B8', fontSize: '12px' },
    deleteBtn: { background: '#FEE2E2', color: '#DC2626', border: '1px solid #FECACA', borderRadius: '6px', padding: '5px 12px', cursor: 'pointer', fontSize: '12px', fontWeight: '500' },
};