import { useState } from 'react';
import Header from '../componants/Header';
import Sidebar from '../componants/Sidebar';
import DashboardContent from '../componants/DashboardContent';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onProfileClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <DashboardContent />
    </div>
  );
}