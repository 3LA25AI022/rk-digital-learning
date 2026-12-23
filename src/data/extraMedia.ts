import { QuizPack, StudyNote, VideoLesson } from '../types/learning';

export const EXTRA_QUIZZES: QuizPack[] = [
  {
    id: 'quiz-c1-english',
    classLevel: 1,
    subject: 'english',
    title: {
      en: 'Class 1 Colors & Greetings Quiz',
      kn: '1ನೇ ತರಗತಿ ಬಣ್ಣ ಮತ್ತು ಶುಭಾಶಯ ರಸಪ್ರಶ್ನೆ',
      hi: 'कक्षा 1 रंग और अभिवादन क्विज़',
      ur: 'جماعت 1 رنگ اور الفاظ کوئز',
    },
    questions: [
      {
        id: 'q1e-1',
        prompt: { en: 'What color is a ripe mango or sunflower?', kn: 'ಮಾಗಿದ ಮಾವು ಅಥವಾ ಸೂರ್ಯಕಾಂತಿ ಹೂವಿನ ಬಣ್ಣ ಯಾವುದು?', hi: 'पका आम और सूरजमुखी किस रंग के होते हैं?', ur: 'پکے آم اور سورج مکھی کا رنگ کیا ہے؟' },
        options: { en: ['Blue', 'Yellow', 'Black', 'White'], kn: ['ನೀಲಿ', 'ಹಳದಿ', 'ಕಪ್ಪು', 'ಬಿಳಿ'], hi: ['नीला', 'पीला', 'काला', 'सफ़ेद'], ur: ['نیلا', 'پیلا', 'کالا', 'سفید'] },
        correctIndex: 1,
        explanation: { en: 'Ripe mangoes and sunflowers are bright yellow.', kn: 'ಮಾಗಿದ ಮಾವು ಹಳದಿ ಬಣ್ಣದ್ದಾಗಿರುತ್ತದೆ.', hi: 'पके आम और सूरजमुखी पीले होते हैं।', ur: 'پکے آم اور سورج مکھی پیلے ہوتے ہیں۔' },
      },
      {
        id: 'q1e-2',
        prompt: { en: 'What do we say when a friend helps us?', kn: 'ಸ್ನೇಹಿತರು ಸಹಾಯ ಮಾಡಿದಾಗ ಏನು ಹೇಳುತ್ತೇವೆ?', hi: 'मदद मिलने पर हम क्या कहते हैं?', ur: 'مدد کرنے پر ہم کیا کہتے ہیں؟' },
        options: { en: ['Thank you', 'Goodbye', 'Sleep', 'Stop'], kn: ['Thank you', 'Goodbye', 'Sleep', 'Stop'], hi: ['Thank you', 'Goodbye', 'Sleep', 'Stop'], ur: ['Thank you', 'Goodbye', 'Sleep', 'Stop'] },
        correctIndex: 0,
        explanation: { en: 'Saying "Thank you" shows kindness and respect.', kn: '"Thank you" ಎಂದರೆ ಧನ್ಯವಾದ.', hi: '"Thank you" कहकर हम आभार प्रकट करते हैं।', ur: '"Thank you" کہنے سے شکرگزاری ظاہر ہوتی ہے۔' },
      },
    ],
  },
  {
    id: 'quiz-c4-math-lang',
    classLevel: 4,
    subject: 'math',
    title: {
      en: 'Class 4 Fractions & Adjectives Quiz',
      kn: '4ನೇ ತರಗತಿ ಭಿನ್ನರಾಶಿ ಮತ್ತು ವಿಶೇಷಣ ರಸಪ್ರಶ್ನೆ',
      hi: 'कक्षा 4 भिन्न और विशेषण क्विज़',
      ur: 'جماعت 4 کسور اور صفت کوئز',
    },
    questions: [
      {
        id: 'q4m-1',
        prompt: { en: 'In the fraction 3/4, which number is the denominator?', kn: '3/4 ಭಿನ್ನರಾಶಿಯಲ್ಲಿ ಛೇದ (denominator) ಯಾವುದು?', hi: '3/4 भिन्न में हर (denominator) कौन है?', ur: '3/4 میں نسب نما کون سا عدد ہے؟' },
        options: { en: ['1', '3', '4', '7'], kn: ['1', '3', '4', '7'], hi: ['1', '3', '4', '7'], ur: ['1', '3', '4', '7'] },
        correctIndex: 2,
        explanation: { en: 'The bottom number (4) is the denominator — total equal parts.', kn: 'ಕೆಳಗಿನ ಸಂಖ್ಯೆ 4 ಛೇದವಾಗಿದೆ.', hi: 'नीचे की संख्या 4 हर होती है।', ur: 'نیچے کا عدد 4 نسب نما ہوتا ہے۔' },
      },
      {
        id: 'q4m-2',
        prompt: { en: 'Pick the describing word in: "She drank fresh milk."', kn: '"She drank fresh milk." ನಲ್ಲಿ ವಿಶೇಷಣ ಯಾವುದು?', hi: '"She drank fresh milk." में विशेषण कौन है?', ur: '"She drank fresh milk." میں صفت کیا ہے؟' },
        options: { en: ['She', 'drank', 'fresh', 'milk'], kn: ['She', 'drank', 'fresh', 'milk'], hi: ['She', 'drank', 'fresh', 'milk'], ur: ['She', 'drank', 'fresh', 'milk'] },
        correctIndex: 2,
        explanation: { en: '"Fresh" describes the noun "milk".', kn: '"fresh" ಎಂಬುದು "milk" ಅನ್ನು ವಿವರಿಸುತ್ತದೆ.', hi: '"fresh" शब्द दूध की विशेषता बताता है।', ur: '"fresh" لفظ دودھ کی صفت بتاتا ہے۔' },
      },
      {
        id: 'q4m-3',
        prompt: { en: 'Who looks after roads, water supply, and streetlights in a village?', kn: 'ಗ್ರಾಮದ ರಸ್ತೆ, ನೀರು ಮತ್ತು ಬೀದಿ ದೀಪಗಳ ನಿರ್ವಹಣೆ ಯಾರು ಮಾಡುತ್ತಾರೆ?', hi: 'गाँव की सड़क, पानी और रोशनी की देखभाल कौन करता है?', ur: 'گاؤں کی سڑک، پانی اور روشنی کی دیکھ بھال کون کرتا ہے؟' },
        options: { en: ['Gram Panchayat', 'Railway station', 'Airport', 'Cinema hall'], kn: ['ಗ್ರಾಮ ಪಂಚಾಯಿತಿ', 'ರೈಲ್ವೆ ನಿಲ್ದಾಣ', 'ವಿಮಾನ ನಿಲ್ದಾಣ', 'ಚಿತ್ರಮಂದಿರ'], hi: ['ग्राम पंचायत', 'रेलवे स्टेशन', 'हवाई अड्डा', 'सिनेमा हॉल'], ur: ['گرام پنچایت', 'ریلوے اسٹیشن', 'ہوائی اڈہ', 'سنیما ہال'] },
        correctIndex: 0,
        explanation: { en: 'The Gram Panchayat manages local village services.', kn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಗ್ರಾಮದ ಸ್ಥಳೀಯ ಸೇವೆಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.', hi: 'ग्राम पंचायत स्थानीय गाँव की सुविधाएँ सँभालती है।', ur: 'گرام پنچایت مقامی دیہی خدمات سنبھالتی ہے۔' },
      },
      {
        id: 'q4m-4',
        prompt: { en: 'If a cake is cut into 4 equal slices and you eat 1, how much is left?', kn: '4 ಸಮಾನ ತುಂಡುಗಳಲ್ಲಿ 1 ತಿಂದರೆ ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ?', hi: '4 बराबर टुकड़ों में से 1 खाने पर कितना बचेगा?', ur: '4 برابر ٹکڑوں میں سے 1 کھانے پر کتنا باقی رہے گا؟' },
        options: { en: ['1/4', '2/4', '3/4', '4/4'], kn: ['1/4', '2/4', '3/4', '4/4'], hi: ['1/4', '2/4', '3/4', '4/4'], ur: ['1/4', '2/4', '3/4', '4/4'] },
        correctIndex: 2,
        explanation: { en: '4/4 − 1/4 = 3/4 remains.', kn: '4/4 − 1/4 = 3/4 ಉಳಿಯುತ್ತದೆ.', hi: '4/4 − 1/4 = 3/4 बचता है।', ur: '4/4 − 1/4 = 3/4 بچتا ہے۔' },
      },
    ],
  },
];

export const EXTRA_NOTES: StudyNote[] = [
  {
    id: 'note-c4-eng',
    classLevel: 4,
    subject: 'english',
    title: { en: 'Class 4 Adjectives & Gram Panchayat Sheet', kn: '4ನೇ ತರಗತಿ ವಿಶೇಷಣ ಮತ್ತು ಗ್ರಾಮ ಪಂಚಾಯಿತಿ', hi: 'कक्षा 4 विशेषण और ग्राम पंचायत नोट्स', ur: 'جماعت 4 صفت اور گرام پنچایت نوٹس' },
    summary: { en: 'Easy adjective pairs and village civic helper notes.', kn: 'ವಿಶೇಷಣ ಪದಗಳು ಮತ್ತು ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಸೇವೆಗಳು.', hi: 'विशेषण शब्द और ग्राम पंचायत सुविधाएँ।', ur: 'صفت الفاظ اور گرام پنچایت کی خدمات۔' },
    pages: 2,
    bullets: {
      en: ['Adjectives describe nouns (tall tree, sweet fruit)', 'Gram Panchayat maintains clean water, roads, and lights', 'Always keep public school taps closed after use'],
      kn: ['ವಿಶೇಷಣಗಳು ನಾಮಪದವನ್ನು ವಿವರಿಸುತ್ತವೆ', 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ನೀರು ಮತ್ತು ರಸ್ತೆ ನಿರ್ವಹಿಸುತ್ತದೆ', 'ಶಾಲೆಯ ನಲ್ಲಿಗಳನ್ನು ಸರಿಯಾಗಿ ಮುಚ್ಚಿ'],
      hi: ['विशेषण संज्ञा की विशेषता बताते हैं', 'पंचायत सड़क, पानी और रोशनी सँभालती है', 'नल उपयोग के बाद बंद रखें'],
      ur: ['صفت اسم کی خوبی بیان کرتی ہے', 'پنچایت پانی اور سڑک کی دیکھ بھال کرتی ہے', 'استعمال کے بعد نل بند رکھیں'],
    },
    practiceQuestions: {
      en: ['Write 4 describing words for a rainy morning.', 'Name 2 civic services in your village.'],
      kn: ['ಮಳೆಯ ಬೆಳಗಿನ ಬಗ್ಗೆ 4 ವಿಶೇಷಣ ಬರೆಯಿರಿ.', 'ನಿಮ್ಮ ಊರಿನ 2 ಸೇವೆಗಳನ್ನು ಹೆಸರಿಸಿ.'],
      hi: ['बारिश की सुबह के लिए 4 विशेषण लिखें।', 'गाँव की 2 सुविधाएँ बताएँ।'],
      ur: ['بارش کی صبح کے لیے 4 صفتیں لکھیں۔', 'گاؤں کی 2 سہولیات کے نام لکھیں۔'],
    },
  },
  {
    id: 'note-c5-math',
    classLevel: 5,
    subject: 'math',
    title: { en: 'Class 5 Area & Perimeter Formula Card', kn: '5ನೇ ತರಗತಿ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಸುತ್ತಳತೆ ಸೂತ್ರ', hi: 'कक्षा 5 क्षेत्रफल और परिमाप सूत्र', ur: 'جماعت 5 رقبہ اور احاطہ فارمولا' },
    summary: { en: 'Quick formulas for squares, rectangles, and garden fencing problems.', kn: 'ಚೌಕ ಮತ್ತು ಆಯತದ ಸುತ್ತಳತೆ-ವಿಸ್ತೀರ್ಣ ಸೂತ್ರಗಳು.', hi: 'वर्ग और आयत के परिमाप व क्षेत्रफल सूत्र।', ur: 'مربع اور مستطیل کے فارمولے۔' },
    pages: 2,
    bullets: {
      en: ['Square Perimeter = 4 × side', 'Rectangle Perimeter = 2 × (L + B)', 'Rectangle Area = L × B (square units)'],
      kn: ['ಚೌಕ ಸುತ್ತಳತೆ = 4 × ಬದಿ', 'ಆಯತ ಸುತ್ತಳತೆ = 2 × (ಉದ್ದ + ಅಗಲ)', 'ವಿಸ್ತೀರ್ಣ = ಉದ್ದ × ಅಗಲ'],
      hi: ['वर्ग परिमाप = 4 × भुजा', 'आयत परिमाप = 2 × (ल + चौ)', 'आयत क्षेत्रफल = ल × चौ'],
      ur: ['مربع کا احاطہ = 4 × ضلع', 'مستطیل کا احاطہ = 2 × (لمبائی + چوڑائی)', 'رقبہ = لمبائی × چوڑائی'],
    },
    practiceQuestions: {
      en: ['Find area of a 8m × 5m garden.', 'Find perimeter of a square with side 6cm.'],
      kn: ['8m × 5m ತೋಟದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.', '6cm ಬದಿಯ ಚೌಕದ ಸುತ್ತಳತೆ ಎಷ್ಟು?'],
      hi: ['8m × 5m बगीचे का क्षेत्रफल निकालें।', '6cm भुजा वाले वर्ग का परिमाप बताएँ।'],
      ur: ['8m × 5m باغ کا رقبہ معلوم کریں۔', '6cm ضلع والے مربع کا احاطہ کیا ہے؟'],
    },
  },
];

export const EXTRA_VIDEOS: VideoLesson[] = [
  {
    id: 'vid-c2-story',
    classLevel: 2,
    subject: 'english',
    title: { en: 'Seasons & Polite Words Story', kn: 'ಋತುಗಳು ಮತ್ತು ಮಧುರ ಪದಗಳ ಕಥೆ', hi: 'मौसम और अच्छे शब्दों की कहानी', ur: 'موسم اور اچھے الفاظ کی کہانی' },
    durationLabel: '3 min',
    chapters: [
      {
        title: { en: 'Three Seasons', kn: 'ಮೂರು ಋತುಗಳು', hi: 'तीन ऋतुएँ', ur: 'تین موسم' },
        narration: {
          en: 'Summer brings bright yellow sun. Monsoon fills our lakes with rain. Winter mornings feel cool and fresh!',
          kn: 'ಬೇಸಿಗೆಯಲ್ಲಿ ಬಿಸಿಲು, ಮಳೆಗಾಲದಲ್ಲಿ ಮಳೆ, ಚಳಿಗಾಲದಲ್ಲಿ ತಂಪಾದ ಗಾಳಿ ಬೀಸುತ್ತದೆ.',
          hi: 'गर्मी में तेज धूप, बारिश में पानी और सर्दी में ठंडी सुबह आती है।',
          ur: 'گرمی میں تیز دھوپ، برسات میں بارش اور سردی میں ٹھنڈی صبح ہوتی ہے۔',
        },
        visualType: 'story',
        keyPoints: {
          en: ['Cotton clothes for summer', 'Umbrella for monsoon', 'Sweater for winter'],
          kn: ['ಬೇಸಿಗೆಗೆ ಹತ್ತಿ ಬಟ್ಟೆ', 'ಮಳೆಗೆ ಛತ್ರಿ', 'ಚಳಿಗೆ ಸ್ವೆಟರ್'],
          hi: ['गर्मी में सूती कपड़ा', 'बारिश में छाता', 'सर्दी में स्वेटर'],
          ur: ['گرمی میں سوتی لباس', 'بارش میں چھتری', 'سردی میں گرم کپڑے'],
        },
      },
    ],
  },
  {
    id: 'vid-c5-india',
    classLevel: 5,
    subject: 'social',
    title: { en: 'Directions & Map of India', kn: 'ದಿಕ್ಕುಗಳು ಮತ್ತು ಭಾರತದ ನಕ್ಷೆ', hi: 'दिशाएँ और भारत का मानचित्र', ur: 'سمتیں اور بھارت کا نقشہ' },
    durationLabel: '4 min',
    chapters: [
      {
        title: { en: 'North, South, East & West', kn: 'ಉತ್ತರ, ದಕ್ಷಿಣ, ಪೂರ್ವ, ಪಶ್ಚಿಮ', hi: 'चार मुख्य दिशाएँ', ur: 'چار بنیادی سمتیں' },
        narration: {
          en: 'Stand facing the sunrise — that is East. Behind you is West. North sits to your left and points toward the Himalayas. South points toward the Indian Ocean.',
          kn: 'ಸೂರ್ಯ ಉದಯಿಸುವ ದಿಕ್ಕು ಪೂರ್ವ. ಹಿಂಭಾಗ ಪಶ್ಚಿಮ. ಉತ್ತರದಲ್ಲಿ ಹಿಮಾಲಯ, ದಕ್ಷಿಣದಲ್ಲಿ ಹಿಂದೂ ಮಹಾಸಾಗರವಿದೆ.',
          hi: 'उगते सूरज की दिशा पूर्व है। उत्तर में हिमालय और दक्षिण में हिंद महासागर है।',
          ur: 'طلوع ہوتے سورج کی سمت مشرق ہے، شمال میں ہمالیہ اور جنوب میں بحرِ ہند ہے۔',
        },
        visualType: 'india',
        keyPoints: {
          en: ['Sun rises in the East', 'Himalayas stand in the North', 'Three seas border southern India'],
          kn: ['ಸೂರ್ಯ ಪೂರ್ವದಲ್ಲಿ ಉದಯಿಸುತ್ತಾನೆ', 'ಉತ್ತರದಲ್ಲಿ ಹಿಮಾಲಯ', 'ದಕ್ಷಿಣದಲ್ಲಿ ಮೂರು ಸಮುದ್ರಗಳು'],
          hi: ['सूर्य पूर्व में उगता है', 'उत्तर में हिमालय है', 'दक्षिण में तीन समुद्र हैं'],
          ur: ['سورج مشرق سے نکلتا ہے', 'شمال میں ہمالیہ ہے', 'جنوب میں تین سمندر ہیں'],
        },
      },
    ],
  },
  {
    id: 'vid-c7-food',
    classLevel: 7,
    subject: 'science',
    title: { en: 'Photosynthesis & Balanced Meals', kn: 'ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ಮತ್ತು ಸಮತೋಲನ ಆಹಾರ', hi: 'प्रकाश संश्लेषण और संतुलित आहार', ur: 'ضیائی تالیف اور متوازن غذا' },
    durationLabel: '4 min',
    chapters: [
      {
        title: { en: 'From Sunlight to Healthy Plate', kn: 'ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಆರೋಗ್ಯಕರ ಊಟ', hi: 'धूप से स्वस्थ थाली तक', ur: 'دھوپ سے صحت مند تھالی تک' },
        narration: {
          en: 'Green plants capture sunlight to make glucose and oxygen. When we eat rice, ragi, dal, greens, and seasonal fruits together, our body receives balanced energy.',
          kn: 'ಸಸ್ಯಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ. ಅಕ್ಕಿ, ರಾಗಿ, ಬೇಳೆ, ಸೊಪ್ಪು ಮತ್ತು ಹಣ್ಣುಗಳು ನಮಗೆ ಸಮತೋಲನ ಶಕ್ತಿ ನೀಡುತ್ತವೆ.',
          hi: 'पौधे धूप से भोजन और ऑक्सीजन बनाते हैं। दाल, सब्ज़ी, अनाज और फल मिलकर संतुलित आहार बनाते हैं।',
          ur: 'پودے دھوپ سے خوراک اور آکسیجن بناتے ہیں۔ دال، سبزی، اناج اور پھل متوازن غذا بناتے ہیں۔',
        },
        visualType: 'food',
        keyPoints: {
          en: ['Chlorophyll absorbs sunlight in leaves', 'Dal & pulses provide protein', 'Greens & fruit supply vitamins'],
          kn: ['ಪತ್ರಹರಿತ್ತು ಬೆಳಕು ಹೀರುತ್ತದೆ', 'ಬೇಳೆಗಳಲ್ಲಿ ಪ್ರೋಟೀನ್ ಇದೆ', 'ಸೊಪ್ಪು-ಹಣ್ಣುಗಳಲ್ಲಿ ವಿಟಮಿನ್ ಇದೆ'],
          hi: ['क्लोरोफिल धूप सोखता है', 'दालें प्रोटीन देती हैं', 'हरी सब्ज़ी व फल विटामिन देते हैं'],
          ur: ['کلوروفل دھوپ جذب کرتا ہے', 'دالیں پروٹین دیتی ہیں', 'سبزیاں اور پھل وٹامن دیتے ہیں'],
        },
      },
    ],
  },
];
