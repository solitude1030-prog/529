import React from 'react';
import {
    Search,
    Bell,
    User,
    ChevronDown,
    Globe
} from 'lucide-react';

export default function Navbar() {
    return (
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-10 px-8 flex items-center justify-between">
            <div className="flex items-center flex-1 max-w-xl">
                <div className="relative w-full group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-matcha-dark transition-colors" size={18} />
                    <input
                        type="text"
                        placeholder="搜尋訂單、客戶或商品..."
                        className="w-full bg-slate-100 border-transparent focus:bg-white focus:ring-2 focus:ring-matcha-light/30 focus:border-matcha-light rounded-xl py-2 pl-10 pr-4 outline-none transition-all text-sm"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors relative">
                    <Globe size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-matcha-dark rounded-full border-2 border-white" />
                </button>
                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors relative">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                </button>

                <div className="h-8 w-px bg-slate-200 mx-2" />

                <button className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-xl hover:bg-slate-100 transition-colors group">
                    <div className="w-8 h-8 rounded-full bg-matcha-muted flex items-center justify-center text-matcha-dark font-bold text-xs ring-2 ring-transparent group-hover:ring-matcha-light/50 transition-all">
                        MT
                    </div>
                    <div className="text-left hidden md:block">
                        <p className="text-xs font-bold text-slate-900 leading-tight">管理員 A</p>
                        <p className="text-[10px] text-slate-500 font-medium tracking-wide leading-tight uppercase">Admin</p>
                    </div>
                    <ChevronDown size={14} className="text-slate-400 group-hover:text-slate-600 transition-colors" />
                </button>
            </div>
        </header>
    );
}
