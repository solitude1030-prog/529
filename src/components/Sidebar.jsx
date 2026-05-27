import React from 'react';
import {
    LayoutDashboard,
    ShoppingBag,
    Users,
    BarChart3,
    Settings,
    Package,
    ChevronRight,
    Leaf
} from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
    { icon: LayoutDashboard, label: '儀表板', id: 'dashboard' },
    { icon: ShoppingBag, label: '訂單管理', id: 'orders' },
    { icon: Package, label: '商品管理', id: 'products' },
    { icon: Users, label: '客戶管理', id: 'customers' },
    { icon: BarChart3, label: '營收統計', id: 'analytics' },
    { icon: Settings, label: '系統設定', id: 'settings' },
];

export default function Sidebar({ activeTab, setActiveTab }) {
    return (
        <aside className="w-64 bg-slate-900 h-screen sticky top-0 text-slate-300 flex flex-col border-r border-slate-800">
            <div className="p-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-matcha-dark rounded-xl flex items-center justify-center shadow-lg shadow-matcha-dark/20">
                    <Leaf className="text-white w-6 h-6" />
                </div>
                <div>
                    <h1 className="text-white font-bold text-lg tracking-tight">抹茶後台</h1>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-medium">Management</p>
                </div>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={cn(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                            activeTab === item.id
                                ? "bg-matcha-dark text-white shadow-md shadow-matcha-dark/20"
                                : "hover:bg-slate-800/50 hover:text-white"
                        )}
                    >
                        <item.icon size={20} className={cn(
                            "transition-transform duration-200 group-hover:scale-110",
                            activeTab === item.id ? "text-white" : "text-slate-500 group-hover:text-matcha-light"
                        )} />
                        <span className="font-medium">{item.label}</span>
                        {activeTab === item.id && <ChevronRight size={16} className="ml-auto opacity-50" />}
                    </button>
                ))}
            </nav>

            <div className="p-4 mt-auto">
                <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
                    <p className="text-xs text-slate-400 mb-2 font-medium">系統狀態</p>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-sm text-slate-200 font-medium">運行正常</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
