import React, { useState } from 'react';
import { useDeals } from '../../context/DealContext';
import DealModal from './DealModal';
import { Plus, MoreHorizontal } from 'lucide-react';

const STAGES = ["New", "Qualified", "Negotiation", "Won", "Lost"];

const KanbanColumn = ({ stage, deals, onDrop, onEdit, onAdd }) => {
    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (e) => {
        const dealId = e.dataTransfer.getData("dealId");
        if (dealId) {
            onDrop(parseInt(dealId), stage);
        }
    };

    const totalValue = deals.reduce((sum, deal) => sum + (deal.value || 0), 0);

    return (
        <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            style={{
                flex: '0 0 280px',
                background: 'rgba(255,255,255,0.03)',
                border: 'var(--glass-border)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                maxHeight: 'calc(100vh - 150px)'
            }}
        >
            <div style={{ padding: '16px', borderBottom: 'var(--glass-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{stage}</h3>
                    <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '12px' }}>{deals.length}</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    ${totalValue.toLocaleString()}
                </div>
            </div>

            <div style={{ flex: 1, padding: '12px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {deals.map(deal => (
                    <div
                        key={deal.id}
                        draggable
                        onDragStart={(e) => e.dataTransfer.setData("dealId", deal.id)}
                        style={{
                            background: 'var(--bg-card)',
                            padding: '16px',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid transparent',
                            cursor: 'grab',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                            transition: 'all 0.2s ease',
                        }}
                        onClick={() => onEdit(deal)}
                        onDragEnd={(e) => {
                            e.currentTarget.style.opacity = '1';
                            e.currentTarget.style.border = '1px solid transparent';
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{deal.title}</span>
                            <MoreHorizontal size={16} color="var(--text-muted)" />
                        </div>
                        <div style={{ fontSize: '1.1rem', color: 'var(--accent-primary)', fontWeight: 'bold' }}>
                            ${deal.value?.toLocaleString()}
                        </div>
                        {deal.contact_id && (
                            <div style={{ fontSize: '0.8rem', marginTop: '8px', color: 'var(--text-secondary)' }}>
                                Contact ID: {deal.contact_id}
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <button
                onClick={() => onAdd(stage)}
                style={{
                    padding: '12px',
                    background: 'transparent',
                    border: 'none',
                    borderTop: 'var(--glass-border)',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    fontSize: '0.9rem'
                }}>
                <Plus size={16} /> Add Deal
            </button>
        </div>
    );
};

const KanbanBoard = () => {
    const { deals, loading, error, addDeal, updateDeal } = useDeals();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDeal, setEditingDeal] = useState(null);
    const [defaultStage, setDefaultStage] = useState('New');

    const handleDragDrop = (dealId, newStage) => {
        const deal = deals.find(d => d.id === dealId);
        if (deal && deal.stage !== newStage) {
            updateDeal(dealId, { stage: newStage });
        }
    };

    const handleAdd = async (data) => {
        await addDeal(data);
        setIsModalOpen(false);
    };

    const handleEdit = async (data) => {
        if (editingDeal) {
            await updateDeal(editingDeal.id, data);
            setEditingDeal(null);
            setIsModalOpen(false);
        }
    };

    const openAdd = (stage = 'New') => {
        setEditingDeal(null);
        setDefaultStage(stage);
        setIsModalOpen(true);
    };

    const openEdit = (deal) => {
        setEditingDeal(deal);
        setIsModalOpen(true);
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '40px' }}>Loading pipeline...</div>;
    if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

    return (
        <div style={{ height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                    <h1 className="text-gradient">Deals Pipeline</h1>
                </div>
                <button onClick={() => openAdd('New')} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Plus size={20} /> New Deal
                </button>
            </div>

            <div style={{
                display: 'flex',
                gap: '16px',
                overflowX: 'auto',
                paddingBottom: '16px',
                flex: 1
            }}>
                {STAGES.map(stage => (
                    <KanbanColumn
                        key={stage}
                        stage={stage}
                        deals={deals.filter(d => d.stage === stage)}
                        onDrop={handleDragDrop}
                        onEdit={openEdit}
                        onAdd={openAdd}
                    />
                ))}
            </div>

            <DealModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={editingDeal ? handleEdit : handleAdd}
                result={editingDeal ? editingDeal : { stage: defaultStage }}
                title={editingDeal ? "Edit Deal" : `Add Deal to ${defaultStage}`}
            />
        </div>
    );
};

export default KanbanBoard;
