import React from 'react';
import {
    TrendingUp,
    ShoppingBag,
    Users,
    ArrowUpRight,
    ArrowDownRight,
    Clock,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

const data = [
    { name: 'Mon', revenue: 4000, orders: 24 },
    { name: 'Tue', revenue: 3000, orders: 13 },
    { name: 'Wed', revenue: 2000, orders: 98 },
    { name: 'Thu', revenue: 2780, orders: 39 },
    { name: 'Fri', revenue: 1890, orders: 48 },
    { name: 'Sat', revenue: 2390, orders: 38 },
    { name: 'Sun', revenue: 3490, orders: 43 },
];

const stats = [
    { label: '總營收', value: 'NT$ 128,430', change: '+12.5%', icon: TrendingUp, positive: true },
    { label: '今日訂單', value: '42', change: '+8.2%', icon: ShoppingBag, positive: true },
    { label: '累計客戶', value: '1,240', change: '-2.4%', icon: Users, positive: false },
    { label: '平均客單價', value: 'NT$ 3,058', change: '+4.1%', icon: ArrowUpRight, positive: true },
];

const recentOrders = [
    { id: '#ORD-9281', customer: '林小姐', product: '靜岡抹茶粉', amount: 'NT$ 1,200', status: '已出貨', payment: '已付款' },
    { id: '#ORD-9280', customer: '陳先生', product: '手作茶筅', amount: 'NT$ 850', status: '處理中', payment: '已付款' },
    { id: '#ORD-9279', customer: '王小明', product: '宇治抹茶禮盒', amount: 'NT$ 2,400', status: '待付款', payment: '待付款' },
    { id: '#ORD-9278', customer: '張太太', product: '抹茶入玄米茶', amount: 'NT$ 450', status: '已出貨', payment: '已付款' },
];

export default function DashboardView() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">歡迎回來，管理員</h2>
                    <p className="text-slate-500 font-medium">這是您今天的抹茶電商概況。</p>
                </div>
                <div className="flex gap-3">
                    <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors shadow-sm">匯出報表</button>
                    <button className="bg-matcha-dark text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-emerald-900 transition-colors shadow-lg shadow-matcha-dark/20">新增商品</button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-premium hover:shadow-premium-xl transition-all duration-300 group">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-matcha-muted rounded-xl text-matcha-dark group-hover:scale-110 transition-transform">
                                <stat.icon size={24} />
                            </div>
                            <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${stat.positive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                {stat.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                {stat.change}
                            </div>
                        </div>
                        <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                        <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-premium">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-slate-900 text-lg">營收趨勢</h3>
                        <select className="bg-slate-100 border-none rounded-lg text-xs font-bold px-3 py-1.5 focus:ring-2 focus:ring-matcha-light outline-none cursor-pointer">
                            <option>最近 7 天</option>
                            <option>最近 30 天</option>
                        </select>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2D5A27" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#2D5A27" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #F1F5F9', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ color: '#2D5A27', fontWeight: 'bold' }}
                                />
                                <Area type="monotone" dataKey="revenue" stroke="#2D5A27" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-premium">
                    <h3 className="font-bold text-slate-900 text-lg mb-6">最近動態</h3>
                    <div className="space-y-6">
                        {[
                            { type: 'order', text: '新訂單 #ORD-9281', time: '2 分鐘前', icon: Clock, color: 'text-blue-500' },
                            { type: 'payment', text: '款項已入帳 - NT$ 2,400', time: '15 分鐘前', icon: CheckCircle2, color: 'text-emerald-500' },
                            { type: 'stock', text: '庫存不足提醒：宇治抹茶粉', time: '1 小時前', icon: AlertCircle, color: 'text-amber-500' },
                            { type: 'user', text: '新客戶註冊：Sarah W.', time: '3 小時前', icon: Users, color: 'text-purple-500' },
                        ].map((item, i) => (
                            <div key={i} className="flex gap-4">
                                <div className={`p-2 rounded-lg bg-slate-50 ${item.color}`}>
                                    <item.icon size={18} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">{item.text}</p>
                                    <p className="text-xs text-slate-500 font-medium">{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-8 py-3 rounded-xl border border-slate-200 text-slate-600 text-sm font-bold hover:bg-slate-50 transition-colors">查看所有動態</button>
                </div>
            </div>

            {/* Orders Table Peek */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-premium overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-bold text-slate-900 text-lg">最近訂單</h3>
                    <button className="text-matcha-dark text-sm font-bold hover:underline">查看全部</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">訂單編號</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">客戶名稱</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">商品</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">金額</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">狀態</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">付款</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {recentOrders.map((order, i) => (
                                <tr key={i} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-bold text-slate-900 text-sm">{order.id}</td>
                                    <td className="px-6 py-4 text-slate-700 text-sm font-medium">{order.customer}</td>
                                    <td className="px-6 py-4 text-slate-700 text-sm font-medium">{order.product}</td>
                                    <td className="px-6 py-4 font-bold text-slate-900 text-sm">{order.amount}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === '已出貨' ? 'bg-emerald-100 text-emerald-700' :
                                                order.status === '處理中' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.payment === '已付款' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                            }`}>
                                            {order.payment}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
