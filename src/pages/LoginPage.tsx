import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartPulseIcon, Building2Icon, UsersIcon, ShieldCheckIcon, ArrowLeftIcon, KeyIcon } from 'lucide-react';

export function LoginPage() {
    const { workflow } = useParams<{ workflow: string }>();
    const navigate = useNavigate();

    const [step, setStep] = useState<'login' | 'mfa'>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mfaCode, setMfaCode] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Configuration based on workflow
    const config = {
        patient: {
            title: 'Patient Portal',
            icon: HeartPulseIcon,
            color: 'teal',
            bgClass: 'bg-teal-600',
            textClass: 'text-teal-600',
            focusClass: 'focus:ring-teal-500 focus:border-teal-500',
            btnClass: 'bg-teal-600 hover:bg-teal-700 focus:ring-teal-500',
            illustrationBg: 'bg-teal-50',
            desc: 'Access your health records, manage appointments, and connect with your care team securely.'
        },
        partner: {
            title: 'Partner Portal',
            icon: Building2Icon,
            color: 'amber',
            bgClass: 'bg-amber-600',
            textClass: 'text-amber-600',
            focusClass: 'focus:ring-amber-500 focus:border-amber-500',
            btnClass: 'bg-amber-600 hover:bg-amber-700 focus:ring-amber-500',
            illustrationBg: 'bg-amber-50',
            desc: 'Secure B2B integration platform for healthcare providers, labs, and insurance partners.'
        },
        workforce: {
            title: 'Workforce Portal',
            icon: UsersIcon,
            color: 'indigo',
            bgClass: 'bg-indigo-600',
            textClass: 'text-indigo-600',
            focusClass: 'focus:ring-indigo-500 focus:border-indigo-500',
            btnClass: 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500',
            illustrationBg: 'bg-indigo-50',
            desc: 'Unified access to clinical and administrative applications for Excel Health employees.'
        }
    }[workflow || 'patient'] || config.patient;

    const Icon = config.icon;

    const handleLoginSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setStep('mfa');
        }, 1000);
    };

    const handleMfaSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            navigate(`/${workflow}`);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-white flex">
            {/* Left Panel - Illustration/Branding */}
            <div className={`hidden lg:flex lg:w-1/2 flex-col justify-between p-12 ${config.illustrationBg}`}>
                <div>
                    <Link to="/" className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                        <ArrowLeftIcon className="w-4 h-4 mr-2" />
                        Back to Portals
                    </Link>
                </div>

                <div className="max-w-md mx-auto w-full">
                    <div className={`w-16 h-16 rounded-2xl ${config.bgClass} flex items-center justify-center mb-8 shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                        Excel Health <br />
                        <span className={config.textClass}>{config.title}</span>
                    </h1>
                    <p className="text-lg text-slate-600 mb-12 leading-relaxed">
                        {config.desc}
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center text-sm text-slate-600">
                            <ShieldCheckIcon className="w-5 h-5 mr-3 text-emerald-600" />
                            Enterprise-grade security & encryption
                        </div>
                        <div className="flex items-center text-sm text-slate-600">
                            <ShieldCheckIcon className="w-5 h-5 mr-3 text-emerald-600" />
                            HIPAA & GDPR compliant infrastructure
                        </div>
                    </div>
                </div>

                <div className="text-sm text-slate-500 flex items-center">
                    <KeyIcon className="w-4 h-4 mr-2" />
                    Powered by Keycloak IAM
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24 bg-white">
                <div className="mx-auto w-full max-w-sm lg:max-w-md">
                    {/* Mobile Header */}
                    <div className="lg:hidden mb-10 text-center">
                        <div className={`w-12 h-12 rounded-xl mx-auto ${config.bgClass} flex items-center justify-center mb-4`}>
                            <Icon className="w-6 h-6 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">Excel Health</h2>
                        <p className={`text-sm font-medium ${config.textClass}`}>{config.title}</p>
                    </div>

                    <AnimatePresence mode="wait">
                        {step === 'login' ? (
                            <motion.div
                                key="login"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <h2 className="text-2xl font-bold text-slate-900 mb-2">Sign in to your account</h2>
                                <p className="text-sm text-slate-500 mb-8">Enter your credentials to access the portal.</p>

                                <form onSubmit={handleLoginSubmit} className="space-y-6">
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email address</label>
                                        <div className="mt-1">
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                autoComplete="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className={`appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none sm:text-sm transition-colors ${config.focusClass}`}
                                                placeholder="name@example.com"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label>
                                        <div className="mt-1">
                                            <input
                                                id="password"
                                                name="password"
                                                type="password"
                                                autoComplete="current-password"
                                                required
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className={`appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none sm:text-sm transition-colors ${config.focusClass}`}
                                                placeholder="••••••••"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <input
                                                id="remember-me"
                                                name="remember-me"
                                                type="checkbox"
                                                className={`h-4 w-4 rounded border-slate-300 text-${config.color}-600 focus:ring-${config.color}-500`}
                                            />
                                            <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-700">Remember me</label>
                                        </div>
                                        <div className="text-sm">
                                            <a href="#" className={`font-medium ${config.textClass} hover:underline`}>Forgot your password?</a>
                                        </div>
                                    </div>

                                    <div>
                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className={`w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${config.btnClass} ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                                        >
                                            {isLoading ? 'Signing in...' : 'Sign in'}
                                        </button>
                                    </div>
                                </form>

                                {workflow === 'workforce' && (
                                    <div className="mt-8">
                                        <div className="relative">
                                            <div className="absolute inset-0 flex items-center">
                                                <div className="w-full border-t border-slate-200" />
                                            </div>
                                            <div className="relative flex justify-center text-sm">
                                                <span className="px-2 bg-white text-slate-500">Or continue with</span>
                                            </div>
                                        </div>
                                        <div className="mt-6 grid grid-cols-2 gap-3">
                                            <button className="w-full inline-flex justify-center py-2.5 px-4 border border-slate-300 rounded-lg shadow-sm bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 transition-colors">
                                                Microsoft
                                            </button>
                                            <button className="w-full inline-flex justify-center py-2.5 px-4 border border-slate-300 rounded-lg shadow-sm bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 transition-colors">
                                                Google
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="mfa"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <button
                                    onClick={() => setStep('login')}
                                    className="mb-6 inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors"
                                >
                                    <ArrowLeftIcon className="w-4 h-4 mr-1" /> Back
                                </button>
                                <h2 className="text-2xl font-bold text-slate-900 mb-2">Two-Factor Authentication</h2>
                                <p className="text-sm text-slate-500 mb-8">Enter the 6-digit code from your authenticator app.</p>

                                <form onSubmit={handleMfaSubmit} className="space-y-6">
                                    <div>
                                        <label htmlFor="mfa" className="block text-sm font-medium text-slate-700">Authentication Code</label>
                                        <div className="mt-1">
                                            <input
                                                id="mfa"
                                                name="mfa"
                                                type="text"
                                                required
                                                maxLength={6}
                                                value={mfaCode}
                                                onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))}
                                                className={`appearance-none block w-full px-3 py-3 text-center tracking-[0.5em] text-2xl border border-slate-300 rounded-lg shadow-sm placeholder-slate-300 focus:outline-none transition-colors ${config.focusClass}`}
                                                placeholder="000000"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <button
                                            type="submit"
                                            disabled={isLoading || mfaCode.length !== 6}
                                            className={`w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${config.btnClass} ${isLoading || mfaCode.length !== 6 ? 'opacity-70 cursor-not-allowed' : ''}`}
                                        >
                                            {isLoading ? 'Verifying...' : 'Verify & Continue'}
                                        </button>
                                    </div>
                                </form>

                                <div className="mt-6 text-center">
                                    <a href="#" className={`text-sm font-medium ${config.textClass} hover:underline`}>
                                        Use a backup code instead
                                    </a>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="mt-12 text-center lg:hidden">
                        <div className="text-xs text-slate-400 flex items-center justify-center">
                            <KeyIcon className="w-3 h-3 mr-1" />
                            Powered by Keycloak IAM
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}