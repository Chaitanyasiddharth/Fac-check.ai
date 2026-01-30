import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Server, Calendar, Activity, Settings, Menu } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const NavItem = ({ to, icon: Icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
                isActive
                    ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
            )
        }
    >
        <Icon className="w-5 h-5" />
        <span className="font-medium">{label}</span>
    </NavLink>
);

export default function Layout() {
    const location = useLocation();
    return (
        <div className="flex min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-cyan-500/30">
            {/* Sidebar */}
            <aside className="w-64 fixed h-screen bg-slate-900/95 border-r border-slate-800 backdrop-blur-xl z-20 flex flex-col">
                <div className="p-6">
                    <div className="flex items-center gap-3 text-cyan-400">
                        <Activity className="w-8 h-8" />
                        <span className="text-xl font-bold tracking-wider text-white">fac-check.ai</span>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
                    <NavItem to="/equipment" icon={Server} label="Equipment" />
                    <NavItem to="/maintenance" icon={Calendar} label="Maintenance" />
                    <NavItem to="/settings" icon={Settings} label="Settings" />
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold">
                            OP
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">Operator Admin</p>
                            <p className="text-xs text-slate-400 truncate">Shift A</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8 overflow-y-auto">
                <div className="max-w-7xl mx-auto space-y-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.2 }}
                            className="w-full" // Ensure motion.div takes full width
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
}
