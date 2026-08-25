import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useMachines } from '../../context/MachineContext';
import { soundSynth } from '../../utils/audioSynth';
import {
  LayoutDashboard,
  Cpu,
  Activity,
  AlertTriangle,
  Sparkles,
  History,
  FileBarChart,
  Home,
  X
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  currentPage,
  onNavigate
}) => {
  const { t } = useLanguage();
  const { alerts, machines } = useMachines();

  const activeCritical = machines.filter(m => m.status === 'Critical' || m.status === 'High Risk').length;
  const unreadAlerts = alerts.filter(a => !a.resolved).length;

  const navItems = [
    {
      id: 'dashboard',
      label: t.nav.dashboard,
      icon: LayoutDashboard,
      badge: null
    },
    {
      id: 'monitoring',
      label: t.nav.monitoring,
      icon: Activity,
      badge: `${machines.length} Units`
    },
    {
      id: 'machine-detail',
      label: t.nav.digitalTwin,
      icon: Cpu,
      badge: '3D Live'
    },
    {
      id: 'alerts',
      label: t.nav.alerts,
      icon: AlertTriangle,
      badge: unreadAlerts > 0 ? `${unreadAlerts} Active` : null,
      badgeColor: 'bg-rose-500 text-white'
    },
    {
      id: 'ai-solutions',
      label: t.nav.aiSolutions,
      icon: Sparkles,
      badge: activeCritical > 0 ? `${activeCritical} Ready` : 'Ready',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40',
      highlight: true
    },
    {
      id: 'history',
      label: t.nav.history,
      icon: History,
      badge: null
    },
    {
      id: 'reports',
      label: t.nav.reports,
      icon: FileBarChart,
      badge: null
    },
    {
      id: 'landing',
      label: 'Home / Overview',
      icon: Home,
      badge: null
    }
  ];

  const handleNavClick = (pageId: string) => {
    soundSynth.playUiClick();
    onNavigate(pageId);
    if (window.innerWidth < 1024) onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden animate-fadeIn"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#080C14] border-r border-slate-800/80 p-4 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Mobile Header with close */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 lg:hidden mb-4">
            <span className="text-sm font-bold text-white font-mono">NAVIGATION MENU</span>
            <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white">
              <X size={18} />
            </button>
          </div>

          {/* Navigation Links List */}
          <nav className="space-y-1.5 pt-2">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all group ${
                    isActive
                      ? item.highlight
                        ? 'bg-gradient-to-r from-cyan-500/25 to-purple-500/25 text-white border border-cyan-400/50 shadow-lg shadow-cyan-500/10'
                        : 'bg-slate-800 text-white border border-slate-700 shadow-sm'
                      : item.highlight
                      ? 'text-cyan-300 hover:bg-cyan-950/40 hover:text-cyan-200 border border-cyan-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      size={18}
                      className={
                        isActive
                          ? 'text-cyan-400'
                          : item.highlight
                          ? 'text-cyan-400'
                          : 'text-slate-400 group-hover:text-slate-200'
                      }
                    />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                        item.badgeColor || 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom MSME Status Card */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">Shop Efficiency</span>
            <span className="text-emerald-400 font-bold">94.2% OEE</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full w-[94%]" />
          </div>
          <p className="text-[10px] text-slate-500 text-center font-mono">
            AI Twin Auto-Sync Active
          </p>
        </div>
      </aside>
    </>
  );
};
