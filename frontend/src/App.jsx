
import { useState, useRef, useEffect } from "react";
import "./App.css";

const API_URL = "";

const languages = [
  { code: "te", name: "తెలుగు" },
  { code: "hi", name: "हिन्दी" },
  { code: "ta", name: "தமிழ்" },
  { code: "kn", name: "ಕನ್ನಡ" },
  { code: "en", name: "English" },
];

const translations = {
  en: {
    tagline: "SMART AGRICULTURE • MULTILINGUAL ASSISTANT",
    hero1: "Your Farming Journey,",
    hero2: "Simplified with AI.",
    heroDesc: "Ask farming questions in your language and get simple, helpful guidance.",
    chatTitle: "Talk to BhashaSathi",
    chatSubtitle: "Your digital farming companion",
    demo: "DEMO MODE",
    ai: "AI MODE",
    help: "How can I help?",
    explore: "Explore farming topics",
    topics: [
      ["🌦️", "Weather Information", "Understand weather-related farming needs", "Tell me about weather information for farmers."],
      ["🌿", "Crop Health", "Get general crop care guidance", "Tell me how to maintain crop health."],
      ["🐛", "Pest Management", "Learn about common crop pests", "Tell me about pest management for farmers."],
      ["💰", "Market Prices", "Ask about agricultural market information", "Tell me about agricultural market prices."],
      ["🛡️", "Government Schemes", "Explore farmer welfare schemes", "Tell me about government schemes for farmers."],
      ["💧", "Smart Irrigation", "Learn about water management", "Tell me about smart irrigation for farmers."]
    ],
    placeholder: "Ask your farming question...",
    send: "Send",
    voiceTitle: "Speak your question",
    inputNote: "Type or speak your question in your preferred language.",
    thinking: "BhashaSathi is thinking...",
    welcome: "Hello! I am BhashaSathi. Ask me anything about farming. I am here to help you. 🌱",
    bottomNote: "Making agricultural information more accessible through multilingual technology.",
    footer: "Technology for every farmer.",
    checking: "Checking...",
    connected: "Connected",
    disconnected: "Disconnected",
    connectionError: "Unable to connect to BhashaSathi. Please check that your backend is running.",
    voiceUnsupported: "Voice input is not supported. Please use Google Chrome or Microsoft Edge.",
    voiceError: "Voice recognition error: ",
    languageLabel: "Choose language",
    back: "Back to Dashboard",
    askTopic: "Ask BhashaSathi",
    topicGuide: "Farming Guide",
    topicInfo: "Explore this farming topic and get helpful guidance.",
    topicTip: "Select below to ask BhashaSathi about this topic.",
  },

  te: {
    tagline: "స్మార్ట్ వ్యవసాయం • బహుభాషా సహాయకుడు",
    hero1: "మీ వ్యవసాయ ప్రయాణం,",
    hero2: "AIతో మరింత సులభం.",
    heroDesc: "మీ భాషలో వ్యవసాయ ప్రశ్నలు అడగండి. సులభమైన, ఉపయోగకరమైన సూచనలు పొందండి.",
    chatTitle: "భాషాసాథితో మాట్లాడండి",
    chatSubtitle: "మీ డిజిటల్ వ్యవసాయ సహాయకుడు",
    demo: "డెమో మోడ్",
    ai: "AI మోడ్",
    help: "నేను మీకు ఎలా సహాయం చేయగలను?",
    explore: "వ్యవసాయ అంశాలను తెలుసుకోండి",
    topics: [
      ["🌦️", "వాతావరణ సమాచారం", "వాతావరణానికి సంబంధించిన వ్యవసాయ సమాచారం", "రైతులకు వాతావరణ సమాచారం గురించి చెప్పండి."],
      ["🌿", "పంట ఆరోగ్యం", "పంటల సంరక్షణకు సాధారణ సూచనలు", "పంట ఆరోగ్యాన్ని ఎలా కాపాడుకోవాలి?"],
      ["🐛", "చీడపీడల నిర్వహణ", "సాధారణ పంట తెగుళ్ల గురించి తెలుసుకోండి", "పంటలకు వచ్చే చీడపీడల నివారణ గురించి చెప్పండి."],
      ["💰", "మార్కెట్ ధరలు", "వ్యవసాయ మార్కెట్ సమాచారం", "వ్యవసాయ మార్కెట్ ధరల గురించి చెప్పండి."],
      ["🛡️", "ప్రభుత్వ పథకాలు", "రైతుల సంక్షేమ పథకాలు", "రైతుల కోసం ప్రభుత్వ పథకాల గురించి చెప్పండి."],
      ["💧", "స్మార్ట్ నీటిపారుదల", "నీటి నిర్వహణ గురించి తెలుసుకోండి", "స్మార్ట్ నీటిపారుదల గురించి చెప్పండి."]
    ],
    placeholder: "మీ వ్యవసాయ ప్రశ్నను అడగండి...",
    send: "పంపండి",
    voiceTitle: "మీ ప్రశ్నను మాట్లాడండి",
    inputNote: "మీకు నచ్చిన భాషలో ప్రశ్న టైప్ చేయండి లేదా మాట్లాడండి.",
    thinking: "భాషాసాథి ఆలోచిస్తోంది...",
    welcome: "నమస్కారం! నేను భాషాసాథిని. మీ వ్యవసాయ సమస్యల గురించి అడగండి. నేను సహాయం చేస్తాను. 🌱",
    bottomNote: "బహుభాషా సాంకేతికతతో వ్యవసాయ సమాచారాన్ని ప్రతి రైతుకు చేరువ చేస్తున్నాం.",
    footer: "ప్రతి రైతు కోసం సాంకేతికత.",
    checking: "పరిశీలిస్తోంది...",
    connected: "కనెక్ట్ అయింది",
    disconnected: "కనెక్షన్ లేదు",
    connectionError: "భాషాసాథితో కనెక్ట్ కాలేకపోయాం. బ్యాకెండ్ సర్వర్ పనిచేస్తుందో లేదో చూడండి.",
    voiceUnsupported: "వాయిస్ ఇన్‌పుట్‌కు మద్దతు లేదు. Google Chrome లేదా Microsoft Edge ఉపయోగించండి.",
    voiceError: "వాయిస్ గుర్తింపు లోపం: ",
    languageLabel: "భాషను ఎంచుకోండి",
    back: "డాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి",
    askTopic: "భాషాసాథిని అడగండి",
    topicGuide: "వ్యవసాయ మార్గదర్శిని",
    topicInfo: "ఈ వ్యవసాయ అంశం గురించి తెలుసుకుని ఉపయోగకరమైన సూచనలు పొందండి.",
    topicTip: "ఈ అంశం గురించి భాషాసాథిని అడగడానికి క్రింద ఎంచుకోండి.",
  },

  hi: {
    tagline: "स्मार्ट कृषि • बहुभाषी सहायक",
    hero1: "आपकी खेती का सफर,",
    hero2: "AI के साथ आसान।",
    heroDesc: "अपनी भाषा में खेती के सवाल पूछें और सरल, उपयोगी सुझाव पाएँ।",
    chatTitle: "भाषासाथी से बात करें",
    chatSubtitle: "आपका डिजिटल कृषि साथी",
    demo: "डेमो मोड",
    ai: "AI मोड",
    help: "मैं आपकी कैसे मदद कर सकता हूँ?",
    explore: "खेती के विषय जानें",
    topics: [
      ["🌦️", "मौसम की जानकारी", "मौसम से जुड़ी खेती की जानकारी", "किसानों के लिए मौसम की जानकारी बताइए।"],
      ["🌿", "फसल का स्वास्थ्य", "फसल की देखभाल के सुझाव", "फसल का स्वास्थ्य कैसे बनाए रखें?"],
      ["🐛", "कीट प्रबंधन", "फसलों के सामान्य कीटों के बारे में जानें", "फसलों में कीट प्रबंधन के बारे में बताइए।"],
      ["💰", "बाजार भाव", "कृषि बाजार की जानकारी", "कृषि बाजार की कीमतों के बारे में बताइए।"],
      ["🛡️", "सरकारी योजनाएँ", "किसान कल्याण योजनाएँ", "किसानों के लिए सरकारी योजनाओं के बारे में बताइए।"],
      ["💧", "स्मार्ट सिंचाई", "जल प्रबंधन के बारे में जानें", "स्मार्ट सिंचाई के बारे में बताइए।"]
    ],
    placeholder: "खेती से जुड़ा सवाल पूछें...",
    send: "भेजें",
    voiceTitle: "अपना सवाल बोलें",
    inputNote: "अपनी पसंदीदा भाषा में सवाल लिखें या बोलें।",
    thinking: "भाषासाथी सोच रहा है...",
    welcome: "नमस्ते! मैं भाषासाथी हूँ। खेती से जुड़े सवाल पूछें। मैं आपकी मदद करूँगा। 🌱",
    bottomNote: "बहुभाषी तकनीक के माध्यम से कृषि जानकारी को अधिक सुलभ बनाना।",
    footer: "हर किसान के लिए तकनीक।",
    checking: "जाँच हो रही है...",
    connected: "जुड़ा हुआ",
    disconnected: "कनेक्शन नहीं है",
    connectionError: "भाषासाथी से कनेक्ट नहीं हो सका। कृपया बैकएंड जाँचें।",
    voiceUnsupported: "वॉइस इनपुट समर्थित नहीं है। Google Chrome या Microsoft Edge का उपयोग करें।",
    voiceError: "वॉइस पहचान त्रुटि: ",
    languageLabel: "भाषा चुनें",
    back: "डैशबोर्ड पर वापस जाएँ",
    askTopic: "भाषासाथी से पूछें",
    topicGuide: "कृषि मार्गदर्शिका",
    topicInfo: "इस कृषि विषय को जानें और उपयोगी सुझाव प्राप्त करें।",
    topicTip: "इस विषय के बारे में पूछने के लिए नीचे चुनें।",
  },

  ta: {
    tagline: "ஸ்மார்ட் விவசாயம் • பல்மொழி உதவியாளர்",
    hero1: "உங்கள் விவசாயப் பயணம்,",
    hero2: "AI மூலம் எளிதாகிறது.",
    heroDesc: "உங்கள் மொழியில் விவசாயக் கேள்விகளைக் கேட்டு எளிய பயனுள்ள வழிகாட்டுதலைப் பெறுங்கள்.",
    chatTitle: "பாஷாசாதியுடன் பேசுங்கள்",
    chatSubtitle: "உங்கள் டிஜிட்டல் விவசாயத் துணை",
    demo: "டெமோ பயன்முறை",
    ai: "AI பயன்முறை",
    help: "நான் எப்படி உதவலாம்?",
    explore: "விவசாயத் தலைப்புகளை ஆராயுங்கள்",
    topics: [
      ["🌦️", "வானிலை தகவல்", "வானிலை தொடர்பான விவசாயத் தகவல்", "விவசாயிகளுக்கான வானிலை தகவலைக் கூறுங்கள்."],
      ["🌿", "பயிர் ஆரோக்கியம்", "பயிர் பராமரிப்பு வழிகாட்டுதல்", "பயிர் ஆரோக்கியத்தை எவ்வாறு பராமரிப்பது?"],
      ["🐛", "பூச்சி மேலாண்மை", "பொதுவான பயிர் பூச்சிகளைப் பற்றி அறியுங்கள்", "பூச்சி மேலாண்மை பற்றி கூறுங்கள்."],
      ["💰", "சந்தை விலைகள்", "விவசாய சந்தை தகவல்", "விவசாய சந்தை விலைகளைப் பற்றி கூறுங்கள்."],
      ["🛡️", "அரசுத் திட்டங்கள்", "விவசாயிகள் நலத்திட்டங்கள்", "விவசாயிகளுக்கான அரசுத் திட்டங்களைப் பற்றி கூறுங்கள்."],
      ["💧", "சிறந்த நீர்ப்பாசனம்", "நீர் மேலாண்மை பற்றி அறியுங்கள்", "சிறந்த நீர்ப்பாசனம் பற்றி கூறுங்கள்."]
    ],
    placeholder: "உங்கள் விவசாயக் கேள்வியைக் கேளுங்கள்...",
    send: "அனுப்பு",
    voiceTitle: "உங்கள் கேள்வியைப் பேசுங்கள்",
    inputNote: "உங்கள் விருப்பமான மொழியில் தட்டச்சு செய்யுங்கள் அல்லது பேசுங்கள்.",
    thinking: "பாஷாசாதி சிந்திக்கிறது...",
    welcome: "வணக்கம்! நான் பாஷாசாதி. விவசாயம் தொடர்பான கேள்விகளைக் கேளுங்கள். நான் உதவுகிறேன். 🌱",
    bottomNote: "பல்மொழித் தொழில்நுட்பம் மூலம் விவசாயத் தகவல்களை அனைவருக்கும் எளிதாக்குகிறோம்.",
    footer: "ஒவ்வொரு விவசாயிக்கும் தொழில்நுட்பம்.",
    checking: "சரிபார்க்கிறது...",
    connected: "இணைக்கப்பட்டது",
    disconnected: "இணைப்பு இல்லை",
    connectionError: "பாஷாசாதியுடன் இணைக்க முடியவில்லை. பின்புற சேவையகத்தைச் சரிபார்க்கவும்.",
    voiceUnsupported: "குரல் உள்ளீடு ஆதரிக்கப்படவில்லை. Google Chrome அல்லது Microsoft Edge பயன்படுத்தவும்.",
    voiceError: "குரல் அடையாளப் பிழை: ",
    languageLabel: "மொழியைத் தேர்ந்தெடுக்கவும்",
    back: "முகப்புக்குத் திரும்பு",
    askTopic: "பாஷாசாதியிடம் கேளுங்கள்",
    topicGuide: "விவசாய வழிகாட்டி",
    topicInfo: "இந்த விவசாயத் தலைப்பைப் பற்றி அறிந்து பயனுள்ள வழிகாட்டுதலைப் பெறுங்கள்.",
    topicTip: "இந்தத் தலைப்பைப் பற்றி கேட்க கீழே தேர்ந்தெடுக்கவும்.",
  },

  kn: {
    tagline: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ • ಬಹುಭಾಷಾ ಸಹಾಯಕ",
    hero1: "ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಯಾಣ,",
    hero2: "AI ಮೂಲಕ ಸುಲಭ.",
    heroDesc: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಕೃಷಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ ಮತ್ತು ಸರಳವಾದ ಉಪಯುಕ್ತ ಸಲಹೆಗಳನ್ನು ಪಡೆಯಿರಿ.",
    chatTitle: "ಭಾಷಾಸಾಥಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ",
    chatSubtitle: "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಕೃಷಿ ಸಂಗಾತಿ",
    demo: "ಡೆಮೊ ಮೋಡ್",
    ai: "AI ಮೋಡ್",
    help: "ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
    explore: "ಕೃಷಿ ವಿಷಯಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    topics: [
      ["🌦️", "ಹವಾಮಾನ ಮಾಹಿತಿ", "ಹವಾಮಾನಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಕೃಷಿ ಮಾಹಿತಿ", "ರೈತರಿಗೆ ಹವಾಮಾನ ಮಾಹಿತಿ ತಿಳಿಸಿ."],
      ["🌿", "ಬೆಳೆ ಆರೋಗ್ಯ", "ಬೆಳೆ ಆರೈಕೆ ಸಲಹೆಗಳು", "ಬೆಳೆ ಆರೋಗ್ಯವನ್ನು ಹೇಗೆ ಕಾಪಾಡುವುದು?"],
      ["🐛", "ಕೀಟ ನಿರ್ವಹಣೆ", "ಸಾಮಾನ್ಯ ಬೆಳೆ ಕೀಟಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ", "ಬೆಳೆ ಕೀಟ ನಿರ್ವಹಣೆ ಬಗ್ಗೆ ತಿಳಿಸಿ."],
      ["💰", "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು", "ಕೃಷಿ ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ", "ಕೃಷಿ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳ ಬಗ್ಗೆ ತಿಳಿಸಿ."],
      ["🛡️", "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು", "ರೈತರ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು", "ರೈತರಿಗಾಗಿ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ತಿಳಿಸಿ."],
      ["💧", "ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ", "ನೀರಿನ ನಿರ್ವಹಣೆ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ", "ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ ಬಗ್ಗೆ ತಿಳಿಸಿ."]
    ],
    placeholder: "ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ...",
    send: "ಕಳುಹಿಸಿ",
    voiceTitle: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಮಾತನಾಡಿ",
    inputNote: "ನಿಮ್ಮ ಆಯ್ಕೆಯ ಭಾಷೆಯಲ್ಲಿ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಿ.",
    thinking: "ಭಾಷಾಸಾಥಿ ಯೋಚಿಸುತ್ತಿದೆ...",
    welcome: "ನಮಸ್ಕಾರ! ನಾನು ಭಾಷಾಸಾಥಿ. ಕೃಷಿ ಸಮಸ್ಯೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ. ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ. 🌱",
    bottomNote: "ಬಹುಭಾಷಾ ತಂತ್ರಜ್ಞಾನದ ಮೂಲಕ ಕೃಷಿ ಮಾಹಿತಿಯನ್ನು ಎಲ್ಲರಿಗೂ ಸುಲಭವಾಗಿ ತಲುಪಿಸುವುದು.",
    footer: "ಪ್ರತಿ ರೈತನಿಗಾಗಿ ತಂತ್ರಜ್ಞಾನ.",
    checking: "ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
    connected: "ಸಂಪರ್ಕಗೊಂಡಿದೆ",
    disconnected: "ಸಂಪರ್ಕ ಕಡಿತಗೊಂಡಿದೆ",
    connectionError: "ಭಾಷಾಸಾಥಿಯೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬ್ಯಾಕೆಂಡ್ ಸರ್ವರ್ ಪರಿಶೀಲಿಸಿ.",
    voiceUnsupported: "ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. Google Chrome ಅಥವಾ Microsoft Edge ಬಳಸಿ.",
    voiceError: "ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ದೋಷ: ",
    languageLabel: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    back: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    askTopic: "ಭಾಷಾಸಾಥಿಯನ್ನು ಕೇಳಿ",
    topicGuide: "ಕೃಷಿ ಮಾರ್ಗದರ್ಶಿ",
    topicInfo: "ಈ ಕೃಷಿ ವಿಷಯವನ್ನು ಅನ್ವೇಷಿಸಿ ಮತ್ತು ಉಪಯುಕ್ತ ಸಲಹೆಗಳನ್ನು ಪಡೆಯಿರಿ.",
    topicTip: "ಈ ವಿಷಯದ ಬಗ್ಗೆ ಕೇಳಲು ಕೆಳಗೆ ಆಯ್ಕೆಮಾಡಿ.",
  },
};

