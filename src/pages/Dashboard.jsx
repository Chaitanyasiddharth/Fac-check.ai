import React, { useState } from 'react';
import { KPIS, RECENT_ALERTS, MACHINES } from '../data/mockData';
import StatusBadge from '../components/StatusBadge';
import { Activity, Clock, AlertTriangle, Zap, X, AlertCircle } from 'lucide-react';
import { Activity as ActivityIcon } from 'lucide-react'; // Fix alias if needed, or just use separate imports
import FactoryTrendChart from '../components/FactoryTrendChart';

const KpiCard = ({ title, value, icon: Icon, trend, color, onClick }) => (
    <div
        onClick={onClick}
        className={`glass-card p-6 rounded-xl flex items-center justify-between transition-all ${onClick ? 'cursor-pointer hover:bg-white/5 active:scale-95' : ''}`}
    >
        <div>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">{title}</p>
            <h3 className="text-3xl font-bold text-white mt-2">{value}</h3>
            {trend && <p className="text-emerald-400 text-xs mt-2 font-mono">{trend} from last week</p>}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
            <Icon className="w-6 h-6 text-white" />
        </div>
    </div>
);

const AlertsModal = ({ onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <div className="glass-panel w-full max-w-2xl rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl">
            <div className="p-6 border-b border-slate-700/50 flex items-center justify-between bg-slate-800/50">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-500/10 rounded-lg">
                        <AlertTriangle className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">Active System Alerts</h2>
                        <p className="text-slate-400 text-sm">Real-time issues requiring attention</p>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
                {RECENT_ALERTS.map((alert) => (
                    <div key={alert.id} className="flex gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-700/30 hover:border-slate-600 transition-colors group">
                        <div className="mt-1">
                            <StatusBadge status={alert.type} showLabel={false} />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                                <h4 className="text-white font-medium">{alert.message}</h4>
                                <span className="text-xs font-mono text-slate-500">{alert.timestamp}</span>
                            </div>
                            <p className="text-sm text-slate-400 mb-3">
                                Machine ID: <span className="text-cyan-400 font-mono">{alert.machineId}</span>
                            </p>
                            <div className="flex gap-2">
                                <button className="px-3 py-1.5 text-xs font-medium bg-cyan-500/10 text-cyan-400 rounded-lg hover:bg-cyan-500/20 transition-colors">
                                    View Diagnostics
                                </button>
                                <button className="px-3 py-1.5 text-xs font-medium bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition-colors">
                                    Dismiss
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {RECENT_ALERTS.length === 0 && (
                    <div className="text-center py-12 text-slate-500">
                        <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-20" />
                        <p>No active alerts. Systems optimal.</p>
                    </div>
                )}
            </div>

            <div className="p-4 bg-slate-800/50 border-t border-slate-700/50 flex justify-end">
                <button
                    onClick={onClose}
                    className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition-colors"
                >
                    Close
                </button>
            </div>
        </div>
    </div>
);

export default function Dashboard() {
    const [showAlerts, setShowAlerts] = useState(false);

    return (
        <div className="space-y-6 relative">
            <header>
                <h1 className="text-3xl font-bold text-white">Factory Overview</h1>
                <p className="text-slate-400 mt-1">Real-time production metrics and equipment status.</p>
            </header>

            {/* KPI Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KpiCard title="OEE" value={`${KPIS.oee}%`} icon={Zap} color="bg-cyan-500" trend="+2.4%" />
                <KpiCard title="Uptime" value={KPIS.uptime} icon={Clock} color="bg-emerald-500" trend="+0.1%" />
                <KpiCard
                    title="Active Alerts"
                    value={KPIS.activeAlerts}
                    icon={AlertTriangle}
                    color="bg-amber-500"
                    onClick={() => setShowAlerts(true)}
                />
                <KpiCard title="MTBF" value={KPIS.mtbf} icon={Activity} color="bg-indigo-500" />
            </div>

            {/* Live Factory Trend */}
            <FactoryTrendChart />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Alerts List */}
                <div className="glass-panel p-6 rounded-xl lg:col-span-1">
                    <h3 className="text-lg font-bold text-white mb-4">Recent Alerts</h3>
                    <div className="space-y-4">
                        {RECENT_ALERTS.map((alert) => (
                            <div key={alert.id} className="flex items-start gap-3 p-3 rounded-lg bg-slate-800/40 border border-slate-700/50">
                                <StatusBadge status={alert.type} showLabel={false} />
                                <div>
                                    <p className="text-sm font-medium text-slate-200">{alert.message}</p>
                                    <p className="text-xs text-slate-500 mt-1">Machine {alert.machineId} • {alert.timestamp}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Machine Status Snapshot */}
                <div className="glass-panel p-6 rounded-xl lg:col-span-2">
                    <h3 className="text-lg font-bold text-white mb-4">Machine Styles</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-slate-700/50 text-slate-400 text-xs uppercase">
                                    <th className="pb-3 pl-2">Machine Name</th>
                                    <th className="pb-3">Status</th>
                                    <th className="pb-3">Health Score</th>
                                    <th className="pb-3">Last Maint.</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700/50">
                                {MACHINES.map((machine) => (
                                    <tr key={machine.id} className="text-sm hover:bg-slate-800/30 transition-colors">
                                        <td className="py-4 pl-2 font-medium text-slate-200">{machine.name}</td>
                                        <td className="py-4"><StatusBadge status={machine.status} /></td>
                                        <td className="py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-cyan-400 rounded-full"
                                                        style={{ width: `${machine.health}%` }}
                                                    />
                                                </div>
                                                <span className="text-slate-400 text-xs">{machine.health}%</span>
                                            </div>
                                        </td>
                                        <td className="py-4 text-slate-400">{machine.lastMaintenance}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Alert Modal */}
            {showAlerts && <AlertsModal onClose={() => setShowAlerts(false)} />}
        </div>
    );
}
