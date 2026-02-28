import { useState } from 'react';
import Navbar from '../components/Navbar';
import PatientGrid from '../components/patients/PatientGrid';
import DeviceTable from '../components/devices/DeviceTable';

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState('patients');

    return (
        <div style={styles.container}>
            <Navbar />
            <div style={styles.tabs}>
                <button
                    style={{ ...styles.tab, ...(activeTab === 'patients' ? styles.activeTab : {}) }}
                    onClick={() => setActiveTab('patients')}
                >
                    🧑‍⚕️ Patients
                </button>
                <button
                    style={{ ...styles.tab, ...(activeTab === 'devices' ? styles.activeTab : {}) }}
                    onClick={() => setActiveTab('devices')}
                >
                    📡 Devices
                </button>
            </div>
            <div style={styles.content}>
                {activeTab === 'patients' ? <PatientGrid /> : <DeviceTable />}
            </div>
        </div>
    );
}

const styles = {
    container: { minHeight: '100vh', background: '#F0F4F8', fontFamily: "'Inter', sans-serif" },
    tabs: { display: 'flex', gap: '4px', padding: '20px 32px 0', borderBottom: '1px solid #E2E8F0', background: '#FFFFFF' },
    tab: { background: 'transparent', border: 'none', color: '#64748B', fontSize: '14px', fontWeight: '500', padding: '10px 20px', cursor: 'pointer', borderBottom: '2px solid transparent', transition: 'all 0.2s' },
    activeTab: { color: '#1A6FB5', borderBottom: '2px solid #1A6FB5', fontWeight: '600' },
    content: { padding: '32px' },
};