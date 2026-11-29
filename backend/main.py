
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="BhashaSathi API",
    description="AI Voice Assistant for Indian Farmers",
    version="1.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

LANGUAGES = {
    "te": "Telugu",
    "hi": "Hindi",
    "ta": "Tamil",
    "kn": "Kannada",
    "en": "English"
}

class ChatRequest(BaseModel):
    question: str = Field(min_length=2, max_length=2000)
    language: str = "en"


DEMO_ANSWERS = {
    "te": {
        "yield": "డెమో మార్గదర్శకం: వరి పంట దిగుబడిని మెరుగుపరచడానికి ముందుగా నేల పరీక్ష చేయించండి. మీ ప్రాంతానికి సరిపోయే విత్తనాలను ఎంచుకోండి. నీరు, ఎరువులను అవసరానికి అనుగుణంగా వాడండి. స్థానిక వ్యవసాయ అధికారిని సంప్రదించండి.",
        "disease": "డెమో మార్గదర్శకం: ఆకులపై మచ్చలు కనిపిస్తే వాటి ఫోటో తీసి స్థానిక వ్యవసాయ అధికారికి చూపించండి. సరైన నిర్ధారణ లేకుండా మందులు వాడకండి.",
        "weather": "డెమో సమాచారం: స్థానిక వాతావరణ సూచనలను పరిశీలించండి. ఇక్కడ ప్రత్యక్ష వాతావరణ డేటా అందుబాటులో లేదు.",
        "market": "డెమో సమాచారం: పంట ధరల కోసం సమీప వ్యవసాయ మార్కెట్ లేదా అధికారిక e-NAM పోర్టల్‌ను పరిశీలించండి. ఇక్కడ ప్రత్యక్ష ధరలు అందుబాటులో లేవు.",
        "general": "నమస్కారం! నేను భాషాసాథి డెమో సహాయకుడిని. పంటలు, వ్యవసాయం, నీటి నిర్వహణ గురించి అడగండి. ఇవి నమూనా సమాధానాలు మాత్రమే."
    },
    "hi": {
        "yield": "डेमो मार्गदर्शन: उपज सुधारने के लिए मिट्टी की जाँच करवाएँ। अपने क्षेत्र के अनुकूल बीज चुनें। पानी और खाद का सही उपयोग करें। स्थानीय कृषि अधिकारी से सलाह लें।",
        "disease": "डेमो मार्गदर्शन: पत्तियों पर धब्बे दिखें तो उनकी तस्वीर लेकर स्थानीय कृषि अधिकारी को दिखाएँ। सही पहचान के बिना दवा का उपयोग न करें।",
        "weather": "डेमो जानकारी: स्थानीय मौसम पूर्वानुमान देखें। यहाँ वास्तविक समय का मौसम डेटा उपलब्ध नहीं है।",
        "market": "डेमो जानकारी: फसल की कीमतों के लिए नजदीकी कृषि मंडी या आधिकारिक e-NAM पोर्टल देखें। यहाँ लाइव कीमतें उपलब्ध नहीं हैं।",
        "general": "नमस्ते! मैं भाषासाथी डेमो सहायक हूँ। खेती और फसलों के बारे में पूछें। ये नमूना उत्तर हैं।"
    },
    "ta": {
        "yield": "டெமோ வழிகாட்டுதல்: விளைச்சலை மேம்படுத்த மண் பரிசோதனை செய்யுங்கள். உங்கள் பகுதிக்கு ஏற்ற விதைகளைத் தேர்ந்தெடுக்கவும். உள்ளூர் வேளாண்மை அதிகாரியிடம் ஆலோசனை பெறுங்கள்.",
        "disease": "டெமோ வழிகாட்டுதல்: இலைகளில் புள்ளிகள் இருந்தால் புகைப்படம் எடுத்து உள்ளூர் வேளாண்மை அதிகாரியிடம் காட்டுங்கள். சரியான அடையாளம் இல்லாமல் மருந்து பயன்படுத்த வேண்டாம்.",
        "weather": "டெமோ தகவல்: உள்ளூர் வானிலை முன்னறிவிப்பைப் பார்க்கவும். நேரடி வானிலைத் தகவல் இங்கு இல்லை.",
        "market": "டெமோ தகவல்: பயிர் விலைகளுக்கு அருகிலுள்ள சந்தை அல்லது அதிகாரப்பூர்வ e-NAM இணையதளத்தைப் பார்க்கவும். நேரடி விலைத் தகவல் இங்கு இல்லை.",
        "general": "வணக்கம்! நான் பாஷாசாதி டெமோ உதவியாளர். விவசாயம் மற்றும் பயிர்கள் பற்றி கேளுங்கள்."
    },
    "kn": {
        "yield": "ಡೆಮೋ ಮಾರ್ಗದರ್ಶನ: ಇಳುವರಿಯನ್ನು ಸುಧಾರಿಸಲು ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ. ನಿಮ್ಮ ಪ್ರದೇಶಕ್ಕೆ ಸೂಕ್ತವಾದ ಬೀಜಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯಿಂದ ಸಲಹೆ ಪಡೆಯಿರಿ.",
        "disease": "ಡೆಮೋ ಮಾರ್ಗದರ್ಶನ: ಎಲೆಗಳಲ್ಲಿ ಕಲೆಗಳು ಕಂಡುಬಂದರೆ ಫೋಟೋ ತೆಗೆದು ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಗೆ ತೋರಿಸಿ. ಸರಿಯಾದ ಗುರುತಿಸುವಿಕೆ ಇಲ್ಲದೆ ಔಷಧ ಬಳಸಬೇಡಿ.",
        "weather": "ಡೆಮೋ ಮಾಹಿತಿ: ಸ್ಥಳೀಯ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ ಪರಿಶೀಲಿಸಿ. ನೇರ ಹವಾಮಾನ ಮಾಹಿತಿ ಇಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ.",
        "market": "ಡೆಮೋ ಮಾಹಿತಿ: ಬೆಳೆ ಬೆಲೆಗಳಿಗಾಗಿ ಹತ್ತಿರದ ಮಾರುಕಟ್ಟೆ ಅಥವಾ ಅಧಿಕೃತ e-NAM ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ. ನೇರ ಬೆಲೆ ಮಾಹಿತಿ ಇಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ.",
        "general": "ನಮಸ್ಕಾರ! ನಾನು ಭಾಷಾಸಾಥಿ ಡೆಮೋ ಸಹಾಯಕ. ಬೆಳೆ ಮತ್ತು ಕೃಷಿ ಬಗ್ಗೆ ಕೇಳಿ."
    },
    "en": {
        "yield": "Demo guidance: To improve crop yield, start with a soil test. Choose seeds suitable for your region. Manage irrigation and nutrients carefully, and consult your local agricultural officer.",
        "disease": "Demo guidance: If you notice leaf spots, take clear photos and consult a local agricultural expert. Do not apply pesticides without identifying the problem correctly.",
        "weather": "Demo information: Check your local official weather forecast before planning farm activities. Live weather data is not connected in this demo.",
        "market": "Demo information: Check your nearest agricultural market or the official e-NAM portal for crop prices. Live market prices are not connected in this demo.",
        "general": "Hello! I am the BhashaSathi demo assistant. Ask about crop health, farming, irrigation or agricultural practices. These are sample responses, not live AI answers."
    }
}


