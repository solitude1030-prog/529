import React, { useState } from 'react';
import {
    Search,
    Filter,
    Download,
    ExternalLink,
    MoreVertical,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';

const allOrders = [
    { id: '#ORD-9281', customer: '林小姐', product: '靜岡抹茶粉', email: 'lin@example.com', amount: 'NT$ 1,200', date: '2024-05-27', status: '已出貨', payment: '已付款' },
    { id: '#ORD-9280', customer: '陳先生', product: '手作茶筅', email: 'chen@example.com', amount: 'NT$ 850', date: '2024-05-27', status: '處理中', payment: '已付款' },
    { id: '#ORD-9279', customer: '王小明', product: '宇治抹茶禮盒', email: 'wang@example.com', amount: 'NT$ 2,400', date: '2024-05-26', status: '待付款', payment: '待付款' },
    { id: '#ORD-9278', customer: '張太太', product: '抹茶入玄米茶', email: 'chang@example.com', amount: 'NT$ 450', date: '2024-05-26', status: '已出貨', payment: '已付款' },
    { id: '#ORD-9277', customer: '李大華', product: '濃口抹茶大福', email: 'lee@example.com', amount: 'NT$ 1,600', date: '2024-05-25', status: '已取消', payment: '退款中' },
    { id: '#ORD-9276', customer: '趙小姐', product: '京都上林春松本店', email: 'zhao@example.com', amount: 'NT$ 3,200', date: '2024-05-25', status: '已出貨', payment: '已付款' },
];

export default function OrdersView() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('全部');

    const filteredOrders = allOrders.filter(order => {
        const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.customer.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === '全部' || order.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">訂單管理</h2>
                    <p className="text-slate-500 font-medium">查看並管理您的所有客戶訂單。</p>
                </div>
                <button className="flex items-center gap-2 bg-matcha-dark text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-emerald-900 transition-all shadow-lg shadow-matcha-dark/20">
                    <Download size={16} />
                    匯出 CSV
                </button>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-premium flex flex-wrap items-center justify-between gap-4">
                <div className="relative flex-1 min-w-[300px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="搜尋訂單編號或客戶..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-100 focus:bg-white focus:ring-2 focus:ring-matcha-light/30 focus:border-matcha-light rounded-xl py-2.5 pl-10 pr-4 outline-none transition-all text-sm font-medium"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <Filter size={16} className="text-slate-400" />
                        <span className="text-sm font-bold text-slate-600">狀態：</span>
                    </div>
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold px-4 py-2.5 focus:ring-2 focus:ring-matcha-light outline-none cursor-pointer"
                    >
                        <option>全部</option>
                        <option>已出貨</option>
                        <option>處理中</option>
                        <option>待付款</option>
                        <option>已取消</option>
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-premium overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-100">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">訂單編號</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">客戶資訊</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">日期</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">金額</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">訂單狀態</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">付款狀態</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">操作</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredOrders.length > 0 ? filteredOrders.map((order, i) => (
                                <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
                                    <td className="px-6 py-4 font-bold text-matcha-dark text-sm">{order.id}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="text-slate-900 font-bold text-sm tracking-tight">{order.customer}</span>
                                            <span className="text-slate-400 text-xs">{order.email}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-500 text-sm font-medium">{order.date}</td>
                                    <td className="px-6 py-4 font-bold text-slate-900 text-sm">{order.amount}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === '已出貨' ? 'bg-emerald-100 text-emerald-700' :
                                                order.status === '處理中' ? 'bg-blue-100 text-blue-700' :
                                                    order.status === '已取消' ? 'bg-slate-100 text-slate-500' : 'bg-amber-100 text-amber-700'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-1.5">
                                            <div className={`w-1.5 h-1.5 rounded-full ${order.payment === '已付款' ? 'bg-emerald-500' : order.payment === '待付款' ? 'bg-amber-500' : 'bg-slate-400'}`} />
                                            <span className="text-sm font-bold text-slate-700">{order.payment}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200 rounded-lg text-slate-400 hover:text-matcha-dark transition-all">
                                                <ExternalLink size={16} />
                                            </button>
                                            <button className="p-2 hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200 rounded-lg text-slate-400 hover:text-slate-600 transition-all">
                                                <MoreVertical size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="7" className="px-6 py-20 text-center text-slate-400">
                                        <div className="flex flex-col items-center gap-3">
                                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-200">
                                                <Search size={32} />
                                            </div>
                                            <p className="font-medium">找不到符合條件的訂單</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-xs font-bold text-slate-500">
                        顯示第 1 到 {filteredOrders.length} 筆，共 {filteredOrders.length} 筆結果
                    </p>
                    <div className="flex items-center gap-2">
                        <button className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-white transition-colors disabled:opacity-50" disabled>
                            <ChevronLeft size={18} />
                        </button>
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-matcha-dark text-white text-xs font-bold shadow-md shadow-matcha-dark/10">1</button>
                        <button className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-white transition-colors">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
