import { LanguageCode } from '../types';

export interface TranslationDictionary {
  appName: string;
  tagline: string;
  nav: {
    dashboard: string;
    monitoring: string;
    digitalTwin: string;
    alerts: string;
    aiSolutions: string;
    history: string;
    reports: string;
    landing: string;
    login: string;
    logout: string;
    simulator: string;
    voiceAssistant: string;
  };
  metrics: {
    totalMachines: string;
    healthyMachines: string;
    warningMachines: string;
    highRiskMachines: string;
    fleetHealth: string;
    productionEfficiency: string;
    lossesPrevented: string;
    activeAlerts: string;
    oee: string;
  };
  parameters: {
    temperature: string;
    vibration: string;
    rpm: string;
    current: string;
    acoustic: string;
    hours: string;
    load: string;
    condition: string;
    healthScore: string;
    riskLevel: string;
    estimatedTimeToFailure: string;
    failureProbability: string;
  };
  status: {
    normal: string;
    warning: string;
    highRisk: string;
    critical: string;
    optimal: string;
    degraded: string;
    strained: string;
    emergency: string;
  };
  dualAI: {
    title: string;
    subtitle: string;
    recommendedBadge: string;
    option1Title: string;
    option2Title: string;
    estimatedCost: string;
    estimatedDowntime: string;
    productionImpact: string;
    urgency: string;
    slaRisk: string;
    catastrophicReduction: string;
    whyRecommended: string;
    actionSteps: string;
    prosAndCons: string;
    approveAndExecute: string;
    executionSuccess: string;
    workOrderDispatched: string;
  };
  voice: {
    listening: string;
    speakNow: string;
    tapToSpeak: string;
    quickPrompts: string;
    example1: string;
    example2: string;
    example3: string;
    example4: string;
    greeting: string;
  };
  roles: {
    owner: string;
    maintenance: string;
    operator: string;
  };
  simulator: {
    title: string;
    scenario1: string;
    scenario2: string;
    scenario3: string;
    scenario4: string;
    reset: string;
    injectFault: string;
  };
}

