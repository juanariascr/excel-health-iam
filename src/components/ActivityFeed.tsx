import React from 'react';

export interface ActivityItem {
    id: string;
    icon: React.ElementType;
    title: string;
    description: string;
    timestamp: string;
    type: 'login' | 'access' | 'alert' | 'change';
}

const typeColors = {
    login: 'bg-blue-100 text-blue-600',
    access: 'bg-emerald-100 text-emerald-600',
    alert: 'bg-rose-100 text-rose-600',
    change: 'bg-amber-100 text-amber-600'
};

export function ActivityFeed({ items }: { items: ActivityItem[] }) {
    return (
        <div className="flow-root">
            <ul role="list" className="-mb-8">
                {items.map((item, itemIdx) => (
                    <li key={item.id}>
                        <div className="relative pb-8">
                            {itemIdx !== items.length - 1 ? <span className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-slate-200" aria-hidden="true" /> : null}
                            <div className="relative flex items-start space-x-3">
                                <div className="relative">
                                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ring-8 ring-white ${typeColors[item.type]}`}>
                                        <item.icon className="h-5 w-5" aria-hidden="true" />
                                    </div>
                                </div>
                                <div className="min-w-0 flex-1 py-1.5">
                                    <div className="text-sm text-slate-500">
                                        <span className="font-medium text-slate-900 mr-2">{item.title}</span>
                                        <span className="whitespace-nowrap">{item.timestamp}</span>
                                    </div>
                                    <div className="mt-1 text-sm text-slate-600">
                                        <p>{item.description}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}