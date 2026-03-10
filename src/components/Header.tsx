import React from 'react';
import { BellIcon, SearchIcon, ChevronDownIcon } from 'lucide-react';

export interface HeaderProps {
    title: string;
    subtitle?: string;
    userName: string;
    userRole: string;
    notificationsCount?: number;
}

export function Header({ title, subtitle, userName, userRole, notificationsCount = 0 }: HeaderProps) {
    return (
        <header className="bg-white border-b border-slate-200 h-16 lg:h-20 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 lg:ml-72 mt-16 lg:mt-0">
            <div className="flex-1 min-w-0">
                <h2 className="text-xl font-bold text-slate-900 truncate">{title}</h2>
                {subtitle && <p className="text-sm text-slate-500 truncate">{subtitle}</p>}
            </div>

            <div className="flex items-center space-x-4 lg:space-x-6">
                <div className="hidden md:flex relative max-w-md w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-slate-400 focus:border-slate-400 sm:text-sm transition-colors"
                        placeholder="Search..."
                    />
                </div>

                <button className="relative p-2 text-slate-400 hover:text-slate-500 transition-colors rounded-full hover:bg-slate-100">
                    <BellIcon className="h-6 w-6" />
                    {notificationsCount > 0 && (
                        <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white" />
                    )}
                </button>

                <div className="flex items-center space-x-3 border-l border-slate-200 pl-4 lg:pl-6">
                    <div className="hidden md:block text-right">
                        <p className="text-sm font-medium text-slate-900">{userName}</p>
                        <p className="text-xs text-slate-500">{userRole}</p>
                    </div>
                    <button className="flex items-center space-x-2 focus:outline-none">
                        <div className="h-9 w-9 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-sm">
                            {userName.split(' ').map((n) => n[0]).join('').substring(0, 2)}
                        </div>
                        <ChevronDownIcon className="h-4 w-4 text-slate-400 hidden md:block" />
                    </button>
                </div>
            </div>
        </header>
    );
}