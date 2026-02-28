import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function HRChart({ data }) {
    return (
        <div style={styles.container}>
            <ResponsiveContainer width="100%" height={120}>
                <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <defs>
                        <linearGradient id="hrGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#1A6FB5" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="#1A6FB5" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="time" hide />
                    <YAxis domain={['auto', 'auto']} tick={{ fill: '#94A3B8', fontSize: 10 }} />
                    <Tooltip
                        contentStyle={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        labelStyle={{ color: '#64748B' }}
                        itemStyle={{ color: '#1A6FB5' }}
                        formatter={(val) => [`${val} bpm`, 'HR']}
                    />
                    <Area type="monotone" dataKey="value" stroke="#1A6FB5" strokeWidth={2} fill="url(#hrGradient)" isAnimationActive={false} dot={false} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

const styles = {
    container: { width: '100%', marginBottom: '8px' },
};