import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { MachineProvider, useMachines } from './context/MachineContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { ScenarioSimulator } from './components/common/ScenarioSimulator';
import { VoiceAssistantModal } from './components/voice/VoiceAssistantModal';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { MonitoringPage } from './pages/MonitoringPage';
import { MachineDetailPage } from './pages/MachineDetailPage';
import { AlertsPage } from './pages/AlertsPage';
import { AIDecisionPage } from './pages/AIDecisionPage';
import { HistoryPage } from './pages/HistoryPage';
import { ReportsPage } from './pages/ReportsPage';

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('landing');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState<boolean>(false);
  const { setSelectedMachineId } = useMachines();
  const { isAuthenticated } = useAuth();

  const handleNavigate = (page: string) => {
    // If landing or login, navigate directly
    if (page === 'landing' || page === 'login') {
      setCurrentPage(page);
      return;
    }
    // If user enters platform pages and is not authenticated, prompt login
    if (!isAuthenticated) {
      setCurrentPage('login');
      return;
    }
    // Handle path parameters e.g. /machines/M-03
    if (page.startsWith('/machines/')) {
      const id = page.replace('/machines/', '');
      setSelectedMachineId(id);
      setCurrentPage('machine-detail');
      return;
    }
    if (page.startsWith('/')) {
      setCurrentPage(page.replace('/', ''));
      return;
    }
    setCurrentPage(page);
  };

  const handleSelectMachine = (id: string) => {
    setSelectedMachineId(id);
  };

  // If on landing page, show full-screen landing with direct CTA
  if (currentPage === 'landing') {
    return (
      <div className="min-h-screen bg-[#080C14]">
        <LandingPage onEnterApp={() => handleNavigate('dashboard')} />
        <ScenarioSimulator />
        <VoiceAssistantModal
          isOpen={voiceModalOpen}
          onClose={() => setVoiceModalOpen(false)}
          onNavigate={handleNavigate}
        />
      </div>
    );
  }

  // If on login page, show full-screen auth portal
  if (currentPage === 'login') {
    return (
      <div className="min-h-screen bg-[#080C14]">
        <LoginPage onSuccess={() => handleNavigate('dashboard')} />
        <ScenarioSimulator />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080C14] text-slate-100 flex flex-col">
      {/* Top Fixed Header */}
      <Navbar
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onOpenVoiceAssistant={() => setVoiceModalOpen(true)}
        onNavigate={handleNavigate}
        currentPage={currentPage}
      />

      {/* Main Layout Area */}
      <div className="flex flex-1 relative">
        {/* Left Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          currentPage={currentPage}
          onNavigate={handleNavigate}
        />

        {/* Dynamic Page Content Viewport */}
        <main className="flex-1 lg:pl-64 p-4 lg:p-8 max-w-7xl mx-auto w-full pb-24 overflow-y-auto">
          {currentPage === 'dashboard' && (
            <DashboardPage
              onNavigate={handleNavigate}
              onSelectMachine={handleSelectMachine}
            />
          )}

          {currentPage === 'monitoring' && (
            <MonitoringPage
              onSelectMachine={handleSelectMachine}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'machine-detail' && (
            <MachineDetailPage onNavigate={handleNavigate} />
          )}

          {currentPage === 'alerts' && (
            <AlertsPage
              onSelectMachine={handleSelectMachine}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'ai-solutions' && <AIDecisionPage />}

          {currentPage === 'history' && <HistoryPage />}

          {currentPage === 'reports' && <ReportsPage />}
        </main>
      </div>

      {/* Floating IoT Scenario & Fault Injector Bar */}
      <ScenarioSimulator />

      {/* Tri-Lingual AI Voice Assistant Modal */}
      <VoiceAssistantModal
        isOpen={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
};

export function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <MachineProvider>
          <AppContent />
        </MachineProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
