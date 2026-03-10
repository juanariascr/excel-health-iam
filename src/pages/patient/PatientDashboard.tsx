import React from 'react';
import { motion } from 'framer-motion';
import { PortalLayout } from '../../components/PortalLayout';
import { StatCard } from '../../components/StatCard';
import { HeartPulseIcon, HomeIcon, FileTextIcon, CalendarIcon, PillIcon, MessageSquareIcon, ShieldIcon, UserIcon, PlusIcon, ClockIcon, CheckCircleIcon } from 'lucide-react';

// Reusable Toggle Component utilizing modern Tailwind peer classes
const Toggle = ({ defaultChecked }: { defaultChecked?: boolean }) => (
    <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer" defaultChecked={defaultChecked} />
        <div className="w-11 h-6 bg-slate-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
    </label>
);

export function PatientDashboard() {
    const sidebarItems = [
        { icon: HomeIcon, label: 'Home', path: '/patient' },
        { icon: FileTextIcon, label: 'Health Records', path: '#' },
        { icon: CalendarIcon, label: 'Appointments', path: '#', badge: 3 },
        { icon: PillIcon, label: 'Prescriptions', path: '#' },
        { icon: MessageSquareIcon, label: 'Messages', path: '#', badge: 2 },
        { icon: ShieldIcon, label: 'Consent Management', path: '#' },
        { icon: UserIcon, label: 'My Profile', path: '#' }
    ];

    const appointments = [
        { id: 1, doctor: 'Dr. Sarah Jenkins', specialty: 'Cardiology', date: 'Oct 12, 2023', time: '10:00 AM', location: 'Main Campus, Room 402' },
        { id: 2, doctor: 'Dr. Michael Chen', specialty: 'Primary Care', date: 'Nov 05, 2023', time: '2:30 PM', location: 'Westside Clinic' }
    ];

    const records = [
        { id: 1, type: 'Blood Test Results', provider: 'Excel Labs', date: 'Sep 28, 2023', status: 'Available' },
        { id: 2, type: 'Visit Summary', provider: 'Dr. Michael Chen', date: 'Sep 15, 2023', status: 'Available' },
        { id: 3, type: 'X-Ray Imaging', provider: 'Radiology Dept', date: 'Aug 02, 2023', status: 'Available' }
    ];

    return (
        <PortalLayout
            sidebarItems={sidebarItems}
            accentColor="teal"
            portalName="Patient Portal"
            portalIcon={HeartPulseIcon}
            headerTitle="Welcome back, Sarah"
            headerSubtitle="Here's an overview of your health information."
            userName="Sarah Connor"
            userRole="Patient"
            notificationsCount={2}
        >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                <StatCard title="Upcoming Appointments" value="3" icon={CalendarIcon} accentColor="teal" delay={0.1} />
                <StatCard title="Active Prescriptions" value="5" icon={PillIcon} accentColor="teal" delay={0.2} />
                <StatCard title="Unread Messages" value="2" icon={MessageSquareIcon} accentColor="teal" delay={0.3} />
                <StatCard title="Health Score" value="92/100" icon={HeartPulseIcon} trend="up" trendValue="+2 pts" accentColor="teal" delay={0.4} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Upcoming Appointments */}
                    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.5 }} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-900">Upcoming Appointments</h3>
                            <button className="text-sm font-medium text-teal-600 hover:text-teal-700">View All</button>
                        </div>
                        <div className="divide-y divide-slate-100">
                            {appointments.map((apt) => (
                                <div key={apt.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="flex items-start space-x-4">
                                        <div className="bg-teal-50 p-3 rounded-lg text-teal-600 flex flex-col items-center justify-center min-w-[4rem]">
                                            <span className="text-xs font-bold uppercase">{apt.date.split(' ')[0]}</span>
                                            <span className="text-xl font-bold">{apt.date.split(' ')[1].replace(',', '')}</span>
                                        </div>
                                        <div>
                                            <h4 className="text-base font-bold text-slate-900">{apt.doctor}</h4>
                                            <p className="text-sm text-slate-500">{apt.specialty}</p>
                                            <div className="mt-2 flex items-center text-sm text-slate-500">
                                                <ClockIcon className="w-4 h-4 mr-1" /> {apt.time}
                                                <span className="mx-2">•</span>{apt.location}
                                            </div>
                                        </div>
                                    </div>
                                    <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap">Reschedule</button>
                                </div>
                            ))}
                        </div>
                    </motion.section>

                    {/* Recent Health Records */}
                    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.6 }} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-900">Recent Health Records</h3>
                            <button className="text-sm font-medium text-teal-600 hover:text-teal-700">View All</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Record Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Provider</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Date</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    {records.map((record) => (
                                        <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 flex items-center">
                                                <FileTextIcon className="w-4 h-4 mr-2 text-slate-400" />{record.type}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{record.provider}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{record.date}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">{record.status}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.section>
                </div>

                <div className="space-y-8">
                    {/* Quick Actions */}
                    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.7 }} className="bg-teal-600 rounded-xl shadow-sm overflow-hidden text-white">
                        <div className="p-6">
                            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
                            <div className="space-y-3">
                                <button className="w-full flex items-center justify-between bg-teal-700 hover:bg-teal-800 px-4 py-3 rounded-lg transition-colors text-sm font-medium">
                                    <span className="flex items-center"><CalendarIcon className="w-4 h-4 mr-2" /> Book Appointment</span><PlusIcon className="w-4 h-4" />
                                </button>
                                <button className="w-full flex items-center justify-between bg-teal-700 hover:bg-teal-800 px-4 py-3 rounded-lg transition-colors text-sm font-medium">
                                    <span className="flex items-center"><PillIcon className="w-4 h-4 mr-2" /> Request Refill</span><PlusIcon className="w-4 h-4" />
                                </button>
                                <button className="w-full flex items-center justify-between bg-teal-700 hover:bg-teal-800 px-4 py-3 rounded-lg transition-colors text-sm font-medium">
                                    <span className="flex items-center"><MessageSquareIcon className="w-4 h-4 mr-2" /> Message Provider</span><PlusIcon className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.section>

                    {/* Consent Management Mini */}
                    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.8 }} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-5 border-b border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900">Data Sharing Consent</h3>
                            <p className="text-sm text-slate-500 mt-1">Manage who can access your data.</p>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-900">Clinical Research</p>
                                    <p className="text-xs text-slate-500">Anonymized data for studies</p>
                                </div>
                                <Toggle defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-900">Third-party Apps</p>
                                    <p className="text-xs text-slate-500">Fitness trackers, diet apps</p>
                                </div>
                                <Toggle />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-900">Emergency Access</p>
                                    <p className="text-xs text-slate-500">Break-glass access for ER</p>
                                </div>
                                <Toggle defaultChecked />
                            </div>
                        </div>
                    </motion.section>
                </div>
            </div>
        </PortalLayout>
    );
}