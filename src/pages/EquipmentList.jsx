import React, { useState } from 'react';
import { MACHINES } from '../data/mockData';
import StatusBadge from '../components/StatusBadge';
import { Search, Filter, MoreHorizontal, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EquipmentList() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredMachines = MACHINES.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Equipment</h1>
                    <p className="text-slate-400 mt-1">Manage and monitor all industrial assets.</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search assets..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-slate-800/50 border border-slate-700/50 rounded-lg pl-10 pr-4 py-2 text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-colors w-64"
                        />
                    </div>
                    <button className="p-2 rounded-lg bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:text-cyan-400 transition-colors">
                        <Filter className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMachines.map((machine) => (
                    <div key={machine.id} className="glass-card p-6 rounded-xl flex flex-col gap-4 group">
                        <div className="flex items-start justify-between">
                            <div>
                                <span className="text-xs font-mono text-slate-500 mb-1 block uppercase">ID: {machine.id}</span>
                                <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">{machine.name}</h3>
                            </div>
                            <button className="text-slate-500 hover:text-white">
                                <MoreHorizontal className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex items-center gap-4 py-2 border-y border-slate-700/30">
                            <div className="flex-1">
                                <p className="text-xs text-slate-400 mb-1">Status</p>
                                <StatusBadge status={machine.status} />
                            </div>
                            <div className="flex-1">
                                <p className="text-xs text-slate-400 mb-1">Health</p>
                                <div className="flex items-end gap-1">
                                    <span className={`text-xl font-bold ${machine.health < 60 ? 'text-red-400' : machine.health < 85 ? 'text-amber-400' : 'text-emerald-400'}`}>
                                        {machine.health}%
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between mt-auto pt-2">
                            <span className="text-xs text-slate-500">Last Maint: {machine.lastMaintenance}</span>
                            <Link
                                to={`/equipment/${machine.id}`}
                                className="flex items-center gap-1 text-sm text-cyan-400 hover:text-cyan-300 font-medium"
                            >
                                Details <ArrowUpRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
