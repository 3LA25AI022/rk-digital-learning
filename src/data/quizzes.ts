import { QuizPack } from '../types/learning';

export const QUIZ_PACKS: QuizPack[] = [
  {
    id: 'quiz-c1-basics',
    classLevel: 1,
    subject: 'math',
    title: {
      en: 'Class 1 Counting & Shapes Quiz',
      kn: '1ನೇ ತರಗತಿ ಎಣಿಕೆ ಮತ್ತು ಆಕಾರಗಳ ರಸಪ್ರಶ್ನೆ',
      hi: 'कक्षा 1 गिनती और आकृतियाँ क्विज़',
      ur: 'جماعت 1 گنتی اور اشکال کوئز',
    },
    questions: [
      {
        id: 'q1-1',
        prompt: {
          en: '1 bundle of 10 sticks and 4 loose sticks make which number?',
          kn: '10 ರ 1 ಕಟ್ಟು ಮತ್ತು 4 ಬಿಡಿ ಕಡ್ಡಿಗಳು ಸೇರಿ ಯಾವ ಸಂಖ್ಯೆ?',
          hi: '10 का 1 बंडल और 4 खुली तीलियाँ मिलकर कौन सी संख्या बनती हैं?',
          ur: '10 کا 1 بنڈل اور 4 کھلی تیلیاں مل کر کون سا عدد بناتی ہیں؟',
        },
        options: {
          en: ['12', '14', '16', '41'],
          kn: ['12', '14', '16', '41'],
          hi: ['12', '14', '16', '41'],
          ur: ['12', '14', '16', '41'],
        },
        correctIndex: 1,
        explanation: {
          en: '10 + 4 = 14.',
          kn: '10 + 4 = 14.',
          hi: '10 + 4 = 14।',
          ur: '10 + 4 = 14۔',
        },
      },
      {
        id: 'q1-2',
        prompt: {
          en: 'How many corners does a triangle have?',
          kn: 'ತ್ರಿಕೋನಕ್ಕೆ ಎಷ್ಟು ಮೂಲೆಗಳಿವೆ?',
          hi: 'एक त्रिभुज में कितने कोने होते हैं?',
          ur: 'مثلث کے کتنے کونے ہوتے ہیں؟',
        },
        options: {
          en: ['2', '3', '4', '5'],
          kn: ['2', '3', '4', '5'],
          hi: ['2', '3', '4', '5'],
          ur: ['2', '3', '4', '5'],
        },
        correctIndex: 1,
        explanation: {
          en: 'A triangle always has 3 straight sides and 3 corners.',
          kn: 'ತ್ರಿಕೋನಕ್ಕೆ ಯಾವಾಗಲೂ 3 ಬದಿಗಳು ಮತ್ತು 3 ಮೂಲೆಗಳಿರುತ್ತವೆ.',
          hi: 'त्रिभुज में हमेशा 3 भुजाएँ और 3 कोने होते हैं।',
          ur: 'مثلث میں ہمیشہ 3 ضلعے اور 3 کونے ہوتے ہیں۔',
        },
      },
      {
        id: 'q1-3',
        prompt: {
          en: 'Which sense organ helps us hear birds singing?',
          kn: 'ಹಕ್ಕಿಗಳ ಹಾಡನ್ನು ಕೇಳಲು ಯಾವ ಅಂಗ ಸಹಾಯ ಮಾಡುತ್ತದೆ?',
          hi: 'चिड़ियों की चहचहाहट सुनने में कौन सा अंग मदद करता है?',
          ur: 'پرندوں کی آواز سننے میں کون سا عضو مدد کرتا ہے؟',
        },
        options: {
          en: ['Eyes', 'Nose', 'Ears', 'Tongue'],
          kn: ['ಕಣ್ಣುಗಳು', 'ಮೂಗು', 'ಕಿವಿಗಳು', 'ನಾಲಿಗೆ'],
          hi: ['आँखें', 'नाक', 'कान', 'जीभ'],
          ur: ['آنکھیں', 'ناک', 'کان', 'زبان'],
        },
        correctIndex: 2,
        explanation: {
          en: 'Our ears help us hear sounds around us.',
          kn: 'ಕಿವಿಗಳು ನಮ್ಮ ಸುತ್ತಮುತ್ತಲಿನ ಶಬ್ದಗಳನ್ನು ಕೇಳಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.',
          hi: 'कान हमें आसपास की आवाज़ें सुनने में मदद करते हैं।',
          ur: 'کان ہمیں ارد گرد کی آوازیں سننے میں مدد دیتے ہیں۔',
        },
      },
    ],
  },
  {
    id: 'quiz-c2-addsub',
    classLevel: 2,
    subject: 'math',
    title: {
      en: 'Class 2 Market Math Quiz',
      kn: '2ನೇ ತರಗತಿ ಸಂತೆ ಗಣಿತ ರಸಪ್ರಶ್ನೆ',
      hi: 'कक्षा 2 बाज़ार गणित क्विज़',
      ur: 'جماعت 2 بازار ریاضی کوئز',
    },
    questions: [
      {
        id: 'q2-1',
        prompt: {
          en: '23 + 15 = ?',
          kn: '23 + 15 = ?',
          hi: '23 + 15 = ?',
          ur: '23 + 15 = ?',
        },
        options: {
          en: ['36', '38', '48', '28'],
          kn: ['36', '38', '48', '28'],
          hi: ['36', '38', '48', '28'],
          ur: ['36', '38', '48', '28'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Add ones (3 + 5 = 8) and tens (20 + 10 = 30) to get 38.',
          kn: '3 + 5 = 8 ಮತ್ತು 20 + 10 = 30. ಒಟ್ಟು 38.',
          hi: 'इकाई (3 + 5 = 8) और दहाई (20 + 10 = 30) = 38।',
          ur: 'اکائی (3 + 5 = 8) اور دہائی (20 + 10 = 30) = 38۔',
        },
      },
      {
        id: 'q2-2',
        prompt: {
          en: 'Ravi had 40 marbles and gave 10 to Meena. How many are left?',
          kn: 'ರವಿಯ ಬಳಿ 40 ಗೋಲಿಗಳಿದ್ದವು, ಮೀನಾಗೆ 10 ನೀಡಿದ. ಎಷ್ಟು ಉಳಿದವು?',
          hi: 'रवि के पास 40 कंचे थे, उसने 10 मीना को दे दिए। कितने बचे?',
          ur: 'روی کے پاس 40 کنچے تھے، 10 مینا کو دیے۔ کتنے بچے؟',
        },
        options: {
          en: ['20', '30', '35', '50'],
          kn: ['20', '30', '35', '50'],
          hi: ['20', '30', '35', '50'],
          ur: ['20', '30', '35', '50'],
        },
        correctIndex: 1,
        explanation: {
          en: '40 − 10 = 30 marbles remain.',
          kn: '40 − 10 = 30 ಗೋಲಿಗಳು ಉಳಿದವು.',
          hi: '40 − 10 = 30 कंचे बचे।',
          ur: '40 − 10 = 30 کنچے بچے۔',
        },
      },
      {
        id: 'q2-3',
        prompt: {
          en: 'Which animal helps farmers plough fields?',
          kn: 'ರೈತರಿಗೆ ಹೊಲ ಉಳಲು ಸಹಾಯ ಮಾಡುವ ಪ್ರಾಣಿ ಯಾವುದು?',
          hi: 'खेत जोतने में किसानों की मदद कौन करता है?',
          ur: 'کھیت جوتنے میں کسانوں کی مدد کون سا جانور کرتا ہے؟',
        },
        options: {
          en: ['Cat', 'Ox', 'Parrot', 'Rabbit'],
          kn: ['ಬೆಕ್ಕು', 'ಎತ್ತು', 'ಗಿಳಿ', 'ಮೊಲ'],
          hi: ['बिल्ली', 'बैल', 'तोता', 'खरगोश'],
          ur: ['بلی', 'بیل', 'طوطا', 'خرگوش'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Oxen are strong farm animals that help plough soil.',
          kn: 'ಎತ್ತುಗಳು ಹೊಲ ಉಳಲು ರೈತರಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ.',
          hi: 'बैल खेत जोतने में किसानों की मदद करते हैं।',
          ur: 'بیل کھیت جوتنے میں کسانوں کی مدد کرتے ہیں۔',
        },
      },
    ],
  },
  {
    id: 'quiz-c3-plants-mult',
    classLevel: 3,
    subject: 'science',
    title: {
      en: 'Class 3 Plants & Tables Quiz',
      kn: '3ನೇ ತರಗತಿ ಸಸ್ಯಗಳು ಮತ್ತು ಮಗ್ಗಿ ರಸಪ್ರಶ್ನೆ',
      hi: 'कक्षा 3 पौधे और पहाड़े क्विज़',
      ur: 'جماعت 3 پودے اور پہاڑے کوئز',
    },
    questions: [
      {
        id: 'q3-1',
        prompt: {
          en: 'Which part of a plant absorbs water from the soil?',
          kn: 'ಸಸ್ಯದ ಯಾವ ಭಾಗ ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರುತ್ತದೆ?',
          hi: 'पौधे का कौन सा भाग मिट्टी से पानी सोखता है?',
          ur: 'پودے کا کون سا حصہ مٹی سے پانی جذب کرتا ہے؟',
        },
        options: {
          en: ['Flower', 'Leaf', 'Root', 'Seed'],
          kn: ['ಹೂವು', 'ಎಲೆ', 'ಬೇರು', 'ಬೀಜ'],
          hi: ['फूल', 'पत्ती', 'जड़', 'बीज'],
          ur: ['پھول', 'پتا', 'جڑ', 'بیج'],
        },
        correctIndex: 2,
        explanation: {
          en: 'Roots anchor the plant and absorb water and minerals from soil.',
          kn: 'ಬೇರುಗಳು ಮಣ್ಣಿನಿಂದ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಹೀರುತ್ತವೆ.',
          hi: 'जड़ें मिट्टी से पानी और खनिज सोखती हैं।',
          ur: 'جڑیں مٹی سے پانی اور نمکیات جذب کرتی ہیں۔',
        },
      },
      {
        id: 'q3-2',
        prompt: {
          en: 'What is 6 × 4?',
          kn: '6 × 4 ಎಷ್ಟು?',
          hi: '6 × 4 कितना होता है?',
          ur: '6 × 4 کتنا ہوتا ہے؟',
        },
        options: {
          en: ['18', '22', '24', '28'],
          kn: ['18', '22', '24', '28'],
          hi: ['18', '22', '24', '28'],
          ur: ['18', '22', '24', '28'],
        },
        correctIndex: 2,
        explanation: {
          en: '6 groups of 4 equal 24.',
          kn: '4 ರ 6 ಗುಂಪುಗಳು ಸೇರಿ 24.',
          hi: '4 के 6 समूह = 24।',
          ur: '4 کے 6 گروپ = 24۔',
        },
      },
      {
        id: 'q3-3',
        prompt: {
          en: 'Which part acts like the kitchen of the plant?',
          kn: 'ಸಸ್ಯದ ಅಡುಗೆಮನೆ ಎಂದು ಯಾವ ಭಾಗವನ್ನು ಕರೆಯುತ್ತಾರೆ?',
          hi: 'पौधे की रसोई किसे कहते हैं?',
          ur: 'پودے کا باورچی خانہ کسے کہتے ہیں؟',
        },
        options: {
          en: ['Green Leaf', 'Stem', 'Bark', 'Root'],
          kn: ['ಹಸಿರು ಎಲೆ', 'ಕಾಂಡ', 'ತೊಗಟೆ', 'ಬೇರು'],
          hi: ['हरी पत्ती', 'तना', 'छाल', 'जड़'],
          ur: ['سبز پتا', 'تنا', 'چھال', 'جڑ'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Green leaves make food using sunlight, air, and water.',
          kn: 'ಹಸಿರು ಎಲೆಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನ ಸಹಾಯದಿಂದ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ.',
          hi: 'हरी पत्तियाँ धूप, हवा और पानी से भोजन बनाती हैं।',
          ur: 'سبز پتے دھوپ، ہوا اور پانی سے خوراک بناتے ہیں۔',
        },
      },
    ],
  },
  {
    id: 'quiz-c4-water-frac',
    classLevel: 4,
    subject: 'science',
    title: {
      en: 'Class 4 Water Cycle & Fractions Quiz',
      kn: '4ನೇ ತರಗತಿ ನೀರಿನ ಚಕ್ರ ಮತ್ತು ಭಿನ್ನರಾಶಿ ರಸಪ್ರಶ್ನೆ',
      hi: 'कक्षा 4 जल चक्र और भिन्न क्विज़',
      ur: 'جماعت 4 آبی چکر اور کسور کوئز',
    },
    questions: [
      {
        id: 'q4-1',
        prompt: {
          en: 'Liquid water turning into vapor in sunlight is called:',
          kn: 'ಸೂರ್ಯನ ಶಾಖದಿಂದ ನೀರು ಆವಿಯಾಗುವುದನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?',
          hi: 'धूप में पानी के भाप बनने को क्या कहते हैं?',
          ur: 'دھوپ میں پانی کے بخارات بننے کو کیا کہتے ہیں؟',
        },
        options: {
          en: ['Freezing', 'Evaporation', 'Melting', 'Shadow'],
          kn: ['ಘನೀಕರಣ', 'ಆವೀಕರಣ', 'ಕರಗುವಿಕೆ', 'ನೆರಳು'],
          hi: ['जमना', 'वाष्पीकरण', 'पिघलना', 'छाया'],
          ur: ['جمنا', 'تبخیر', 'پگھلنا', 'سایہ'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Evaporation changes water into invisible vapor that rises upward.',
          kn: 'ಆವೀಕರಣ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿ ನೀರು ಆವಿಯಾಗಿ ಮೇಲಕ್ಕೆ ಏರುತ್ತದೆ.',
          hi: 'वाष्पीकरण में पानी भाप बनकर ऊपर उठता है।',
          ur: 'تبخیر میں پانی بخارات بن کر اوپر اٹھتا ہے۔',
        },
      },
      {
        id: 'q4-2',
        prompt: {
          en: 'Which fraction equals one half?',
          kn: 'ಯಾವ ಭಿನ್ನರಾಶಿ ಅರ್ಧಕ್ಕೆ ಸಮಾನವಾಗಿದೆ?',
          hi: 'कौन सी भिन्न आधे के बराबर है?',
          ur: 'کون سی کسر آدھے کے برابر ہے؟',
        },
        options: {
          en: ['1/4', '2/4', '3/4', '1/3'],
          kn: ['1/4', '2/4', '3/4', '1/3'],
          hi: ['1/4', '2/4', '3/4', '1/3'],
          ur: ['1/4', '2/4', '3/4', '1/3'],
        },
        correctIndex: 1,
        explanation: {
          en: '2 out of 4 equal parts is the same as 1 out of 2 (half).',
          kn: '4 ಸಮಾನ ಭಾಗಗಳಲ್ಲಿ 2 ಎಂದರೆ ಅರ್ಧ (1/2).',
          hi: '4 में से 2 बराबर भाग आधे (1/2) के बराबर हैं।',
          ur: '4 برابر حصوں میں سے 2 آدھے (1/2) کے برابر ہیں۔',
        },
      },
    ],
  },
  {
    id: 'quiz-c5-india-eng',
    classLevel: 5,
    subject: 'social',
    title: {
      en: 'Class 5 India Geography & Grammar Quiz',
      kn: '5ನೇ ತರಗತಿ ಭಾರತ ಭೂಗೋಳ ಮತ್ತು ವ್ಯಾಕರಣ',
      hi: 'कक्षा 5 भारत भूगोल और व्याकरण क्विज़',
      ur: 'جماعت 5 بھارت کا جغرافیہ اور قواعد کوئز',
    },
    questions: [
      {
        id: 'q5-1',
        prompt: {
          en: 'If you face the rising sun in the morning, which direction is behind you?',
          kn: 'ಬೆಳಿಗ್ಗೆ ಉದಯಿಸುವ ಸೂರ್ಯನಿಗೆ ಮುಖ ಮಾಡಿದರೆ ನಿಮ್ಮ ಹಿಂದೆ ಯಾವ ದಿಕ್ಕು ಇರುತ್ತದೆ?',
          hi: 'सुबह उगते सूरज की ओर मुँह करने पर आपके पीछे कौन सी दिशा होती है?',
          ur: 'صبح طلوع ہوتے سورج کی طرف منہ کریں تو آپ کے پیچھے کون سی سمت ہوگی؟',
        },
        options: {
          en: ['North', 'South', 'East', 'West'],
          kn: ['ಉತ್ತರ', 'ದಕ್ಷಿಣ', 'ಪೂರ್ವ', 'ಪಶ್ಚಿಮ'],
          hi: ['उत्तर', 'दक्षिण', 'पूर्व', 'पश्चिम'],
          ur: ['شمال', 'جنوب', 'مشرق', 'مغرب'],
        },
        correctIndex: 3,
        explanation: {
          en: 'The sun rises in the East, so West is directly behind you.',
          kn: 'ಸೂರ್ಯ ಪೂರ್ವದಲ್ಲಿ ಉದಯಿಸುವುದರಿಂದ ಪಶ್ಚಿಮ ನಿಮ್ಮ ಹಿಂದೆ ಇರುತ್ತದೆ.',
          hi: 'सूर्य पूर्व में उगता है, इसलिए पश्चिम आपके पीछे होता है।',
          ur: 'سورج مشرق سے نکلتا ہے اس لیے مغرب آپ کے پیچھے ہے۔',
        },
      },
      {
        id: 'q5-2',
        prompt: {
          en: 'Choose the VERB in: "Lata reads a storybook."',
          kn: '"Lata reads a storybook." ಎಂಬಲ್ಲಿ ಕ್ರಿಯಾಪದ ಯಾವುದು?',
          hi: '"Lata reads a storybook." में क्रिया (verb) क्या है?',
          ur: '"Lata reads a storybook." میں فعل کیا ہے؟',
        },
        options: {
          en: ['Lata', 'reads', 'a', 'storybook'],
          kn: ['Lata', 'reads', 'a', 'storybook'],
          hi: ['Lata', 'reads', 'a', 'storybook'],
          ur: ['Lata', 'reads', 'a', 'storybook'],
        },
        correctIndex: 1,
        explanation: {
          en: '"Reads" tells us the action Lata performs.',
          kn: '"reads" ಎಂಬುದು ಲತಾ ಮಾಡುವ ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.',
          hi: '"reads" वह काम है जो लता कर रही है।',
          ur: '"reads" وہ کام ہے جو لتا کر رہی ہے۔',
        },
      },
    ],
  },
  {
    id: 'quiz-c6-solar-ratio',
    classLevel: 6,
    subject: 'science',
    title: {
      en: 'Class 6 Solar System & Percentages Quiz',
      kn: '6ನೇ ತರಗತಿ ಸೌರಮಂಡಲ ಮತ್ತು ಶೇಕಡಾವಾರು ರಸಪ್ರಶ್ನೆ',
      hi: 'कक्षा 6 सौर मंडल और प्रतिशत क्विज़',
      ur: 'جماعت 6 نظامِ شمسی اور فیصد کوئز',
    },
    questions: [
      {
        id: 'q6-1',
        prompt: {
          en: 'How long does Earth take to spin once on its axis?',
          kn: 'ಭೂಮಿ ತನ್ನ ಅಕ್ಷದ ಮೇಲೆ ಒಂದು ಸುತ್ತು ತಿರುಗಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?',
          hi: 'पृथ्वी अपनी धुरी पर एक चक्कर कितने समय में पूरा करती है?',
          ur: 'زمین اپنے محور پر ایک چکر کتنے وقت میں پورا کرتی ہے؟',
        },
        options: {
          en: ['12 hours', '24 hours', '30 days', '365 days'],
          kn: ['12 ಗಂಟೆ', '24 ಗಂಟೆ', '30 ದಿನ', '365 ದಿನ'],
          hi: ['12 घंटे', '24 घंटे', '30 दिन', '365 दिन'],
          ur: ['12 گھنٹے', '24 گھنٹے', '30 دن', '365 دن'],
        },
        correctIndex: 1,
        explanation: {
          en: 'One full rotation takes 24 hours, giving us day and night.',
          kn: 'ಒಂದು ಪೂರ್ಣ ಭ್ರಮಣಕ್ಕೆ 24 ಗಂಟೆಗಳು ಬೇಕಾಗುತ್ತವೆ.',
          hi: 'एक घूर्णन में 24 घंटे लगते हैं जिससे दिन-रात बनते हैं।',
          ur: 'ایک گردش میں 24 گھنٹے لگتے ہیں جس سے دن اور رات بنتے ہیں۔',
        },
      },
      {
        id: 'q6-2',
        prompt: {
          en: 'If 15 out of 20 students scored full marks, what percentage is that?',
          kn: '20 ರಲ್ಲಿ 15 ವಿದ್ಯಾರ್ಥಿಗಳು ಪೂರ್ಣ ಅಂಕ ಪಡೆದರೆ ಶೇಕಡಾವಾರು ಎಷ್ಟು?',
          hi: 'यदि 20 में से 15 छात्रों को पूरे अंक मिले, तो यह कितने प्रतिशत है?',
          ur: 'اگر 20 میں سے 15 طلبہ نے پورے نمبر لیے تو یہ کتنے فیصد ہے؟',
        },
        options: {
          en: ['60%', '70%', '75%', '80%'],
          kn: ['60%', '70%', '75%', '80%'],
          hi: ['60%', '70%', '75%', '80%'],
          ur: ['60%', '70%', '75%', '80%'],
        },
        correctIndex: 2,
        explanation: {
          en: '15/20 = 3/4 = 75%.',
          kn: '15/20 = 3/4 = 75%.',
          hi: '15/20 = 3/4 = 75%।',
          ur: '15/20 = 3/4 = 75%۔',
        },
      },
    ],
  },
  {
    id: 'quiz-c7-algebra-nut',
    classLevel: 7,
    subject: 'math',
    title: {
      en: 'Class 7 Equations & Photosynthesis Quiz',
      kn: '7ನೇ ತರಗತಿ ಸಮೀಕರಣ ಮತ್ತು ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ',
      hi: 'कक्षा 7 समीकरण और प्रकाश संश्लेषण क्विज़',
      ur: 'جماعت 7 مساوات اور ضیائی تالیف کوئز',
    },
    questions: [
      {
        id: 'q7-1',
        prompt: {
          en: 'Solve for x: x + 9 = 21',
          kn: 'x ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ: x + 9 = 21',
          hi: 'x का मान निकालें: x + 9 = 21',
          ur: 'x کی قیمت معلوم کریں: x + 9 = 21',
        },
        options: {
          en: ['10', '11', '12', '13'],
          kn: ['10', '11', '12', '13'],
          hi: ['10', '11', '12', '13'],
          ur: ['10', '11', '12', '13'],
        },
        correctIndex: 2,
        explanation: {
          en: 'Subtract 9 from both sides: x = 21 − 9 = 12.',
          kn: 'ಎರಡೂ ಬದಿಯಿಂದ 9 ಕಳೆಯಿರಿ: x = 21 − 9 = 12.',
          hi: 'दोनों ओर से 9 घटाएँ: x = 21 − 9 = 12।',
          ur: 'دونوں طرف سے 9 گھٹائیں: x = 21 − 9 = 12۔',
        },
      },
      {
        id: 'q7-2',
        prompt: {
          en: 'Which gas do green plants release during photosynthesis?',
          kn: 'ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ವೇಳೆ ಸಸ್ಯಗಳು ಯಾವ ಅನಿಲವನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ?',
          hi: 'प्रकाश संश्लेषण में पौधे कौन सी गैस छोड़ते हैं?',
          ur: 'ضیائی تالیف کے دوران پودے کون سی گیس خارج کرتے ہیں؟',
        },
        options: {
          en: ['Oxygen', 'Smoke', 'Nitrogen', 'Carbon monoxide'],
          kn: ['ಆಮ್ಲಜನಕ (Oxygen)', 'ಹೊಗೆ', 'ನೈಟ್ರೋಜನ್', 'ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್'],
          hi: ['ऑक्सीजन', 'धुआँ', 'नाइट्रोजन', 'कार्बन मोनोऑक्साइड'],
          ur: ['آکسیجن', 'دھواں', 'نائٹروجن', 'کاربن مونو آکسائیڈ'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Plants absorb carbon dioxide and release oxygen needed for breathing.',
          kn: 'ಸಸ್ಯಗಳು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಹೀರಿ ಆಮ್ಲಜನಕ ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ.',
          hi: 'पौधे कार्बन डाइऑक्साइड लेकर ऑक्सीजन छोड़ते हैं।',
          ur: 'پودے کاربن ڈائی آکسائیڈ لے کر آکسیجن خارج کرتے ہیں۔',
        },
      },
    ],
  },
];
