import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function useDevices() {
    const [devices, setDevices] = useState([]);
    const [loading, setLoading] = useState(true);

    async function fetchDevices() {
        try {
            const res = await API.get('/api/device/viewAll');
            setDevices(res.data.devices);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchDevices();
        const interval = setInterval(fetchDevices, 5000);
        return () => clearInterval(interval);
    }, []);

    return { devices, loading, refetch: fetchDevices };
}