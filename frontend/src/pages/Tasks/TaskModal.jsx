import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const TaskModal = ({ isOpen, onClose, onSubmit, result, title = "Add Task" }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        due_date: new Date().toISOString().split('T')[0],
        status: 'Pending',
        related_to: ''
    });

    useEffect(() => {
        if (result) {
            // Handle date formatting if it comes as ISO string
            let formattedDate = result.due_date ? result.due_date.split('T')[0] : new Date().toISOString().split('T')[0];

            setFormData({
                title: result.title || '',
                description: result.description || '',
                due_date: formattedDate,
                status: result.status || 'Pending',
                related_to: result.related_to || ''
            });
        } else {
            setFormData({
                title: '',
                description: '',
                due_date: new Date().toISOString().split('T')[0],
                status: 'Pending',
                related_to: ''
            });
        }
    }, [result, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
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
            <div className="glass-panel" style={{ width: '450px', padding: 'var(--spacing-lg)', position: 'relative' }}>
                <button
                    onClick={onClose}
                    style={{ position: 'absolute', top: 16, right: 16, background: 'transparent', border: 'none', color: 'var(--text-secondary)' }}
                >
                    <X size={24} />
                </button>

                <h2 className="text-gradient" style={{ marginBottom: '24px' }}>{title}</h2>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Task Title</label>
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
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: 'var(--radius-sm)',
                                background: 'rgba(0,0,0,0.3)',
                                border: 'var(--glass-border)',
                                color: 'white',
                                fontSize: '1rem',
                                fontFamily: 'inherit',
                                resize: 'none'
                            }}
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Due Date</label>
                            <input
                                type="date"
                                name="due_date"
                                value={formData.due_date}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    borderRadius: 'var(--radius-sm)',
                                    background: 'rgba(0,0,0,0.3)',
                                    border: 'var(--glass-border)',
                                    color: 'white',
                                    fontSize: '1rem',
                                    colorScheme: 'dark'
                                }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Status</label>
                            <select
                                name="status"
                                value={formData.status}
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
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Related To (Optional)</label>
                        <input
                            type="text"
                            name="related_to"
                            placeholder="e.g. Lead: John Doe"
                            value={formData.related_to}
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

                    <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                        <button
                            type="button"
                            onClick={onClose}
                            style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}
                        >
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary">
                            {result ? 'Update Task' : 'Create Task'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TaskModal;
