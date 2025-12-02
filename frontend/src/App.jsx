import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import ResourceManager from './components/ResourceManager';
import { LayoutDashboard, Users, Truck, MapPin } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-green-600 text-white p-4 shadow-md">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Truck /> Waste Management System
        </h1>
      </header>
      <div className="flex flex-1">
        <aside className="w-64 bg-white shadow-md p-4 hidden md:block">
          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-2 p-2 rounded ${activeTab === 'dashboard' ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100'}`}
            >
              <LayoutDashboard size={20} /> Dashboard
            </button>
            <button
              onClick={() => setActiveTab('resources')}
              className={`w-full flex items-center gap-2 p-2 rounded ${activeTab === 'resources' ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100'}`}
            >
              <Users size={20} /> Resources
            </button>
          </nav>
        </aside>
        <main className="flex-1 p-6 overflow-auto">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'resources' && <ResourceManager />}
        </main>
      </div>
    </div>
  );
}

export default App;
