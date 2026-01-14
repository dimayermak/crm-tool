import React, { useState } from 'react';
import { useTasks } from '../../context/TaskContext';
import TaskModal from './TaskModal';
import { Plus, Search, Calendar, CheckCircle, Circle, Clock } from 'lucide-react';

const TaskList = () => {
    const { tasks, loading, error, addTask, updateTask, deleteTask } = useTasks();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('All');

    const handleAdd = async (data) => {
        await addTask(data);
        setIsModalOpen(false);
    };

    const handleEdit = async (data) => {
        if (editingTask) {
            await updateTask(editingTask.id, data);
            setEditingTask(null);
            setIsModalOpen(false);
        }
    };

    const openEdit = (task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const openAdd = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    const toggleStatus = async (task, e) => {
        e.stopPropagation();
        const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
        await updateTask(task.id, { status: newStatus });
    };

    const filteredTasks = tasks.filter(t => {
        const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (t.description && t.description.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesFilter = filter === 'All' || t.status === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 className="text-gradient" style={{ marginBottom: '8px' }}>Tasks</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Keep track of your to-dos.</p>
                </div>
                <button onClick={openAdd} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Plus size={20} />
                    Add Task
                </button>
            </div>

            <div className="glass-panel" style={{ padding: '24px', marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <Search size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search tasks..."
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
                <div style={{ display: 'flex', gap: '8px' }}>
                    {['All', 'Pending', 'In Progress', 'Completed'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                background: filter === f ? 'rgba(112, 0, 255, 0.2)' : 'transparent',
                                border: filter === f ? '1px solid rgba(112, 0, 255, 0.4)' : '1px solid transparent',
                                color: filter === f ? 'white' : 'var(--text-secondary)',
                                padding: '8px 16px',
                                borderRadius: '20px',
                                cursor: 'pointer',
                                fontSize: '0.9rem'
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>Loading tasks...</div>
            ) : error ? (
                <div style={{ color: '#ff4444', padding: '20px' }}>Error: {error}</div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {filteredTasks.map(task => (
                        <div
                            key={task.id}
                            className="glass-panel"
                            onClick={() => openEdit(task)}
                            style={{
                                padding: '20px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '20px',
                                cursor: 'pointer',
                                opacity: task.status === 'Completed' ? 0.6 : 1,
                                transition: 'all 0.2s'
                            }}
                        >
                            <button
                                onClick={(e) => toggleStatus(task, e)}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: task.status === 'Completed' ? 'var(--accent-primary)' : 'var(--text-muted)'
                                }}
                            >
                                {task.status === 'Completed' ? <CheckCircle size={24} /> : <Circle size={24} />}
                            </button>

                            <div style={{ flex: 1 }}>
                                <h3 style={{
                                    fontSize: '1.1rem',
                                    fontWeight: 600,
                                    textDecoration: task.status === 'Completed' ? 'line-through' : 'none',
                                    color: task.status === 'Completed' ? 'var(--text-secondary)' : 'var(--text-primary)'
                                }}>
                                    {task.title}
                                </h3>
                                {task.description && <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{task.description}</p>}
                                <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                    {task.due_date && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <Calendar size={14} /> Due: {new Date(task.due_date).toLocaleDateString()}
                                        </div>
                                    )}
                                    {task.related_to && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            Link: {task.related_to}
                                        </div>
                                    )}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <Clock size={14} /> {task.status}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredTasks.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
                            No tasks found.
                        </div>
                    )}
                </div>
            )}

            <TaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={editingTask ? handleEdit : handleAdd}
                result={editingTask}
                title={editingTask ? "Edit Task" : "Add New Task"}
            />
        </div>
    );
};

export default TaskList;
