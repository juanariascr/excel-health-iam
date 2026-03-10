import React from 'react';
import { motion } from 'framer-motion';
import { PortalLayout } from '../../components/PortalLayout';
import { StatCard } from '../../components/StatCard';
import { ActivityFeed } from '../../components/ActivityFeed';
import { UsersIcon, LayoutDashboardIcon, GridIcon, ShieldIcon, KeyIcon, HistoryIcon, BookOpenIcon, SettingsIcon, ExternalLinkIcon, LogInIcon, UserPlusIcon } from 'lucide-react';

export function WorkforceDashboard() {
    const sidebarItems = [
        { icon: LayoutDashboardIcon, label: 'Dashboard', path: '/workforce' },
        { icon: GridIcon, label: 'SSO Applications', path: '#' },
        { icon: ShieldIcon, label: 'My Roles', path: '#' },
        { icon: KeyIcon, label: 'MFA Settings', path: '#' },
        { icon: HistoryIcon, label: 'Audit Log', path: '#' },
        { icon: BookOpenIcon, label: 'Directory', path: '#' },
        { icon: SettingsIcon, label: 'Settings', path: '#' }
    ];

    const apps = [
        { id: 1, name: 'Epic EHR', category: 'Clinical', color: 'bg-red-500', initial: 'E' },
        { id: 2, name: 'Workday', category: 'HR', color: 'bg-blue-500', initial: 'W' },
        { id: 3, name: 'ServiceNow', category: 'IT Support', color: 'bg-green-500', initial: 'S' },
        { id: 4, name: 'Tableau', category: 'Analytics', color: 'bg-indigo-500', initial: 'T' },
        { id: 5, name: 'Salesforce', category: 'CRM', color: 'bg-sky-500', initial: 'S' },
        { id: 6, name: 'Zoom', category: 'Communication', color: 'bg-blue-400', initial: 'Z' }
    ];

    const roles = [
        { id: 1, name: 'Senior Physician', scope: 'Global', grantedBy: 'System', expiry: 'Never', status: 'Active' },
        { id: 2, name: 'Cardiology Dept Head', scope: 'Main Campus', grantedBy: 'Admin', expiry: 'Dec 31, 2024', status: 'Active' },
        { id: 3, name: 'Clinical Trial Lead', scope: 'Research', grantedBy: 'Dr. Smith', expiry: 'Oct 15, 2023', status: 'Expiring Soon' }
    ];

    const activities = [
        { id: '1', icon: LogInIcon, title: 'Successful Login', description: 'Logged in via Microsoft SSO from IP 192.168.1.1', timestamp: '2 mins ago', type: 'login' as const },
        { id: '2', icon: ExternalLinkIcon, title: 'Accessed Epic EHR', description: 'SSO token generated for clinical system access.', timestamp: '1 hour ago', type: 'access' as const },
        { id: '3', icon: UserPlusIcon, title: 'Role Requested', description: 'Requested "Research Data Access" role.', timestamp: '2 days ago', type: 'change' as const }
    ];

    return (
        <PortalLayout
            sidebarItems={sidebarItems}
            accentColor="indigo"
            portalName="Workforce Portal"
            portalIcon={UsersIcon}
            headerTitle="Dashboard"
            userName="Dr. James Wilson"
            userRole="Senior Physician • Cardiology"
            notificationsCount={3}
        >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                <StatCard title="Active Sessions" value="2" icon={LayoutDashboardIcon} accentColor="indigo" delay={0.1} />
                <StatCard title="Assigned Roles" value="4" icon={ShieldIcon} accentColor="indigo" delay={0.2} />
                <StatCard title="MFA Status" value="Enabled ✓" icon={KeyIcon} accentColor="indigo" delay={0.3} />
                <StatCard title="Last Login" value="2 min ago" icon={HistoryIcon} accentColor="indigo" delay={0.4} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.5 }} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-900">SSO Applications</h3>
                            <div className="flex space-x-2">
                                <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View All</button>
                            </div>
                        </div>
                        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {apps.map((app) => (
                                <div key={app.id} className="border border-slate-200 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md transition-shadow cursor-pointer group">
                                    <div className={`w-12 h-12 rounded-xl ${app.color} text-white flex items-center justify-center text-xl font-bold mb-3 shadow-sm group-hover:scale-105 transition-transform`}>{app.initial}</div>
                                    <h4 className="font-semibold text-slate-900">{app.name}</h4>
                                    <p className="text-xs text-slate-500 mb-4">{app.category}</p>
                                    <button className="mt-auto w-full py-2 bg-slate-50 hover:bg-indigo-50 text-indigo-600 text-sm font-medium rounded-lg transition-colors flex items-center justify-center">
                                        Launch <ExternalLinkIcon className="w-3 h-3 ml-1.5" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </motion.section>

                    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.6 }} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-900">Role Assignments</h3>
                            <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">Request Role</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Role Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Scope</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Expiry</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    {roles.map((role) => (
                                        <tr key={role.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap"><div className="flex items-center"><ShieldIcon className="w-4 h-4 mr-2 text-slate-400" /><span className="text-sm font-medium text-slate-900">{role.name}</span></div></td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{role.scope}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{role.expiry}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${role.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>{role.status}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.section>
                </div>

                <div className="space-y-8">
                    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.7 }} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-5 border-b border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900">Security & MFA</h3>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="flex items-start">
                                <div className="bg-emerald-100 p-2 rounded-lg mr-4"><KeyIcon className="w-5 h-5 text-emerald-600" /></div>
                                <div><h4 className="text-sm font-bold text-slate-900">Authenticator App</h4><p className="text-xs text-slate-500 mt-1">Primary method. Configured on iPhone 13.</p></div>
                            </div>
                            <div className="flex items-start">
                                <div className="bg-slate-100 p-2 rounded-lg mr-4"><ShieldIcon className="w-5 h-5 text-slate-600" /></div>
                                <div><h4 className="text-sm font-bold text-slate-900">Backup Codes</h4><p className="text-xs text-slate-500 mt-1">8 codes remaining. Store these securely.</p></div>
                            </div>
                            <button className="w-full py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">Manage Security Settings</button>
                        </div>
                    </motion.section>

                    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.8 }} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
                            <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View Log</button>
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