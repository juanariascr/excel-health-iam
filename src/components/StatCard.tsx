import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUpIcon, TrendingDownIcon, MinusIcon } from 'lucide-react';

export interface StatCardProps {
    title: string;
    value: string | number;
    icon: React.ElementType;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    accentColor: 'teal' | 'amber' | 'indigo';
    delay?: number;
}

const colorMap = {
    teal: 'bg-teal-100 text-teal-700',
    amber: 'bg-amber-100 text-amber-700',
    indigo: 'bg-indigo-100 text-indigo-700'
};

export function StatCard({ title, value, icon: Icon, trend, trendValue, accentColor, delay = 0 }: StatCardProps) {
    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay }} className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-full ${colorMap[accentColor]}`}>
                    <Icon className="w-6 h-6" />
                </div>
                {trend && (
                    <div className={`flex items-center text-sm font-medium ${trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-rose-600' : 'text-slate-500'}`}>
                        {trend === 'up' && <TrendingUpIcon className="w-4 h-4 mr-1" />}
                        {trend === 'down' && <TrendingDownIcon className="w-4 h-4 mr-1" />}
                        {trend === 'neutral' && <MinusIcon className="w-4 h-4 mr-1" />}
                        {trendValue}
                    </div>
                )}
            </div>
            <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
            <p className="text-3xl font-bold text-slate-900">{value}</p>
        </motion.div>
    );
}