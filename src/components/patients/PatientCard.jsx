import { useEffect, useRef, useState } from 'react';
import HRChart from './HRChart';
import TremorAlert from './TremorAlert';
import API from '../../api/axios';

const MAX_HR_POINTS = 30;

export default function PatientCard({ patient, onDeleted }) {
    const [hrHistory, setHrHistory] = useState([]);
    const [currentData, setCurrentData] = useState(patient);
    const [tremorActive, setTremorActive] = useState(patient.tremorStatus === 'ACTIVE');
    const vitalsRef = useRef(null);
    const tremorRef = useRef(null);

    useEffect(() => {
        async function fetchVitals() {
            try {
                const res = await API.get('/api/patient/viewAll');
                const updated = res.data.users.find(p => p._id === patient._id);
                if (!updated) return;
                setCurrentData(updated);
                setHrHistory(prev => {
                    const newPoint = { time: new Date().toLocaleTimeString(), value: updated.HR };
                    const next = [...prev, newPoint];
                    return next.length > MAX_HR_POINTS ? next.slice(-MAX_HR_POINTS) : next;
                });
            } catch (err) { console.log(err); }
        }
        vitalsRef.current = setInterval(fetchVitals, 2000);
        fetchVitals();
        return () => clearInterval(vitalsRef.current);
    }, [patient._id]);

    useEffect(() => {
        async function fetchTremor() {
            try {
                const res = await API.get('/api/patient/viewAll');
                const updated = res.data.users.find(p => p._id === patient._id);
                if (!updated) return;
                setTremorActive(updated.tremorStatus === 'ACTIVE');
            } catch (err) { console.log(err); }
        }
        tremorRef.current = setInterval(fetchTremor, 500);
        return () => clearInterval(tremorRef.current);
    }, [patient._id]);

    async function handleDelete() {
        if (!confirm(`Remove patient ${currentData.name}?`)) return;
        try {
            await API.delete(`/api/patient/delete-patient/${patient._id}`);
            onDeleted();
        } catch (err) { console.log(err); }
    }

    const spo2Color = currentData.SPO2 >= 95 ? '#16A34A' : currentData.SPO2 >= 90 ? '#D97706' : '#DC2626';
    const spo2Bg = currentData.SPO2 >= 95 ? '#F0FDF4' : currentData.SPO2 >= 90 ? '#FFFBEB' : '#FEF2F2';

    return (
        <div style={{ ...styles.card, ...(tremorActive ? styles.tremorGlow : {}) }}>
            {/* Top row */}
            <div style={styles.topRow}>
                <div>
                    <p style={styles.patientName}>{currentData.name}</p>
                    <p style={styles.deviceId}>📡 {currentData.deviceId}</p>
                </div>
                <div style={{ ...styles.spo2Box, background: spo2Bg, borderColor: spo2Color + '40' }}>
                    <p style={styles.spo2Label}>SPO₂</p>
                    <p style={{ ...styles.spo2Value, color: spo2Color }}>{currentData.SPO2}%</p>
                </div>
            </div>

            {/* HR */}
            <div style={styles.hrLabel}>
                <span style={styles.hrTitle}>❤️ Heart Rate</span>
                <span style={styles.hrValue}>{currentData.HR} <span style={styles.hrUnit}>bpm</span></span>
            </div>
            <HRChart data={hrHistory} />

            {/* Tremor */}
            {tremorActive && <TremorAlert />}

            {/* Footer */}
            <div style={styles.footer}>
                <span style={styles.lastSeen}>🕐 {new Date(currentData.lastSeen).toLocaleTimeString()}</span>
                <button style={styles.deleteBtn} onClick={handleDelete}>Remove</button>
            </div>
        </div>
    );
}

const styles = {
    card: { background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px', transition: 'box-shadow 0.3s, border 0.3s', fontFamily: "'Inter', sans-serif", boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
    tremorGlow: { border: '1px solid #FECACA', boxShadow: '0 0 0 3px rgba(220,38,38,0.15), 0 4px 20px rgba(220,38,38,0.2)', background: '#FFFAFA', animation: 'tremorGlow 1.5s ease-in-out infinite' },
    topRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' },
    patientName: { color: '#0F172A', fontWeight: '700', fontSize: '17px', margin: '0 0 4px' },
    deviceId: { color: '#94A3B8', fontSize: '12px', margin: 0 },
    spo2Box: { textAlign: 'right', padding: '8px 12px', borderRadius: '10px', border: '1px solid' },
    spo2Label: { color: '#64748B', fontSize: '10px', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', margin: '0 0 2px' },
    spo2Value: { fontSize: '24px', fontWeight: '800', margin: 0, lineHeight: 1 },
    hrLabel: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' },
    hrTitle: { color: '#64748B', fontSize: '12px', fontWeight: '600' },
    hrValue: { color: '#1A6FB5', fontSize: '22px', fontWeight: '800' },
    hrUnit: { fontSize: '12px', fontWeight: '400', color: '#94A3B8' },
    footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #F1F5F9' },
    lastSeen: { color: '#94A3B8', fontSize: '11px' },
    deleteBtn: { background: '#FEE2E2', color: '#DC2626', border: '1px solid #FECACA', borderRadius: '6px', padding: '5px 12px', cursor: 'pointer', fontSize: '12px', fontWeight: '500' },
};