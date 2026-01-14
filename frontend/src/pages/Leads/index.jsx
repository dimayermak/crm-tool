import React, { useState } from 'react';
import { useLeads } from '../../context/LeadContext';
import LeadModal from './LeadModal';
import { Plus, Search, MoreVertical, Phone, Mail, Building } from 'lucide-react';

const LeadList = () => {
    const { leads, loading, error, addLead, updateLead, deleteLead } = useLeads();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingLead, setEditingLead] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleAdd = async (data) => {
        await addLead(data);
        setIsModalOpen(false);
    };

    const handleEdit = async (data) => {
        if (editingLead) {
            await updateLead(editingLead.id, data);
            setEditingLead(null);
            setIsModalOpen(false);
        }
    };

    const openEdit = (lead) => {
        setEditingLead(lead);
        setIsModalOpen(true);
    };

    const openAdd = () => {
        setEditingLead(null);
        setIsModalOpen(true);
    };

    const filteredLeads = leads.filter(l =>
        l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (l.company && l.company.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 className="text-gradient" style={{ marginBottom: '8px' }}>Leads</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Manage and track your potential clients.</p>
                </div>
                <button onClick={openAdd} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Plus size={20} />
                    Add New Lead
                </button>
            </div>

            <div className="glass-panel" style={{ padding: '24px', marginBottom: '32px' }}>
                <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
                    <Search size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search leads..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '12px 12px 12px 42px',
                            background: 'rgba(0,0,0,0.2)',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-sm)',
                            color: 'var(--text-primary)',
                            fontSize: '1rem'
                        }}
                    />
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>Loading leads...</div>
            ) : error ? (
                <div style={{ color: '#ff4444', padding: '20px' }}>Error: {error}</div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
                    {filteredLeads.map(lead => (
                        <div key={lead.id} className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', transition: 'transform 0.2s', cursor: 'default' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-primary), #00aaff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem', color: '#000' }}>
                                        {lead.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{lead.name}</h3>
                                        {lead.company && <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}><Building size={14} />{lead.company}</div>}
                                    </div>
                                </div>
                                <button onClick={() => openEdit(lead)} style={{ background: 'transparent', padding: '4px', color: 'var(--text-muted)' }}>
                                    <MoreVertical size={20} />
                                </button>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Mail size={16} style={{ color: 'var(--accent-primary)' }} />
                                    {lead.email}
                                </div>
                                {lead.phone && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <Phone size={16} style={{ color: 'var(--accent-secondary)' }} />
                                        {lead.phone}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    {filteredLeads.length === 0 && (
                        <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
                            No leads found. Create one to get started.
                        </div>
                    )}
                </div>
            )}

            <LeadModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={editingLead ? handleEdit : handleAdd}
                result={editingLead}
                title={editingLead ? "Edit Lead" : "Add New Lead"}
            />
        </div>
    );
};

export default LeadList;