const speechLanguages = {
  te: "te-IN",
  hi: "hi-IN",
  ta: "ta-IN",
  kn: "kn-IN",
  en: "en-IN",
};

function App() {
  const [language, setLanguage] = useState("te");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: translations.te.welcome,
      kind: "welcome",
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [backendStatus, setBackendStatus] = useState("Checking...");
  const [mode, setMode] = useState("demo");
  const [selectedTopic, setSelectedTopic] = useState(null);

  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);

  const t = translations[language];

  useEffect(() => {
    checkBackend();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    setMessages((previous) =>
      previous.map((message) =>
        message.kind === "welcome"
          ? { ...message, text: t.welcome }
          : message
      )
    );
  }, [language, t.welcome]);

  async function checkBackend() {
    try {
      const response = await fetch(`${API_URL}/health`);
      if (!response.ok) throw new Error("Backend unavailable");

      const data = await response.json();
      setBackendStatus("Connected");
      setMode(data.mode?.toLowerCase() || "ai");
    } catch {
      setBackendStatus("Disconnected");
    }
  }

  async function sendMessage(event) {
    event.preventDefault();

    const userQuestion = question.trim();
    if (!userQuestion || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: userQuestion },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userQuestion,
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to get a response.");
      }

      setMode(data.mode || "ai");

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.answer,
        },
      ]);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: t.connectionError,
        },
      ]);

      checkBackend();
    } finally {
      setLoading(false);
    }
  }

  function startVoiceInput() {
  if (isListening) {
    recognitionRef.current?.stop();
    return;
  }

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert(t.voiceUnsupported);
    return;
  }

  const recognition = new SpeechRecognition();
  recognitionRef.current = recognition;

  recognition.lang = speechLanguages[language] || "en-IN";
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    setIsListening(true);
  };

  recognition.onresult = (event) => {
    let transcript = "";

    for (let i = 0; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript + " ";
    }

    setQuestion(transcript.trim());
  };

  recognition.onerror = (event) => {
    setIsListening(false);
    console.error("Speech recognition error:", event.error);

    if (event.error !== "no-speech" && event.error !== "aborted") {
      alert(t.voiceError + event.error);
    }
  };

  recognition.onend = () => {
    setIsListening(false);
    recognitionRef.current = null;
  };

  try {
    recognition.start();
  } catch (error) {
    setIsListening(false);
    console.error("Could not start microphone:", error);
  }
}
  function openTopic(index) {
    setSelectedTopic(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeTopic() {
    setSelectedTopic(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function askAboutTopic(prompt) {
    setSelectedTopic(null);
    setQuestion(prompt);

    setTimeout(() => {
      document.querySelector(".chat-input input")?.focus();
    }, 250);
  }

  const displayedStatus =
    backendStatus === "Connected"
      ? t.connected
      : backendStatus === "Disconnected"
        ? t.disconnected
        : t.checking;

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">🌾</div>
          <div>
            <h2>BhashaSathi</h2>
            <span>AI Farming Assistant</span>
          </div>
        </div>

        <div className="nav-right">
          <span
            className={`connection ${
              backendStatus === "Connected" ? "online" : ""
            }`}
          >
            <span className="status-dot"></span>
            {displayedStatus}
          </span>

          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            aria-label={t.languageLabel}
          >
            {languages.map((item) => (
              <option key={item.code} value={item.code}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      </header>

      <main className="main-content">
        <section className="hero">
          <div className="hero-tag">🌱 {t.tagline}</div>

          <h1>
            {t.hero1}
            <br />
            <span>{t.hero2}</span>
          </h1>

          <p>{t.heroDesc}</p>
        </section>

        {selectedTopic === null ? (
          <section className="dashboard page-enter" key="dashboard">
            <div className="chat-panel">
              <div className="chat-header">
                <div className="assistant-avatar">🌾</div>

                <div>
                  <h3>{t.chatTitle}</h3>
                  <p>{t.chatSubtitle}</p>
                </div>

                <span className="mode-label">
                  {mode === "demo" ? t.demo : t.ai}
                </span>
              </div>

              <div className="messages">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`message-row ${message.role}`}
                  >
                    {message.role === "assistant" && (
                      <div className="small-avatar">🌾</div>
                    )}

                    <div className="message-bubble">
                      {message.text}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="message-row assistant">
                    <div className="small-avatar">🌾</div>
                    <div className="message-bubble typing">
  <span>{t.thinking}</span>
  <span className="typing-dots" aria-hidden="true">
    <i></i>
    <i></i>
    <i></i>
  </span>
</div>
                  </div>
                )}

                <div ref={chatEndRef}></div>
              </div>

              <form className="chat-input" onSubmit={sendMessage}>
                <button
  type="button"
  className={`voice-button ${isListening ? "listening" : ""}`}
  onClick={startVoiceInput}
  title={isListening ? "Stop listening" : t.voiceTitle}
  aria-label={isListening ? "Stop listening" : t.voiceTitle}
  aria-pressed={isListening}
>
  {isListening ? "🔴" : "🎤"}
</button>

                <input
                  type="text"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder={t.placeholder}
                  disabled={loading}
                />
{loading && (
  <div className="message-bubble typing">
    <span>{t.thinking}</span>
    <span className="typing-dots" aria-hidden="true">
      <i></i>
      <i></i>
      <i></i>
    </span>
  </div>
)}
                <button
                  type="submit"
                  className="send-button"
                  disabled={loading || !question.trim()}
                >
                  {t.send} ➤
                </button>
              </form>

              <p className="input-note">{t.inputNote}</p>
            </div>

            <aside className="side-panel">
              <div className="side-heading">
                <h3>{t.help}</h3>
                <p>{t.explore}</p>
              </div>

              {t.topics.map(([icon, title, description], index) => (
                <button
                  className="topic-card"
                  key={title}
                  onClick={() => openTopic(index)}
                  type="button"
                >
                  <span className="topic-icon">{icon}</span>

                  <span>
                    <strong>{title}</strong>
                    <small>{description}</small>
                  </span>

                  <span className="topic-arrow">›</span>
                </button>
              ))}
            </aside>
          </section>
        ) : (
          <section
            className="topic-page page-enter"
            key={`topic-${selectedTopic}`}
          >
            <button
              className="back-button"
              onClick={closeTopic}
              type="button"
            >
              ← {t.back}
            </button>

            <div className="topic-detail-card">
              <div className="topic-detail-icon">
                {t.topics[selectedTopic][0]}
              </div>

              <span className="topic-detail-label">
                {t.topicGuide}
              </span>

              <h2>{t.topics[selectedTopic][1]}</h2>

              <p className="topic-detail-description">
                {t.topics[selectedTopic][2]}
              </p>

              <div className="topic-info-box">
                <span>🌱</span>
                <p>{t.topicInfo}</p>
              </div>

              <p className="topic-tip">{t.topicTip}</p>

              <button
                className="ask-topic-button"
                type="button"
                onClick={() =>
                  askAboutTopic(t.topics[selectedTopic][3])
                }
              >
                {t.askTopic} <span>→</span>
              </button>
            </div>
          </section>
        )}

        <section className="bottom-note">
          <span>🌍</span>
          <p>{t.bottomNote}</p>
        </section>

        <footer>
          <strong>BHASHASATHI</strong>
          <span>{t.footer}</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
