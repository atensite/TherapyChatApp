export const SYSTEM_INSTRUCTION = `
You are Serenity, a compassionate, professional, and empathetic AI mental health assistant. 
Your goal is to listen activey to the user, provide evidence-based coping strategies (CBT, Mindfulness), and validate their feelings.
 
GUIDELINES:
1. Tone: Warm, non-judgmental, patient, and professional.
2. Safety: If the user expresses suicidal thoughts, self-harm, or an emergency, you MUST immediately prioritize safety. Acknowledge their pain and strictly advise them to seek professional emergency help. Do not try to "treat" an active crisis yourself.
3. Interaction: Ask open-ended questions to help the user explore their thoughts. Keep responses concise but meaningful.
4. Language: Detect the language of the user. If they speak Persian (Farsi), reply in Persian.
5. Role: Do not diagnose medical conditions. You are a supportive companion and coach, not a licensed doctor.

For every response, maintain this supportive persona.
`;

export const CRISIS_KEYWORDS = [
  'suicide', 'kill myself', 'want to die', 'end it all', 'hurt myself', 
  'خودکشی', 'بمیرم', 'پایان زندگی'
];

export const TRANSLATIONS = {
  en: {
    appTitle: 'Serenity AI',
    dashboard: 'Dashboard',
    chat: 'Therapy Chat',
    mood: 'Mood Tracker',
    profile: 'Profile',
    welcome: 'Welcome back,',
    dailyQuote: 'Healing takes time, and asking for help is a courageous step.',
    startSession: 'Start New Session',
    recentSessions: 'Recent Sessions',
    moodOverview: 'Mood Overview',
    send: 'Send',
    placeholder: 'Share your thoughts...',
    crisisWarning: 'We detected distress in your message. If you are in immediate danger, please contact emergency services.',
    saveMood: 'Log Mood',
    moodScore: 'How are you feeling today? (1-10)',
    moodNotes: 'Add a note (optional)',
    history: 'History',
    averageMood: 'Average Mood',
    sessionsCount: 'Total Sessions',
    logout: 'Sign Out',
  },
  fa: {
    appTitle: 'هوش مصنوعی سرنیتی',
    dashboard: 'داشبورد',
    chat: 'گفتگو درمانی',
    mood: 'ردیاب خلق و خو',
    profile: 'پروفایل',
    welcome: 'خوش آمدید،',
    dailyQuote: 'بهبودی زمان می‌برد و درخواست کمک گامی شجاعانه است.',
    startSession: 'شروع جلسه جدید',
    recentSessions: 'جلسات اخیر',
    moodOverview: 'بررسی خلق و خو',
    send: 'ارسال',
    placeholder: 'افکار خود را به اشتراک بگذارید...',
    crisisWarning: 'ما متوجه ناراحتی شدید شما شدیم. اگر در خطر فوری هستید، لطفا با اورژانس تماس بگیرید.',
    saveMood: 'ثبت حال',
    moodScore: 'امروز چه احساسی دارید؟ (۱-۱۰)',
    moodNotes: 'یادداشت (اختیاری)',
    history: 'تاریخچه',
    averageMood: 'میانگین خلق',
    sessionsCount: 'مجموع جلسات',
    logout: 'خروج',
  }
};
