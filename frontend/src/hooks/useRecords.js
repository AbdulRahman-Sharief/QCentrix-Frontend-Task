import { useState, useEffect, useCallback, useMemo } from 'react';

const API_BASE_URL = 'http://localhost:3001/api';

const useRecords = (initialFilters = {}) => {
    const [records, setRecords] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        department: '',
        page: 1,
        limit: 5,
        ...initialFilters
    });
    const [pagination, setPagination] = useState({
        total: 0,
        page: 1,
        limit: 5,
        totalPages: 1
    });

    const fetchRecords = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const queryParams = new URLSearchParams({
                search: filters.search,
                status: filters.status,
                department: filters.department,
                page: filters.page,
                limit: filters.limit
            });

            const response = await fetch(`${API_BASE_URL}/records?${queryParams.toString()}`);
            if (!response.ok) {
                throw new Error('Failed to fetch clinical records. Please try again later.');
            }

            const result = await response.json();
            setRecords(result.data);
            setPagination(result.pagination);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchRecords();
        }, filters.search ? 500 : 0);

        return () => clearTimeout(timer);
    }, [fetchRecords, filters.search]);

    const updateFilters = useCallback((newFilters) => {
        setFilters((prev) => ({
            ...prev,
            ...newFilters,
            page: newFilters.page !== undefined ? newFilters.page : 1
        }));
    }, []);

    const setPage = useCallback((page) => {
        updateFilters({ page });
    }, [updateFilters]);

    const deleteRecord = useCallback(async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/records/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to delete record.');
            }

            fetchRecords();
            return { success: true };
        } catch (err) {
            return { success: false, error: err.message };
        }
    }, [fetchRecords]);

    return {
        records,
        isLoading,
        error,
        filters,
        pagination,
        updateFilters,
        setPage,
        refreshRecords: fetchRecords,
        deleteRecord
    };
};

export default useRecords;
