import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const LeadContext = createContext();

export const useLeads = () => useContext(LeadContext);

export const LeadProvider = ({ children }) => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchLeads = useCallback(async () => {
        try {
            setLoading(true);
            const data = await api.getContacts();
            setLeads(data);
            setError(null);
        } catch (err) {
            setError(err.message);
            console.error("Failed to fetch leads:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLeads();
    }, [fetchLeads]);

    const addLead = async (leadData) => {
        try {
            const newLead = await api.createContact(leadData);
            setLeads(prev => [...prev, newLead]);
            return newLead;
        } catch (err) {
            throw err;
        }
    };

    const updateLead = async (id, updates) => {
        try {
            const updatedLead = await api.updateContact(id, updates);
            setLeads(prev => prev.map(l => l.id === id ? updatedLead : l));
            return updatedLead;
        } catch (err) {
            throw err;
        }
    };

    const deleteLead = async (id) => {
        try {
            await api.deleteContact(id);
            setLeads(prev => prev.filter(l => l.id !== id));
        } catch (err) {
            throw err;
        }
    };

    return (
        <LeadContext.Provider value={{ leads, loading, error, fetchLeads, addLead, updateLead, deleteLead }}>
            {children}
        </LeadContext.Provider>
    );
};
