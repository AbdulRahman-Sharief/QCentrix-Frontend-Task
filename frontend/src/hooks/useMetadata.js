import { useState, useEffect, useCallback } from 'react';

const API_BASE_URL = 'http://localhost:3001/api';

const useMetadata = () => {
    const [departments, setDepartments] = useState([]);
    const [statuses, setStatuses] = useState([]);
    const [stats, setStats] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchMetadata = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const [deptRes, statusRes, statsRes] = await Promise.all([
                fetch(`${API_BASE_URL}/departments`),
                fetch(`${API_BASE_URL}/statuses`),
                fetch(`${API_BASE_URL}/records/stats`)
            ]);

            if (!deptRes.ok || !statusRes.ok || !statsRes.ok) {
                throw new Error('Failed to fetch metadata');
            }

            const depts = await deptRes.json();
            const statsList = await statusRes.json();
            const statistics = await statsRes.json();

            setDepartments(depts);
            setStatuses(statsList);
            setStats(statistics);
        } catch (err) {
            console.error('Error fetching metadata:', err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchMetadata();
    }, [fetchMetadata]);

    return { departments, statuses, stats, isLoading, error, refreshMetadata: fetchMetadata };
};

export default useMetadata;
