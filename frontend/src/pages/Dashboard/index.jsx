import React, { useMemo } from 'react';
import { useLeads } from '../../context/LeadContext';
import { useDeals } from '../../context/DealContext';
import { useTasks } from '../../context/TaskContext';
import { Users, DollarSign, TrendingUp, CheckSquare, Briefcase } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color, subtitle }) => (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{
            background: `rgba(${color}, 0.15)`,
            padding: '16px',
            borderRadius: 'var(--radius-md)',
            color: `rgb(${color})`
        }}>
            <Icon size={32} />
        </div>
        <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>{title}</p>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0 }}>{value}</h3>
            {subtitle && <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>{subtitle}</p>}
        </div>
    </div>
);

const Dashboard = () => {
    const { leads } = useLeads();
    const { deals } = useDeals();
    const { tasks } = useTasks();

    const stats = useMemo(() => {
        const totalLeads = leads.length;

        const activeDeals = deals.filter(d => !['Won', 'Lost'].includes(d.stage));
        const pipelineValue = activeDeals.reduce((sum, d) => sum + (d.value || 0), 0);

        const wonDeals = deals.filter(d => d.stage === 'Won');
        const revenue = wonDeals.reduce((sum, d) => sum + (d.value || 0), 0);

        const pendingTasks = tasks.filter(t => t.status !== 'Completed').length;

        const winRate = deals.length > 0 ? Math.round((wonDeals.length / deals.length) * 100) : 0;

        return { totalLeads, pipelineValue, revenue, pendingTasks, winRate, activeDealsCount: activeDeals.length };
    }, [leads, deals, tasks]);

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '32px' }}>
                <h1 className="text-gradient" style={{ marginBottom: '8px' }}>Dashboard Overview</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Your business performance at a glance.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '40px' }}>
                <StatCard
                    title="Total Leads"
                    value={stats.totalLeads}
                    icon={Users}
                    color="0, 200, 255" // Cyan
                    subtitle="Potential clients"
                />
                <StatCard
                    title="Pipeline Value"
                    value={`$${stats.pipelineValue.toLocaleString()}`}
                    icon={Briefcase}
                    color="255, 165, 0" // Orange
                    subtitle={`${stats.activeDealsCount} active deals`}
                />
                <StatCard
                    title="Total Revenue"
                    value={`$${stats.revenue.toLocaleString()}`}
                    icon={DollarSign}
                    color="0, 255, 128" // Green
                    subtitle="From won deals"
                />
                <StatCard
                    title="Win Rate"
                    value={`${stats.winRate}%`}
                    icon={TrendingUp}
                    color="255, 0, 128" // Pink
                    subtitle="Conversion efficiency"
                />
                <StatCard
                    title="Pending Tasks"
                    value={stats.pendingTasks}
                    icon={CheckSquare}
                    color="138, 43, 226" // Purple
                    subtitle="To-do items"
                />
            </div>

            {/* Quick Actions / Recent Activity Placeholder */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div className="glass-panel" style={{ padding: '24px' }}>
                    <h3 style={{ marginBottom: '16px', fontSize: '1.2rem' }}>Recent Deals</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {deals.slice(-3).reverse().map(deal => (
                            <div key={deal.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-card)', borderRadius: 'var(--radius-sm)' }}>
                                <div>
                                    <div style={{ fontWeight: 600 }}>{deal.title}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{deal.stage}</div>
                                </div>
                                <div style={{ fontWeight: 'bold', color: 'var(--accent-primary)' }}>${deal.value?.toLocaleString()}</div>
                            </div>
                        ))}
                        {deals.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No deals yet.</p>}
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '24px' }}>
                    <h3 style={{ marginBottom: '16px', fontSize: '1.2rem' }}>Upcoming Tasks</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {tasks.filter(t => t.status !== 'Completed').slice(0, 3).map(task => (
                            <div key={task.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-card)', borderRadius: 'var(--radius-sm)' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-secondary)' }}></div>
                                <div style={{ flex: 1 }}>{task.title}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No date'}</div>
                            </div>
                        ))}
                        {tasks.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No pending tasks.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
