import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { soundSynth } from '../utils/audioSynth';
import { Activity, ArrowRight, Lock, User, Sparkles } from 'lucide-react';

interface LoginPageProps {
  onSuccess: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onSuccess }) => {
  const { allPersonas, switchPersona, login } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState('owner@msme-factory.com');
  const [password, setPassword] = useState('••••••••••••');

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    soundSynth.playSuccessChord();
    login('owner');
    onSuccess();
  };

  const handleSelectPersona = (id: 'owner' | 'maintenance' | 'operator') => {
    soundSynth.playSuccessChord();
    switchPersona(id);
    onSuccess();
  };

  return (
    <div className="min-h-screen bg-[#080C14] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Glowing Halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="glass-card max-w-md w-full rounded-3xl border border-cyan-500/30 p-8 shadow-2xl relative z-10 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center text-white mx-auto shadow-lg shadow-cyan-500/30">
            <Activity size={24} className="animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            TwinMSME Access Portal
          </h2>
          <p className="text-xs text-slate-400">
            Sign in or select a demo factory persona to enter the live Digital Twin platform
          </p>
        </div>

        {/* 1-Click Instant Persona Quick Logins */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-1 text-[11px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
            <Sparkles size={13} />
            <span>Instant 1-Click Evaluation Roles:</span>
          </div>

          <div className="space-y-2">
            {allPersonas.map(p => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPersona(p.id)}
                className="w-full p-3 rounded-xl bg-slate-900/90 hover:bg-cyan-950/40 border border-slate-800 hover:border-cyan-500/50 text-left flex items-center justify-between transition-all group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{p.avatar}</span>
                  <div>
                    <p className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {p.name}
                    </p>
                    <p className="text-[10px] text-slate-400 font-mono">{p.role}</p>
                  </div>
                </div>
                <ArrowRight size={14} className="text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-slate-800 w-full" />
          <span className="bg-[#080C14] px-3 text-[11px] font-mono text-slate-500 uppercase shrink-0">
            Or Standard Login
          </span>
        </div>

        {/* Custom Auth Form */}
        <form onSubmit={handleCustomLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-slate-300">Enterprise Email</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 pl-9"
              />
              <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-slate-300">Password</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 pl-9"
              />
              <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all"
          >
            Authenticate & Launch Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};
