import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const DealModal = ({ isOpen, onClose, onSubmit, result, title = "Add Deal" }) => {
    const [formData, setFormData] = useState({
        title: '',
        value: '',
        stage: 'New',
        contact_id: ''
    });

    useEffect(() => {
        if (result) {
            setFormData({
                title: result.title || '',
                value: result.value || '',
                stage: result.stage || 'New',
                contact_id: result.contact_id || ''
            });
        } else {
            setFormData({ title: '', value: '', stage: 'New', contact_id: '' });
        }
    }, [result, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const payload = {
            ...formData,
            value: parseFloat(formData.value), // Ensure value is a number
            contact_id: formData.contact_id ? parseInt(formData.contact_id) : null // Send null if empty
        };
        onSubmit(payload);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(4px)'
        }}>
            <div className="glass-panel" style={{ width: '400px', padding: 'var(--spacing-lg)', position: 'relative' }}>
                <button
                    onClick={onClose}
                    style={{ position: 'absolute', top: 16, right: 16, background: 'transparent', border: 'none', color: 'var(--text-secondary)' }}
                >
                    <X size={24} />
                </button>

                <h2 className="text-gradient" style={{ marginBottom: '24px' }}>{title}</h2>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Deal Title</label>
                        <input
                            type="text"
                            name="title"
                            required
                            value={formData.title}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: 'var(--radius-sm)',
                                background: 'rgba(0,0,0,0.3)',
                                border: 'var(--glass-border)',
                                color: 'white',
                                fontSize: '1rem'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Value ($)</label>
                        <input
                            type="number"
                            name="value"
                            required
                            value={formData.value}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: 'var(--radius-sm)',
                                background: 'rgba(0,0,0,0.3)',
                                border: 'var(--glass-border)',
                                color: 'white',
                                fontSize: '1rem'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Stage</label>
                        <select
                            name="stage"
                            value={formData.stage}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: 'var(--radius-sm)',
                                background: 'rgba(0,0,0,0.3)',
                                border: 'var(--glass-border)',
                                color: 'white',
                                fontSize: '1rem'
                            }}
                        >
                            <option value="New">New</option>
                            <option value="Qualified">Qualified</option>
                            <option value="Negotiation">Negotiation</option>
                            <option value="Won">Won</option>
                            <option value="Lost">Lost</option>
                        </select>
                    </div>

                    <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                        <button
                            type="button"
                            onClick={onClose}
                            style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}
                        >
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary">
                            {result && result.id ? 'Update Deal' : 'Create Deal'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DealModal;
