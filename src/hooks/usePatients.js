import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function usePatients() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    async function fetchPatients() {
        try {
            const res = await API.get('/api/patient/viewAll');
            setPatients(res.data.users);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchPatients();
        const interval = setInterval(fetchPatients, 2000);
        return () => clearInterval(interval);
    }, []);

    return { patients, loading, refetch: fetchPatients };
}