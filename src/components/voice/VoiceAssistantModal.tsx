import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useMachines } from '../../context/MachineContext';
import { speechEngine } from '../../utils/speechEngine';
import { soundSynth } from '../../utils/audioSynth';
import { LanguageCode, VoiceAssistantMessage } from '../../types';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  Send,
  Bot,
  User,
  X,
  MessageSquare,
  Globe,
  Radio
} from 'lucide-react';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (path: string) => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  onNavigate
}) => {
  const { language, setLanguage, t } = useLanguage();
  const { machines } = useMachines();

  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<VoiceAssistantMessage[]>([
    {
      id: 'msg-0',
      sender: 'assistant',
      text: t.voice.greeting,
      timestamp: 'Just now',
      language
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isListening, isSpeaking]);

  if (!isOpen) return null;

  const handleSendQuery = (textQuery: string) => {
    if (!textQuery.trim()) return;

    soundSynth.playUiClick();

    const userMsg: VoiceAssistantMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textQuery,
      timestamp: 'Just now',
      language
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Process query using NLP engine
    const { responseText, action } = speechEngine.processQuery(
      textQuery,
      language,
      machines
    );

    setTimeout(() => {
      const assistantMsg: VoiceAssistantMessage = {
        id: `ast-${Date.now()}`,
        sender: 'assistant',
        text: responseText,
        timestamp: 'Just now',
        language,
        actionTriggered: action
      };

      setMessages(prev => [...prev, assistantMsg]);

      // Speak answer if TTS enabled
      if (ttsEnabled) {
        setIsSpeaking(true);
        speechEngine.speak(responseText, language, () => {
          setIsSpeaking(false);
        });
      }

      // Execute action navigation if triggered
      if (action && action.type === 'NAVIGATE' && onNavigate) {
        setTimeout(() => {
          onNavigate(action.payload);
        }, 1500);
      }
    }, 400);
  };

  const toggleMic = () => {
    if (isListening) {
      speechEngine.stopListening();
      setIsListening(false);
    } else {
      soundSynth.playUiClick();
      setIsListening(true);
      speechEngine.startListening(
        language,
        (transcript: string) => {
          setIsListening(false);
          handleSendQuery(transcript);
        },
        (err: any) => {
          setIsListening(false);
          console.warn('Speech recognition status:', err);
        },
        () => {
          setIsListening(false);
        }
      );
    }
  };

  const quickPrompts = [
    { label: t.voice.example1, query: t.voice.example1 },
    { label: t.voice.example2, query: t.voice.example2 },
    { label: t.voice.example3, query: t.voice.example3 },
    { label: t.voice.example4, query: t.voice.example4 },
    { label: "இந்த இயந்திரத்தின் நிலை என்ன?", query: "இந்த இயந்திரத்தின் நிலை என்ன?", langOnly: 'ta' },
    { label: "मशीन 3 का तापमान क्या है?", query: "मशीन 3 का तापमान क्या है?", langOnly: 'hi' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="glass-card max-w-2xl w-full h-[620px] rounded-3xl border border-cyan-500/40 p-6 shadow-2xl flex flex-col justify-between relative overflow-hidden">
        {/* Holographic Background */}
        <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25">
              <Bot size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-wide">
                  TwinBot AI Assistant
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-[10px] font-mono font-bold">
                  TRI-LINGUAL (EN/TA/HI)
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Voice-enabled operational assistant for shop floor & executive management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Selector */}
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

            {/* TTS Voice Audio Toggle */}
            <button
              onClick={() => {
                setTtsEnabled(!ttsEnabled);
                if (isSpeaking) {
                  speechEngine.cancelSpeech();
                  setIsSpeaking(false);
                }
              }}
              title={ttsEnabled ? 'Voice responses ON' : 'Voice responses MUTED'}
              className={`p-2 rounded-xl border transition-colors ${
                ttsEnabled
                  ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400'
                  : 'bg-slate-900 border-slate-800 text-slate-500'
              }`}
            >
              {ttsEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            {/* Close Button */}
            <button
              onClick={() => {
                speechEngine.cancelSpeech();
                onClose();
              }}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Chat Messages Body */}
        <div className="relative z-10 flex-1 overflow-y-auto py-4 space-y-3.5 pr-1">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 text-xs ${
                  msg.sender === 'user'
                    ? 'bg-slate-800 text-slate-300'
                    : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                }`}
              >
                {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
              </div>

              <div
                className={`max-w-[82%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-cyan-600 text-white rounded-tr-none font-medium'
                    : 'bg-slate-900/90 text-slate-200 border border-slate-800 rounded-tl-none shadow-sm'
                }`}
              >
                <p>{msg.text}</p>
                {msg.actionTriggered && (
                  <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center gap-1 text-[11px] text-cyan-400 font-mono">
                    <Sparkles size={12} />
                    <span>Auto-navigating to relevant plant view...</span>
                  </div>
                )}
                <span className="text-[10px] text-slate-400 block text-right mt-1 font-mono">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {/* Listening / Speaking Live Animated Indicator */}
          {isListening && (
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-cyan-950/60 border border-cyan-500/40 animate-pulse">
              <div className="flex items-center gap-1 text-cyan-400">
                <span className="w-1.5 h-4 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-6 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-8 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                <span className="w-1.5 h-5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '450ms' }} />
              </div>
              <span className="text-xs text-cyan-300 font-mono font-medium">
                {t.voice.listening} ({t.voice.speakNow})
              </span>
            </div>
          )}

          {isSpeaking && (
            <div className="flex items-center gap-2 p-2 rounded-xl bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-mono">
              <Radio size={14} className="animate-spin text-purple-400" />
              <span>Speaking audio response in {language.toUpperCase()}...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Voice Prompt Chips */}
        <div className="relative z-10 py-2 border-t border-slate-800/80">
          <p className="text-[11px] text-slate-400 mb-1.5 font-medium flex items-center gap-1">
            <Sparkles size={12} className="text-cyan-400" />
            {t.voice.quickPrompts}:
          </p>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {quickPrompts.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSendQuery(item.query)}
                className="px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 border border-slate-800 text-[11px] whitespace-nowrap transition-colors"
              >
                "{item.label}"
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Voice Input & Text Command Bar */}
        <div className="relative z-10 pt-3 border-t border-slate-800 flex items-center gap-2">
          {/* Animated Microphone Action Button */}
          <button
            onClick={toggleMic}
            className={`p-3.5 rounded-2xl transition-all shadow-lg flex items-center justify-center shrink-0 ${
              isListening
                ? 'bg-rose-500 text-white animate-pulse shadow-rose-500/50'
                : 'bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-cyan-500/30 hover:scale-105 active:scale-95'
            }`}
            title="Click to speak (English, Tamil, Hindi)"
          >
            {isListening ? <MicOff size={20} /> : <Mic size={20} />}
          </button>

          {/* Text Input Field */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder={t.voice.speakNow}
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') handleSendQuery(inputText);
              }}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 pr-10"
            />
            <button
              onClick={() => handleSendQuery(inputText)}
              disabled={!inputText.trim()}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 disabled:opacity-30"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
