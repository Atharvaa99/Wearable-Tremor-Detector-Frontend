export default function TremorAlert() {
    return (
        <div style={styles.banner}>
            <span style={styles.dot} />
            <span style={styles.text}>⚠️ TREMOR DETECTED — Immediate Attention Required</span>
        </div>
    );
}

const styles = {
    banner: { background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '8px', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px', animation: 'pulse 1s ease-in-out infinite' },
    dot: { width: '10px', height: '10px', borderRadius: '50%', background: '#DC2626', flexShrink: 0, animation: 'pulse 1s infinite' },
    text: { color: '#DC2626', fontWeight: '700', fontSize: '13px', letterSpacing: '0.3px' },
};