import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeartPulseIcon, Building2Icon, UsersIcon, ShieldCheckIcon, LockIcon, ArrowRightIcon } from 'lucide-react';

export function LandingPage() {
    const navigate = useNavigate();
    const workflows = [
        { id: 'patient', title: 'Patient Portal', description: 'Access your health records, manage appointments, and connect with your care team securely.', icon: HeartPulseIcon, color: 'teal', bgClass: 'bg-teal-50', textClass: 'text-teal-700', ringClass: 'ring-teal-500', features: ['Health Records', 'Appointments', 'Prescriptions', 'Consent Mgmt'] },
        { id: 'partner', title: 'Partner Portal', description: 'Secure B2B integration platform for healthcare providers, labs, and insurance partners.', icon: Building2Icon, color: 'amber', bgClass: 'bg-amber-50', textClass: 'text-amber-700', ringClass: 'ring-amber-500', features: ['API Access', 'Data Sharing', 'Integrations', 'Compliance'] },
        { id: 'workforce', title: 'Workforce Portal', description: 'Unified access to clinical and administrative applications for Excel Health employees.', icon: UsersIcon, color: 'indigo', bgClass: 'bg-indigo-50', textClass: 'text-indigo-700', ringClass: 'ring-indigo-500', features: ['SSO Apps', 'Role Management', 'MFA', 'Audit Logs'] }
    ];

    const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.15 } } };
    const itemVariants = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } } };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="bg-teal-600 p-2 rounded-lg"><ShieldCheckIcon className="w-6 h-6 text-white" /></div>
                        <span className="text-xl font-bold text-slate-900 tracking-tight">Excel Health</span>
                    </div>
                    <div className="flex items-center">
                        <button className="text-sm font-medium text-slate-600 hover:text-slate-900 flex items-center"><LockIcon className="w-4 h-4 mr-2" />Sign In</button>
                    </div>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">One Identity. Every Experience.</motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="text-lg md:text-xl text-slate-600">Select your portal to access Excel Health's unified platform. Secure, frictionless access to healthcare data and applications.</motion.p>
                </div>

                <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto w-full">
                    {workflows.map((workflow) => (
                        <motion.div key={workflow.id} variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow">
                            <div className="p-8 flex-1 flex flex-col">
                                <div className={`w-14 h-14 rounded-xl ${workflow.bgClass} flex items-center justify-center mb-6`}><workflow.icon className={`w-7 h-7 ${workflow.textClass}`} /></div>
                                <h2 className="text-2xl font-bold text-slate-900 mb-3">{workflow.title}</h2>
                                <p className="text-slate-600 mb-8 flex-1">{workflow.description}</p>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {workflow.features.map((feature) => (
                                        <span key={feature} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">{feature}</span>
                                    ))}
                                </div>
                                <button onClick={() => navigate(`/login/${workflow.id}`)} className={`w-full flex items-center justify-center px-4 py-3 border border-transparent text-sm font-medium rounded-lg text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${workflow.color === 'teal' ? 'bg-teal-600 hover:bg-teal-700 focus:ring-teal-500' : workflow.color === 'amber' ? 'bg-amber-600 hover:bg-amber-700 focus:ring-amber-500' : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'}`}>
                                    Access Portal <ArrowRightIcon className="ml-2 w-4 h-4" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </main>
        </div>
    );
}