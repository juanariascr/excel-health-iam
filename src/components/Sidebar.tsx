import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon, ArrowLeftIcon } from 'lucide-react';

export interface SidebarItem {
    icon: React.ElementType;
    label: string;
    path: string;
    badge?: number | string;
}

export interface SidebarProps {
    items: SidebarItem[];
    accentColor: 'teal' | 'amber' | 'indigo';
    portalName: string;
    portalIcon: React.ElementType;
}

const accentMap = { teal: 'bg-teal-600', amber: 'bg-amber-600', indigo: 'bg-indigo-600' };
const textAccentMap = { teal: 'text-teal-400', amber: 'text-amber-400', indigo: 'text-indigo-400' };

export function Sidebar({ items, accentColor, portalName, portalIcon: PortalIcon }: SidebarProps) {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    return (
        <>
            <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-slate-900 flex items-center justify-between px-4 z-50">
                <div className="flex items-center space-x-2 text-white">
                    <PortalIcon className={`w-6 h-6 ${textAccentMap[accentColor]}`} />
                    <span className="font-semibold">{portalName}</span>
                </div>
                <button onClick={() => setIsOpen(!isOpen)} className="text-slate-300 hover:text-white p-2">
                    {isOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
                </button>
            </div>

            {isOpen && <div className="fixed inset-0 bg-slate-900/80 z-40 lg:hidden" onClick={() => setIsOpen(false)} />}

            <div className={`fixed top-0 left-0 bottom-0 w-72 bg-slate-900 text-slate-300 z-40 flex flex-col transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                <div className="h-16 flex items-center px-6 border-b border-slate-800 lg:mt-0 mt-16 lg:h-20">
                    <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${accentMap[accentColor]} text-white`}>
                            <PortalIcon className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-white font-bold text-lg leading-tight">Excel Health</h1>
                            <p className={`text-xs font-medium ${textAccentMap[accentColor]}`}>{portalName}</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                    {items.map((item) => {
                        const isActive = location.pathname === item.path || (item.path !== '#' && location.pathname.startsWith(item.path));
                        return (
                            <Link key={item.label} to={item.path} className={`relative flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'text-white' : 'hover:text-white hover:bg-slate-800'}`} onClick={() => setIsOpen(false)}>
                                {isActive && <motion.div layoutId="activeTab" className={`absolute inset-0 rounded-lg ${accentMap[accentColor]} opacity-20`} initial={false} transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
                                <item.icon className={`w-5 h-5 mr-3 flex-shrink-0 ${isActive ? textAccentMap[accentColor] : 'text-slate-400'}`} />
                                <span className="flex-1 relative z-10">{item.label}</span>
                                {item.badge && <span className={`relative z-10 ml-auto inline-block py-0.5 px-2 text-xs rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-300'}`}>{item.badge}</span>}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <Link to="/" className="flex items-center px-3 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-800">
                        <ArrowLeftIcon className="w-5 h-5 mr-3" />
                        Back to Portals
                    </Link>
                </div>
            </div>
        </>
    );
}