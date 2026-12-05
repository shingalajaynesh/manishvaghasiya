import type { Language } from '../shared/lib/language'

type LocalizedText = Record<Language, string>

export const languageOptions: Array<{ value: Language; label: string }> = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिंदी' },
  { value: 'gu', label: 'ગુજરાતી' },
]

export function translate(text: LocalizedText, language: Language) {
  return text[language] || text.en
}

export const siteDictionary = {
  brandTagline: {
    en: 'Students, parents, families, and seminars',
    hi: 'छात्र, माता-पिता, परिवार और सेमिनार',
    gu: 'વિદ્યાર્થીઓ, માતા-પિતા, પરિવારો અને સેમિનાર',
  },
  navigation: {
    home: { en: 'Home', hi: 'होम', gu: 'હોમ' },
    about: { en: 'About', hi: 'परिचय', gu: 'પરિચય' },
    photos: { en: 'Photos', hi: 'फोटो', gu: 'ફોટો' },
    topics: { en: 'Topics', hi: 'विषय', gu: 'વિષયો' },
    blog: { en: 'Blog', hi: 'ब्लॉग', gu: 'બ્લોગ' },
    videos: { en: 'Videos', hi: 'वीडियो', gu: 'વિડિયો' },
    resources: { en: 'E-Book Store', hi: 'ई-बुक स्टोर', gu: 'ઈ-બુક સ્ટોર' },
    dashboard: { en: 'Dashboard', hi: 'डैशबोर्ड', gu: 'ડેશબોર્ડ' },
    programs: { en: 'Programs', hi: 'प्रोग्राम', gu: 'પ્રોગ્રામ' },
    book: { en: 'Book Manish', hi: 'मनीष को बुक करें', gu: 'મનીષને બુક કરો' },
    contact: { en: 'Contact', hi: 'संपर्क', gu: 'સંપર્ક' },
  },
  dashboard: {
    eyebrow: {
      en: 'My Reader Dashboard',
      hi: 'मेरा पाठक डैशबोर्ड',
      gu: 'મારું રીડર ડેશબોર્ડ',
    },
    title: {
      en: 'Your Personal E-Book Dashboard',
      hi: 'आपका व्यक्तिगत ई-बुक डैशबोर्ड',
      gu: 'તમારું ઈ-બુક ડેશબોર્ડ',
    },
    description: {
      en: 'Read your purchased books, track reading progress, and access new learning resources.',
      hi: 'अपनी खरीदी गई पुस्तकें पढ़ें, पढ़ने की प्रगति देखें और नए शिक्षण संसाधन प्राप्त करें।',
      gu: 'તમારા ખરીદેલા પુસ્તકો વાંચો, રીડિંગ પ્રગતિ જુઓ અને નવા લર્નિંગ રિસોર્સ મેળવો.',
    },
    premiumBadge: {
      en: 'PREMIUM READER',
      hi: 'प्रीमियम पाठक',
      gu: 'પ્રીમિયમ રીડર',
    },
    browseStore: {
      en: 'Browse E-Book Store',
      hi: 'ई-बुक स्टोर देखें',
      gu: 'ઈ-બુક સ્ટોર જુઓ',
    },
    tabLibrary: {
      en: 'My E-Books Library',
      hi: 'मेरी ई-बुक्स लाइब्रेरी',
      gu: 'મારી લાઈબ્રેરી (My E-Books)',
    },
    tabStats: {
      en: 'Reading Statistics',
      hi: 'पढ़ने के आंकड़े',
      gu: 'રીડિંગ સ્ટેટ્સ (Reading Stats)',
    },
    availableBooksTitle: {
      en: 'My Available E-Books',
      hi: 'मेरी उपलब्ध ई-बुक्स',
      gu: 'તમારા ઉપલબ્ધ ઈ-બુક્સ (My Books)',
    },
    availableBooksSub: {
      en: 'Click "Read Online Now" on any book to read securely.',
      hi: 'सुरक्षित रूप से पढ़ने के लिए किसी भी पुस्तक पर "Read Online Now" पर क्लिक करें।',
      gu: 'ઓનલાઈન સુરક્ષિત રીતે વાંચવા માટે કોઈપણ પુસ્તક પર "Read Online Now" ક્લિક કરો.',
    },
    readOnlineBtn: {
      en: 'Read Online Now (DRM Reader)',
      hi: 'अभी ऑनलाइन पढ़ें (DRM रीडર)',
      gu: 'Read Online Now (DRM Reader)',
    },
    unlockedBadge: {
      en: 'UNLOCKED',
      hi: 'अनलॉक किया गया',
      gu: 'UNLOCKED',
    },
    statUnlockedBooks: {
      en: 'Unlocked E-Books',
      hi: 'अनलॉक की गई ई-बुक्स',
      gu: 'અનલૉક કરેલ ઈ-બુક્સ',
    },
    statTotalPages: {
      en: 'Total Pages Available',
      hi: 'कुल उपलब्ध पृष्ठ',
      gu: 'કુલ પૃષ્ઠો ઉપલબ્ધ',
    },
    statDrmProtection: {
      en: 'Active DRM Protection',
      hi: 'सक्रिय DRM सुरक्षा',
      gu: 'સક્રિય DRM સુરક્ષા',
    },
  },
  footer: {
    title: {
      en: 'A serious content platform for students, parents, families, and speaking programs.',
      hi: 'छात्रों, माता-पिता, परिवारों और स्पीकिंग प्रोग्राम के लिए एक गंभीर कंटेंट प्लेटफ़ॉर्म।',
      gu: 'વિદ્યાર્થીઓ, માતા-પિતા, પરિવારો અને સ્પીકિંગ પ્રોગ્રામ માટેનું ગંભીર કન્ટેન્ટ પ્લેટફોર્મ.',
    },
    description: {
      en: 'Explore topic hubs, free resources, practical articles, seminar pathways, and trust pages.',
      hi: 'टॉपिक हब, मुफ्त संसाधन, उपयोगी लेख, सेमिनार मार्ग और ट्रस्ट पेज देखें।',
      gu: 'ટોપિક હબ, મફત સાધનો, ઉપયોગી લેખો, સેમિનાર માર્ગો અને ટ્રસ્ટ પેજ જુઓ.',
    },
    product: { en: 'Product', hi: 'प्लेटफ़ॉर्म', gu: 'પ્લેટફોર્મ' },
    resources: { en: 'Resources', hi: 'संसाधन', gu: 'સાધનો' },
    legal: { en: 'Legal', hi: 'कानूनी', gu: 'કાનૂની' },
    freePdfs: { en: 'Free PDFs', hi: 'मुफ्त PDF', gu: 'મફત PDF' },
    testimonials: { en: 'Testimonials', hi: 'प्रशंसापत्र', gu: 'પ્રશંસાપત્રો' },
    privacy: { en: 'Privacy Policy', hi: 'गोपनीयता नीति', gu: 'ગોપનીયતા નીતિ' },
    terms: { en: 'Terms & Conditions', hi: 'नियम और शर्तें', gu: 'નિયમો અને શરતો' },
    refund: { en: 'Refund Policy', hi: 'रिफंड नीति', gu: 'રીફંડ નીતિ' },
    cookies: { en: 'Cookie Policy', hi: 'कुकी नीति', gu: 'કૂકી નીતિ' },
    editorial: { en: 'Editorial Policy', hi: 'संपादकीय नीति', gu: 'સંપાદકીય નીતિ' },
    corrections: { en: 'Corrections', hi: 'सुधार नीति', gu: 'સુધારા નીતિ' },
    adDisclosure: { en: 'Ad Disclosure', hi: 'विज्ञापन प्रकटीकरण', gu: 'જાહેરાત ખુલાસો' },
    affiliateDisclosure: { en: 'Affiliate Disclosure', hi: 'एफिलिएट प्रकटीकरण', gu: 'એફિલિએટ ખુલાસો' },
  },

  home: {
    heroEyebrow: {
      en: 'Life guidance in Gujarati, Hindi & English',
      hi: 'गुजराती, हिंदी और अंग्रेज़ी में जीवन मार्गदर्शन',
      gu: 'ગુજરાતી, હિન્દી અને અંગ્રેજીમાં જીવન માર્ગદર્શન',
    },
    heroTitle: {
      en: 'Practical guidance for students, parents, and families from Manish Vaghasiya.',
      hi: 'मनीष वाघासिया की ओर से छात्रों, माता-पिता और परिवारों के लिए व्यावहारिक मार्गदर्शन।',
      gu: 'મનીષ વાઘાસિયાથી વિદ્યાર્થીઓ, માતા-પિતા અને પરિવારો માટે પ્રાયોગિક માર્ગદર્શન.',
    },
    heroDescription: {
      en: "Simple, practical advice on exam stress, parenting, family conflict and building confidence — drawn from 20+ years of talks with students and parents across Gujarat.",
      hi: 'परीक्षा का तनाव, पेरेंटिंग, पारिवारिक झगड़े और आत्मविश्वास पर सरल, व्यावहारिक सलाह — गुजरात भर में छात्रों और माता-पिता के साथ 20+ वर्षों की बातचीत से।',
      gu: 'પરીક્ષાનો તણાવ, પેરેન્ટિંગ, પારિવારિક ઝઘડા અને આત્મવિશ્વાસ વિશે સરળ, પ્રાયોગિક સલાહ — ગુજરાતભરમાં વિદ્યાર્થીઓ અને માતા-પિતા સાથેના ૨૦+ વર્ષના સંવાદમાંથી.',
    },
    exploreTopics: { en: 'Explore Topics', hi: 'विषय देखें', gu: 'વિષયો જુઓ' },
    getResources: { en: 'Get Free Resources', hi: 'मुफ्त संसाधन पाएं', gu: 'મફત સાધનો મેળવો' },
    choosePathTitle: {
      en: 'Choose the path that fits your need',
      hi: 'अपनी ज़रूरत के अनुसार सही मार्ग चुनें',
      gu: 'તમારી જરૂરિયાત મુજબ યોગ્ય માર્ગ પસંદ કરો',
    },
    choosePathDescription: {
      en: 'The platform is organized by audience first so visitors can move toward the content, resource, or inquiry flow that matches them.',
      hi: 'प्लेटफ़ॉर्म को पहले ऑडियंस के आधार पर व्यवस्थित किया गया है ताकि विज़िटर अपने अनुरूप कंटेंट, संसाधन या पूछताछ प्रवाह तक पहुँच सकें।',
      gu: 'પ્લેટફોર્મને પ્રથમ પ્રેક્ષકોના આધાર પર ગોઠવાયું છે જેથી મુલાકાતીઓ તેમને અનુરૂપ કન્ટેન્ટ, સાધન અથવા પૂછપરછ પ્રવાહ સુધી પહોંચી શકે.',
    },
  },
  about: {
    eyebrow: { en: 'About Manish', hi: 'मनीष के बारे में', gu: 'મનીષ વિશે' },
    title: {
      en: 'A transformational coach and public speaker focused on students, parents, and families.',
      hi: 'छात्रों, माता-पिता और परिवारों पर केंद्रित एक ट्रांसफॉर्मेशनल कोच और सार्वजनिक वक्ता।',
      gu: 'વિદ્યાર્થીઓ, માતા-પિતા અને પરિવારો પર કેન્દ્રિત ટ્રાન્સફોર્મેશનલ કોચ અને જાહેર વક્તા.',
    },
    description: {
      en: 'Manish Vaghasiya is a transformational coach, speaker and author from Surat, Gujarat, who has spent over 20 years speaking with students, parents and families.',
      hi: 'मनीष वाघासिया सूरत, गुजरात के ट्रांसफॉर्मेशनल कोच, वक्ता और लेखक हैं, जो 20 से अधिक वर्षों से छात्रों, माता-पिता और परिवारों से संवाद कर रहे हैं।',
      gu: 'મનીષ વાઘાસિયા સુરત, ગુજરાતના ટ્રાન્સફોર્મેશનલ કોચ, વક્તા અને લેખક છે, જે ૨૦થી વધુ વર્ષથી વિદ્યાર્થીઓ, માતા-પિતા અને પરિવારો સાથે સંવાદ કરે છે.',
    },
  },
  contact: {
    eyebrow: { en: 'Contact', hi: 'संपर्क', gu: 'સંપર્ક' },
    title: {
      en: 'Clear contact details are part of trust, not just support.',
      hi: 'स्पष्ट संपर्क विवरण सिर्फ सहायता नहीं, भरोसे का भी हिस्सा हैं।',
      gu: 'સ્પષ્ટ સંપર્ક વિગતો માત્ર સહાય નહીં, વિશ્વાસનો પણ ભાગ છે.',
    },
    description: {
      en: 'Readers, organizers, institutions, and future partners should be able to reach the team without confusion.',
      hi: 'पाठक, आयोजक, संस्थान और भविष्य के साझेदार बिना भ्रम के टीम तक पहुँच सकें।',
      gu: 'વાચકો, આયોજનકર્તાઓ, સંસ્થાઓ અને ભવિષ્યના ભાગીદારો ટીમ સુધી સરળતાથી પહોંચી શકે તે જરૂરી છે.',
    },
  },
} as const
