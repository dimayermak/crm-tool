import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const DealContext = createContext();

export const useDeals = () => useContext(DealContext);

export const DealProvider = ({ children }) => {
    const [deals, setDeals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchDeals = useCallback(async () => {
        try {
            setLoading(true);
            const data = await api.getDeals();
            setDeals(data);
            setError(null);
        } catch (err) {
            setError(err.message);
            console.error("Failed to fetch deals:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDeals();
    }, [fetchDeals]);

    const addDeal = async (dealData) => {
        try {
            const newDeal = await api.createDeal(dealData);
            setDeals(prev => [...prev, newDeal]);
            return newDeal;
        } catch (err) {
            throw err;
        }
    };

    const updateDeal = async (id, updates) => {
        try {
            // Optimistic update for drag and drop smoothness
            setDeals(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));

            const updatedDeal = await api.updateDeal(id, updates);
            // Reconcile with server response
            setDeals(prev => prev.map(d => d.id === id ? updatedDeal : d));
            return updatedDeal;
        } catch (err) {
            // Revert on error
            fetchDeals();
            throw err;
        }
    };

    const deleteDeal = async (id) => {
        try {
            await api.deleteDeal(id);
            setDeals(prev => prev.filter(d => d.id !== id));
        } catch (err) {
            throw err;
        }
    };

    return (
        <DealContext.Provider value={{ deals, loading, error, fetchDeals, addDeal, updateDeal, deleteDeal }}>
            {children}
        </DealContext.Provider>
    );
};
