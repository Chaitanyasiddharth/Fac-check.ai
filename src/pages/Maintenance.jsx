import React, { useState, useEffect } from 'react';
import { MACHINES } from '../data/mockData';
import { Calendar, CheckCircle2, Clock, AlertTriangle, Plus } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';

export default function Maintenance() {
    const [tasks, setTasks] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        machineId: MACHINES[0].id,
        task: '',
        date: new Date().toISOString().split('T')[0],
        priority: 'medium'
    });

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await fetch('http://localhost:3000/maintenance');
            const data = await res.json();
            setTasks(data);
        } catch (error) {
            console.error("Failed to fetch tasks:", error);
        }
    };

    const handleSchedule = async () => {
        if (!formData.task) return;

        const newTask = {
            ...formData,
            status: 'pending'
        };

        try {
            await fetch('http://localhost:3000/maintenance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newTask)
            });

            setShowModal(false);
            fetchTasks();
            // Reset form
            setFormData({
                machineId: MACHINES[0].id,
                task: '',
                date: new Date().toISOString().split('T')[0],
                priority: 'medium'
            });
        } catch (error) {
            console.error("Failed to save task:", error);
        }
    };

    const handleComplete = async (id) => {
        try {
            await fetch(`http://localhost:3000/maintenance/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'completed' })
            });
            fetchTasks();
        } catch (error) {
            console.error("Failed to complete task:", error);
        }
    };

    return (
        <div className="space-y-6 relative">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Maintenance Schedule</h1>
                    <p className="text-slate-400 mt-1">Plan and track equipment servicing.</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors font-medium"
                >
                    <Plus className="w-5 h-5" /> Schedule Maintenance
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Upcoming Tasks Column */}
                <div className="glass-panel p-6 rounded-xl md:col-span-2">
                    <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-cyan-400" /> Upcoming Tasks
                    </h3>

                    <div className="space-y-4">
                        {tasks.length === 0 ? (
                            <p className="text-slate-500 text-center py-4">No scheduled tasks.</p>
                        ) : (
                            tasks.map(task => {
                                const machine = MACHINES.find(m => m.id === task.machineId);
                                return (
                                    <div key={task.id} className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800/60 transition-colors group">
                                        <div className={`p-3 rounded-full ${task.priority === 'high' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'}`}>
                                            {task.priority === 'high' ? <AlertTriangle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex items-center justify-between">
                                                <h4 className="text-white font-medium group-hover:text-cyan-400 transition-colors">{task.task}</h4>
                                                <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">{task.date}</span>
                                            </div>
                                            <p className="text-sm text-slate-400 mt-1">
                                                {machine?.name || 'Unknown Machine'} <span className="text-slate-600">•</span> <span className="capitalize">{task.status}</span>
                                            </p>
                                        </div>

                                        <button
                                            onClick={() => handleComplete(task.id)}
                                            disabled={task.status === 'completed'}
                                            className={`p-2 rounded-lg transition-colors ${task.status === 'completed' ? 'text-emerald-400 bg-emerald-500/10 cursor-default' : 'text-slate-500 hover:text-emerald-400 hover:bg-emerald-500/10'}`}
                                        >
                                            <CheckCircle2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>

                {/* Summary Stats */}
                <div className="space-y-6">
                    <div className="glass-panel p-6 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border-indigo-500/30">
                        <h3 className="text-slate-300 font-medium text-sm uppercase">Tasks This Week</h3>
                        <p className="text-4xl font-bold text-white mt-2">{tasks.length}</p>
                        <div className="mt-4 flex items-center gap-2 text-sm">
                            <span className="text-emerald-400 font-bold">{tasks.filter(t => t.status === 'completed').length}</span> completed
                            <span className="text-slate-500">|</span>
                            <span className="text-amber-400 font-bold">{tasks.filter(t => t.status !== 'completed').length}</span> pending
                        </div>
                    </div>

                    <div className="glass-panel p-6 rounded-xl">
                        <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
                        <div className="space-y-2">
                            <button className="w-full p-3 text-left text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors border border-transparent hover:border-slate-700">
                                Export Maintenance Log (PDF)
                            </button>
                            <button className="w-full p-3 text-left text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors border border-transparent hover:border-slate-700">
                                Configure Alert Rules
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="glass-panel p-8 rounded-2xl w-full max-w-md border-t border-white/20">
                        <h2 className="text-2xl font-bold text-white mb-6">Schedule New Task</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Machine</label>
                                <select
                                    value={formData.machineId}
                                    onChange={(e) => setFormData({ ...formData, machineId: e.target.value })}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                                >
                                    {MACHINES.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Task Description</label>
                                <input
                                    type="text"
                                    value={formData.task}
                                    onChange={(e) => setFormData({ ...formData, task: e.target.value })}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-slate-400 mb-1">Date</label>
                                    <input
                                        type="date"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-slate-400 mb-1">Priority</label>
                                    <select
                                        value={formData.priority}
                                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                                    >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3 mt-8">
                            <button onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition-colors font-medium">Cancel</button>
                            <button onClick={handleSchedule} className="flex-1 py-3 rounded-lg bg-cyan-500 text-white hover:bg-cyan-600 transition-colors font-medium shadow-lg shadow-cyan-500/20">Schedule</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
