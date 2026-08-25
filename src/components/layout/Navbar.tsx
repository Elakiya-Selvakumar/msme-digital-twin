import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useMachines } from '../../context/MachineContext';
import { soundSynth } from '../../utils/audioSynth';
import {
  Bell,
  Volume2,
  VolumeX,
  Mic,
  Sparkles,
  Activity,
  User,
  LogOut,
  ChevronDown,
  Menu,
  ShieldAlert
} from 'lucide-react';

interface NavbarProps {
  onToggleSidebar: () => void;
  onOpenVoiceAssistant: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onToggleSidebar,
  onOpenVoiceAssistant,
  onNavigate,
  currentPage
}) => {
  const { language, setLanguage, t } = useLanguage();
  const { currentUser, allPersonas, switchPersona, logout } = useAuth();
  const { alerts, activeHighRiskCount, fleetHealthScore } = useMachines();

  const [soundEnabled, setSoundEnabled] = useState(soundSynth.isEnabled());
  const [showPersonaMenu, setShowPersonaMenu] = useState(false);
  const [showAlertMenu, setShowAlertMenu] = useState(false);

  const unreadAlerts = alerts.filter(a => !a.resolved);

  const handleToggleSound = () => {
    const newState = soundSynth.toggleSound();
    setSoundEnabled(newState);
    if (newState) soundSynth.playUiClick();
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#080C14]/90 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-6 flex items-center justify-between">
      {/* Left: Mobile Menu Toggle & Brand Logo */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 lg:hidden"
        >
          <Menu size={20} />
        </button>

        <div
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-2.5 cursor-pointer select-none group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform">
            <Activity size={20} className="animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-extrabold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                TWIN<span className="text-cyan-400 font-mono">MSME</span>
              </span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-950/80 text-cyan-400 border border-cyan-800/40">
                v2.4 IoT
              </span>
            </div>
            <p className="hidden md:block text-[10px] text-slate-400 -mt-0.5">
              Digital Twin & Predictive Risk Platform
            </p>
          </div>
        </div>
      </div>

      {/* Middle: Live Plant Health Indicator */}
      <div className="hidden xl:flex items-center gap-4 bg-slate-900/80 px-4 py-1.5 rounded-full border border-slate-800 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-slate-300">Fleet Health:</span>
          <span className="text-emerald-400 font-bold">{fleetHealthScore}%</span>
        </div>
        <div className="h-3 w-px bg-slate-700" />
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400">Critical Active:</span>
          <span className={activeHighRiskCount > 0 ? 'text-rose-400 font-bold animate-pulse' : 'text-slate-300'}>
            {activeHighRiskCount} Units
          </span>
        </div>
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center gap-2.5">
        {/* Voice Assistant Launch Button */}
        <button
          onClick={onOpenVoiceAssistant}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/40 text-cyan-300 hover:text-white hover:bg-cyan-500/30 text-xs font-mono font-bold transition-all shadow-sm group"
        >
          <Mic size={15} className="text-cyan-400 group-hover:scale-110 transition-transform" />
          <span className="hidden sm:inline">TwinBot Voice</span>
        </button>

        {/* Language Picker */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-0.5 text-xs font-mono">
          <button
            onClick={() => setLanguage('en')}
            className={`px-2 py-1 rounded-lg transition-all ${
              language === 'en' ? 'bg-cyan-500 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('ta')}
            className={`px-2 py-1 rounded-lg transition-all ${
              language === 'ta' ? 'bg-cyan-500 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            தமிழ்
          </button>
          <button
            onClick={() => setLanguage('hi')}
            className={`px-2 py-1 rounded-lg transition-all ${
              language === 'hi' ? 'bg-cyan-500 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            हिंदी
          </button>
        </div>

        {/* Sound FX Toggle */}
        <button
          onClick={handleToggleSound}
          title={soundEnabled ? 'Alert audio sound enabled' : 'Alert audio sound muted'}
          className={`p-2 rounded-xl border transition-colors ${
            soundEnabled
              ? 'bg-slate-900 border-slate-800 text-cyan-400 hover:bg-slate-800'
              : 'bg-slate-900 border-slate-800 text-slate-500'
          }`}
        >
          {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>

        {/* Notification Bell Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowAlertMenu(!showAlertMenu)}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white relative transition-colors"
          >
            <Bell size={16} />
            {unreadAlerts.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {unreadAlerts.length}
              </span>
            )}
          </button>

          {showAlertMenu && (
            <div className="absolute right-0 mt-2 w-80 glass-card rounded-2xl border border-slate-800 p-3 shadow-2xl z-50 animate-fadeIn">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2">
                <span className="text-xs font-bold text-white uppercase font-mono">
                  Active Plant Alerts ({unreadAlerts.length})
                </span>
                <button
                  onClick={() => {
                    setShowAlertMenu(false);
                    onNavigate('alerts');
                  }}
                  className="text-[11px] text-cyan-400 hover:underline"
                >
                  View All
                </button>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto">
                {unreadAlerts.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-3">No unresolved alerts</p>
                ) : (
                  unreadAlerts.slice(0, 3).map(alert => (
                    <div
                      key={alert.id}
                      onClick={() => {
                        setShowAlertMenu(false);
                        onNavigate('ai-solutions');
                      }}
                      className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-mono font-bold ${alert.riskLevel === 'Critical' ? 'text-rose-400' : 'text-amber-400'}`}>
                          {alert.riskLevel}
                        </span>
                        <span className="text-[10px] text-slate-500">{alert.timestamp}</span>
                      </div>
                      <p className="text-xs font-medium text-white line-clamp-1 mt-0.5">{alert.title}</p>
                      <p className="text-[10px] text-slate-400 line-clamp-1">{alert.recommendedAction}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Persona Switcher Pill */}
        <div className="relative">
          <button
            onClick={() => setShowPersonaMenu(!showPersonaMenu)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <span className="text-base">{currentUser.avatar}</span>
            <div className="text-left hidden md:block">
              <p className="text-xs font-bold text-white leading-tight">{currentUser.name}</p>
              <p className="text-[10px] text-slate-400 font-mono leading-tight">{currentUser.role.slice(0, 15)}...</p>
            </div>
            <ChevronDown size={14} className="text-slate-400 ml-1" />
          </button>

          {showPersonaMenu && (
            <div className="absolute right-0 mt-2 w-72 glass-card rounded-2xl border border-slate-800 p-3 shadow-2xl z-50 animate-fadeIn space-y-2">
              <p className="text-[11px] font-mono text-slate-400 px-2 uppercase">Switch Evaluation Persona</p>
              
              <div className="space-y-1">
                {allPersonas.map(persona => (
                  <button
                    key={persona.id}
                    onClick={() => {
                      switchPersona(persona.id);
                      setShowPersonaMenu(false);
                      soundSynth.playUiClick();
                    }}
                    className={`w-full p-2 rounded-xl text-left flex items-center gap-3 transition-colors ${
                      currentUser.id === persona.id
                        ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-300'
                        : 'hover:bg-slate-800/80 text-slate-300'
                    }`}
                  >
                    <span className="text-xl">{persona.avatar}</span>
                    <div>
                      <p className="text-xs font-bold text-white">{persona.name}</p>
                      <p className="text-[10px] text-slate-400">{persona.role}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-800">
                <button
                  onClick={() => {
                    setShowPersonaMenu(false);
                    onNavigate('landing');
                  }}
                  className="w-full py-1.5 text-center text-xs text-slate-400 hover:text-white"
                >
                  View Landing Page
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
