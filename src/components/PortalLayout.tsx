import React from 'react';
import { Sidebar, type SidebarItem } from './Sidebar';
import { Header } from './Header';

interface PortalLayoutProps {
    children: React.ReactNode;
    sidebarItems: SidebarItem[];
    accentColor: 'teal' | 'amber' | 'indigo';
    portalName: string;
    portalIcon: React.ElementType;
    headerTitle: string;
    headerSubtitle?: string;
    userName: string;
    userRole: string;
    notificationsCount?: number;
}

export function PortalLayout({
    children,
    sidebarItems,
    accentColor,
    portalName,
    portalIcon,
    headerTitle,
    headerSubtitle,
    userName,
    userRole,
    notificationsCount = 0,
}: PortalLayoutProps) {
    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            <Sidebar
                items={sidebarItems}
                accentColor={accentColor}
                portalName={portalName}
                portalIcon={portalIcon}
            />
            <Header
                title={headerTitle}
                subtitle={headerSubtitle}
                userName={userName}
                userRole={userRole}
                notificationsCount={notificationsCount}
            />
            <main className="lg:ml-72 p-4 lg:p-8">
                <div className="max-w-6xl mx-auto space-y-8">
                    {children}
                </div>
            </main>
        </div>
    );
}