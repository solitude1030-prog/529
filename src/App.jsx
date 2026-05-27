import React, { useState } from 'react'
import Layout from './components/Layout'
import DashboardView from './components/Dashboard'
import OrdersView from './components/Orders'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'dashboard' && <DashboardView />}
      {activeTab === 'orders' && <OrdersView />}
      {['products', 'customers', 'analytics', 'settings'].includes(activeTab) && (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-400">
          <p className="text-xl font-medium">該頁面正在開發中...</p>
          <button
            onClick={() => setActiveTab('dashboard')}
            className="mt-4 text-matcha-dark font-bold hover:underline"
          >
            返回儀表板
          </button>
        </div>
      )}
    </Layout>
  )
}

export default App
