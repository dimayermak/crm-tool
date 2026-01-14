import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Trello, CheckSquare, Settings } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Users, label: 'Leads', path: '/leads' },
        { icon: Trello, label: 'Deals', path: '/deals' },
        { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
    ];

    return (
        <aside style={{
            width: '260px',
            height: '100vh',
            backgroundColor: 'var(--bg-secondary)',
            borderRight: 'var(--glass-border)',
            padding: 'var(--spacing-lg) var(--spacing-md)',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed',
            left: 0,
            top: 0
        }}>
            <div style={{ marginBottom: '40px', padding: '0 12px' }}>
                <h1 className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>PremiumCRM</h1>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            borderRadius: 'var(--radius-md)',
                            color: isActive ? 'white' : 'var(--text-secondary)',
                            background: isActive ? 'rgba(112, 0, 255, 0.1)' : 'transparent',
                            border: isActive ? '1px solid rgba(112, 0, 255, 0.2)' : '1px solid transparent',
                            textDecoration: 'none',
                            transition: 'all 0.2s ease',
                            fontWeight: isActive ? 600 : 400
                        })}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div style={{ marginTop: 'auto', padding: '0 12px' }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    background: 'var(--bg-primary)',
                    borderRadius: 'var(--radius-md)',
                    border: 'var(--glass-border)'
                }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--accent-secondary)' }} />
                    <div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Admin User</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>admin@crm.com</div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
