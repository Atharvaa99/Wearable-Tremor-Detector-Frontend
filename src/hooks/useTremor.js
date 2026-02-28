import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function useTremor(patientId) {
    const [tremorActive, setTremorActive] = useState(false);

    useEffect(() => {
        if (!patientId) return;

        async function fetchTremor() {
            try {
                const res = await API.get('/api/patient/viewAll');
                const patient = res.data.users.find(p => p._id === patientId);
                if (patient) {
                    setTremorActive(patient.tremorStatus === 'ACTIVE');
                }
            } catch (err) {
                console.log(err);
            }
        }

        fetchTremor();
        const interval = setInterval(fetchTremor, 500);
        return () => clearInterval(interval);
    }, [patientId]);

    return tremorActive;
}