export const translations: Record<LanguageCode, TranslationDictionary> = {
  en: {
    appName: "Digital Twin MSME Platform",
    tagline: "Predict Failures. Prevent Losses. Keep Production Moving.",
    nav: {
      dashboard: "Plant Dashboard",
      monitoring: "Real-Time Telemetry",
      digitalTwin: "Digital Twin 3D",
      alerts: "Alert Center",
      aiSolutions: "Dual AI Solutions",
      history: "Decision History",
      reports: "Loss Prevention Reports",
      landing: "Overview",
      login: "Switch Persona",
      logout: "Sign Out",
      simulator: "IoT Fault Injector",
      voiceAssistant: "AI Voice Assistant"
    },
    metrics: {
      totalMachines: "Total Fleet",
      healthyMachines: "Healthy Units",
      warningMachines: "Attention Needed",
      highRiskMachines: "High/Critical Risk",
      fleetHealth: "Overall Fleet Health",
      productionEfficiency: "OEE Production Index",
      lossesPrevented: "Financial Loss Prevented",
      activeAlerts: "Active Shop Alerts",
      oee: "Overall Equipment Effectiveness"
    },
    parameters: {
      temperature: "Spindle Temp (°C)",
      vibration: "Vibration RMS (mm/s)",
      rpm: "Operating RPM",
      current: "Current Load (A)",
      acoustic: "Acoustic Noise (dB)",
      hours: "Running Hours",
      load: "Machine Load %",
      condition: "Operating Condition",
      healthScore: "Machine Health",
      riskLevel: "Risk Level",
      estimatedTimeToFailure: "Estimated Time to Failure",
      failureProbability: "Failure Probability"
    },
    status: {
      normal: "Normal",
      warning: "Warning",
      highRisk: "High Risk",
      critical: "Critical",
      optimal: "Optimal Running",
      degraded: "Mild Degradation",
      strained: "Heavy Strain",
      emergency: "Emergency Stop Advised"
    },
    dualAI: {
      title: "Dual AI-Based Solution Recommendation",
      subtitle: "Two practical, data-backed choices tailored for MSME business continuity",
      recommendedBadge: "★ AI Recommended Solution",
      option1Title: "Option 1: Immediate Preventive Maintenance",
      option2Title: "Option 2: Production Continuity Plan",
      estimatedCost: "Estimated Cost",
      estimatedDowntime: "Estimated Downtime",
      productionImpact: "Production Impact",
      urgency: "Urgency",
      slaRisk: "Delivery SLA Risk",
      catastrophicReduction: "Catastrophic Risk Reduction",
      whyRecommended: "Why AI Recommends This Option:",
      actionSteps: "Execution Checklist:",
      prosAndCons: "Advantages & Trade-offs",
      approveAndExecute: "Approve & Execute This Plan",
      executionSuccess: "Plan Approved & Dispatched!",
      workOrderDispatched: "Technicians notified, line recalibrated, and loss prevented."
    },
    voice: {
      listening: "Listening...",
      speakNow: "Speak in English, Tamil, or Hindi...",
      tapToSpeak: "Tap to Speak",
      quickPrompts: "Quick Voice Queries",
      example1: "Which machine is currently at high risk?",
      example2: "Show the temperature of Machine 3.",
      example3: "What should I do for this machine?",
      example4: "Which solution is recommended?",
      greeting: "Hello! I am your MSME Digital Twin Assistant. How can I help you keep the plant running smoothly today?"
    },
    roles: {
      owner: "MSME Business Owner",
      maintenance: "Lead Maintenance Engineer",
      operator: "CNC Shop Floor Operator"
    },
    simulator: {
      title: "Real-Time IoT Fault Simulator",
      scenario1: "Preset 1: Normal Operations",
      scenario2: "Preset 2: CNC Overheating (High Risk)",
      scenario3: "Preset 3: Hydraulic Bearing Surge (Critical)",
      scenario4: "Preset 4: Injection Molder Thermal Drift",
      reset: "Reset Telemetry to Baseline",
      injectFault: "Trigger Fault Test"
    }
  },
  ta: {
    appName: "டிஜிட்டல் ட்வின் MSME தளம்",
    tagline: "கோளாறுகளை முன்னறிவிக்கவும். இழப்புகளைத் தடுக்கவும். உற்பத்தியைத் தொடரவும்.",
    nav: {
      dashboard: "தொழிற்சாலை முகப்பு",
      monitoring: "நேரலை கண்காணிப்பு",
      digitalTwin: "டிஜிட்டல் ட்வின் 3D",
      alerts: "எச்சரிக்கை மையம்",
      aiSolutions: "இரட்டை AI தீர்வுகள்",
      history: "முடிவு வரலாறு",
      reports: "இழப்பு தடுப்பு அறிக்கைகள்",
      landing: "முகப்பு",
      login: "பயனர் தேர்வு",
      logout: "வெளியேறு",
      simulator: "IoT சோதனை கருவி",
      voiceAssistant: "AI குரல் உதவியாளர்"
    },
    metrics: {
      totalMachines: "மொத்த இயந்திரங்கள்",
      healthyMachines: "நன்றாக இயங்குபவை",
      warningMachines: "கவனம் தேவை",
      highRiskMachines: "அதிதீவிர ஆபத்தில் உள்ளவை",
      fleetHealth: "ஒட்டுமொத்த ஆலை ஆரோக்கியம்",
      productionEfficiency: "உற்பத்தி திறன்",
      lossesPrevented: "தடுக்கப்பட்ட நிதி இழப்பு",
      activeAlerts: "நடப்பு எச்சரிக்கைகள்",
      oee: "இயந்திர செயல்திறன்"
    },
    parameters: {
      temperature: "வெப்பநிலை (°C)",
      vibration: "அதிர்வு அளவு (mm/s)",
      rpm: "சுழற்சி வேகம் (RPM)",
      current: "மின் நுகர்வு (A)",
      acoustic: "ஒலி சத்தம் (dB)",
      hours: "இயங்கிய நேரம்",
      load: "இயந்திர சுமை %",
      condition: "இயக்க நிலை",
      healthScore: "இயந்திர ஆரோக்கியம்",
      riskLevel: "ஆபத்து நிலை",
      estimatedTimeToFailure: "பழுது ஏற்பட வாய்ப்புள்ள நேரம்",
      failureProbability: "பழுது நிகழ்தகவு"
    },
    status: {
      normal: "சாதாரணம்",
      warning: "எச்சரிக்கை",
      highRisk: "அதிக ஆபத்து",
      critical: "மிக ஆபத்தானது",
      optimal: "சிறந்த நிலை",
      degraded: "லேசான தேய்மானம்",
      strained: "அதிக சுமை",
      emergency: "உடனடி நிறுத்தம் தேவை"
    },
    dualAI: {
      title: "இரட்டை AI தீர்வுப் பரிந்துரை",
      subtitle: "MSME வணிக தொடர்ச்சிக்கு ஏற்ற இரு நடைமுறைத் தீர்வுகள்",
      recommendedBadge: "★ AI பரிந்துரைத்த சிறந்த தீர்வு",
      option1Title: "விருப்பம் 1: உடனடி தடுப்பு பராமரிப்பு",
      option2Title: "விருப்பம் 2: உற்பத்தி தொடர்ச்சி திட்டம்",
      estimatedCost: "மதிப்பிடப்பட்ட செலவு",
      estimatedDowntime: "வேலை நிறுத்த நேரம்",
      productionImpact: "உற்பத்தி பாதிப்பு",
      urgency: "அவசர நிலை",
      slaRisk: "விநியோக ஆபத்து",
      catastrophicReduction: "பெரும் சேதம் தடுப்பு விகிதம்",
      whyRecommended: "AI இதை ஏன் பரிந்துரைக்கிறது:",
      actionSteps: "செயல்படுத்த வேண்டிய வழிகள்:",
      prosAndCons: "நன்மைகள் மற்றும் பரிசீலனைகள்",
      approveAndExecute: "இந்த திட்டத்தை செயல்படுத்தவும்",
      executionSuccess: "திட்டம் அங்கீகரிக்கப்பட்டு அனுப்பப்பட்டது!",
      workOrderDispatched: "பராமரிப்பாளருக்கு தகவல் தெரிவிக்கப்பட்டு இயந்திரம் பாதுகாக்கப்பட்டது."
    },
    voice: {
      listening: "கேட்கிறது...",
      speakNow: "தமிழ், ஆங்கிலம் அல்லது இந்தியில் பேசவும்...",
      tapToSpeak: "பேச அழுத்தவும்",
      quickPrompts: "விரைவு வினாக்கள்",
      example1: "எந்த இயந்திரம் அதிக ஆபத்தில் உள்ளது?",
      example2: "இயந்திரம் 3ன் வெப்பநிலையைக் காட்டு.",
      example3: "இந்த இயந்திரத்திற்கு என்ன செய்ய வேண்டும்?",
      example4: "எந்த தீர்வு பரிந்துரைக்கப்படுகிறது?",
      greeting: "வணக்கம்! நான் உங்கள் MSME டிஜிட்டல் ட்வின் குரல் உதவியாளர். உங்களுக்கு எப்படி உதவ முடியும்?"
    },
    roles: {
      owner: "MSME உரிமையாளர்",
      maintenance: "தலைமை பராமரிப்பு பொறியாளர்",
      operator: "இயந்திர ஆபரேட்டர்"
    },
    simulator: {
      title: "IoT கோளாறு உருவகப்படுத்தி",
      scenario1: "நிலை 1: சீரான இயக்கம்",
      scenario2: "நிலை 2: CNC அதிக வெப்பம் (High Risk)",
      scenario3: "நிலை 3: ஹைட்ராலிக் தாங்கி அதிர்வு (Critical)",
      scenario4: "நிலை 4: மோல்டிங் வெப்ப மாறுபாடு",
      reset: "இயல்பு நிலைக்கு மீட்டமை",
      injectFault: "சோதனை கோளாறைத் தொடங்கு"
    }
  },
  hi: {
    appName: "डिजिटल ट्विन MSME प्लेटफॉर्म",
    tagline: "खराबियों का पूर्वानुमान लगाएं। नुकसान रोकें। उत्पादन जारी रखें।",
    nav: {
      dashboard: "प्लांट डैशबोर्ड",
      monitoring: "रियल-टाइम मॉनिटरिंग",
      digitalTwin: "डिजिटल ट्विन 3D",
      alerts: "अलर्ट केंद्र",
      aiSolutions: "डुअल AI समाधान",
      history: "निर्णय इतिहास",
      reports: "नुकसान रोकथाम रिपोर्ट",
      landing: "अवलोकन",
      login: "यूजर बदलें",
      logout: "लॉगआउट",
      simulator: "IoT फॉल्ट सिम्युलेटर",
      voiceAssistant: "AI वॉइस असिस्टेंट"
    },
    metrics: {
      totalMachines: "कुल मशीनें",
      healthyMachines: "स्वस्थ मशीनें",
      warningMachines: "ध्यान देने योग्य",
      highRiskMachines: "अत्यधिक जोखिम वाली",
      fleetHealth: "समग्र प्लांट स्वास्थ्य",
      productionEfficiency: "उत्पादन दक्षता",
      lossesPrevented: "बचाया गया आर्थिक नुकसान",
      activeAlerts: "सक्रिय अलर्ट",
      oee: "उपकरण प्रभावशीलता"
    },
    parameters: {
      temperature: "तापमान (°C)",
      vibration: "कंपन स्तर (mm/s)",
      rpm: "आरपीएम (RPM)",
      current: "करंट लोड (A)",
      acoustic: "ध्वनि शोर (dB)",
      hours: "चलने के घंटे",
      load: "मशीन लोड %",
      condition: "परिचालन स्थिति",
      healthScore: "मशीन स्वास्थ्य",
      riskLevel: "जोखिम स्तर",
      estimatedTimeToFailure: "खराबी का अनुमानित समय",
      failureProbability: "खराबी की संभावना"
    },
    status: {
      normal: "सामान्य",
      warning: "चेतावनी",
      highRisk: "उच्च जोखिम",
      critical: "गंभीर",
      optimal: "सर्वोत्तम",
      degraded: "हल्का घिसाव",
      strained: "भारी तनाव",
      emergency: "आपातकालीन रोक जरूरी"
    },
    dualAI: {
      title: "दोहरा AI-आधारित समाधान सुझाव",
      subtitle: "MSME व्यवसाय के लिए दो व्यावहारिक और डेटा-समर्थित विकल्प",
      recommendedBadge: "★ AI अनुशंसित सर्वोत्तम समाधान",
      option1Title: "विकल्प 1: तत्काल निवारक रखरखाव",
      option2Title: "विकल्प 2: उत्पादन निरंतरता योजना",
      estimatedCost: "अनुमानित लागत",
      estimatedDowntime: "डाउनटाइम समय",
      productionImpact: "उत्पादन पर प्रभाव",
      urgency: "आवश्यकता",
      slaRisk: "डिलीवरी जोखिम",
      catastrophicReduction: "बड़ी क्षति से बचाव",
      whyRecommended: "AI इसे क्यों अनुशंसित करता है:",
      actionSteps: "कार्रवाई के चरण:",
      prosAndCons: "फायदे और समझौते",
      approveAndExecute: "इस योजना को लागू करें",
      executionSuccess: "योजना स्वीकृत और कार्य प्रारंभ!",
      workOrderDispatched: "तकनीशियन को सूचित किया गया और उत्पादन सुरक्षित किया गया।"
    },
    voice: {
      listening: "सुन रहा हूँ...",
      speakNow: "हिंदी, अंग्रेज़ी या तमिल में बोलें...",
      tapToSpeak: "बोलने के लिए टैप करें",
      quickPrompts: "त्वरित प्रश्न",
      example1: "कौन सी मशीन वर्तमान में उच्च जोखिम में है?",
      example2: "मशीन 3 का तापमान दिखाएं।",
      example3: "इस मशीन के लिए क्या करना चाहिए?",
      example4: "कौन सा समाधान अनुशंसित है?",
      greeting: "नमस्ते! मैं आपका MSME डिजिटल ट्विन वॉइस असिस्टेंट हूँ। मैं आपकी क्या मदद कर सकता हूँ?"
    },
    roles: {
      owner: "MSME उद्यम स्वामी",
      maintenance: "प्रमुख रखरखाव इंजीनियर",
      operator: "मशीन ऑपरेटर"
    },
    simulator: {
      title: "रियल-टाइम IoT सिम्युलेटर",
      scenario1: "स्थिति 1: सामान्य परिचालन",
      scenario2: "स्थिति 2: CNC अत्यधिक तापमान (High Risk)",
      scenario3: "स्थिति 3: हाइड्रोलिक बेयरिंग कंपन (Critical)",
      scenario4: "स्थिति 4: इंजेक्शन मोल्डर थर्मल ड्रिफ्ट",
      reset: "डिफ़ॉल्ट पर रीसेट करें",
      injectFault: "परीक्षण फॉल्ट ट्रिगर करें"
    }
  }
};
