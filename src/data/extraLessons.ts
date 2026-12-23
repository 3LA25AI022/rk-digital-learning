import { LessonItem } from '../types/learning';

export const EXTRA_LESSONS: LessonItem[] = [
  // Class 1 English & Regional
  {
    id: 'c1-english-abc',
    classLevel: 1,
    subject: 'english',
    title: {
      en: 'Hello English: Letters, Greetings & Colors',
      kn: 'ಹಲೋ ಇಂಗ್ಲಿಷ್: ಅಕ್ಷರಗಳು, ಶುಭಾಶಯ ಮತ್ತು ಬಣ್ಣಗಳು',
      hi: 'हैलो अंग्रेज़ी: अक्षर, अभिवादन और रंग',
      ur: 'ہیلو انگریزی: حروف، سلام اور رنگ',
    },
    summary: {
      en: 'Practice friendly greetings, A–Z sounds, and everyday colors found around the school.',
      kn: 'ಶಾಲೆಯಲ್ಲಿ ಬಳಸುವ ಶುಭಾಶಯಗಳು, A–Z ಶಬ್ದಗಳು ಮತ್ತು ಬಣ್ಣಗಳ ಹೆಸರುಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.',
      hi: 'स्कूल में रोज़ बोले जाने वाले अभिवादन, A–Z ध्वनियाँ और रंग सीखें।',
      ur: 'اسکول میں استعمال ہونے والے الفاظ، A–Z آوازیں اور رنگ سیکھیں۔',
    },
    durationMinutes: 10,
    objectives: {
      en: ['Say Good Morning and Thank You', 'Recognize vowels A, E, I, O, U', 'Name red, green, yellow, and blue objects'],
      kn: ['ಶುಭೋದಯ ಮತ್ತು ಧನ್ಯವಾದ ಹೇಳುವುದು', 'A, E, I, O, U ಸ್ವರಗಳನ್ನು ಗುರುತಿಸುವುದು', 'ಕೆಂಪು, ಹಸಿರು, ಹಳದಿ, ನೀಲಿ ಬಣ್ಣಗಳನ್ನು ಹೆಸರಿಸುವುದು'],
      hi: ['Good Morning और Thank You बोलना', 'A, E, I, O, U स्वर पहचानना', 'लाल, हरा, पीला और नीला रंग बताना'],
      ur: ['Good Morning اور Thank You بولنا', 'A, E, I, O, U حروفِ علت پہچاننا', 'سرخ، سبز، پیلے اور نیلے رنگ پہچاننا'],
    },
    sections: [
      {
        heading: { en: 'Everyday Magic Words', kn: 'ದೈನಂದಿನ ಮಧುರ ಪದಗಳು', hi: 'रोज़ के अच्छे शब्द', ur: 'روزمرہ کے اچھے الفاظ' },
        body: {
          en: 'When we enter class, we smile and say "Good morning, Teacher!" When a friend shares a pencil, we say "Thank you!"',
          kn: 'ತರಗತಿಗೆ ಬಂದಾಗ "Good morning!" ಎಂದು ಹೇಳಿ. ಸ್ನೇಹಿತರು ಪೆನ್ಸಿಲ್ ನೀಡಿದಾಗ "Thank you!" ಎನ್ನಿ.',
          hi: 'कक्षा में आते ही "Good morning!" कहें। मदद मिलने पर "Thank you!" बोलें।',
          ur: 'کلاس میں آتے ہی "Good morning!" کہیں اور مدد پر "Thank you!" کہیں۔',
        },
        example: {
          en: 'A for Apple (red) · G for Grass (green) · S for Sun (yellow)',
          kn: 'A - Apple (ಕೆಂಪು) · G - Grass (ಹಸಿರು) · S - Sun (ಹಳದಿ)',
          hi: 'A - Apple (लाल) · G - Grass (हरा) · S - Sun (पीला)',
          ur: 'A - Apple (سرخ) · G - Grass (سبز) · S - Sun (پیلا)',
        },
      },
    ],
    activityPrompt: {
      en: 'Point to one red, one green, and one yellow thing inside your classroom and say their color names aloud.',
      kn: 'ತರಗತಿಯಲ್ಲಿ ಕೆಂಪು, ಹಸಿರು ಮತ್ತು ಹಳದಿ ವಸ್ತುಗಳನ್ನು ತೋರಿಸಿ ಅವುಗಳ ಬಣ್ಣ ಹೇಳಿ.',
      hi: 'कक्षा में लाल, हरी और पीली एक-एक चीज़ दिखाकर उसका नाम अंग्रेज़ी में बोलें।',
      ur: 'کلاس میں سرخ، سبز اور پیلی چیز دکھا کر ان کا نام انگریزی میں بولیں۔',
    },
  },
  {
    id: 'c1-regional-rhymes',
    classLevel: 1,
    subject: 'regional',
    title: {
      en: 'Mother-Tongue Sounds & First Words',
      kn: 'ಕನ್ನಡ ಅಕ್ಷರಮಾಲೆ: ಸ್ವರಗಳು ಮತ್ತು ಮೊದಲ ಪದಗಳು',
      hi: 'हिन्दी वर्णमाला: स्वर और पहले शब्द',
      ur: 'اردو حروفِ تہجی: آوازیں اور پہلے الفاظ',
    },
    summary: {
      en: 'Read and trace joyful vowel sounds paired with familiar village pictures.',
      kn: 'ಚಿತ್ರಗಳೊಂದಿಗೆ ಕನ್ನಡ ಸ್ವರಗಳನ್ನು ಓದುವುದು ಮತ್ತು ಬರೆಯುವ ಅಭ್ಯಾಸ.',
      hi: 'परिचित चित्रों के साथ स्वर पहचानना और लिखने का अभ्यास।',
      ur: 'آسان تصویروں کے ساتھ اردو حروف پڑھنا اور لکھنا۔',
    },
    durationMinutes: 12,
    objectives: {
      en: ['Pronounce vowel sounds clearly', 'Match each starting sound to a picture', 'Trace large letters cleanly'],
      kn: ['ಸ್ವರಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಉಚ್ಚರಿಸುವುದು', 'ಅಕ್ಷರವನ್ನು ಚಿತ್ರಕ್ಕೆ ಹೊಂದಿಸುವುದು', 'ದೊಡ್ಡ ಅಕ್ಷರಗಳನ್ನು ಅಂದವಾಗಿ ಬರೆಯುವುದು'],
      hi: ['स्वरों का साफ उच्चारण करना', 'अक्षर को चित्र से मिलाना', 'बड़े अक्षर साफ लिखना'],
      ur: ['حروف کو درست تلفظ سے پڑھنا', 'حرف کو تصویر سے ملانا', 'حروف صاف لکھنا'],
    },
    sections: [
      {
        heading: { en: 'Listen, Repeat & Trace', kn: 'ಕೇಳಿ, ಹೇಳಿ ಮತ್ತು ಬರೆಯಿರಿ', hi: 'सुनो, बोलो और लिखो', ur: 'سنو، دہراؤ اور لکھو' },
        body: {
          en: 'Speak each sound slowly while tracing the letter shape in the air with one finger before writing on your slate.',
          kn: 'ಸ್ಲೇಟ್ ಮೇಲೆ ಬರೆಯುವ ಮೊದಲು ಬೆರಳಿನಿಂದ ಗಾಳಿಯಲ್ಲಿ ಅಕ್ಷರ ಬರೆದು ಉಚ್ಚರಿಸಿ.',
          hi: 'स्लेट पर लिखने से पहले हवा में उँगली से अक्षर बनाकर उसका उच्चारण करें।',
          ur: 'تختی پر لکھنے سے پہلے ہوا میں انگلی سے حرف بنا کر آواز دہرائیں۔',
        },
        example: {
          en: 'ಕ - ಕಮಲ · अ - अनार · ا - انار · A - Ant',
          kn: 'ಅ - ಅರಮನೆ · ಆ - ಆನೆ · ಇ - ಇಲಿ',
          hi: 'अ - अनार · आ - आम · इ - इमली',
          ur: 'ا - انار · ب - بکری · پ - پتہ',
        },
      },
    ],
    activityPrompt: {
      en: 'Write your first name neatly in your mother tongue and decorate the border with small flower dots.',
      kn: 'ನಿಮ್ಮ ಹೆಸರನ್ನು ಕನ್ನಡದಲ್ಲಿ ಅಂದವಾಗಿ ಬರೆದು ಸುತ್ತಲೂ ಹೂವಿನ ಅಲಂಕಾರ ಮಾಡಿ.',
      hi: 'अपना नाम हिन्दी में साफ लिखकर चारों ओर फूलों से सजाएँ।',
      ur: 'اپنا نام اردو میں خوش خط لکھ کر کناروں پر ڈیزائن بنائیں۔',
    },
  },
  // Class 2 Science & English
  {
    id: 'c2-science-weather',
    classLevel: 2,
    subject: 'science',
    title: {
      en: 'Seasons & Weather Around Us',
      kn: 'ನಮ್ಮ ಸುತ್ತಮುತ್ತಲಿನ ಋತುಗಳು ಮತ್ತು ಹವಾಮಾನ',
      hi: 'हमारे आसपास के मौसम और ऋतुएँ',
      ur: 'ہمارے ارد گرد موسم',
    },
    summary: {
      en: 'Compare sunny summer days, monsoon rains, and cool winter mornings.',
      kn: 'ಬೇಸಿಗೆ, ಮಳೆಗಾಲ ಮತ್ತು ಚಳಿಗಾಲದ ವ್ಯತ್ಯಾಸಗಳನ್ನು ಸುಲಭವಾಗಿ ತಿಳಿಯಿರಿ.',
      hi: 'गर्मी, बारिश और सर्दी के दिनों की पहचान और सही कपड़ों को जानें।',
      ur: 'گرمی، برسات اور سردی کے موسم اور مناسب لباس کے بارے میں جانیں۔',
    },
    durationMinutes: 12,
    objectives: {
      en: ['Name summer, rainy, and winter seasons', 'Match umbrellas, sweaters, and cotton clothes to weather'],
      kn: ['ಬೇಸಿಗೆ, ಮಳೆ, ಚಳಿಗಾಲ ಹೆಸರಿಸುವುದು', 'ಹವಾಮಾನಕ್ಕೆ ತಕ್ಕ ಬಟ್ಟೆಗಳನ್ನು ಗುರುತಿಸುವುದು'],
      hi: ['गर्मी, वर्षा और सर्दी ऋतु पहचानना', 'मौसम के अनुसार कपड़े चुनना'],
      ur: ['گرمی، برسات اور سردی کی پہچان', 'موسم کے مطابق لباس چننا'],
    },
    sections: [
      {
        heading: { en: 'What Should We Wear?', kn: 'ನಾವು ಯಾವ ಬಟ್ಟೆ ಧರಿಸಬೇಕು?', hi: 'हम कैसे कपड़े पहनें?', ur: 'ہم کون سے کپڑے پہنیں؟' },
        body: {
          en: 'Light cotton keeps us cool in summer. Raincoats and umbrellas protect us during monsoon. Warm woollen sweaters keep us cozy in winter.',
          kn: 'ಬೇಸಿಗೆಯಲ್ಲಿ ಹತ್ತಿ ಬಟ್ಟೆ, ಮಳೆಗಾಲದಲ್ಲಿ ಛತ್ರಿ, ಚಳಿಗಾಲದಲ್ಲಿ ಉಣ್ಣೆ ಬಟ್ಟೆ ಬಳಸುತ್ತೇವೆ.',
          hi: 'गर्मी में सूती कपड़े, बारिश में छाता और सर्दी में ऊनी स्वेटर पहनते हैं।',
          ur: 'گرمی میں سوتی کپڑے، بارش میں چھتری اور سردی میں گرم کپڑے پہنتے ہیں۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Look outside the window today and draw whether it is sunny, cloudy, windy, or rainy.',
      kn: 'ಇಂದು ಹೊರಗೆ ನೋಡಿ ಬಿಸಿಲು, ಮೋಡ, ಗಾಳಿ ಅಥವಾ ಮಳೆಯ ಚಿತ್ರ ಬಿಡಿಸಿ.',
      hi: 'आज बाहर का मौसम देखकर धूप, बादल या बारिश का चित्र बनाएँ।',
      ur: 'آج باہر کا موسم دیکھ کر دھوپ، بادل یا بارش کی تصویر بنائیں۔',
    },
  },
  {
    id: 'c2-english-family',
    classLevel: 2,
    subject: 'english',
    title: {
      en: 'My Family & Naming Words',
      kn: 'ನನ್ನ ಕುಟುಂಬ ಮತ್ತು ನಾಮಪದಗಳು',
      hi: 'मेरा परिवार और नाम वाले शब्द',
      ur: 'میرا خاندان اور نام والے الفاظ',
    },
    summary: {
      en: 'Build short sentences introducing parents, grandparents, siblings, and friends.',
      kn: 'ಪೋಷಕರು, ಅಜ್ಜ-ಅಜ್ಜಿ ಮತ್ತು ಸ್ನೇಹಿತರ ಬಗ್ಗೆ ಸರಳ ಇಂಗ್ಲಿಷ್ ವಾಕ್ಯಗಳನ್ನು ರಚಿಸಿ.',
      hi: 'माता-पिता, दादा-दादी और दोस्तों का अंग्रेज़ी में आसान परिचय दें।',
      ur: 'والدین، دادا دادی اور دوستوں کا انگریزی میں آسان تعارف کروائیں۔',
    },
    durationMinutes: 11,
    objectives: {
      en: ['Use "This is my..." sentences', 'Spell mother, father, sister, brother'],
      kn: ['"This is my..." ವಾಕ್ಯ ಬಳಸುವುದು', 'ಕುಟುಂಬದ ಸದಸ್ಯರ ಇಂಗ್ಲಿಷ್ ಪದಗಳನ್ನು ಬರೆಯುವುದು'],
      hi: ['"This is my..." वाक्य बनाना', 'परिवार के सदस्यों के नाम लिखना'],
      ur: ['"This is my..." جملے بنانا', 'خاندان کے افراد کے نام لکھنا'],
    },
    sections: [
      {
        heading: { en: 'Introducing Loved Ones', kn: 'ಪ್ರೀತಿಪಾತ್ರರ ಪರಿಚಯ', hi: 'अपनों का परिचय', ur: 'اپنوں کا تعارف' },
        body: {
          en: 'Use "This is my mother. She reads stories with me. This is my brother. We play together."',
          kn: '"This is my mother." ಮತ್ತು "We play together." ಎಂದು ಅಭ್ಯಾಸ ಮಾಡಿ.',
          hi: '"This is my mother." और "We play together." बोलकर अभ्यास करें।',
          ur: '"This is my mother." اور "We play together." کی مشق کریں۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Share 3 English sentences with a partner about who lives in your home.',
      kn: 'ನಿಮ್ಮ ಮನೆಯಲ್ಲಿರುವವರ ಬಗ್ಗೆ ಸ್ನೇಹಿತರಿಗೆ 3 ಇಂಗ್ಲಿಷ್ ವಾಕ್ಯ ಹೇಳಿ.',
      hi: 'अपने मित्र को घर के सदस्यों के बारे में 3 अंग्रेज़ी वाक्य सुनाएँ।',
      ur: 'اپنے ساتھی کو گھر والوں کے بارے میں 3 انگریزی جملے سنائیں۔',
    },
  },
  // Class 3 English, Regional & Social
  {
    id: 'c3-social-village',
    classLevel: 3,
    subject: 'social',
    title: {
      en: 'Helpers & Services in Our Village',
      kn: 'ನಮ್ಮ ಊರಿನ ಸಹಾಯಕರು ಮತ್ತು ಸೇವೆಗಳು',
      hi: 'हमारे गाँव के सहायक और सेवाएँ',
      ur: 'ہمارے گاؤں کے مددگار اور خدمات',
    },
    summary: {
      en: 'Learn how farmers, teachers, nurses, potters, and postmen keep every village thriving.',
      kn: 'ರೈತ, ಶಿಕ್ಷಕ, ದಾದಿ, ಕುಂಬಾರ ಮತ್ತು ಅಂಚೆಯಣ್ಣ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತಾರೆ ಎಂದು ತಿಳಿಯಿರಿ.',
      hi: 'किसान, शिक्षक, नर्स, कुम्हार और डाकिया कैसे गाँव की सेवा करते हैं, जानें।',
      ur: 'کسان، استاد، نرس، کمہار اور ڈاکیہ گاؤں کی کیا خدمت کرتے ہیں، جانیں۔',
    },
    durationMinutes: 14,
    objectives: {
      en: ['Match community helpers with their tools', 'Appreciate every kind of honest work'],
      kn: ['ಸಮಾಜ ಸಹಾಯಕರನ್ನು ಅವರ ಸಾಧನಗಳಿಗೆ ಹೊಂದಿಸುವುದು', 'ಪ್ರತಿಯೊಂದು ಕೆಲಸವನ್ನೂ ಗೌರವಿಸುವುದು'],
      hi: ['सहायकों को उनके औज़ारों से मिलाना', 'हर मेहनत के काम का सम्मान करना'],
      ur: ['مددگاروں کو ان کے اوزاروں سے ملانا', 'ہر محنت کے کام کا احترام کرنا'],
    },
    sections: [
      {
        heading: { en: 'Working Together', kn: 'ಒಟ್ಟಾಗಿ ಕೆಲಸ ಮಾಡುವುದು', hi: 'मिलकर काम करना', ur: 'مل کر کام کرنا' },
        body: {
          en: 'Our village school, health center, water tank, and post office are public places shared by all families. Caring for them keeps our village clean and strong.',
          kn: 'ಶಾಲೆ, ಆಸ್ಪತ್ರೆ, ನೀರಿನ ಟ್ಯಾಂಕ್ ಮತ್ತು ಅಂಚೆ ಕಚೇರಿ ನಮ್ಮೆಲ್ಲರ ಸಾರ್ವಜನಿಕ ಆಸ್ತಿ.',
          hi: 'स्कूल, स्वास्थ्य केंद्र, पानी की टंकी और डाकघर सभी गाँव वालों के हैं।',
          ur: 'اسکول، کلینک، پانی کی ٹنکی اور ڈاک خانہ سب گاؤں والوں کی مشترکہ جگہیں ہیں۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Write a thank-you note to one helper in your village (teacher, gardener, driver, or health worker).',
      kn: 'ನಿಮ್ಮ ಊರಿನ ಒಬ್ಬ ಸಹಾಯಕರಿಗೆ ಧನ್ಯವಾದ ಪತ್ರ ಬರೆಯಿರಿ.',
      hi: 'अपने गाँव के किसी एक सहायक को धन्यवाद पत्र लिखें।',
      ur: 'اپنے گاؤں کے کسی ایک مددگار کے لیے شکریہ کا خط لکھیں۔',
    },
  },
  {
    id: 'c3-english-story',
    classLevel: 3,
    subject: 'english',
    title: {
      en: 'The Clever Sparrow & Reading Clues',
      kn: 'ಚಾಣಾಕ್ಷ ಗುಬ್ಬಚ್ಚಿ ಮತ್ತು ಓದುವ ಕಲೆ',
      hi: 'चतुर गौरैया और कहानी समझना',
      ur: 'ہوشیار چڑیا اور کہانی پڑھنا',
    },
    summary: {
      en: 'Read a short village fable and answer who, what, where, and why questions.',
      kn: 'ಸಣ್ಣ ಕಥೆಯನ್ನು ಓದಿ ಯಾರು, ಏನು, ಎಲ್ಲಿ ಮತ್ತು ಏಕೆ ಎಂಬ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ.',
      hi: 'छोटी कहानी पढ़कर कौन, क्या, कहाँ और क्यों के उत्तर दें।',
      ur: 'چھوٹی کہانی پڑھ کر کون، کیا، کہاں اور کیوں کے جوابات دیں۔',
    },
    durationMinutes: 14,
    objectives: {
      en: ['Identify main characters and setting', 'Find the moral of a short story'],
      kn: ['ಕಥೆಯ ಪಾತ್ರಗಳನ್ನು ಗುರುತಿಸುವುದು', 'ಕಥೆಯ ನೀತಿ ಹೇಳುವುದು'],
      hi: ['कहानी के पात्र पहचानना', 'कहानी की सीख बताना'],
      ur: ['کہانی کے کردار پہچاننا', 'کہانی کا سبق بتانا'],
    },
    sections: [
      {
        heading: { en: 'Small Steps Work', kn: 'ಸಣ್ಣ ಪ್ರಯತ್ನಕ್ಕೂ ದೊಡ್ಡ ಫಲ', hi: 'छोटे कदम भी बड़े काम करते हैं', ur: 'چھوٹے قدم بڑی کامیابی' },
        body: {
          en: 'On a hot afternoon, a thirsty sparrow dropped tiny pebbles into a clay pot one by one until cool water rose to the top. Patience and steady effort solved a big problem!',
          kn: 'ಬಾಯಾರಿದ ಗುಬ್ಬಚ್ಚಿ ಒಂದೊಂದೇ ಕಲ್ಲುಗಳನ್ನು ಮಡಿಕೆಗೆ ಹಾಕಿ ನೀರು ಕುಡಿಯಿತು. ತಾಳ್ಮೆಯಿಂದ ಸಮಸ್ಯೆ ಬಗೆಹರಿಯಿತು.',
          hi: 'प्यासी गौरैया ने एक-एक कंकड़ मटके में डाला और पानी ऊपर आ गया। धैर्य से काम बन गया।',
          ur: 'پیاسی چڑیا نے ایک ایک کنکر گھڑے میں ڈالا اور پانی اوپر آ گیا۔ صبر اور کوشش سے مسئلہ حل ہوا۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Retell the story in your own mother tongue to your classmates.',
      kn: 'ಈ ಕಥೆಯನ್ನು ನಿಮ್ಮ ಮಾತೃಭಾಷೆಯಲ್ಲಿ ಸ್ನೇಹಿತರಿಗೆ ಹೇಳಿ.',
      hi: 'इस कहानी को अपनी मातृभाषा में कक्षा को सुनाएँ।',
      ur: 'اس کہانی کو اپنی مادری زبان میں ساتھیوں کو سنائیں۔',
    },
  },
  // Class 4 English & Social
  {
    id: 'c4-english-stories',
    classLevel: 4,
    subject: 'english',
    title: {
      en: 'Describing Words (Adjectives) & Stories',
      kn: 'ವಿಶೇಷಣಗಳು ಮತ್ತು ಕಥಾ ಬರವಣಿಗೆ',
      hi: 'विशेषण शब्द और सरल कहानी',
      ur: 'صفت اور کہانی نویسی',
    },
    summary: {
      en: 'Make your sentences colorful with words like tall, bright, kind, fresh, and speedy.',
      kn: 'ನಿಮ್ಮ ವಾಕ್ಯಗಳನ್ನು ಸುಂದರಗೊಳಿಸಲು ವಿಶೇಷಣ ಪದಗಳನ್ನು ಬಳಸುವುದನ್ನು ಕಲಿಯಿರಿ.',
      hi: 'ऊँचा, चमकदार, दयालु और ताज़ा जैसे शब्दों से अपने वाक्य सुंदर बनाएँ।',
      ur: 'اونچا، روشن، مہربان اور تازہ جیسے الفاظ سے اپنے جملے خوبصورت بنائیں۔',
    },
    durationMinutes: 15,
    objectives: {
      en: ['Spot adjectives before nouns', 'Write 3 descriptive sentences about your school'],
      kn: ['ನಾಮಪದದ ಮುಂದಿನ ವಿಶೇಷಣ ಗುರುತಿಸುವುದು', 'ಶಾಲೆಯ ಬಗ್ಗೆ 3 ವಾಕ್ಯ ಬರೆಯುವುದು'],
      hi: ['संज्ञा से पहले विशेषण पहचानना', 'स्कूल पर 3 सुंदर वाक्य लिखना'],
      ur: ['اسم سے پہلے صفت پہچاننا', 'اسکول پر 3 اچھے جملے لکھنا'],
    },
    sections: [
      {
        heading: { en: 'Paint Pictures with Words', kn: 'ಪದಗಳಿಂದ ಚಿತ್ರ ಬಿಡಿಸಿ', hi: 'शब्दों से चित्र बनाएँ', ur: 'الفاظ سے تصویر بنائیں' },
        body: {
          en: 'Compare "I saw a mango." with "I saw a sweet, yellow mango on a tall green tree." Describing words help listeners imagine clearly.',
          kn: '"ಸಿಹಿ, ಹಳದಿ ಮಾವಿನ ಹಣ್ಣು" ಎಂಬ ಪದಗಳು ಕೇಳುವವರಿಗೆ ಸ್ಪಷ್ಟ ಚಿತ್ರಣ ನೀಡುತ್ತವೆ.',
          hi: '"ऊँचे हरे पेड़ पर मीठा पीला आम" सुनने में कितना अच्छा लगता है!',
          ur: '"اونچے سبز درخت پر میٹھا پیلا آم" کتنا واضح لگتا ہے!',
        },
      },
    ],
    activityPrompt: {
      en: 'Pick any object in your bag and write 3 describing words for it.',
      kn: 'ನಿಮ್ಮ ಬ್ಯಾಗ್‌ನಲ್ಲಿರುವ ಒಂದು ವಸ್ತುವಿಗೆ 3 ವಿಶೇಷಣ ಪದಗಳನ್ನು ಬರೆಯಿರಿ.',
      hi: 'अपने बस्ते की किसी एक चीज़ के लिए 3 विशेषण शब्द लिखें।',
      ur: 'اپنے بستے کی کسی چیز کے لیے 3 صفتیں لکھیں۔',
    },
  },
  {
    id: 'c4-social-panchayat',
    classLevel: 4,
    subject: 'social',
    title: {
      en: 'Gram Panchayat & Local Self-Government',
      kn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಮತ್ತು ಸ್ಥಳೀಯ ಆಡಳಿತ',
      hi: 'ग्राम पंचायत और स्थानीय शासन',
      ur: 'گرام پنچایت اور مقامی حکومت',
    },
    summary: {
      en: 'Understand how villages maintain roads, streetlights, drinking water, and schools.',
      kn: 'ರಸ್ತೆ, ಬೀದಿ ದೀಪ, ಕುಡಿಯುವ ನೀರು ಮತ್ತು ಶಾಲೆಗಳನ್ನು ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಹೇಗೆ ನಿರ್ವಹಿಸುತ್ತದೆ.',
      hi: 'गाँव की सड़कें, पानी, रोशनी और स्कूल की देखभाल पंचायत कैसे करती है, जानें।',
      ur: 'گاؤں کی سڑکیں، پانی، روشنیاں اور اسکول کی دیکھ بھال پنچایت کیسے کرتی ہے۔',
    },
    durationMinutes: 16,
    objectives: {
      en: ['List 4 village civic services', 'Explain how citizens help keep villages clean'],
      kn: ['4 ಗ್ರಾಮೀಣ ಸೇವೆಗಳನ್ನು ಹೆಸರಿಸುವುದು', 'ಗ್ರಾಮವನ್ನು ಸ್ವಚ್ಛವಾಗಿಡುವಲ್ಲಿ ನಮ್ಮ ಪಾತ್ರ'],
      hi: ['गाँव की 4 सुविधाएँ बताना', 'स्वच्छता में नागरिकों की भागीदारी'],
      ur: ['گاؤں کی 4 شہری سہولیات لکھنا', 'صفائی میں شہریوں کی ذمہ داری'],
    },
    sections: [
      {
        heading: { en: 'Democracy Starts in Our Village', kn: 'ಪ್ರಜಾಪ್ರಭುತ್ವ ನಮ್ಮ ಊರಿನಿಂದಲೇ', hi: 'लोकतंत्र की शुरुआत गाँव से', ur: 'جمہوریت کا آغاز گاؤں سے' },
        body: {
          en: 'Every village elects ward members and a leader (Sarpanch/Adhyaksha) to listen to families and improve clean water, roads, drains, and school facilities.',
          kn: 'ಗ್ರಾಮದ ಜನರು ಪ್ರತಿನಿಧಿಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಊರಿನ ಅಭಿವೃದ್ಧಿಗೆ ಒಟ್ಟಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ.',
          hi: 'गाँव के लोग मिलकर सदस्य और सरपंच चुनते हैं जो बुनियादी सुविधाओं पर काम करते हैं।',
          ur: 'گاؤں کے لوگ نمائندے اور سرپنچ منتخب کرتے ہیں جو بنیادی سہولیات بہتر بناتے ہیں۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Ask your elders one improvement the village panchayat completed in the last year.',
      kn: 'ಕಳೆದ ವರ್ಷ ನಿಮ್ಮ ಪಂಚಾಯಿತಿ ಮಾಡಿದ ಒಂದು ಅಭಿವೃದ್ಧಿ ಕೆಲಸವನ್ನು ಹಿರಿಯರಿಂದ ತಿಳಿದು ಬರೆಯಿರಿ.',
      hi: 'बड़ों से पूछकर लिखें कि पिछले साल पंचायत ने कौन सा अच्छा काम कराया।',
      ur: 'بڑوں سے پوچھ کر لکھیں کہ پچھلے سال پنچایت نے کون سا کام کروایا۔',
    },
  },
  // Class 5 Math & Science
  {
    id: 'c5-math-area',
    classLevel: 5,
    subject: 'math',
    title: {
      en: 'Perimeter & Area of Fields and Gardens',
      kn: 'ಹೊಲ ಮತ್ತು ತೋಟಗಳ ಸುತ್ತಳತೆ ಹಾಗೂ ವಿಸ್ತೀರ್ಣ',
      hi: 'खेत और बगीचे का परिमाप और क्षेत्रफल',
      ur: 'کھیت اور باغ کا احاطہ اور رقبہ',
    },
    summary: {
      en: 'Measure fencing length (perimeter) and floor/plot space (area) for squares and rectangles.',
      kn: 'ಬೇಲಿ ಉದ್ದ (ಸುತ್ತಳತೆ) ಮತ್ತು ಜಾಗದ ಪ್ರಮಾಣ (ವಿಸ್ತೀರ್ಣ) ಲೆಕ್ಕಿಸುವುದು.',
      hi: 'वर्ग और आयत की बाड़ (परिमाप) और जगह (क्षेत्रफल) निकालना सीखें।',
      ur: 'مربع اور مستطیل کا احاطہ اور رقبہ معلوم کرنا سیکھیں۔',
    },
    durationMinutes: 17,
    objectives: {
      en: ['Use Perimeter = 2 × (L + B)', 'Use Area = L × B in square meters'],
      kn: ['ಸುತ್ತಳತೆ = 2 × (ಉದ್ದ + ಅಗಲ)', 'ವಿಸ್ತೀರ್ಣ = ಉದ್ದ × ಅಗಲ'],
      hi: ['परिमाप = 2 × (लंबाई + चौड़ाई)', 'क्षेत्रफल = लंबाई × चौड़ाई'],
      ur: ['احاطہ = 2 × (لمبائی + چوڑائی)', 'رقبہ = لمبائی × چوڑائی'],
    },
    sections: [
      {
        heading: { en: 'Fence vs Grass', kn: 'ಬೇಲಿ ಮತ್ತು ಹುಲ್ಲು', hi: 'बाड़ बनाम ज़मीन', ur: 'باڑ بمقابلہ زمین' },
        body: {
          en: 'Perimeter walks all the way around the boundary. Area covers the flat space inside the boundary.',
          kn: 'ಸುತ್ತಳತೆ ಎಂದರೆ ಅಂಚಿನ ಉದ್ದ. ವಿಸ್ತೀರ್ಣ ಎಂದರೆ ಒಳಗಿನ ಒಟ್ಟು ಜಾಗ.',
          hi: 'परिमाप चारों ओर की लंबाई है, और क्षेत्रफल अंदर की पूरी जगह है।',
          ur: 'احاطہ چاروں کناروں کی لمبائی ہے اور رقبہ اندر کی پوری جگہ۔',
        },
        example: {
          en: 'Garden 10m × 6m → Perimeter = 32m, Area = 60 sq m',
          kn: 'ತೋಟ 10m × 6m → ಸುತ್ತಳತೆ = 32m, ವಿಸ್ತೀರ್ಣ = 60 ಚ.ಮೀ',
          hi: 'बगीचा 10m × 6m → परिमाप = 32m, क्षेत्रफल = 60 वर्ग मी',
          ur: 'باغ 10m × 6m → احاطہ = 32m، رقبہ = 60 مربع میٹر',
        },
      },
    ],
    activityPrompt: {
      en: 'Measure the length and width of your classroom desk using hand spans and estimate its perimeter.',
      kn: 'ಗೇಣಿನ ಅಳತೆಯಿಂದ ನಿಮ್ಮ ಡೆಸ್ಕ್‌ನ ಉದ್ದ-ಅಗಲ ಅಳೆದು ಸುತ್ತಳತೆ ಕಂಡುಹಿಡಿಯಿರಿ.',
      hi: 'हाथ की बित्ता नाप से अपनी मेज़ की लंबाई-चौड़ाई नापकर परिमाप निकालें।',
      ur: 'اپنی میز کی لمبائی اور چوڑائی ناپ کر احاطہ معلوم کریں۔',
    },
  },
  // Class 6 Social & English
  {
    id: 'c6-social-constitution',
    classLevel: 6,
    subject: 'social',
    title: {
      en: 'Diversity, Equality & Our Constitution',
      kn: 'ವೈವಿಧ್ಯತೆ, ಸಮಾನತೆ ಮತ್ತು ನಮ್ಮ ಸಂವಿಧಾನ',
      hi: 'विविधता, समानता और हमारा संविधान',
      ur: 'تنوع، مساوات اور ہمارا آئین',
    },
    summary: {
      en: 'Explore how India’s Constitution guarantees equal education, dignity, and freedom to every child.',
      kn: 'ಪ್ರತಿಯೊಂದು ಮಗುವಿಗೂ ಸಮಾನ ಶಿಕ್ಷಣ ಮತ್ತು ಗೌರವ ನೀಡುವ ಭಾರತೀಯ ಸಂವಿಧಾನದ ಮಹತ್ವ.',
      hi: 'हमारा संविधान हर बच्चे को समान शिक्षा, सम्मान और अवसर कैसे देता है, जानें।',
      ur: 'ہمارا آئین ہر بچے کو مساوی تعلیم اور عزت کا حق کیسے دیتا ہے۔',
    },
    durationMinutes: 18,
    objectives: {
      en: ['Understand equality regardless of gender or village', 'Know Right to Education for ages 6–14'],
      kn: ['ಲಿಂಗ ಮತ್ತು ಪ್ರದೇಶ ಭೇದವಿಲ್ಲದೆ ಸಮಾನತೆ', '6–14 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಶಿಕ್ಷಣ ಹಕ್ಕು'],
      hi: ['सबको समान अधिकार का महत्व', '6–14 वर्ष के लिए शिक्षा का अधिकार'],
      ur: ['سب کے لیے مساوی حقوق کی اہمیت', '6–14 سال کے بچوں کے لیے حقِ تعلیم'],
    },
    sections: [
      {
        heading: { en: 'Unity in Diversity', kn: 'ವೈವಿಧ್ಯತೆಯಲ್ಲಿ ಏಕತೆ', hi: 'विविधता में एकता', ur: 'کثرت میں وحدت' },
        body: {
          en: 'Across India we speak Kannada, Hindi, Urdu, Tamil, Telugu, Marathi, Bengali, and hundreds more languages — yet our Constitution treats every citizen equally.',
          kn: 'ಭಾರತದಲ್ಲಿ ನೂರಾರು ಭಾಷೆ-ಸಂಸ್ಕೃತಿಗಳಿದ್ದರೂ ಸಂವಿಧಾನ ಎಲ್ಲರನ್ನೂ ಸಮಾನವಾಗಿ ಕಾಣುತ್ತದೆ.',
          hi: 'भारत में अनेक भाषाएँ और त्योहार हैं, फिर भी संविधान सभी नागरिकों को समान मानता है।',
          ur: 'بھارت میں مختلف زبانیں اور ثقافتیں ہیں مگر آئین سب شہریوں کو برابر سمجھتا ہے۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Greet your classmates in Kannada, Hindi, Urdu, and English during morning assembly.',
      kn: 'ಬೆಳಗಿನ ಪ್ರಾರ್ಥನೆಯಲ್ಲಿ ಕನ್ನಡ, ಹಿಂದಿ, ಉರ್ದು ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಶುಭೋದಯ ಹೇಳಿ.',
      hi: 'प्रार्थना सभा में चारों भाषाओं में अभिवादन सीखकर बोलें।',
      ur: 'صبح کی اسمبلی میں چاروں زبانوں میں سلام کا تبادلہ کریں۔',
    },
  },
  // Class 7 Regional & Social
  {
    id: 'c7-social-energy',
    classLevel: 7,
    subject: 'social',
    title: {
      en: 'Clean Water, Solar Energy & Green Villages',
      kn: 'ಶುದ್ಧ ನೀರು, ಸೌರಶಕ್ತಿ ಮತ್ತು ಹಸಿರು ಗ್ರಾಮಗಳು',
      hi: 'स्वच्छ जल, सौर ऊर्जा और हरित गाँव',
      ur: 'صاف پانی، شمسی توانائی اور سرسبز گاؤں',
    },
    summary: {
      en: 'Learn how rural India uses solar pumps, biogas, rainwater tanks, and tree planting for the future.',
      kn: 'ಸೌರಶಕ್ತಿ ಪಂಪ್, ಮಳೆನೀರು ಕೊಯ್ಲು ಮತ್ತು ಗಿಡ ನೆಡುವಿಕೆಯಿಂದ ಗ್ರಾಮಗಳ ಸುಸ್ಥಿರ ಅಭಿವೃದ್ಧಿ.',
      hi: 'ग्रामीण भारत में सोलर पंप, वर्षा जल संचयन और वृक्षारोपण का महत्व जानें।',
      ur: 'دیہی بھارت میں سولر پمپ، بارش کے پانی کی بچت اور شجرکاری کی اہمیت۔',
    },
    durationMinutes: 17,
    objectives: {
      en: ['Compare renewable vs non-renewable energy', 'Plan a green habit for your school'],
      kn: ['ನವೀಕರಿಸಬಹುದಾದ ಮತ್ತು ನವೀಕರಿಸಲಾಗದ ಶಕ್ತಿ ಹೋಲಿಕೆ', 'ಶಾಲೆಯಲ್ಲಿ ಹಸಿರು ಅಭ್ಯಾಸ'],
      hi: ['नवीकरणीय और अनवीकरणीय ऊर्जा में अंतर', 'स्कूल के लिए हरित उपाय'],
      ur: ['قابلِ تجدید اور غیر قابلِ تجدید توانائی کا فرق', 'اسکول کے لیے سرسبز منصوبہ'],
    },
    sections: [
      {
        heading: { en: 'Sunlight Powers Our Future', kn: 'ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಭವಿಷ್ಯ', hi: 'धूप से भविष्य की ऊर्जा', ur: 'دھوپ سے روشن مستقبل' },
        body: {
          en: 'Unlike coal and diesel, sunlight and wind never run out and keep village air clean. Rooftop solar panels can power classroom fans, lights, and digital tablets.',
          kn: 'ಕಲ್ಲಿದ್ದಲು, ಡೀಸೆಲ್‌ಗಿಂತ ಭಿನ್ನವಾಗಿ ಸೌರಶಕ್ತಿ ಮುಗಿಯುವುದಿಲ್ಲ ಮತ್ತು ಗಾಳಿಯನ್ನು ಶುದ್ಧವಾಗಿಡುತ್ತದೆ.',
          hi: 'कोयला और डीज़ल के मुकाबले सौर और पवन ऊर्जा कभी खत्म नहीं होती और हवा साफ रखती है।',
          ur: 'کوئلے اور ڈیزل کے برعکس شمسی اور ہوا کی توانائی کبھی ختم نہیں ہوتی اور ماحول صاف رکھتی ہے۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Sketch how your school roof could collect rainwater into a garden tank and hold solar panels.',
      kn: 'ನಿಮ್ಮ ಶಾಲೆಯ ಛಾವಣಿಯಿಂದ ಮಳೆನೀರು ಸಂಗ್ರಹ ಮತ್ತು ಸೌರಫಲಕದ ಚಿತ್ರ ಬಿಡಿಸಿ.',
      hi: 'अपनी स्कूल की छत पर वर्षा जल टैंक और सोलर पैनल का छोटा नक्शा बनाएँ।',
      ur: 'اپنے اسکول کی چھت پر بارش کے پانی کے ٹینک اور سولر پینل کا خاکہ بنائیں۔',
    },
  },
];
