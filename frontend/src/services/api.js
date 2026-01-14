const API_BASE_URL = 'http://localhost:8000';

const api = {
    // Helper for requests
    request: async (endpoint, options = {}) => {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        if (response.status === 204) return null;
        return response.json();
    },

    // Contacts (Leads)
    getContacts: () => api.request('/contacts/'),
    createContact: (data) => api.request('/contacts/', { method: 'POST', body: JSON.stringify(data) }),
    updateContact: (id, data) => api.request(`/contacts/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    deleteContact: (id) => api.request(`/contacts/${id}`, { method: 'DELETE' }),

    // Deals
    getDeals: () => api.request('/deals/'),
    createDeal: (data) => api.request('/deals/', { method: 'POST', body: JSON.stringify(data) }),
    updateDeal: (id, data) => api.request(`/deals/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    deleteDeal: (id) => api.request(`/deals/${id}`, { method: 'DELETE' }),

    // Tasks
    getTasks: () => api.request('/tasks/'),
    createTask: (data) => api.request('/tasks/', { method: 'POST', body: JSON.stringify(data) }),
    updateTask: (id, data) => api.request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    deleteTask: (id) => api.request(`/tasks/${id}`, { method: 'DELETE' })
};

export default api;
