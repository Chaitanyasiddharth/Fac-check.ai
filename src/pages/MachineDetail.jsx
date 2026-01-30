import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Cpu, Thermometer, Activity, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { MACHINES, generateSensorData } from '../data/mockData';
import StatusBadge from '../components/StatusBadge';
import SensorChart from '../components/SensorChart';
import ConveyorBelt3D from '../components/ConveyorBelt3D';

export default function MachineDetail() {
    const { id } = useParams();
    const machine = MACHINES.find(m => m.id === id);
    const [data, setData] = useState([]);

    // Simulate real-time data update
    useEffect(() => {
        // Initial data
        setData(generateSensorData(20));

        const interval = setInterval(() => {
            setData(prev => {
                const newData = [...prev.slice(1)];
                const lastTime = parseInt(prev[prev.length - 1].time.split(':')[0]);
                const nextTime = (lastTime + 1) % 24;

                newData.push({
                    time: `${nextTime}:00`,
                    vibration: 20 + Math.random() * 10 + (Math.random() > 0.9 ? 15 : 0), // Occasional spike
                    temperature: 60 + Math.random() * 20,
                    efficiency: 80 + Math.random() * 15,
                });
                return newData;
            });
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    if (!machine) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-slate-400">
                <h2 className="text-2xl font-bold text-white mb-2">Machine Not Found</h2>
                <Link to="/equipment" className="text-cyan-400 hover:text-cyan-300 flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back to List
                </Link>
            </div>
        );
    }

    // Predictive Logic Mock
    const prediction = machine.health < 60 ? 'Failure likely within 48h' :
        machine.health < 80 ? 'Maintenance recommended soon' :
            'Optimal performance predicted';

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Link to="/equipment" className="p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-white">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <div>
                    <h1 className="text-3xl font-bold text-white">{machine.name}</h1>
                    <div className="flex items-center gap-3 mt-1">
                        <span className="text-slate-400 font-mono text-sm">ID: {machine.id}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-600"></span>
                        <StatusBadge status={machine.status} showLabel={true} />
                    </div>
                </div>

                <div className="ml-auto flex items-center gap-4">
                    <button className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white font-medium rounded-lg transition-colors shadow-lg shadow-cyan-500/20">
                        Run Diagnostics
                    </button>
                </div>
            </div>

            {/* Predictive Analysis Card */}
            <div className="glass-panel p-6 rounded-xl border-l-4 border-l-indigo-500 flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Cpu className="w-5 h-5 text-indigo-400" />
                        AI Predictive Analysis
                    </h3>
                    <p className="text-slate-300 mt-1 text-lg">{prediction}</p>
                </div>
                <div className="text-right">
                    <p className="text-xs text-slate-500 uppercase tracking-wide">Confidence</p>
                    <p className="text-2xl font-bold text-indigo-400">94.2%</p>
                </div>
            </div>

            {/* Digital Twin & Charts Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* 3D Model Column */}
                <div className="xl:col-span-1 h-96">
                    <ConveyorBelt3D />
                </div>

                {/* Charts Column */}
                <div className="xl:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <SensorChart
                        title="Vibration Sensor (mm/s)"
                        data={data}
                        dataKey="vibration"
                        color="#f59e0b" // Amber
                    />
                    <SensorChart
                        title="Temperature (°C)"
                        data={data}
                        dataKey="temperature"
                        color="#ef4444" // Red
                    />
                </div>
            </div>

            {/* Recent Maintenance Log Placeholder */}
            <div className="glass-panel p-6 rounded-xl">
                <h3 className="text-lg font-bold text-white mb-4">Maintenance History</h3>
                <p className="text-slate-400 text-sm">No recent logs available for this session.</p>
            </div>
        </div>
    );
}