def detect_language(question, fallback="en"):
    # Detect Indian language scripts
    if any('\u0C00' <= c <= '\u0C7F' for c in question):
        return "te"
    if any('\u0900' <= c <= '\u097F' for c in question):
        return "hi"
    if any('\u0B80' <= c <= '\u0BFF' for c in question):
        return "ta"
    if any('\u0C80' <= c <= '\u0CFF' for c in question):
        return "kn"

    # Latin-script question: use English
    return "en"


def get_demo_answer(question, language):
    q = question.lower()

    if any(word in q for word in [
        "yield", "దిగుబడి", "उपज", "விளைச்சல்", "ಇಳುವರಿ"
    ]):
        topic = "yield"
    elif any(word in q for word in [
        "disease", "spots", "పురుగు", "వ్యాధి",
        "रोग", "நோய்", "ರೋಗ"
    ]):
        topic = "disease"
    elif any(word in q for word in [
        "weather", "వాతావరణం", "मौसम", "வானிலை", "ಹವಾಮಾನ"
    ]):
        topic = "weather"
    elif any(word in q for word in [
        "price", "market", "ధర", "మార్కెట్",
        "कीमत", "விலை", "ಬೆಲೆ"
    ]):
        topic = "market"
    else:
        topic = "general"

    return DEMO_ANSWERS[language][topic]


@app.get("/")
def home():
    return {
        "project": "BhashaSathi",
        "message": "Welcome to BhashaSathi",
        "status": "Running",
        "mode": "demo"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "backend": "FastAPI",
        "project": "BhashaSathi",
        "mode": "demo"
    }


@app.get("/api/languages")
def get_languages():
    return {
        "count": len(LANGUAGES),
        "languages": [
            {"code": code, "name": name}
            for code, name in LANGUAGES.items()
        ]
    }


@app.get("/api/features")
def get_features():
    return {
        "features": [
            "Automatic Language Detection",
            "Multilingual Demo Assistant",
            "Crop Health Guidance",
            "Weather Guidance",
            "Market Information Guidance",
            "Farming Techniques"
        ]
    }


@app.post("/api/chat")
def chat(request: ChatRequest):
    if request.language not in LANGUAGES:
        raise HTTPException(
            status_code=400,
            detail="Unsupported language."
        )

    detected_language = detect_language(
        request.question,
        request.language
    )

    answer = get_demo_answer(
        request.question,
        detected_language
    )

    return {
        "success": True,
        "mode": "demo",
        "language": LANGUAGES[detected_language],
        "detected_language": detected_language,
        "question": request.question,
        "answer": answer
    }
