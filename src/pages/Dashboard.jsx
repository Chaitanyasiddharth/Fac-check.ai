import React from 'react';
import { KPIS, RECENT_ALERTS, MACHINES } from '../data/mockData';
import StatusBadge from '../components/StatusBadge';
import { Activity, Clock, AlertTriangle, Zap } from 'lucide-react';
import { Activity as ActivityIcon } from 'lucide-react'; // Fix alias if needed, or just use separate imports
import FactoryTrendChart from '../components/FactoryTrendChart';

const KpiCard = ({ title, value, icon: Icon, trend, color }) => (
    <div className="glass-card p-6 rounded-xl flex items-center justify-between">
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

export default function Dashboard() {
    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl font-bold text-white">Factory Overview</h1>
                <p className="text-slate-400 mt-1">Real-time production metrics and equipment status.</p>
            </header>

            {/* KPI Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KpiCard title="OEE" value={`${KPIS.oee}%`} icon={Zap} color="bg-cyan-500" trend="+2.4%" />
                <KpiCard title="Uptime" value={KPIS.uptime} icon={Clock} color="bg-emerald-500" trend="+0.1%" />
                <KpiCard title="Active Alerts" value={KPIS.activeAlerts} icon={AlertTriangle} color="bg-amber-500" />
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
        </div>
    );
}
