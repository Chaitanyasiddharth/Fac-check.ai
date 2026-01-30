export const MACHINES = [
    { id: 'm1', name: 'CNC Milling Station A', status: 'running', health: 92, lastMaintenance: '2023-10-15' },
    { id: 'm2', name: 'Hydraulic Press B', status: 'warning', health: 78, lastMaintenance: '2023-09-20' },
    { id: 'm3', name: 'Assembly Robotic Arm', status: 'critical', health: 45, lastMaintenance: '2023-08-05' },
    { id: 'm4', name: 'Conveyor Belt System', status: 'running', health: 98, lastMaintenance: '2023-11-01' },
];

export const KPIS = {
    oee: 87, // Overall Equipment Effectiveness
    uptime: '99.2%',
    activeAlerts: 3,
    mtbf: '340h', // Mean Time Between Failures
};

export const RECENT_ALERTS = [
    { id: 1, machineId: 'm3', message: 'Vibration threshold exceeded', type: 'critical', timestamp: '10 mins ago' },
    { id: 2, machineId: 'm2', message: 'Hydraulic pressure low', type: 'warning', timestamp: '45 mins ago' },
    { id: 3, machineId: 'm1', message: 'Routine check completd', type: 'info', timestamp: '2 hours ago' },
];

export const generateSensorData = (points = 20) => {
    return Array.from({ length: points }, (_, i) => ({
        time: `${i}:00`,
        vibration: 20 + Math.random() * 10,
        temperature: 60 + Math.random() * 20,
        efficiency: 80 + Math.random() * 15,
    }));
};
