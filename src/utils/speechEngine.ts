import { LanguageCode, Machine } from '../types';

export interface SpeechRecognitionResultItem {
  transcript: string;
  confidence: number;
}

export class SpeechEngine {
  private recognition: any = null;
  private isListening: boolean = false;
  private synth: SpeechSynthesis | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
      }
      if ('speechSynthesis' in window) {
        this.synth = window.speechSynthesis;
      }
    }
  }

  public isSpeechSupported(): boolean {
    return !!this.recognition;
  }

  public startListening(
    lang: LanguageCode,
    onResult: (text: string) => void,
    onError: (err: any) => void,
    onEnd: () => void
  ) {
    if (!this.recognition) {
      onError('Speech recognition not supported in this browser.');
      return;
    }

    const langMap: Record<LanguageCode, string> = {
      en: 'en-IN',
      ta: 'ta-IN',
      hi: 'hi-IN'
    };

    this.recognition.lang = langMap[lang] || 'en-IN';

    this.recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      this.isListening = false;
      onResult(text);
    };

    this.recognition.onerror = (event: any) => {
      this.isListening = false;
      onError(event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      onEnd();
    };

    try {
      this.isListening = true;
      this.recognition.start();
    } catch (e) {
      this.isListening = false;
      onError(e);
    }
  }

  public stopListening() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
    }
  }

  public speak(text: string, lang: LanguageCode, onEnd?: () => void) {
    if (!this.synth) return;

    this.synth.cancel(); // cancel previous utterances

    const utterance = new SpeechSynthesisUtterance(text);
    const langMap: Record<LanguageCode, string> = {
      en: 'en-IN',
      ta: 'ta-IN',
      hi: 'hi-IN'
    };

    utterance.lang = langMap[lang] || 'en-IN';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    // Try to find a matching voice if available
    const voices = this.synth.getVoices();
    const voice = voices.find(v => v.lang.startsWith(langMap[lang]) || v.lang.startsWith(lang));
    if (voice) {
      utterance.voice = voice;
    }

    if (onEnd) {
      utterance.onend = () => onEnd();
    }

    this.synth.speak(utterance);
  }

  public cancelSpeech() {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  /**
   * Domain-Specific Intelligent NLP Parser
   * Understands industrial queries in English, Tamil, and Hindi
   */
  public processQuery(
    query: string,
    lang: LanguageCode,
    machines: Machine[]
  ): {
    responseText: string;
    action?: { type: 'NAVIGATE' | 'FILTER' | 'SELECT_SOLUTION'; payload: any };
  } {
    const q = query.toLowerCase().trim();

    // Machine 3 lookup queries
    const matchMachine3 =
      q.includes('machine 3') ||
      q.includes('இயந்திரம் 3') ||
      q.includes('இயந்திரம் மூன்று') ||
      q.includes('मशीन 3') ||
      q.includes('मशीन तीन') ||
      q.includes('m-03');

    const matchMachine1 =
      q.includes('machine 1') ||
      q.includes('இயந்திரம் 1') ||
      q.includes('मशीन 1') ||
      q.includes('m-01');

    const matchHighRisk =
      q.includes('high risk') ||
      q.includes('critical') ||
      q.includes('risk') ||
      q.includes('ஆபத்து') ||
      q.includes('அதிதீவிர') ||
      q.includes('நிலை என்ன') ||
      q.includes('खतरा') ||
      q.includes('जोखिम') ||
      q.includes('गंभीर');

    const matchTemp =
      q.includes('temperature') ||
      q.includes('temp') ||
      q.includes('heat') ||
      q.includes('வெப்பநிலை') ||
      q.includes('சூடு') ||
      q.includes('तापमान') ||
      q.includes('गर्मी');

    const matchSolution =
      q.includes('solution') ||
      q.includes('recommend') ||
      q.includes('what should i do') ||
      q.includes('தீர்வு') ||
      q.includes('என்ன செய்ய வேண்டும்') ||
      q.includes('பரிந்துரை') ||
      q.includes('समाधान') ||
      q.includes('सुझाव') ||
      q.includes('क्या करना चाहिए');

    // 1. High Risk / Critical machines query
    if (matchHighRisk && !matchMachine3 && !matchMachine1) {
      const highRisk = machines.filter(m => m.status === 'High Risk' || m.status === 'Critical');
      if (highRisk.length === 0) {
        if (lang === 'ta') return { responseText: "தற்போது அனைத்து இயந்திரங்களும் சீராக இயங்குகின்றன. எந்த இயந்திரமும் ஆபத்தில் இல்லை." };
        if (lang === 'hi') return { responseText: "वर्तमान में सभी मशीनें सामान्य रूप से काम कर रही हैं। कोई भी मशीन जोखिम में नहीं है।" };
        return { responseText: "All machines are currently operating stably. No critical alerts found." };
      }

      const names = highRisk.map(m => `${m.name} (${m.status})`).join(', ');
      if (lang === 'ta') {
        return {
          responseText: `தற்போது ${names} அதிக ஆபத்தில் உள்ளன. உடனடி கவனம் தேவை.`,
          action: { type: 'NAVIGATE', payload: '/alerts' }
        };
      }
      if (lang === 'hi') {
        return {
          responseText: `वर्तमान में ${names} उच्च जोखिम में हैं। तुरंत कार्रवाई की सिफारिश की जाती है।`,
          action: { type: 'NAVIGATE', payload: '/alerts' }
        };
      }
      return {
        responseText: `Currently, ${names} are flagged under High/Critical Risk. Immediate intervention recommended.`,
        action: { type: 'NAVIGATE', payload: '/alerts' }
      };
    }

    // 2. Machine 3 Temperature / Status query
    if (matchMachine3) {
      const m3 = machines.find(m => m.id === 'M-03') || machines[2];
      if (matchTemp || q.includes('status') || q.includes('நிலை') || q.includes('हालत')) {
        if (lang === 'ta') {
          return {
            responseText: `இயந்திரம் 3 (${m3.name})ன் தற்போதைய வெப்பநிலை ${m3.temperature.toFixed(1)} டிகிரி செல்சியஸ். அதிர்வு அளவு ${m3.vibration.toFixed(1)} mm/s. நிலை: ${m3.status}.`,
            action: { type: 'NAVIGATE', payload: `/machines/${m3.id}` }
          };
        }
        if (lang === 'hi') {
          return {
            responseText: `मशीन 3 (${m3.name}) का वर्तमान तापमान ${m3.temperature.toFixed(1)} डिग्री सेल्सियस है और कंपन ${m3.vibration.toFixed(1)} mm/s है। स्थिति: ${m3.status}।`,
            action: { type: 'NAVIGATE', payload: `/machines/${m3.id}` }
          };
        }
        return {
          responseText: `Machine 3 (${m3.name}) spindle temperature is currently ${m3.temperature.toFixed(1)}°C (threshold: ${m3.tempThreshold}°C) with vibration of ${m3.vibration.toFixed(1)} mm/s. Current Status: ${m3.status}.`,
          action: { type: 'NAVIGATE', payload: `/machines/${m3.id}` }
        };
      }
    }

    // 3. Recommended Solution query
    if (matchSolution) {
      const alertMachine = machines.find(m => m.status === 'High Risk' || m.status === 'Critical') || machines[0];
      const recOption = alertMachine.activeDualSolution?.recommendedOptionId === 'opt-1' ? 'Option 1: Immediate Maintenance' : 'Option 2: Production Continuity Plan';
      
      if (lang === 'ta') {
        return {
          responseText: `${alertMachine.name}க்கு AI பரிந்துரைப்பது "${alertMachine.activeDualSolution?.recommendedOptionId === 'opt-1' ? 'விருப்பம் 1: உடனடி தடுப்பு பராமரிப்பு' : 'விருப்பம் 2: உற்பத்தி தொடர்ச்சி திட்டம்'}". இதனால் உற்பத்தி தாமதம் மற்றும் பெரும் சேதம் தவிர்க்கப்படும்.`,
          action: { type: 'NAVIGATE', payload: '/ai-solutions' }
        };
      }
      if (lang === 'hi') {
        return {
          responseText: `${alertMachine.name} के लिए AI द्वारा "${alertMachine.activeDualSolution?.recommendedOptionId === 'opt-1' ? 'विकल्प 1: तत्काल निवारक रखरखाव' : 'विकल्प 2: उत्पादन निरंतरता योजना'}" अनुशंसित है।`,
          action: { type: 'NAVIGATE', payload: '/ai-solutions' }
        };
      }
      return {
        responseText: `For ${alertMachine.name}, the AI recommends ${recOption} to prevent catastrophic breakdown while minimizing shop downtime.`,
        action: { type: 'NAVIGATE', payload: '/ai-solutions' }
      };
    }

    // Default polite response
    if (lang === 'ta') {
      return {
        responseText: `உங்கள் கேள்வி புரிந்தது. நீங்கள் இயந்திர வெப்பநிலை, ஆபத்து நிலைகள் அல்லது AI பரிந்துரைகளைக் கேட்கலாம்.`
      };
    }
    if (lang === 'hi') {
      return {
        responseText: `आपका प्रश्न प्राप्त हुआ। आप मशीनों के तापमान, जोखिम स्तर या AI समाधानों के बारे में पूछ सकते हैं।`
      };
    }
    return {
      responseText: `Understood. You can ask me to check machine temperatures, report high-risk units, or explain the AI Dual Solution recommendations.`
    };
  }
}

export const speechEngine = new SpeechEngine();
