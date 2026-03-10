import React from 'react';
import { motion } from 'framer-motion';
import { PortalLayout } from '../../components/PortalLayout';
import { StatCard } from '../../components/StatCard';
import { ActivityFeed } from '../../components/ActivityFeed';
import { Building2Icon, LayoutDashboardIcon, NetworkIcon, DatabaseIcon, ShieldCheckIcon, FileTextIcon, LifeBuoyIcon, ActivityIcon, CheckCircle2Icon, ClockIcon, AlertCircleIcon } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function PartnerDashboard() {
    const sidebarItems = [
        { icon: LayoutDashboardIcon, label: 'Overview', path: '/partner' },
        { icon: NetworkIcon, label: 'Integrations', path: '#' },
        { icon: ActivityIcon, label: 'API Access', path: '#' },
        { icon: DatabaseIcon, label: 'Data Sharing', path: '#' },
        { icon: ShieldCheckIcon, label: 'Compliance', path: '#' },
        { icon: FileTextIcon, label: 'Documentation', path: '#' },
        { icon: LifeBuoyIcon, label: 'Support', path: '#' }
    ];

    const apiData = [
        { name: 'Mon', calls: 34000 }, { name: 'Tue', calls: 42000 }, { name: 'Wed', calls: 38000 },
        { name: 'Thu', calls: 45200 }, { name: 'Fri', calls: 41000 }, { name: 'Sat', calls: 22000 }, { name: 'Sun', calls: 18000 }
    ];

    const integrations = [
        { id: 1, name: 'Epic EHR Sync', type: 'Clinical', status: 'connected', lastSync: '10 mins ago' },
        { id: 2, name: 'Lab Results API', type: 'Diagnostics', status: 'connected', lastSync: '2 mins ago' },
        { id: 3, name: 'Billing Webhook', type: 'Financial', status: 'error', lastSync: '2 hours ago' },
        { id: 4, name: 'Patient Roster', type: 'Administrative', status: 'pending', lastSync: 'Never' }
    ];

    const activities = [
        { id: '1', icon: ShieldCheckIcon, title: 'HIPAA BAA Signed', description: 'Annual Business Associate Agreement renewed.', timestamp: '2 hours ago', type: 'access' as const },
        { id: '2', icon: AlertCircleIcon, title: 'API Rate Limit Warning', description: 'Approaching 90% of daily quota on Lab Results API.', timestamp: '5 hours ago', type: 'alert' as const },
        { id: '3', icon: NetworkIcon, title: 'New Webhook Registered', description: 'Billing system webhook endpoint updated.', timestamp: '1 day ago', type: 'change' as const }
    ];

    return (
        <PortalLayout
            sidebarItems={sidebarItems}
            accentColor="amber"
            portalName="Partner Portal"
            portalIcon={Building2Icon}
            headerTitle="MedLab Diagnostics"
            headerSubtitle="Tier: Strategic Partner • Active since 2021"
            userName="Admin Portal"
            userRole="System Integrator"
            notificationsCount={1}
        >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                <StatCard title="Active Integrations" value="12" icon={NetworkIcon} accentColor="amber" delay={0.1} />
                <StatCard title="API Calls Today" value="45.2K" icon={ActivityIcon} trend="up" trendValue="+12%" accentColor="amber" delay={0.2} />
                <StatCard title="Data Agreements" value="8" icon={DatabaseIcon} accentColor="amber" delay={0.3} />
                <StatCard title="Compliance Score" value="96%" icon={ShieldCheckIcon} trend="neutral" trendValue="Stable" accentColor="amber" delay={0.4} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.5 }} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden p-6">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900">API Usage (7 Days)</h3>
                                <p className="text-sm text-slate-500">Total calls across all endpoints</p>
                            </div>
                            <select className="text-sm border-slate-200 rounded-lg text-slate-600 focus:ring-amber-500 focus:border-amber-500">
                                <option>Last 7 Days</option>
                                <option>Last 30 Days</option>
                            </select>
                        </div>
                        <div className="h-64 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={apiData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                    <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Bar dataKey="calls" fill="#d97706" radius={[4, 4, 0, 0]} maxBarSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.section>

                    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.6 }} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-900">Integration Status</h3>
                            <button className="text-sm font-medium text-amber-600 hover:text-amber-700">Manage All</button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6">
                            {integrations.map((int) => (
                                <div key={int.id} className="border border-slate-200 rounded-lg p-4 flex flex-col">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center space-x-2">
                                            <NetworkIcon className="w-5 h-5 text-slate-400" />
                                            <h4 className="font-semibold text-slate-900">{int.name}</h4>
                                        </div>
                                        {int.status === 'connected' && <CheckCircle2Icon className="w-5 h-5 text-emerald-500" />}
                                        {int.status === 'error' && <AlertCircleIcon className="w-5 h-5 text-rose-500" />}
                                        {int.status === 'pending' && <ClockIcon className="w-5 h-5 text-amber-500" />}
                                    </div>
                                    <p className="text-xs text-slate-500 mb-4">{int.type}</p>
                                    <div className="mt-auto flex items-center justify-between text-xs">
                                        <span className={`px-2 py-1 rounded-full font-medium ${int.status === 'connected' ? 'bg-emerald-50 text-emerald-700' : int.status === 'error' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'}`}>
                                            {int.status.charAt(0).toUpperCase() + int.status.slice(1)}
                                        </span>
                                        <span className="text-slate-400">Sync: {int.lastSync}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.section>
                </div>

                <div className="space-y-8">
                    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.7 }} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-5 border-b border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900">Compliance Checklist</h3>
                            <div className="w-full bg-slate-100 rounded-full h-2 mt-3">
                                <div className="bg-amber-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                            </div>
                            <p className="text-xs text-slate-500 mt-2 text-right">3 of 4 completed</p>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="flex items-start space-x-3">
                                <CheckCircle2Icon className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                                <div><p className="text-sm font-medium text-slate-900">HIPAA BAA Signed</p><p className="text-xs text-slate-500">Valid until Dec 2024</p></div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <CheckCircle2Icon className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                                <div><p className="text-sm font-medium text-slate-900">Data Encryption Verified</p><p className="text-xs text-slate-500">In-transit and at-rest</p></div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <CheckCircle2Icon className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                                <div><p className="text-sm font-medium text-slate-900">Access Audit Complete</p><p className="text-xs text-slate-500">Q3 2023 Review</p></div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <div className="w-5 h-5 rounded-full border-2 border-amber-500 flex-shrink-0 mt-0.5" />
                                <div><p className="text-sm font-medium text-slate-900">Incident Response Plan</p><p className="text-xs text-amber-600 font-medium">Action Required</p></div>
                            </div>
                        </div>
                    </motion.section>

                    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.8 }} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-5 border-b border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
                        </div>
                        <div className="p-6">
                            <ActivityFeed items={activities} />
                        </div>
                    </motion.section>
                </div>
            </div>
        </PortalLayout>
    );
}