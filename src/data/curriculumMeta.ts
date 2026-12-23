import { SubjectMeta } from '../types/learning';

export const APP_IMAGES = {
  hero: '/src/assets/images/hero_rural_classroom_1798045433887.jpg',
  mathScience: '/src/assets/images/subject_math_science_1798045434700.jpg',
  languages: '/src/assets/images/subject_languages_1798045433972.jpg',
  teacher: '/src/assets/images/teacher_section_guide_1798045437665.jpg',
};

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'math',
    name: {
      en: 'Mathematics',
      kn: 'ಗಣಿತ',
      hi: 'गणित',
      ur: 'ریاضی',
    },
    description: {
      en: 'Counting, operations, fractions, shapes, and everyday problem solving.',
      kn: 'ಎಣಿಕೆ, ಲೆಕ್ಕಗಳು, ಭಿನ್ನರಾಶಿ, ಆಕಾರಗಳು ಮತ್ತು ದೈನಂದಿನ ಸಮಸ್ಯೆಗಳು.',
      hi: 'गिनती, जोड़-घटाव, भिन्न, आकृतियाँ और रोज़मर्रा के सवाल।',
      ur: 'گنتی، حساب، کسور، اشکال اور روزمرہ کے مسائل۔',
    },
    classes: [1, 2, 3, 4, 5, 6, 7],
    accentHex: '#0284C7',
    softBg: '#F0F9FF',
    image: APP_IMAGES.mathScience,
  },
  {
    id: 'science',
    name: {
      en: 'Science & EVS',
      kn: 'ವಿಜ್ಞಾನ ಮತ್ತು ಪರಿಸರ',
      hi: 'विज्ञान और पर्यावरण',
      ur: 'سائنس اور ماحولیات',
    },
    description: {
      en: 'Plants, water cycle, healthy food, solar system, and nature.',
      kn: 'ಸಸ್ಯಗಳು, ನೀರಿನ ಚಕ್ರ, ಆರೋಗ್ಯಕರ ಆಹಾರ ಮತ್ತು ಸೌರಮಂಡಲ.',
      hi: 'पौधे, जल चक्र, पौष्टिक भोजन, सौर मंडल और प्रकृति।',
      ur: 'پودے، آبی چکر، صحت مند غذا اور نظامِ شمسی۔',
    },
    classes: [1, 2, 3, 4, 5, 6, 7],
    accentHex: '#0F766E',
    softBg: '#F0FDFA',
    image: APP_IMAGES.mathScience,
  },
  {
    id: 'english',
    name: {
      en: 'English',
      kn: 'ಇಂಗ್ಲಿಷ್',
      hi: 'अंग्रेज़ी',
      ur: 'انگریزی',
    },
    description: {
      en: 'Reading stories, vocabulary, speaking practice, and simple grammar.',
      kn: 'ಕಥೆ ಓದುವಿಕೆ, ಪದಸಂಪತ್ತು ಮತ್ತು ಸರಳ ವ್ಯಾಕರಣ.',
      hi: 'कहानियाँ, शब्दावली, बोलने का अभ्यास और सरल व्याकरण।',
      ur: 'کہانیاں، الفاظ کا ذخیرہ اور آسان قواعد۔',
    },
    classes: [1, 2, 3, 4, 5, 6, 7],
    accentHex: '#B45309',
    softBg: '#FFFBEB',
    image: APP_IMAGES.languages,
  },
  {
    id: 'regional',
    name: {
      en: 'Kannada / Hindi / Urdu',
      kn: 'ಕನ್ನಡ ಭಾಷೆ',
      hi: 'हिन्दी भाषा',
      ur: 'اردو زبان',
    },
    description: {
      en: 'Mother-tongue alphabets, rhymes, proverbs, and joyful reading.',
      kn: 'ಅಕ್ಷರಮಾಲೆ, ಶಿಶುಗೀತೆಗಳು, ಗಾದೆಗಳು ಮತ್ತು ಕಥೆಗಳು.',
      hi: 'वर्णमाला, कविताएँ, मुहावरे और सरल कहानियाँ।',
      ur: 'حروفِ تہجی، نظمیں، کہانیاں اور خوش خطی۔',
    },
    classes: [1, 2, 3, 4, 5, 6, 7],
    accentHex: '#0D9488',
    softBg: '#F0FDFA',
    image: APP_IMAGES.languages,
  },
  {
    id: 'social',
    name: {
      en: 'Social Studies',
      kn: 'ಸಮಾಜ ವಿಜ್ಞಾನ',
      hi: 'सामाजिक अध्ययन',
      ur: 'سماجی علوم',
    },
    description: {
      en: 'Village communities, maps, Indian states, heritage, and civics.',
      kn: 'ನಮ್ಮ ಊರು, ನಕ್ಷೆಗಳು, ಭಾರತದ ರಾಜ್ಯಗಳು ಮತ್ತು ನಾಗರಿಕ ಪ್ರಜ್ಞೆ.',
      hi: 'हमारा गाँव, नक्शे, भारत के राज्य और नागरिक शास्त्र।',
      ur: 'ہمارا گاؤں، نقشے، بھارت کی ریاستیں اور شہریت۔',
    },
    classes: [3, 4, 5, 6, 7],
    accentHex: '#4338CA',
    softBg: '#EEF2FF',
    image: APP_IMAGES.languages,
  },
];
