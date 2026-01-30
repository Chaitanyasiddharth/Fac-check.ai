import React from 'react';
import { clsx } from 'clsx';
import { CheckCircle2, AlertTriangle, AlertOctagon } from 'lucide-react';

const STATUS_CONFIG = {
    running: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: CheckCircle2, label: 'Running' },
    warning: { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: AlertTriangle, label: 'Warning' },
    critical: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', icon: AlertOctagon, label: 'Critical' },
    info: { color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: AlertTriangle, label: 'Info' }, // Reusing triangle for generic
};

export default function StatusBadge({ status, showLabel = true }) {
    const config = STATUS_CONFIG[status.toLowerCase()] || STATUS_CONFIG.running;
    const Icon = config.icon;

    return (
        <div className={clsx("flex items-center gap-2 px-2.5 py-1 rounded-full border w-fit", config.bg, config.border, config.color)}>
            <Icon className="w-4 h-4" />
            {showLabel && <span className="text-xs font-semibold uppercase tracking-wide">{config.label}</span>}
        </div>
    );
}
