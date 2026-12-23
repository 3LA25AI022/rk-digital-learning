import { LessonItem } from '../types/learning';

export const LESSONS: LessonItem[] = [
  // Class 1
  {
    id: 'c1-math-counting',
    classLevel: 1,
    subject: 'math',
    title: {
      en: 'Counting 1 to 20 with Village Fruits',
      kn: 'ಹಳ್ಳಿಯ ಹಣ್ಣುಗಳೊಂದಿಗೆ 1 ರಿಂದ 20 ಎಣಿಕೆ',
      hi: 'गाँव के फलों के साथ 1 से 20 की गिनती',
      ur: 'گاؤں کے پھلوں کے ساتھ 1 سے 20 تک گنتی',
    },
    summary: {
      en: 'Learn to count mangoes, bananas, and pebbles up to 20 and match numbers to groups.',
      kn: 'ಮಾವಿನ ಹಣ್ಣುಗಳು, ಬಾಳೆಹಣ್ಣುಗಳು ಮತ್ತು ಕಲ್ಲುಗಳನ್ನು 20 ರವರೆಗೆ ಎಣಿಸಲು ಕಲಿಯಿರಿ.',
      hi: 'आम, केले और कंकड़ गिनकर 20 तक संख्याओं की पहचान करना सीखें।',
      ur: 'آم، کیلے اور کنکر گن کر 20 تک اعداد پہچاننا سیکھیں۔',
    },
    durationMinutes: 12,
    objectives: {
      en: ['Count objects one by one from 1 to 20', 'Compare more and fewer in a group', 'Write digits clearly on a slate'],
      kn: ['1 ರಿಂದ 20 ರವರೆಗೆ ವಸ್ತುಗಳನ್ನು ಎಣಿಸುವುದು', 'ಹೆಚ್ಚು ಮತ್ತು ಕಡಿಮೆ ಗುಂಪುಗಳನ್ನು ಹೋಲಿಸುವುದು', 'ಸ್ಲೇಟ್ ಮೇಲೆ ಅಂಕಿಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಬರೆಯುವುದು'],
      hi: ['1 से 20 तक वस्तुओं को एक-एक करके गिनना', 'ज्यादा और कम समूह की तुलना करना', 'स्लेट पर अंक साफ-साफ लिखना'],
      ur: ['1 سے 20 تک اشیاء کو ایک ایک کر کے گننا', 'زیادہ اور کم کا فرق پہچاننا', 'تختی پر ہندسے صاف لکھنا'],
    },
    sections: [
      {
        heading: {
          en: 'Groups of Ten',
          kn: 'ಹತ್ತರ ಗುಂಪುಗಳು',
          hi: 'दस का समूह',
          ur: 'دس کا گروپ',
        },
        body: {
          en: 'When we tie 10 small sticks into one bundle, counting becomes super fast! One bundle of 10 and 3 loose sticks make 13.',
          kn: '10 ಸಣ್ಣ ಕಡ್ಡಿಗಳನ್ನು ಒಂದು ಕಟ್ಟಾಗಿ ಕಟ್ಟಿದರೆ ಎಣಿಕೆ ಸುಲಭವಾಗುತ್ತದೆ! 10 ರ ಒಂದು ಕಟ್ಟು ಮತ್ತು 3 ಬಿಡಿ ಕಡ್ಡಿಗಳು ಸೇರಿ 13 ಆಗುತ್ತವೆ.',
          hi: 'जब हम 10 छोटी तीलियों का एक बंडल बाँधते हैं, तो गिनती बहुत आसान हो जाती है! 10 का 1 बंडल और 3 खुली तीलियाँ मिलकर 13 बनाती हैं।',
          ur: 'جب ہم 10 چھوٹی تیلیوں کا ایک بنڈل باندھتے ہیں تو گنتی آسان ہو جاتی ہے! 10 کا ایک بنڈل اور 3 کھلی تیلیاں مل کر 13 بنتی ہیں۔',
        },
        example: {
          en: '10 mangoes + 5 mangoes = 15 mangoes',
          kn: '10 ಮಾವು + 5 ಮಾವು = 15 ಮಾವು',
          hi: '10 आम + 5 आम = 15 आम',
          ur: '10 آم + 5 آم = 15 آم',
        },
      },
    ],
    activityPrompt: {
      en: 'Collect 15 leaves or clean pebbles outside the classroom and arrange them into 1 group of 10 and 5 single pieces.',
      kn: 'ತರಗತಿಯ ಹೊರಗೆ 15 ಎಲೆಗಳು ಅಥವಾ ಕಲ್ಲುಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ, 10 ರ ಒಂದು ಗುಂಪು ಮತ್ತು 5 ಬಿಡಿಗಳಾಗಿ ಜೋಡಿಸಿ.',
      hi: 'कक्षा के बाहर 15 पत्ते या कंकड़ इकट्ठा करें और उन्हें 10 के एक समूह व 5 अलग-अलग में रखें।',
      ur: 'کلاس کے باہر 15 پتے یا کنکر جمع کریں اور انہیں 10 کا ایک گروپ اور 5 الگ الگ رکھیں۔',
    },
  },
  {
    id: 'c1-evs-mybody',
    classLevel: 1,
    subject: 'science',
    title: {
      en: 'My Body and Healthy Habits',
      kn: 'ನನ್ನ ದೇಹ ಮತ್ತು ಆರೋಗ್ಯಕರ ಅಭ್ಯಾಸಗಳು',
      hi: 'मेरा शरीर और अच्छी आदतें',
      ur: 'میرا جسم اور اچھی عادتیں',
    },
    summary: {
      en: 'Explore our five sense organs and daily habits that keep us strong and happy.',
      kn: 'ನಮ್ಮ ಐದು ಜ್ಞಾನೇಂದ್ರಿಯಗಳು ಮತ್ತು ಆರೋಗ್ಯವಾಗಿರುವ ದೈನಂದಿನ ಅಭ್ಯಾಸಗಳನ್ನು ತಿಳಿಯಿರಿ.',
      hi: 'हमारी पाँच ज्ञानेंद्रियाँ और हमें स्वस्थ रखने वाली अच्छी आदतें जानें।',
      ur: 'ہمارے پانچ حواس اور صحت مند رہنے کی روزمرہ عادتیں سیکھیں۔',
    },
    durationMinutes: 10,
    objectives: {
      en: ['Name eyes, ears, nose, tongue, and skin', 'Remember to wash hands before eating', 'Drink clean water every day'],
      kn: ['ಕಣ್ಣು, ಕಿವಿ, ಮೂಗು, ನಾಲಿಗೆ ಮತ್ತು ಚರ್ಮವನ್ನು ಹೆಸರಿಸುವುದು', 'ಊಟಕ್ಕೆ ಮೊದಲು ಕೈ ತೊಳೆಯುವುದು', 'ಪ್ರತಿ ದಿನ ಶುದ್ಧ ನೀರು ಕುಡಿಯುವುದು'],
      hi: ['आँख, कान, नाक, जीभ और त्वचा को पहचानना', 'खाने से पहले हाथ धोना', 'रोज़ साफ पानी पीना'],
      ur: ['آنکھ، کان، ناک، زبان اور جلد کی پہچان', 'کھانے سے پہلے ہاتھ دھونا', 'روزانہ صاف پانی پینا'],
    },
    sections: [
      {
        heading: {
          en: 'Five Wonderful Helpers',
          kn: 'ಐದು ಅದ್ಭುತ ಸಹಾಯಕರು',
          hi: 'पाँच अद्भुत सहायक',
          ur: 'پانچ حیرت انگیز مددگار',
        },
        body: {
          en: 'Eyes help us see the blackboard and green trees. Ears help us hear our teacher. Our nose smells flowers and fresh rain. Our tongue tastes sweet mangoes, and our skin feels warm sun or cool breeze.',
          kn: 'ಕಣ್ಣುಗಳು ಕಪ್ಪುಹಲಗೆ ಮತ್ತು ಮರಗಳನ್ನು ನೋಡಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ. ಕಿವಿಗಳು ಶಿಕ್ಷಕರ ಧ್ವನಿ ಕೇಳಿಸುತ್ತವೆ. ಮೂಗು ಹೂಗಳ ಸುವಾಸನೆ ಗ್ರಹಿಸುತ್ತದೆ.',
          hi: 'आँखें देखने, कान सुनने, नाक सूँघने, जीभ स्वाद लेने और त्वचा छूकर महसूस करने में मदद करती है।',
          ur: 'آنکھیں دیکھنے، کان سننے، ناک سونگھنے، زبان ذائقہ چکھنے اور جلد محسوس کرنے میں مدد کرتی ہے۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Practice washing hands with soap for 20 seconds while singing a counting rhyme from 1 to 20.',
      kn: '1 ರಿಂದ 20 ಎಣಿಸುತ್ತಾ 20 ಸೆಕೆಂಡುಗಳ ಕಾಲ ಸಾಬೂನಿನಿಂದ ಕೈ ತೊಳೆಯುವ ಅಭ್ಯಾಸ ಮಾಡಿ.',
      hi: '1 से 20 तक गिनती गाते हुए 20 सेकंड तक साबुन से हाथ धोने का अभ्यास करें।',
      ur: '1 سے 20 تک گنتی گاتے ہوئے 20 سیکنڈ صابن سے ہاتھ دھونے کی مشق کریں۔',
    },
  },
  // Class 2
  {
    id: 'c2-math-addsub',
    classLevel: 2,
    subject: 'math',
    title: {
      en: 'Two-Digit Addition & Subtraction',
      kn: 'ಎರಡು ಅಂಕಿಗಳ ಕೂಡಿಸುವಿಕೆ ಮತ್ತು ಕಳೆಯುವಿಕೆ',
      hi: 'दो अंकों का जोड़ और घटाव',
      ur: 'دو ہندسوں کی جمع اور تفریق',
    },
    summary: {
      en: 'Use tens and ones place value to solve simple village market word problems.',
      kn: 'ಹತ್ತು ಮತ್ತು ಬಿಡಿ ಸ್ಥಾನಬೆಲೆಯನ್ನು ಬಳಸಿ ಸಂತೆಯ ಲೆಕ್ಕಗಳನ್ನು ಬಿಡಿಸಿ.',
      hi: 'दहाई और इकाई के स्थान से बाज़ार के आसान सवाल हल करें।',
      ur: 'دہائی اور اکائی کی مدد سے بازار کے آسان حساب حل کریں۔',
    },
    durationMinutes: 15,
    objectives: {
      en: ['Add ones first, then tens', 'Subtract using take-away stories', 'Check answers by counting back'],
      kn: ['ಮೊದಲು ಬಿಡಿ, ನಂತರ ಹತ್ತು ಕೂಡಿಸುವುದು', 'ಕಥೆಗಳ ಮೂಲಕ ಕಳೆಯುವುದು', 'ಹಿಮ್ಮುಖ ಎಣಿಕೆಯಿಂದ ಉತ್ತರ ಪರೀಕ್ಷಿಸುವುದು'],
      hi: ['पहले इकाई और फिर दहाई जोड़ना', 'कहानी के सवालों से घटाव सीखना', 'उलटी गिनती से उत्तर जाँचना'],
      ur: ['پہلے اکائی اور پھر دہائی جمع کرنا', 'کہانیوں سے تفریق سیکھنا', 'الٹی گنتی سے جواب چیک کرنا'],
    },
    sections: [
      {
        heading: {
          en: 'Market Basket Example',
          kn: 'ಸಂತೆಯ ಬುಟ್ಟಿ ಉದಾಹರಣೆ',
          hi: 'बाज़ार की टोकरी का उदाहरण',
          ur: 'بازار کی ٹوکری کی مثال',
        },
        body: {
          en: 'Asha has 24 tamarind seeds and Ravi gives her 13 more. Add ones: 4 + 3 = 7. Add tens: 20 + 10 = 30. Together they have 37 seeds.',
          kn: 'ಆಶಾಳ ಬಳಿ 24 ಹುಣಸೆ ಬೀಜಗಳಿವೆ, ರವಿ 13 ಬೀಜಗಳನ್ನು ನೀಡುತ್ತಾನೆ. ಬಿಡಿ: 4 + 3 = 7. ಹತ್ತು: 20 + 10 = 30. ಒಟ್ಟು = 37 ಬೀಜಗಳು.',
          hi: 'आशा के पास 24 बीज हैं और रवि 13 और देता है। इकाई: 4 + 3 = 7। दहाई: 20 + 10 = 30। कुल = 37 बीज।',
          ur: 'آشا کے پاس 24 بیج ہیں اور روی 13 مزید دیتا ہے۔ اکائی: 4 + 3 = 7۔ دہائی: 20 + 10 = 30۔ کل = 37 بیج۔',
        },
        example: {
          en: '46 − 12 = 34 (6−2=4, 40−10=30)',
          kn: '46 − 12 = 34 (6−2=4, 40−10=30)',
          hi: '46 − 12 = 34 (6−2=4, 40−10=30)',
          ur: '46 − 12 = 34 (6−2=4, 40−10=30)',
        },
      },
    ],
    activityPrompt: {
      en: 'Write 3 addition sums using the number of boys and girls sitting in two classrooms.',
      kn: 'ಎರಡು ತರಗತಿಗಳಲ್ಲಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳ ಸಂಖ್ಯೆ ಬಳಸಿ 3 ಕೂಡಿಸುವ ಲೆಕ್ಕ ಬರೆಯಿರಿ.',
      hi: 'दो कक्षाओं के बच्चों की संख्या लेकर 3 जोड़ के सवाल बनाइए।',
      ur: 'دو جماعتوں کے طلبہ کی تعداد سے جمع کے 3 سوال بنائیں۔',
    },
  },
  {
    id: 'c2-lang-animals',
    classLevel: 2,
    subject: 'regional',
    title: {
      en: 'Animals Around Our Village',
      kn: 'ನಮ್ಮ ಊರಿನ ಸುತ್ತಮುತ್ತಲಿನ ಪ್ರಾಣಿಗಳು',
      hi: 'हमारे गाँव के आसपास के जानवर',
      ur: 'ہمارے گاؤں کے ارد گرد جانور',
    },
    summary: {
      en: 'Learn domestic and wild animal names, their sounds, and how they help farmers.',
      kn: 'ಸಾಕು ಮತ್ತು ಕಾಡು ಪ್ರಾಣಿಗಳ ಹೆಸರುಗಳು ಹಾಗೂ ಅವು ರೈತರಿಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ ಎಂದು ತಿಳಿಯಿರಿ.',
      hi: 'पालतू और जंगली जानवरों के नाम और किसानों की मदद करने में उनकी भूमिका जानें।',
      ur: 'پالتو اور جنگلی جانوروں کے نام اور کسانوں کے لیے ان کی مدد جانیں۔',
    },
    durationMinutes: 12,
    objectives: {
      en: ['Identify 5 domestic animals', 'Tell what food cows, goats, and hens eat', 'Show kindness to animals'],
      kn: ['5 ಸಾಕು ಪ್ರಾಣಿಗಳನ್ನು ಗುರುತಿಸುವುದು', 'ಹಸು, ಮೇಕೆ, ಕೋಳಿಗಳ ಆಹಾರ ತಿಳಿಯುವುದು', 'ಪ್ರಾಣಿಗಳ ಮೇಲೆ ದಯೆ ತೋರುವುದು'],
      hi: ['5 पालतू जानवर पहचानना', 'गाय, बकरी और मुर्गी का भोजन जानना', 'जानवरों के प्रति दया रखना'],
      ur: ['5 پالتو جانوروں کی پہچان', 'گائے، بکری اور مرغی کی غذا جاننا', 'جانوروں سے رحم دلی کرنا'],
    },
    sections: [
      {
        heading: {
          en: 'Farm Friends',
          kn: 'ಹೊಲದ ಮಿತ್ರರು',
          hi: 'खेत के साथी',
          ur: 'کھیت کے ساتھی',
        },
        body: {
          en: 'Cows and buffaloes give us milk. Oxen help plough fields. Hens give eggs. Dogs guard homes carefully. We must always give clean water and shade to village animals.',
          kn: 'ಹಸು ಮತ್ತು ಎಮ್ಮೆಗಳು ನಮಗೆ ಹಾಲು ನೀಡುತ್ತವೆ. ಎತ್ತುಗಳು ಉಳುಮೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ. ಪ್ರಾಣಿಗಳಿಗೆ ಶುದ್ಧ ನೀರು ಮತ್ತು ನೆರಳು ನೀಡಬೇಕು.',
          hi: 'गाय-भैंस हमें दूध देती हैं। बैल खेत जोतने में मदद करते हैं। हमें जानवरों को साफ पानी और छाया देनी चाहिए।',
          ur: 'گائے اور بھینس ہمیں دودھ دیتی ہیں۔ بیل کھیت جوتنے میں مدد کرتے ہیں۔ ہمیں جانوروں کو صاف پانی اور سایہ دینا چاہیے۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Draw your favorite village animal and write one sentence describing how it helps people.',
      kn: 'ನಿಮಗಿಷ್ಟವಾದ ಪ್ರಾಣಿಯ ಚಿತ್ರ ಬಿಡಿಸಿ ಅದರ ಬಗ್ಗೆ ಒಂದು ವಾಕ್ಯ ಬರೆಯಿರಿ.',
      hi: 'अपने पसंदीदा पालतू जानवर का चित्र बनाएँ और एक वाक्य लिखें।',
      ur: 'اپنے پسندیدہ جانور کی تصویر بنائیں اور ایک جملہ لکھیں۔',
    },
  },
  // Class 3
  {
    id: 'c3-science-plants',
    classLevel: 3,
    subject: 'science',
    title: {
      en: 'Parts of a Plant & How They Grow',
      kn: 'ಸಸ್ಯದ ಭಾಗಗಳು ಮತ್ತು ಅವುಗಳ ಬೆಳವಣಿಗೆ',
      hi: 'पौधे के भाग और उनका विकास',
      ur: 'پودے کے حصے اور ان کی نشوونما',
    },
    summary: {
      en: 'Discover what roots, stems, leaves, flowers, and fruits do for every green plant.',
      kn: 'ಬೇರು, ಕಾಂಡ, ಎಲೆ, ಹೂವು ಮತ್ತು ಹಣ್ಣುಗಳ ಕೆಲಸಗಳನ್ನು ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.',
      hi: 'जड़, तना, पत्ती, फूल और फल के काम सरल उदाहरणों से समझें।',
      ur: 'جڑ، تنا، پتا، پھول اور پھل کے کام آسان مثالوں سے سمجھیں۔',
    },
    durationMinutes: 15,
    objectives: {
      en: ['Label the 5 main parts of a plant', 'Explain why sunlight and water matter', 'Observe a bean seed sprouting'],
      kn: ['ಸಸ್ಯದ 5 ಮುಖ್ಯ ಭಾಗಗಳನ್ನು ಗುರುತಿಸುವುದು', 'ಸೂರ್ಯನ ಬೆಳಕು ಮತ್ತು ನೀರಿನ ಮಹತ್ವ', 'ಬೀಜ ಮೊಳಕೆಯೊಡೆಯುವುದನ್ನು ಗಮನಿಸುವುದು'],
      hi: ['पौधे के 5 मुख्य भाग पहचानना', 'धूप और पानी का महत्व समझना', 'बीज को अंकुरित होते देखना'],
      ur: ['پودے کے 5 اہم حصے پہچاننا', 'دھوپ اور پانی کی اہمیت جاننا', 'بیج اگنے کا مشاہدہ کرنا'],
    },
    sections: [
      {
        heading: {
          en: 'From Soil to Leaf',
          kn: 'ಮಣ್ಣಿನಿಂದ ಎಲೆಯವರೆಗೆ',
          hi: 'मिट्टी से पत्ती तक',
          ur: 'مٹی سے پتے تک',
        },
        body: {
          en: 'Roots hold the plant firmly in soil and drink water. The stem carries water upward like a straw. Green leaves act like tiny kitchens, making food using sunlight, air, and water.',
          kn: 'ಬೇರುಗಳು ಸಸ್ಯವನ್ನು ಮಣ್ಣಿನಲ್ಲಿ ಹಿಡಿದು ನೀರು ಹೀರುತ್ತವೆ. ಕಾಂಡ ನೀರನ್ನು ಮೇಲಕ್ಕೆ ಸಾಗಿಸುತ್ತದೆ. ಹಸಿರು ಎಲೆಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ.',
          hi: 'जड़ें पौधे को मिट्टी में पकड़कर पानी सोखती हैं। तना पानी ऊपर पहुँचाता है। हरी पत्तियाँ धूप, हवा और पानी से भोजन बनाती हैं।',
          ur: 'جڑیں پودے کو مٹی میں تھام کر پانی جذب کرتی ہیں۔ تنا پانی اوپر پہنچاتا ہے۔ سبز پتے دھوپ، ہوا اور پانی سے خوراک بناتے ہیں۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Place a few moong seeds on damp cotton near a classroom window and measure the sprout each morning for 5 days.',
      kn: 'ಒದ್ದೆ ಹತ್ತಿಯ ಮೇಲೆ ಹೆಸರು ಕಾಳುಗಳನ್ನು ಇಟ್ಟು 5 ದಿನಗಳ ಕಾಲ ಮೊಳಕೆಯ ಉದ್ದ ಅಳೆಯಿರಿ.',
      hi: 'गीली रुई पर मूँग के बीज रखें और 5 दिन तक अंकुर की लंबाई नापें।',
      ur: 'گیلی روئی پر مونگ کے بیج رکھیں اور 5 دن تک اس کی بڑھوتری ناپیں۔',
    },
  },
  {
    id: 'c3-math-mult',
    classLevel: 3,
    subject: 'math',
    title: {
      en: 'Multiplication as Equal Groups',
      kn: 'ಸಮಾನ ಗುಂಪುಗಳ ಮೂಲಕ ಗುಣಾಕಾರ',
      hi: 'बराबर समूहों से गुणा सीखना',
      ur: 'برابر گروپوں کے ذریعے ضرب',
    },
    summary: {
      en: 'Turn repeated addition into multiplication tables from 2 to 10.',
      kn: 'ಮತ್ತೆ ಮತ್ತೆ ಕೂಡಿಸುವುದನ್ನು 2 ರಿಂದ 10 ರ ಮಗ್ಗಿಗಳಾಗಿ ಸುಲಭವಾಗಿ ಬದಲಿಸಿ.',
      hi: 'बार-बार जोड़ को 2 से 10 तक के पहाड़ों में बदलकर समझें।',
      ur: 'بار بار جمع کرنے کو 2 سے 10 تک کے پہاڑوں میں تبدیل کریں۔',
    },
    durationMinutes: 16,
    objectives: {
      en: ['Read 4 × 3 as 4 groups of 3', 'Use arrays of dots or benches', 'Solve quick shopping totals'],
      kn: ['4 × 3 ಎಂದರೆ 3 ರ 4 ಗುಂಪುಗಳು ಎಂದು ತಿಳಿಯುವುದು', 'ಸಾಲುಗಳ ಮೂಲಕ ಗುಣಾಕಾರ ಮಾಡುವುದು', 'ಅಂಗಡಿಯ ಒಟ್ಟು ಬೆಲೆ ಲೆಕ್ಕಿಸುವುದು'],
      hi: ['4 × 3 को 3 के 4 समूह समझना', 'बिंदुओं की पंक्ति से गुणा करना', 'दुकान के आसान बिल जोड़ना'],
      ur: ['4 × 3 کو 3 کے 4 گروپ سمجھنا', 'قطاروں کی مدد سے ضرب کرنا', 'دکان کا سادہ حساب لگانا'],
    },
    sections: [
      {
        heading: {
          en: 'Rows Make Counting Easy',
          kn: 'ಸಾಲುಗಳಿಂದ ಸುಲಭ ಎಣಿಕೆ',
          hi: 'पंक्तियों से आसान गिनती',
          ur: 'قطاروں سے آسان گنتی',
        },
        body: {
          en: 'If there are 5 desks and 3 students sit on each desk, we can add 3 + 3 + 3 + 3 + 3 = 15, or simply multiply 5 × 3 = 15.',
          kn: '5 ಬೆಂಚುಗಳಿದ್ದು ಪ್ರತಿ ಬೆಂಚಿನಲ್ಲಿ 3 ವಿದ್ಯಾರ್ಥಿಗಳು ಕುಳಿತರೆ 5 × 3 = 15 ವಿದ್ಯಾರ್ಥಿಗಳು.',
          hi: 'यदि 5 बेंच हैं और हर बेंच पर 3 बच्चे बैठते हैं, तो 5 × 3 = 15 बच्चे।',
          ur: 'اگر 5 بینچ ہیں اور ہر بینچ پر 3 بچے بیٹھیں تو 5 × 3 = 15 بچے۔',
        },
        example: {
          en: '6 × 4 = 24 flowers in 6 garlands',
          kn: '6 ಹಾರಗಳಲ್ಲಿ 6 × 4 = 24 ಹೂವುಗಳು',
          hi: '6 मालाओं में 6 × 4 = 24 फूल',
          ur: '6 ہاروں میں 6 × 4 = 24 پھول',
        },
      },
    ],
    activityPrompt: {
      en: 'Arrange 20 chalk pieces or bottle caps in two different equal-row rectangles.',
      kn: '20 ಬಾಟಲ್ ಮುಚ್ಚಳಗಳನ್ನು ಎರಡು ಬೇರೆ ಬೇರೆ ಸಮಾನ ಸಾಲುಗಳಲ್ಲಿ ಜೋಡಿಸಿ.',
      hi: '20 ढक्कन या कंकड़ों को दो अलग बराबर पंक्तियों में सजाएँ।',
      ur: '20 ڈھکنوں کو دو مختلف برابر قطاروں میں سجائیں۔',
    },
  },
  // Class 4
  {
    id: 'c4-math-fractions',
    classLevel: 4,
    subject: 'math',
    title: {
      en: 'Sharing Fairly with Fractions',
      kn: 'ಭಿನ್ನರಾಶಿಗಳ ಮೂಲಕ ಸಮಾನ ಹಂಚಿಕೆ',
      hi: 'भिन्न से बराबर बाँटना सीखें',
      ur: 'کسور کے ذریعے برابر تقسیم',
    },
    summary: {
      en: 'Understand half (1/2), quarter (1/4), and three-quarters (3/4) using chapatis and fruit slices.',
      kn: 'ರೊಟ್ಟಿ ಮತ್ತು ಹಣ್ಣಿನ ತುಂಡುಗಳ ಮೂಲಕ ಅರ್ಧ, ಕಾಲು ಮತ್ತು ಮುಕ್ಕಾಲು ಭಿನ್ನರಾಶಿ ತಿಳಿಯಿರಿ.',
      hi: 'रोटी और फल के टुकड़ों से आधा (1/2), चौथाई (1/4) और तीन-चौथाई (3/4) समझें।',
      ur: 'روٹی اور پھل کے ٹکڑوں سے آدھا، چوتھائی اور تین چوتھائی سمجھیں۔',
    },
    durationMinutes: 16,
    objectives: {
      en: ['Identify numerator and denominator', 'Compare 1/2 and 1/4 visually', 'Share one whole into equal parts'],
      kn: ['ಅಂಶ ಮತ್ತು ಛೇದ ಗುರುತಿಸುವುದು', '1/2 ಮತ್ತು 1/4 ಹೋಲಿಸುವುದು', 'ಒಂದು ಪೂರ್ಣ ವಸ್ತುವನ್ನು ಸಮಾನ ಭಾಗ ಮಾಡುವುದು'],
      hi: ['अंश और हर की पहचान', '1/2 और 1/4 की तुलना करना', 'एक पूरी वस्तु को बराबर हिस्सों में बाँटना'],
      ur: ['شمار کنندہ اور نسب نما کی پہچان', '1/2 اور 1/4 کا موازنہ', 'ایک مکمل چیز کو برابر حصوں میں بانٹنا'],
    },
    sections: [
      {
        heading: {
          en: 'Equal Parts Only!',
          kn: 'ಸಮಾನ ಭಾಗಗಳು ಮಾತ್ರ!',
          hi: 'केवल बराबर हिस्से!',
          ur: 'صرف برابر حصے!',
        },
        body: {
          en: 'The bottom number (denominator) tells how many equal slices we cut. The top number (numerator) tells how many slices we take.',
          kn: 'ಕೆಳಗಿನ ಸಂಖ್ಯೆ (ಛೇದ) ಒಟ್ಟು ಎಷ್ಟು ಸಮಾನ ಭಾಗಗಳು ಎಂದು ತಿಳಿಸುತ್ತದೆ. ಮೇಲಿನ ಸಂಖ್ಯೆ (ಅಂಶ) ನಾವು ಎಷ್ಟು ಭಾಗ ತೆಗೆದುಕೊಂಡೆವು ಎಂದು ತಿಳಿಸುತ್ತದೆ.',
          hi: 'नीचे की संख्या (हर) बताती है कि कितने बराबर हिस्से बने। ऊपर की संख्या (अंश) बताती है कि कितने हिस्से लिए गए।',
          ur: 'نیچے والا عدد (نسب نما) بتاتا ہے کہ کل کتنے برابر حصے ہیں۔ اوپر والا عدد (شمار کنندہ) بتاتا ہے کہ کتنے حصے لیے گئے۔',
        },
        example: {
          en: '1/2 = 2/4 = half of a chapati',
          kn: '1/2 = 2/4 = ಅರ್ಧ ರೊಟ್ಟಿ',
          hi: '1/2 = 2/4 = आधी रोटी',
          ur: '1/2 = 2/4 = آدھی روٹی',
        },
      },
    ],
    activityPrompt: {
      en: 'Fold a square sheet of paper into 4 equal boxes and shade 3/4 of it using a pencil.',
      kn: 'ಒಂದು ಚೌಕ ಕಾಗದವನ್ನು 4 ಸಮಾನ ಭಾಗವಾಗಿ ಮಡಿಸಿ 3/4 ಭಾಗಕ್ಕೆ ಬಣ್ಣ ಹಚ್ಚಿ.',
      hi: 'एक चौकोर कागज़ को 4 बराबर भागों में मोड़ें और 3/4 भाग रंगें।',
      ur: 'ایک مربع کاغذ کو 4 برابر حصوں میں تہہ کریں اور 3/4 حصے میں رنگ بھریں۔',
    },
  },
  {
    id: 'c4-science-water',
    classLevel: 4,
    subject: 'science',
    title: {
      en: 'The Water Cycle & Rainwater Harvesting',
      kn: 'ನೀರಿನ ಚಕ್ರ ಮತ್ತು ಮಳೆನೀರು ಕೊಯ್ಲು',
      hi: 'जल चक्र और वर्षा जल संरक्षण',
      ur: 'آبی چکر اور بارش کے پانی کا ذخیرہ',
    },
    summary: {
      en: 'Follow a drop of water from a village pond into clouds and back again as rain.',
      kn: 'ಕೆರೆಯ ನೀರು ಮೋಡವಾಗಿ ಮತ್ತೆ ಮಳೆಯಾಗಿ ಬೀಳುವ ನೀರಿನ ಚಕ್ರವನ್ನು ಕಲಿಯಿರಿ.',
      hi: 'तालाब का पानी बादल बनकर फिर वर्षा के रूप में कैसे लौटता है, जानें।',
      ur: 'تالاب کا پانی بادل بن کر دوبارہ بارش کی صورت میں کیسے برستا ہے؟',
    },
    durationMinutes: 18,
    objectives: {
      en: ['Define evaporation, condensation, and rainfall', 'Explain why ponds dry in summer', 'List ways to save water at school'],
      kn: ['ಆವೀಕರಣ, ಸಾಂದ್ರೀಕರಣ ಮತ್ತು ಮಳೆ ಅರ್ಥೈಸಿಕೊಳ್ಳುವುದು', 'ಬೇಸಿಗೆಯಲ್ಲಿ ಕೆರೆ ಏಕೆ ಒಣಗುತ್ತದೆ', 'ಶಾಲೆಯಲ್ಲಿ ನೀರು ಉಳಿಸುವ ವಿಧಾನಗಳು'],
      hi: ['वाष्पीकरण, संघनन और वर्षा को समझना', 'गर्मियों में तालाब क्यों सूखते हैं', 'स्कूल में पानी बचाने के उपाय'],
      ur: ['تبخیر، تکثیف اور بارش کی تعریف', 'گرمیوں میں تالاب کیوں سوکھتے ہیں', 'اسکول میں پانی بچانے کے طریقے'],
    },
    sections: [
      {
        heading: {
          en: 'Journey of a Raindrop',
          kn: 'ಮಳೆಹನಿಯ ಪಯಣ',
          hi: 'बारिश की बूँद की यात्रा',
          ur: 'بارش کے قطرے کا سفر',
        },
        body: {
          en: 'Sunlight warms lakes and rivers, turning water into invisible vapor (evaporation). High in the cool sky, vapor forms clouds (condensation). When clouds get heavy, water falls back as rain (precipitation).',
          kn: 'ಸೂರ್ಯನ ಶಾಖದಿಂದ ನೀರು ಆವಿಯಾಗಿ ಮೇಲೇರುತ್ತದೆ. ತಂಪಾದ ಆಕಾಶದಲ್ಲಿ ಮೋಡಗಳಾಗುತ್ತವೆ. ಮೋಡ ಭಾರವಾದಾಗ ಮಳೆಯಾಗಿ ಸುರಿಯುತ್ತದೆ.',
          hi: 'धूप से पानी भाप बनकर ऊपर उठता है (वाष्पीकरण)। ठंडे आसमान में भाप बादल बनती है (संघनन)। भारी होने पर वर्षा होती है।',
          ur: 'دھوپ سے پانی بخارات بن کر اوپر اٹھتا ہے (تبخیر)۔ ٹھنڈے آسمان میں بادل بنتے ہیں (تکثیف)۔ بھاری ہونے پر بارش ہوتی ہے۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Check if any school tap drips and make a small poster reminding friends to close taps tightly.',
      kn: 'ಶಾಲೆಯ ನಲ್ಲಿಗಳು ಸೋರುತ್ತಿವೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ, ನೀರು ಉಳಿಸುವ ಪೋಸ್ಟರ್ ಮಾಡಿ.',
      hi: 'जाँचें कि स्कूल का कोई नल टपक तो नहीं रहा और पानी बचाने का पोस्टर बनाएँ।',
      ur: 'دیکھیں کہ اسکول کا کوئی نل ٹپک تو نہیں رہا اور پانی بچانے کا پوسٹر بنائیں۔',
    },
  },
  // Class 5
  {
    id: 'c5-social-india',
    classLevel: 5,
    subject: 'social',
    title: {
      en: 'Our Country India: Rivers, Mountains & States',
      kn: 'ನಮ್ಮ ದೇಶ ಭಾರತ: ನದಿಗಳು, ಪರ್ವತಗಳು ಮತ್ತು ರಾಜ್ಯಗಳು',
      hi: 'हमारा देश भारत: नदियाँ, पर्वत और राज्य',
      ur: 'ہمارا ملک بھارت: دریا، پہاڑ اور ریاستیں',
    },
    summary: {
      en: 'Explore India’s major landforms from the Himalayas to the southern plateau and coastal plains.',
      kn: 'ಹಿಮಾಲಯದಿಂದ ದಕ್ಷಿಣದ ಪ್ರಸ್ಥಭೂಮಿಯವರೆಗಿನ ಭಾರತದ ಭೌಗೋಳಿಕ ವೈವಿಧ್ಯತೆಯನ್ನು ತಿಳಿಯಿರಿ.',
      hi: 'हिमालय से लेकर दक्षिण के पठार और तटीय मैदानों तक भारत की विविधता जानें।',
      ur: 'ہمالیہ سے لے کر جنوبی سطح مرتفع اور ساحلی میدانوں تک بھارت کا جغرافیہ جانیں۔',
    },
    durationMinutes: 18,
    objectives: {
      en: ['Locate the Himalayas, Ganga, and Kaveri on a map', 'Use compass directions (North, South, East, West)', 'Respect India’s diverse languages and festivals'],
      kn: ['ನಕ್ಷೆಯಲ್ಲಿ ಹಿಮಾಲಯ, ಗಂಗಾ ಮತ್ತು ಕಾವೇರಿ ಗುರುತಿಸುವುದು', 'ದಿಕ್ಕುಗಳನ್ನು ಬಳಸುವುದು', 'ಭಾರತದ ಭಾಷೆ ಮತ್ತು ಸಂಸ್ಕೃತಿ ಗೌರವಿಸುವುದು'],
      hi: ['मानचित्र पर हिमालय, गंगा और कावेरी पहचानना', 'दिशाओं (उत्तर, दक्षिण, पूर्व, पश्चिम) का उपयोग', 'भाषाओं और त्योहारों का सम्मान'],
      ur: ['نقشے پر ہمالیہ، گنگا اور کاویری پہچاننا', 'سمتوں کا درست استعمال', 'مختلف زبانوں اور تہواروں کا احترام'],
    },
    sections: [
      {
        heading: {
          en: 'Diverse Landscapes',
          kn: 'ವೈವಿಧ್ಯಮಯ ಭೂಪ್ರದೇಶಗಳು',
          hi: 'विविध भूभाग',
          ur: 'متنوع جغرافیہ',
        },
        body: {
          en: 'In the North stand the snow-covered Himalayas. Fertile northern plains grow wheat and rice. The Deccan Plateau lies in the south, surrounded by the Arabian Sea, Bay of Bengal, and Indian Ocean.',
          kn: 'ಉತ್ತರದಲ್ಲಿ ಹಿಮದಿಂದ ಆವೃತವಾದ ಹಿಮಾಲಯವಿದೆ. ದಕ್ಷಿಣದಲ್ಲಿ ಡೆಕ್ಕನ್ ಪ್ರಸ್ಥಭೂಮಿ ಹಾಗೂ ಮೂರು ಸಮುದ್ರಗಳಿವೆ.',
          hi: 'उत्तर में बर्फ से ढका हिमालय है। उपजाऊ मैदानों में गेहूँ-धान उगते हैं। दक्षिण में दक्कन का पठार और तीन समुद्र हैं।',
          ur: 'شمال میں برف پوش ہمالیہ ہے۔ زرخیز میدانوں میں گندم اور چاول اگتے ہیں۔ جنوب میں دکن کا سطح مرتفع اور تین سمندر ہیں۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Point toward sunrise to find East in your school playground, then identify North, South, and West.',
      kn: 'ಶಾಲೆಯ ಮೈದಾನದಲ್ಲಿ ಸೂರ್ಯೋದಯದ ಕಡೆಗೆ ನಿಂತು ಪೂರ್ವ, ಪಶ್ಚಿಮ, ಉತ್ತರ, ದಕ್ಷಿಣ ದಿಕ್ಕುಗಳನ್ನು ಗುರುತಿಸಿ.',
      hi: 'स्कूल के मैदान में सूर्योदय की दिशा देखकर चारों मुख्य दिशाएँ पहचानें।',
      ur: 'اسکول کے میدان میں سورج نکلنے کی سمت دیکھ کر چاروں سمتیں پہچانیں۔',
    },
  },
  {
    id: 'c5-english-grammar',
    classLevel: 5,
    subject: 'english',
    title: {
      en: 'Nouns, Verbs & Building Clear Sentences',
      kn: 'ನಾಮಪದಗಳು, ಕ್ರಿಯಾಪದಗಳು ಮತ್ತು ಸರಳ ವಾಕ್ಯ ರಚನೆ',
      hi: 'संज्ञा, क्रिया और स्पष्ट वाक्य बनाना',
      ur: 'اسم، فعل اور واضح جملے بنانا',
    },
    summary: {
      en: 'Identify naming words and action words to write bright, confident English sentences.',
      kn: 'ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸರಳ ಮತ್ತು ಸ್ಪಷ್ಟ ವಾಕ್ಯಗಳನ್ನು ಬರೆಯಲು ನಾಮಪದ ಮತ್ತು ಕ್ರಿಯಾಪದ ಕಲಿಯಿರಿ.',
      hi: 'आसानी से अंग्रेज़ी वाक्य लिखने के लिए संज्ञा (Noun) और क्रिया (Verb) सीखें।',
      ur: 'انگریزی میں واضح جملے بنانے کے لیے اسم اور فعل سیکھیں۔',
    },
    durationMinutes: 15,
    objectives: {
      en: ['Spot nouns (person, place, thing)', 'Spot verbs (action words)', 'Begin every sentence with a capital letter'],
      kn: ['ನಾಮಪದಗಳನ್ನು ಗುರುತಿಸುವುದು', 'ಕ್ರಿಯಾಪದಗಳನ್ನು ಗುರುತಿಸುವುದು', 'ವಾಕ್ಯದ ಮೊದಲ ಅಕ್ಷರ ದೊಡ್ಡದಾಗಿ ಬರೆಯುವುದು'],
      hi: ['संज्ञा शब्दों की पहचान', 'क्रिया शब्दों की पहचान', 'वाक्य बड़े अक्षर से शुरू करना'],
      ur: ['اسم کی پہچان', 'فعل کی پہچان', 'جملہ بڑے حرف سے شروع کرنا'],
    },
    sections: [
      {
        heading: {
          en: 'Who + Does What',
          kn: 'ಯಾರು + ಏನು ಮಾಡುತ್ತಾರೆ',
          hi: 'कौन + क्या करता है',
          ur: 'کون + کیا کرتا ہے',
        },
        body: {
          en: 'In "The farmer waters the garden", "farmer" and "garden" are nouns, while "waters" is the verb telling us the action.',
          kn: '"The farmer waters the garden" ಎಂಬ ವಾಕ್ಯದಲ್ಲಿ farmer ಮತ್ತು garden ನಾಮಪದಗಳು, waters ಕ್ರಿಯಾಪದ.',
          hi: '"The farmer waters the garden" में farmer और garden संज्ञा हैं, तथा waters क्रिया है।',
          ur: '"The farmer waters the garden" میں farmer اور garden اسم ہیں اور waters فعل ہے۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Write 5 short English sentences about your morning walk to school and underline every verb.',
      kn: 'ಶಾಲೆಗೆ ಬರುವ ದಾರಿಯ ಬಗ್ಗೆ 5 ಸರಳ ಇಂಗ್ಲಿಷ್ ವಾಕ್ಯಗಳನ್ನು ಬರೆದು ಕ್ರಿಯಾಪದದ ಕೆಳಗೆ ಗೆರೆ ಎಳೆಯಿರಿ.',
      hi: 'स्कूल आने के रास्ते पर 5 छोटे अंग्रेज़ी वाक्य लिखें और हर क्रिया को रेखांकित करें।',
      ur: 'اسکول آنے کے راستے کے بارے میں 5 آسان انگریزی جملے لکھیں اور فعل کے نیچے لکیر لگائیں۔',
    },
  },
  // Class 6
  {
    id: 'c6-science-solar',
    classLevel: 6,
    subject: 'science',
    title: {
      en: 'The Solar System: Earth, Moon & Planets',
      kn: 'ಸೌರಮಂಡಲ: ಭೂಮಿ, ಚಂದ್ರ ಮತ್ತು ಗ್ರಹಗಳು',
      hi: 'सौर मंडल: पृथ्वी, चंद्रमा और ग्रह',
      ur: 'نظامِ شمسی: زمین، چاند اور سیارے',
    },
    summary: {
      en: 'Understand why day and night happen and meet the eight planets orbiting our Sun.',
      kn: 'ಹಗಲು-ರಾತ್ರಿ ಏಕೆ ಉಂಟಾಗುತ್ತದೆ ಮತ್ತು ಸೂರ್ಯನ ಸುತ್ತ ಸುತ್ತುವ 8 ಗ್ರಹಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.',
      hi: 'दिन-रात कैसे होते हैं और सूर्य के चारों ओर घूमने वाले आठ ग्रहों को जानें।',
      ur: 'دن اور رات کیسے بنتے ہیں اور سورج کے گرد گھومنے والے آٹھ سیاروں کو جانیں۔',
    },
    durationMinutes: 20,
    objectives: {
      en: ['List the 8 planets in order from the Sun', 'Explain rotation vs revolution', 'Understand why Earth supports life'],
      kn: ['ಸೂರ್ಯನಿಂದ 8 ಗ್ರಹಗಳ ಕ್ರಮ', 'ಭ್ರಮಣ ಮತ್ತು ಪರಿಭ್ರಮಣ ವ್ಯತ್ಯಾಸ', 'ಭೂಮಿಯಲ್ಲಿ ಜೀವ ಏಕೆ ಇದೆ'],
      hi: ['सूर्य से 8 ग्रहों का क्रम', 'घूर्णन और परिक्रमण में अंतर', 'पृथ्वी पर जीवन क्यों संभव है'],
      ur: ['سورج سے 8 سیاروں کی ترتیب', 'محوری اور مداری گردش کا فرق', 'زمین پر زندگی کیوں ہے'],
    },
    sections: [
      {
        heading: {
          en: 'Spinning Through Space',
          kn: 'ಬಾಹ್ಯಾಕಾಶದಲ್ಲಿ ಸುತ್ತುತ್ತಿರುವ ಭೂಮಿ',
          hi: 'अंतरिक्ष में घूमती पृथ्वी',
          ur: 'خلا میں گھومتی زمین',
        },
        body: {
          en: 'Earth takes 24 hours to spin once on its axis — creating day and night. It takes 365 days (1 year) to travel completely around the Sun, causing our seasons.',
          kn: 'ಭೂಮಿ ತನ್ನ ಅಕ್ಷದ ಮೇಲೆ ಸುತ್ತಲು 24 ಗಂಟೆ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ (ಹಗಲು-ರಾತ್ರಿ). ಸೂರ್ಯನ ಸುತ್ತ ಸುತ್ತಲು 365 ದಿನಗಳು ಬೇಕು (ಋತುಗಳು).',
          hi: 'पृथ्वी अपनी धुरी पर 24 घंटे में एक चक्कर लगाती है जिससे दिन-रात बनते हैं। सूर्य की परिक्रमा 365 दिन में होती है जिससे मौसम बदलते हैं।',
          ur: 'زمین اپنے محور پر 24 گھنٹوں میں چکر لگاتی ہے جس سے دن اور رات بنتے ہیں۔ سورج کے گرد چکر 365 دن میں مکمل ہوتا ہے جس سے موسم بدلتے ہیں۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Use a torch as the Sun and a ball as Earth to demonstrate how one half stays bright while the other half is night.',
      kn: 'ಟಾರ್ಚ್ ಮತ್ತು ಚೆಂಡನ್ನು ಬಳಸಿ ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಹೇಗೆ ಆಗುತ್ತದೆ ಎಂದು ತೋರಿಸಿ.',
      hi: 'टॉर्च और गेंद की मदद से दिन और रात बनने का प्रयोग कक्षा में दिखाएँ।',
      ur: 'ٹارچ اور گیند کی مدد سے دن اور رات بننے کا عملی مظاہرہ کریں۔',
    },
  },
  {
    id: 'c6-math-ratios',
    classLevel: 6,
    subject: 'math',
    title: {
      en: 'Ratios, Proportions & Percentages',
      kn: 'ಅನುಪಾತ, ಸಮಾನುಪಾತ ಮತ್ತು ಶೇಕಡಾವಾರು',
      hi: 'अनुपात, समानुपात और प्रतिशत',
      ur: 'نسبت، تناسب اور فیصد',
    },
    summary: {
      en: 'Compare quantities cleanly using ratios and solve simple percentage discounts.',
      kn: 'ಅನುಪಾತ ಬಳಸಿ ಪ್ರಮಾಣಗಳನ್ನು ಹೋಲಿಸಿ ಮತ್ತು ಸರಳ ಶೇಕಡಾವಾರು ಲೆಕ್ಕ ಬಿಡಿಸಿ.',
      hi: 'अनुपात से तुलना करना और रोज़मर्रा के प्रतिशत सवाल हल करना सीखें।',
      ur: 'نسبت سے موازنہ کرنا اور روزمرہ کے فیصد سوال حل کرنا سیکھیں۔',
    },
    durationMinutes: 18,
    objectives: {
      en: ['Simplify ratios like 6:9 to 2:3', 'Convert 1/2, 1/4, 3/4 to percentages', 'Use percentages in attendance tracking'],
      kn: ['6:9 ಅನ್ನು 2:3 ಗೆ ಸಂಕ್ಷೇಪಿಸುವುದು', 'ಭಿನ್ನರಾಶಿಯನ್ನು ಶೇಕಡಾವಾರಿಗೆ ಬದಲಿಸುವುದು', 'ಹಾಜರಾತಿ ಲೆಕ್ಕದಲ್ಲಿ ಶೇಕಡಾವಾರು ಬಳಕೆ'],
      hi: ['6:9 को 2:3 में सरल करना', 'भिन्न को प्रतिशत में बदलना', 'उपस्थिति में प्रतिशत का उपयोग'],
      ur: ['6:9 کو 2:3 میں مختصر کرنا', 'کسر کو فیصد میں تبدیل کرنا', 'حاضری میں فیصد کا استعمال'],
    },
    sections: [
      {
        heading: {
          en: 'Out of One Hundred',
          kn: 'ನೂರಕ್ಕೆ ಎಷ್ಟು',
          hi: 'सौ में से कितना',
          ur: 'سو میں سے کتنا',
        },
        body: {
          en: 'Percent means "per hundred". If 18 out of 20 students are present, that is 18/20 = 90/100 = 90% attendance.',
          kn: 'ಶೇಕಡಾ ಎಂದರೆ ನೂರಕ್ಕೆ ಎಷ್ಟು. 20 ವಿದ್ಯಾರ್ಥಿಗಳಲ್ಲಿ 18 ಮಂದಿ ಹಾಜರಿದ್ದರೆ ಅದು 90% ಹಾಜರಾತಿ.',
          hi: 'प्रतिशत का अर्थ है "प्रति सौ"। यदि 20 में से 18 छात्र उपस्थित हैं, तो उपस्थिति 90% हुई।',
          ur: 'فیصد کا مطلب ہے "فی سو"۔ اگر 20 میں سے 18 طلبہ حاضر ہیں تو حاضری 90 فیصد ہے۔',
        },
      },
    ],
    activityPrompt: {
      en: 'Calculate today’s attendance percentage for your class.',
      kn: 'ಇಂದಿನ ನಿಮ್ಮ ತರಗತಿಯ ಹಾಜರಾತಿ ಶೇಕಡಾವಾರು ಕಂಡುಹಿಡಿಯಿರಿ.',
      hi: 'आज की अपनी कक्षा की उपस्थिति का प्रतिशत निकालें।',
      ur: 'آج اپنی جماعت کی حاضری کا فیصد معلوم کریں۔',
    },
  },
  // Class 7
  {
    id: 'c7-math-algebra',
    classLevel: 7,
    subject: 'math',
    title: {
      en: 'Simple Linear Equations & Variables',
      kn: 'ಸರಳ ರೇಖೀಯ ಸಮೀಕರಣಗಳು ಮತ್ತು ಚರಾಕ್ಷರಗಳು',
      hi: 'सरल समीकरण और चर राशियाँ',
      ur: 'سادہ مساوات اور متغیرات',
    },
    summary: {
      en: 'Think of equations like a village balance scale to solve for unknown values like x.',
      kn: 'ತಕ್ಕಡಿಯ ಉದಾಹರಣೆಯೊಂದಿಗೆ x ನ ಬೆಲೆ ಕಂಡುಹಿಡಿಯುವುದನ್ನು ಸುಲಭವಾಗಿ ಕಲಿಯಿರಿ.',
      hi: 'तराजू की तरह दोनों पक्षों को संतुलित रखते हुए x का मान निकालना सीखें।',
      ur: 'ترازو کی مثال سے دونوں طرف متوازن رکھ کر x کی قیمت معلوم کریں۔',
    },
    durationMinutes: 20,
    objectives: {
      en: ['Understand what a variable represents', 'Keep both sides balanced when solving', 'Verify answers by substituting back'],
      kn: ['ಚರಾಕ್ಷರದ ಅರ್ಥ ತಿಳಿಯುವುದು', 'ಎರಡೂ ಬದಿಗಳನ್ನು ಸಮತೋಲನದಲ್ಲಿಡುವುದು', 'ಉತ್ತರವನ್ನು ಮರುಹಾಕಿ ಪರೀಕ್ಷಿಸುವುದು'],
      hi: ['चर राशि का अर्थ समझना', 'दोनों पक्ष बराबर रखना', 'मान रखकर उत्तर की जाँच करना'],
      ur: ['متغیر کا مفہوم سمجھنا', 'دونوں طرف توازن رکھنا', 'قیمت رکھ کر جواب کی تصدیق کرنا'],
    },
    sections: [
      {
        heading: {
          en: 'The Balance Rule',
          kn: 'ತಕ್ಕಡಿ ನಿಯಮ',
          hi: 'संतुलन नियम',
          ur: 'توازن کا اصول',
        },
        body: {
          en: 'To solve x + 7 = 15, subtract 7 from both sides so the scale stays level: x = 15 − 7 = 8. Check: 8 + 7 = 15!',
          kn: 'x + 7 = 15 ಬಿಡಿಸಲು ಎರಡೂ ಬದಿಯಿಂದ 7 ಕಳೆಯಿರಿ: x = 8. ಪರೀಕ್ಷೆ: 8 + 7 = 15!',
          hi: 'x + 7 = 15 हल करने के लिए दोनों ओर से 7 घटाएँ: x = 8। जाँच: 8 + 7 = 15!',
          ur: 'x + 7 = 15 حل کرنے کے لیے دونوں طرف سے 7 گھٹائیں: x = 8۔ تصدیق: 8 + 7 = 15!',
        },
        example: {
          en: '3x = 24 → divide both sides by 3 → x = 8',
          kn: '3x = 24 → ಎರಡೂ ಬದಿ 3 ರಿಂದ ಭಾಗಿಸಿ → x = 8',
          hi: '3x = 24 → दोनों ओर 3 से भाग दें → x = 8',
          ur: '3x = 24 → دونوں طرف 3 سے تقسیم کریں → x = 8',
        },
      },
    ],
    activityPrompt: {
      en: 'Create 2 mystery-number riddles for a classmate and write them as equations.',
      kn: 'ನಿಮ್ಮ ಸ್ನೇಹಿತರಿಗಾಗಿ 2 ರಹಸ್ಯ ಸಂಖ್ಯೆಯ ಒಗಟುಗಳನ್ನು ಸಮೀಕರಣ ರೂಪದಲ್ಲಿ ಬರೆಯಿರಿ.',
      hi: 'अपने मित्र के लिए 2 पहेलियाँ बनाकर उन्हें समीकरण के रूप में लिखें।',
      ur: 'اپنے دوست کے لیے 2 پہیلیاں بنائیں اور انہیں مساوات کی شکل میں لکھیں۔',
    },
  },
  {
    id: 'c7-science-nutrition',
    classLevel: 7,
    subject: 'science',
    title: {
      en: 'Nutrition in Plants & Balanced Diets',
      kn: 'ಸಸ್ಯಗಳಲ್ಲಿ ಪೋಷಣೆ ಮತ್ತು ಸಮತೋಲನ ಆಹಾರ',
      hi: 'पादपों में पोषण और संतुलित आहार',
      ur: 'پودوں میں غذائیت اور متوازن غذا',
    },
    summary: {
      en: 'Connect photosynthesis to how millets, pulses, greens, and fruits nourish growing children.',
      kn: 'ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ಮತ್ತು ರಾಗಿ, ಬೇಳೆ, ಸೊಪ್ಪು, ಹಣ್ಣುಗಳ ಪೋಷಕಾಂಶಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.',
      hi: 'प्रकाश संश्लेषण और मोटे अनाज, दाल, हरी सब्ज़ियों से मिलने वाले पोषण को जानें।',
      ur: 'ضیائی تالیف اور دالوں، سبزیوں اور پھلوں کی غذائیت کو سمجھیں۔',
    },
    durationMinutes: 19,
    objectives: {
      en: ['Write the simple word equation for photosynthesis', 'Match proteins, carbs, and vitamins to local foods', 'Explain why midday meals include dal and greens'],
      kn: ['ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ಸರಳ ಸಮೀಕರಣ', 'ಪೋಷಕಾಂಶಗಳನ್ನು ಸ್ಥಳೀಯ ಆಹಾರಕ್ಕೆ ಜೋಡಿಸುವುದು', 'ಬಿಸಿಯೂಟದಲ್ಲಿ ಬೇಳೆ-ಸೊಪ್ಪು ಏಕೆ ಮುಖ್ಯ'],
      hi: ['प्रकाश संश्लेषण का सरल समीकरण', 'पोषक तत्वों को स्थानीय भोजन से जोड़ना', 'मिड-डे मील में दाल और सब्ज़ी का महत्व'],
      ur: ['ضیائی تالیف کی سادہ مساوات', 'غذائی اجزاء کو مقامی کھانوں سے جوڑنا', 'مڈ ڈے میل میں دال اور سبزی کی اہمیت'],
    },
    sections: [
      {
        heading: {
          en: 'Sunlight into Energy',
          kn: 'ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಶಕ್ತಿ',
          hi: 'धूप से ऊर्जा',
          ur: 'دھوپ سے توانائی',
        },
        body: {
          en: 'Green plants use chlorophyll, carbon dioxide, water, and sunlight to produce food (glucose) and release oxygen that animals and people breathe.',
          kn: 'ಹಸಿರು ಸಸ್ಯಗಳು ಸೂರ್ಯನ ಬೆಳಕು, ನೀರು ಮತ್ತು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಬಳಸಿ ಆಹಾರ ತಯಾರಿಸಿ ಆಮ್ಲಜನಕ ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ.',
          hi: 'हरे पौधे धूप, पानी और कार्बन डाइऑक्साइड से भोजन बनाते हैं और ऑक्सीजन छोड़ते हैं।',
          ur: 'سبز پودے دھوپ، پانی اور کاربن ڈائی آکسائیڈ سے خوراک بناتے ہیں اور آکسیجن خارج کرتے ہیں۔',
        },
      },
    ],
    activityPrompt: {
      en: 'List the foods served in today’s school midday meal and group them into energy foods, body-building foods, and protective foods.',
      kn: 'ಇಂದಿನ ಶಾಲಾ ಬಿಸಿಯೂಟದ ಆಹಾರಗಳನ್ನು ಶಕ್ತಿ ನೀಡುವ, ಬೆಳವಣಿಗೆಗೆ ಸಹಾಯ ಮಾಡುವ ಮತ್ತು ರಕ್ಷಿಸುವ ಆಹಾರಗಳಾಗಿ ವಿಂಗಡಿಸಿ.',
      hi: 'आज के स्कूल भोजन को ऊर्जा, विकास और रक्षा करने वाले भोजन समूहों में बाँटें।',
      ur: 'آج کے اسکول کھانے کو توانائی، نشوونما اور حفاظتی غذاؤں میں تقسیم کریں۔',
    },
  },
];
