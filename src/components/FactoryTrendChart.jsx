import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { time: '08:00', efficiency: 82, energy: 340 },
    { time: '09:00', efficiency: 85, energy: 360 },
    { time: '10:00', efficiency: 88, energy: 380 },
    { time: '11:00', efficiency: 84, energy: 350 },
    { time: '12:00', efficiency: 78, energy: 310 },
    { time: '13:00', efficiency: 82, energy: 330 },
    { time: '14:00', efficiency: 89, energy: 390 },
    { time: '15:00', efficiency: 91, energy: 410 },
    { time: '16:00', efficiency: 87, energy: 370 },
    { time: '17:00', efficiency: 85, energy: 360 },
];

export default function FactoryTrendChart() {
    return (
        <div className="glass-panel p-6 rounded-xl h-[400px] flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-white">Live Factory Performance</h3>
                    <p className="text-slate-400 text-sm">Efficiency vs Energy Consumption</p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2 text-cyan-400">
                        <span className="w-3 h-3 rounded-full bg-cyan-400/20 border border-cyan-400"></span> Efficiency (%)
                    </div>
                    <div className="flex items-center gap-2 text-purple-400">
                        <span className="w-3 h-3 rounded-full bg-purple-400/20 border border-purple-400"></span> Energy (kW)
                    </div>
                </div>
            </div>

            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="gradient-eff" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="gradient-eng" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis
                            dataKey="time"
                            stroke="#64748b"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
                        />
                        <YAxis
                            stroke="#64748b"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="efficiency"
                            stroke="#22d3ee"
                            fillOpacity={1}
                            fill="url(#gradient-eff)"
                            strokeWidth={3}
                        />
                        <Area
                            type="monotone"
                            dataKey="energy"
                            stroke="#a855f7"
                            fillOpacity={1}
                            fill="url(#gradient-eng)"
                            strokeWidth={3}
                            yAxisId={0} // Using same axis for visual simplicity in this demo, usually separate
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
