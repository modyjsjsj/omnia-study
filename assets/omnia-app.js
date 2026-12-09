/* أمنية — Omnia study app. Plain ES5+ browser script, no build step, no imports. */
(function () {
    'use strict';

    var DATA = {
 "questions": [
  {
   "topic": "What body temperature is",
   "prompt": "Body temperature is the balance between:",
   "whyEn": "Body temperature reflects the balance between the heat the body produces and the heat it loses.",
   "whyAr": "درجة حرارة الجسم هي التوازن بين الحرارة اللي الجسم ينتجها والحرارة اللي بيفقدها.",
   "correct": 2,
   "options": [
    "Oxygen taken in and carbon dioxide breathed out",
    "Blood pressure and pulse rate",
    "Heat produced by the body and heat lost from it",
    "Fluid taken in and urine passed"
   ],
   "topicAr": "حرارة الجسم يعني إيه"
  },
  {
   "topic": "Core and surface temperature",
   "prompt": "Which statement about core temperature is correct?",
   "whyEn": "Core temperature is the temperature of the deep tissues and it stays relatively constant. Surface temperature is the skin, and it rises and falls with the environment.",
   "whyAr": "حرارة الجسم الداخلية (core) هي حرارة الأنسجة العميقة وبتبقى ثابتة نسبيًا، أما حرارة الجلد (surface) فبتتغير مع الجو.",
   "correct": 1,
   "options": [
    "It is the temperature of the skin, so it changes with the room",
    "It is the temperature of the deep tissues and it stays relatively constant",
    "It changes with the weather more than surface temperature does",
    "It is always exactly the same as surface temperature"
   ],
   "topicAr": "الداخلية والجلد"
  },
  {
   "topic": "Why we measure temperature",
   "prompt": "Why does the nurse take a temperature on admission and then at regular intervals?",
   "whyEn": "Measuring temperature gives a baseline, shows changes over time, and shows how the patient is responding to treatment.",
   "whyAr": "قياس الحرارة بيديك خط أساس (baseline)، وبيوريك التغيّر مع الوقت، واستجابة المريض للعلاج.",
   "correct": 3,
   "options": [
    "To decide what the patient should eat",
    "To measure how much urine the patient passes",
    "To check whether the patient can hear",
    "To get a baseline and to follow changes over time"
   ],
   "topicAr": "ليه بنقيس الحرارة"
  },
  {
   "topic": "Normal range",
   "prompt": "The normal oral temperature range for an adult is:",
   "whyEn": "The normal oral range is 36.5 to 37.5 C, which is 97.6 to 99.6 F.",
   "whyAr": "المدى الطبيعي للفم من 36.5 لـ 37.5 مئوية، يعني من 97.6 لـ 99.6 فهرنهايت.",
   "correct": 2,
   "options": [
    "34.0 to 35.0 C",
    "35.0 to 36.0 C",
    "36.5 to 37.5 C (97.6 to 99.6 F)",
    "37.6 to 38.5 C"
   ],
   "topicAr": "المدى الطبيعي"
  },
  {
   "topic": "Fever and its levels",
   "prompt": "Which of these oral readings is hyperpyrexia?",
   "whyEn": "Above the normal range and up to 41 C is pyrexia (fever). From 41 C and above is hyperpyrexia. Below 35 C is hypothermia.",
   "whyAr": "أي قراءة فوق الطبيعي لحد 41 مئوية اسمها حُمّى (pyrexia)، ومن 41 وطالع اسمها hyperpyrexia، وأقل من 35 اسمها انخفاض حرارة الجسم (hypothermia).",
   "correct": 3,
   "options": [
    "37.9 C",
    "38.6 C",
    "39.5 C",
    "41.4 C"
   ],
   "topicAr": "الحمى ومستوياتها"
  },
  {
   "topic": "Heat production",
   "prompt": "Most of the body heat is produced by:",
   "whyEn": "Heat is produced mainly by metabolism, the breakdown of food in the cells. Muscle work and shivering add more heat.",
   "whyAr": "الحرارة بتتولد أساسًا من الأيض (metabolism) وتكسير الغذاء في الخلايا، والمجهود العضلي والرعشة بيزوّدوها.",
   "correct": 2,
   "options": [
    "Sweating",
    "Radiation from the skin",
    "The breakdown of food in the cells (metabolism)",
    "Air moving over the skin"
   ],
   "topicAr": "إنتاج الحرارة"
  },
  {
   "topic": "Routes of heat loss",
   "prompt": "Heat lost from the body as infrared rays to a cooler surrounding is called:",
   "whyEn": "Radiation is heat lost as infrared rays to a cooler environment. Convection is heat carried away by moving air.",
   "whyAr": "الإشعاع (radiation) هو فقد الحرارة على شكل أشعة تحت حمراء للوسط الأبرد، والحمل (convection) هو الهواء المتحرك اللي بيشيل الحرارة.",
   "correct": 3,
   "options": [
    "Conduction",
    "Convection",
    "Evaporation",
    "Radiation"
   ],
   "topicAr": "فقد الحرارة"
  },
  {
   "topic": "Routes of heat loss",
   "prompt": "The nurse places a cool cloth on the patient’s forehead and heat moves from the skin into the cloth. Which route of heat loss is this?",
   "whyEn": "Conduction is heat transfer through direct contact between the skin and a cooler object.",
   "whyAr": "التوصيل (conduction) هو انتقال الحرارة بالملامسة المباشرة بين الجلد وجسم أبرد منه.",
   "correct": 1,
   "options": [
    "Radiation",
    "Conduction",
    "Convection",
    "Evaporation"
   ],
   "topicAr": "فقد الحرارة"
  },
  {
   "topic": "Routes of heat loss",
   "prompt": "A sweating patient loses most of his heat through:",
   "whyEn": "Evaporation is heat lost when water in sweat turns into vapour. It keeps working even when the air is as warm as the skin.",
   "whyAr": "التبخر (evaporation) هو فقد الحرارة لما ماء العرق يتحول لبخار، وهو المسار اللي بيفضل شغال حتى لو الجو حر زي الجلد.",
   "correct": 0,
   "options": [
    "Evaporation",
    "Radiation",
    "Conduction",
    "Convection"
   ],
   "topicAr": "فقد الحرارة"
  },
  {
   "topic": "Celsius and Fahrenheit",
   "prompt": "Convert 38.5 C to Fahrenheit (F = C × 9/5 + 32).",
   "whyEn": "38.5 × 9/5 = 69.3, and 69.3 + 32 = 101.3 F.",
   "whyAr": "38.5 × 9 ÷ 5 = 69.3، وزوّد 32 يطلع 101.3 فهرنهايت.",
   "correct": 2,
   "options": [
    "99.5 F",
    "100.1 F",
    "101.3 F",
    "103.1 F"
   ],
   "topicAr": "تحويل المئوي لفهرنهايت"
  },
  {
   "topic": "Thermometer types",
   "prompt": "Which statement about the electronic (digital) thermometer is correct?",
   "whyEn": "Electronic thermometers are fast, 10 seconds or less, and accurate. The blue probe is for oral use and the red probe for rectal use.",
   "whyAr": "الترمومتر الإلكتروني سريع (10 ثواني أو أقل) ودقيق، والبروب الأزرق للفم والأحمر للشرج.",
   "correct": 3,
   "options": [
    "It takes 3 minutes and must be shaken down before use",
    "It reads only in Fahrenheit",
    "It must stay in place for 5 minutes under the arm",
    "It reads in 10 seconds or less, and the blue probe is for oral use while the red is for rectal"
   ],
   "topicAr": "أنواع الترمومتر"
  },
  {
   "topic": "Glass thermometer",
   "prompt": "A glass thermometer with a slender, long bulb is designed for which site?",
   "whyEn": "The slender, long bulb is for oral use. The short, rounded bulb is for rectal use.",
   "whyAr": "الرأس الرفيع الطويل للفم، والرأس القصير المدوّر للشرج.",
   "correct": 1,
   "options": [
    "Rectal",
    "Oral",
    "Axillary",
    "Tympanic"
   ],
   "topicAr": "الترمومتر الزجاجي"
  },
  {
   "topic": "Glass thermometer",
   "prompt": "Why is a glass thermometer washed in cool water and not hot water?",
   "whyEn": "Heat expands the mercury, so hot water can break the thermometer. Shake it down below 35 C before use and read it at eye level.",
   "whyAr": "السخن بيوسّع الزئبق فممكن يكسر الترمومتر، وبتنفضّه لأقل من 35 قبل الاستخدام وتقراه في مستوى العين.",
   "correct": 0,
   "options": [
    "Hot water expands the mercury and can break the thermometer",
    "Hot water makes the mercury stick to the glass",
    "Cool water disinfects better than hot water",
    "Hot water makes the reading come out too low"
   ],
   "topicAr": "الترمومتر الزجاجي"
  },
  {
   "topic": "Oral site",
   "prompt": "How long should a patient wait after hot or cold food, drink, gum or smoking before an oral temperature?",
   "whyEn": "Wait 15 minutes, because hot or cold in the mouth changes the reading.",
   "whyAr": "لازم يستنى 15 دقيقة، لأن السخن أو البارد في الفم بيغيّر القراءة.",
   "correct": 2,
   "options": [
    "No wait is needed",
    "5 minutes",
    "15 minutes",
    "30 minutes"
   ],
   "topicAr": "قياس الفم"
  },
  {
   "topic": "Oral site",
   "prompt": "Which patient should not have an oral temperature taken?",
   "whyEn": "Oral is avoided in children under 5, unconscious or confused patients, mouth inflammation or surgery, mouth breathers, persistent cough, seizure disorders, hemiplegia, an NG tube, and very old or weak patients.",
   "whyAr": "الفم ممنوع مع الأطفال أقل من 5 سنين، وفاقد الوعي، والتهاب أو جراحة في الفم، والتنفس من الفم، والكحة المستمرة، والتشنجات، والفالج، وأنبوب المعدة، والعجوز الضعيف.",
   "correct": 3,
   "options": [
    "A patient who had a bath an hour ago",
    "A patient taking antibiotics",
    "A patient with a mild headache",
    "A patient with a nasogastric (NG) tube"
   ],
   "topicAr": "قياس الفم"
  },
  {
   "topic": "Axillary site",
   "prompt": "An axillary reading should be:",
   "whyEn": "The axilla reads lower, so 0.5 C is added. It is safe and noninvasive but slow, 5 to 10 minutes, and it is avoided after axillary surgery or with skin disease.",
   "whyAr": "قراءة الإبط أقل، فبنزوّد عليها نص درجة، وهي آمنة بس بطيئة (5 لـ 10 دقايق) وبنمنعها بعد جراحة الإبط أو مع أمراض الجلد.",
   "correct": 1,
   "options": [
    "0.5 C subtracted from the reading",
    "0.5 C added to the reading",
    "taken exactly as it is",
    "doubled"
   ],
   "topicAr": "قياس الإبط"
  },
  {
   "topic": "Rectal site",
   "prompt": "Which patient should not have a rectal temperature taken?",
   "whyEn": "The rectum is the most reliable site, but it is avoided with rectal or perineal surgery, rectal disease or diarrhoea, fecal impaction, and cardiac disease or a recent MI. Insert about 3.5 cm for 2 to 3 minutes and subtract 0.5 C.",
   "whyAr": "الشرج أدق موقع بس ممنوع مع جراحة الشرج أو العجان، وأمراض الشرج، والإسهال، والانسداد البرازي، وأمراض القلب أو جلطة حديثة، وبنحط حوالي 3.5 سم لمدة 2 لـ 3 دقايق وبنطرح نص درجة.",
   "correct": 2,
   "options": [
    "A patient with a fractured wrist",
    "A patient with mild dehydration",
    "A patient who had a myocardial infarction a week ago",
    "A patient with a rash on the arm"
   ],
   "topicAr": "قياس الشرج"
  },
  {
   "topic": "Tympanic site",
   "prompt": "For an adult, the pinna is pulled in which direction for a tympanic temperature?",
   "whyEn": "For an adult pull the pinna up and back; for a child pull it down and back. The tympanic reading takes about 2 seconds and reflects core temperature.",
   "whyAr": "للكبير بتشد الأذن لفوق وورا، وللطفل لتحت وورا، والقراءة بتاخد حوالي ثانيتين وبتعبّر عن حرارة الجسم الداخلية.",
   "correct": 0,
   "options": [
    "Up and back",
    "Down and back",
    "Straight out",
    "Forward and down"
   ],
   "topicAr": "قياس الأذن"
  },
  {
   "topic": "Temporal artery site",
   "prompt": "Which statement about the temporal artery thermometer is correct?",
   "whyEn": "The temporal artery thermometer is safe, noninvasive and very fast, but it needs its own electronic device.",
   "whyAr": "ترمومتر الشريان الصدغي آمن وغير مؤلم وسريع جدًا، بس محتاج جهازه الإلكتروني الخاص.",
   "correct": 3,
   "options": [
    "It needs 3 minutes and must be lubricated",
    "It cannot be used on children",
    "It is the most reliable site for core temperature",
    "It is noninvasive, very fast, and needs its own electronic device"
   ],
   "topicAr": "الشريان الصدغي"
  },
  {
   "topic": "Procedure and documentation",
   "prompt": "After taking a temperature, what should the nurse record?",
   "whyEn": "Record the site you used and the reading. Before that: hand hygiene, gloves, clean the thermometer with an alcohol swab, rinse it in cool water, dry it and return it to its case.",
   "whyAr": "بتسجّل الموقع والقراءة، وقبلها بتهتم بنظافة إيديك والقفازة، وبتنضّف الترمومتر بالكحول وتشطفه بماء بارد وتنشفه وتحطه في علبته.",
   "correct": 1,
   "options": [
    "The brand of the thermometer",
    "The site used and the reading",
    "The patient’s room number",
    "Only the time of day"
   ],
   "topicAr": "الخطوات والتسجيل"
  }
 ],
 "mindmap": {
  "id": "body-temp",
  "title": "حرارة الجسم",
  "en": "Body Temperature",
  "branches": [
   {
    "id": "def",
    "label": "يعني إيه حرارة الجسم؟",
    "text": "حرارة الجسم هي التوازن بين إنتاج الحرارة وفقدها. اللي بنقيسه في المريض هو الحرارة الداخلية (core)، والجلد بيتغير مع الجو.",
    "children": [
     {
      "id": "def-balance",
      "label": "توازن الحرارة",
      "text": "حرارة الجسم هي التوازن بين الحرارة اللي الجسم ينتجها والحرارة اللي بيفقدها. لو الإنتاج زاد أو الفقد قل، الحرارة تعلى."
     },
     {
      "id": "def-core",
      "label": "الداخلية والجلد",
      "text": "حرارة الجسم الداخلية (core) هي حرارة الأنسجة العميقة وبتبقى ثابتة نسبيًا، أما حرارة الجلد (surface) فبتتغير مع الجو."
     },
     {
      "id": "def-why",
      "label": "ليه بنقيسها؟",
      "text": "القياس بيديك خط أساس (baseline) عند الدخول، وبيوريك التغيّر مع الوقت، واستجابة المريض للعلاج."
     }
    ]
   },
   {
    "id": "range",
    "label": "المدى الطبيعي والحمى",
    "text": "المدى الطبيعي للفم من 36.5 لـ 37.5 مئوية، وأي قراءة بره المدى ليها اسم ومستوى، وبتفرق كتير في قرار الممرض.",
    "children": [
     {
      "id": "range-normal",
      "label": "المدى الطبيعي",
      "text": "المدى الطبيعي للفم من 36.5 لـ 37.5 مئوية، يعني من 97.6 لـ 99.6 فهرنهايت."
     },
     {
      "id": "range-fever",
      "label": "الحمى pyrexia",
      "text": "أي قراءة فوق الطبيعي لحد 41 مئوية اسمها حُمّى (pyrexia)."
     },
     {
      "id": "range-hyper",
      "label": "فوق 41 وتحت 35",
      "text": "من 41 مئوية وطالع اسمها hyperpyrexia، وأقل من 35 اسمها انخفاض حرارة الجسم (hypothermia)."
     },
     {
      "id": "range-convert",
      "label": "تحويل مئوي ↔ فهرنهايت",
      "text": "من مئوي لفهرنهايت: اضرب في 9 واقسم على 5 وزوّد 32. مثال: 38.5 مئوية × 9 ÷ 5 = 69.3، وزوّد 32 تطلع 101.3 فهرنهايت."
     }
    ]
   },
   {
    "id": "heat",
    "label": "إنتاج الحرارة وفقدها",
    "text": "الجسم بيكسب حرارة من الأيض، وبيخسرها بأربع طرق: إشعاع، توصيل، حمل، تبخر. كل طريقة ليها مثال في الشغل.",
    "children": [
     {
      "id": "heat-produce",
      "label": "إنتاج الحرارة",
      "text": "الحرارة بتتولد أساسًا من الأيض (metabolism) وتكسير الغذاء في الخلايا، والمجهود العضلي والرعشة بيزوّدوها."
     },
     {
      "id": "heat-radiation",
      "label": "الإشعاع radiation",
      "text": "فقد الحرارة على شكل أشعة تحت حمراء للوسط الأبرد."
     },
     {
      "id": "heat-conduction",
      "label": "التوصيل conduction",
      "text": "انتقال الحرارة بالملامسة المباشرة بين الجلد وجسم أبرد منه، زي كمادة باردة على الجبهة."
     },
     {
      "id": "heat-convection",
      "label": "الحمل convection",
      "text": "الهواء المتحرك اللي بيشيل الحرارة من حوالين الجسم."
     },
     {
      "id": "heat-evap",
      "label": "التبخر evaporation",
      "text": "فقد الحرارة لما ماء العرق يتحول لبخار، وهو المسار اللي بيفضل شغال حتى لو الجو حر زي الجلد."
     }
    ]
   },
   {
    "id": "tools",
    "label": "الترمومترات",
    "text": "الترمومتر الإلكتروني والزجاجي، وكل واحد ليه استخدامه وقواعد عناية لازم تلتزم بيها.",
    "children": [
     {
      "id": "tools-elec",
      "label": "الإلكتروني",
      "text": "سريع (10 ثواني أو أقل) ودقيق، والبروب الأزرق للفم والأحمر للشرج."
     },
     {
      "id": "tools-glass",
      "label": "الزجاجي",
      "text": "الرأس الرفيع الطويل للفم، والقصير المدوّر للشرج."
     },
     {
      "id": "tools-care",
      "label": "العناية بالزجاجي",
      "text": "بتغسله بماء بارد مش سخن، لأن السخن بيوسّع الزئبق فممكن يكسر الترمومتر، وبتنفضّه لأقل من 35 قبل الاستخدام وتقراه في مستوى العين."
     }
    ]
   },
   {
    "id": "sites",
    "label": "أماكن القياس",
    "text": "خمس أماكن للقياس، وكل مكان ليه مدة وتصحيح وممنوعات. الموقع الغلط بيدي قراءة غلط.",
    "children": [
     {
      "id": "sites-oral",
      "label": "الفم",
      "text": "الفم (oral): لازم المريض يستنى 15 دقيقة بعد أي حاجة سخنة أو باردة أو علكة أو سيجارة. ممنوع مع الأطفال أقل من 5 سنين، وفاقد الوعي أو المشوّش، والتهاب أو جراحة في الفم، والتنفس من الفم، والكحة المستمرة، والتشنجات، والفالج، وأنبوب المعدة، والعجوز الضعيف."
     },
     {
      "id": "sites-ax",
      "label": "الإبط",
      "text": "الإبط (axillary): القراءة أقل، فبنزوّد نص درجة (0.5). آمن بس بطيء (5 لـ 10 دقايق)، وبنمنعه بعد جراحة الإبط أو مع أمراض الجلد."
     },
     {
      "id": "sites-rec",
      "label": "الشرج",
      "text": "الشرج (rectal): أدق موقع. بنحط حوالي 3.5 سم لمدة 2 لـ 3 دقايق وبنطرح نص درجة. ممنوع مع جراحة الشرج أو العجان، وأمراض الشرج، والإسهال، والانسداد البرازي، وأمراض القلب أو جلطة حديثة."
     },
     {
      "id": "sites-tym",
      "label": "الأذن",
      "text": "الأذن (tympanic): الكبير بتشد أذنه لفوق وورا، والطفل لتحت وورا. القراءة بتاخد حوالي ثانيتين وبتعبّر عن حرارة الجسم الداخلية."
     },
     {
      "id": "sites-temp",
      "label": "الشريان الصدغي",
      "text": "الشريان الصدغي (temporal): آمن وغير مؤلم وسريع جدًا، بس محتاج جهازه الإلكتروني الخاص."
     }
    ]
   },
   {
    "id": "proc",
    "label": "الخطوات والتسجيل",
    "text": "قبل القياس وبعده: نظافة، تجهيز الترمومتر، وتسجيل الموقع والقراءة.",
    "children": [
     {
      "id": "proc-steps",
      "label": "قبل القياس",
      "text": "نظافة إيديك والقفازة، ونضّف الترمومتر بمسحة كحول، واشطفه بماء بارد، ونشّفه، وارجّعه علبته بعد القياس."
     },
     {
      "id": "proc-record",
      "label": "بعد القياس",
      "text": "بتسجّل الموقع اللي قست منه والقراءة. الموقع مهم لأن كل موقع ليه تصحيح."
     }
    ]
   }
  ]
 }
};

    /* ---------------------------------------------------------------- utils */

    var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

    function ar(value) {
        return String(value).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
    }

    function esc(text) {
        return String(text == null ? '' : text)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function uid(prefix) {
        return (prefix || 'id') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    }

    function pad(n) { return (n < 10 ? '0' : '') + n; }

    function clockText(seconds) {
        // Ceil so the ring counts 15:00, 14:59, ... 00:01 and only shows 00:00 when the interval is really over.
        var s = Math.max(0, Math.ceil(seconds - 1e-6));
        return pad(Math.floor(s / 60)) + ':' + pad(s % 60);
    }

    function dayKey(ts) {
        var d = new Date(ts);
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }

    var AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    var AR_DAYS = ['الأحد', 'الاتنين', 'التلاتا', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
    var AR_DAYS_SHORT = ['أحد', 'اتنين', 'تلاتا', 'أربع', 'خميس', 'جمعة', 'سبت'];

    function dateText(ts) {
        var d = new Date(ts);
        return ar(d.getDate()) + ' ' + AR_MONTHS[d.getMonth()];
    }

    function timeText(ts) {
        var d = new Date(ts);
        var h = d.getHours(), m = d.getMinutes();
        var suffix = h < 12 ? 'ص' : 'م';
        var h12 = h % 12 === 0 ? 12 : h % 12;
        return ar(h12) + ':' + ar(pad(m)) + ' ' + suffix;
    }

    function greeting(now) {
        var h = new Date(now).getHours();
        if (h < 5) return 'سهران لسه؟';
        if (h < 12) return 'صباح الخير';
        if (h < 17) return 'نهارك سعيد';
        if (h < 22) return 'مساء الخير';
        return 'سهران لسه؟';
    }

    function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

    /* -------------------------------------------------------------- storage */

    var storage = (function () {
        var ok = false, mem = {};
        try {
            var probe = '__omnia_probe__';
            window.localStorage.setItem(probe, '1');
            window.localStorage.removeItem(probe);
            ok = true;
        } catch (err) { ok = false; }
        return {
            persistent: ok,
            get: function (key, fallback) {
                try {
                    var raw = ok ? window.localStorage.getItem(key) : mem[key];
                    if (raw == null) return fallback;
                    return JSON.parse(raw);
                } catch (err) { return fallback; }
            },
            set: function (key, value) {
                try {
                    var raw = JSON.stringify(value);
                    if (ok) window.localStorage.setItem(key, raw); else mem[key] = raw;
                } catch (err) { /* ignore */ }
            }
        };
    })();

    var KEY = 'omnia.v2.state';

    var state = {
        view: 'home',
        startedAt: Date.now(),
        timer: {
            preset: 25,
            focusLen: 25,
            breakLen: 5,
            mode: 'focus',
            endsAt: null,
            remaining: 25 * 60,
            running: false,
            taskId: null,
            finishedAt: null
        },
        sessions: [],
        tasks: [],
        attempts: [],
        map: { open: {}, zoom: 1, tx: 0, ty: 0 },
        ai: { key: '', model: '', status: '', note: '' },
        cards: { index: 0, flipped: false },
        quiz: null,
        generated: null,
        pending: null
    };

    /* ------------------------------------------------------------- wallpaper */

    var WALL_KEY = 'omnia.v2.wall';
    var wall = { on: false, src: '', tone: null };

    function loadWall() {
        var saved = storage.get(WALL_KEY, null);
        if (!saved || !saved.mode || saved.mode === 'default') wall = { mode: 'default', src: '', tone: null };
        else if (saved.mode === 'custom' && saved.src) wall = { mode: 'custom', src: saved.src, tone: saved.tone || null };
        else wall = { mode: 'off', src: '', tone: null };
        return wall;
    }

    function saveWall() {
        var payload = { mode: wall.mode };
        if (wall.mode === 'custom') { payload.src = wall.src; payload.tone = wall.tone; }
        try {
            window.localStorage.setItem(WALL_KEY, JSON.stringify(payload));
            return true;
        } catch (err) {
            return false;
        }
    }

    function applyWall() {
        if (!root) return;
        root.classList.remove('om-app--wall', 'om-app--wall-default', 'om-app--wall-custom');
        root.style.removeProperty('--wall');
        ['--accent', '--accent-2', '--accent-3', '--accent-soft', '--accent-ink'].forEach(function (k) { root.style.removeProperty(k); });
        if (wall.mode === 'default') {
            root.classList.add('om-app--wall', 'om-app--wall-default');
        } else if (wall.mode === 'custom' && wall.src) {
            root.classList.add('om-app--wall', 'om-app--wall-custom');
            root.style.setProperty('--wall', 'url(' + wall.src + ')');
            if (wall.tone) {
                root.style.setProperty('--accent', wall.tone.accent);
                root.style.setProperty('--accent-2', wall.tone.accent2);
                root.style.setProperty('--accent-soft', wall.tone.accentSoft);
                root.style.setProperty('--accent-3', wall.tone.accent3);
                root.style.setProperty('--accent-ink', wall.tone.accentInk);
            }
        }
    }

    function hslToRgb(h, s, l) {
        var S = s / 100, L = l / 100;
        var c = (1 - Math.abs(2 * L - 1)) * S;
        var hp = ((h % 360) + 360) % 360 / 60;
        var x = c * (1 - Math.abs(hp % 2 - 1));
        var m = L - c / 2;
        var r = 0, g = 0, b = 0;
        if (hp < 1) { r = c; g = x; }
        else if (hp < 2) { r = x; g = c; }
        else if (hp < 3) { g = c; b = x; }
        else if (hp < 4) { g = x; b = c; }
        else if (hp < 5) { r = x; b = c; }
        else { r = c; b = x; }
        return [r + m, g + m, b + m];
    }

    function relLum(rgb) {
        var ch = rgb.map(function (v) { return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
        return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
    }

    function creamContrast(h, s, l) {
        var a = relLum(hslToRgb(h, s, l));
        var b = relLum([1, 0.9922, 0.9725]);
        return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    }

    function buildTone(hue, sat) {
        var s = clamp(Math.round(sat), 34, 58);
        var l = 30;
        while (l > 14 && creamContrast(hue, s, l) < 4.6) l -= 2;
        return {
            hue: hue,
            accent: 'hsl(' + hue + ' ' + s + '% ' + l + '%)',
            accent2: 'hsl(' + hue + ' ' + (s + 4) + '% ' + Math.max(12, l - 5) + '%)',
            accent3: 'hsl(' + hue + ' ' + Math.max(30, s - 4) + '% ' + Math.min(40, l + 6) + '%)',
            accentInk: 'hsl(' + hue + ' ' + (s + 6) + '% ' + Math.max(10, l - 7) + '%)',
            accentSoft: 'hsl(' + hue + ' ' + Math.round(s * 0.55) + '% 92%)'
        };
    }

    function hueOf(r, g, b, mx, mn, d) {
        if (!d) return 0;
        var h;
        if (mx === r) h = ((g - b) / d) % 6;
        else if (mx === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        return ((h * 60) + 360) % 360;
    }

    /* The accent comes from the photo itself: the dominant hue among its saturated pixels,
       pushed to a deep calm tone, then darkened until cream text on it clears 4.6:1. */
    function toneFromImage(img) {
        try {
            var n = 56;
            var canvas = document.createElement('canvas');
            canvas.width = n;
            canvas.height = n;
            var ctx = canvas.getContext('2d');
            if (!ctx) return null;
            ctx.drawImage(img, 0, 0, n, n);
            var data = ctx.getImageData(0, 0, n, n).data;
            var bins = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
            var sumS = 0, count = 0;
            for (var i = 0; i < data.length; i += 4) {
                var r = data[i] / 255, g = data[i + 1] / 255, b = data[i + 2] / 255;
                var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
                var l = (mx + mn) / 2;
                var s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
                if (l < 0.08 || l > 0.94 || s < 0.14) continue;
                bins[Math.floor(hueOf(r, g, b, mx, mn, d) / 30) % 12] += s * s * (1 - Math.abs(l - 0.5) * 0.7);
                sumS += s;
                count++;
            }
            if (count < 20) return null;
            var best = 0;
            for (var k = 1; k < 12; k++) if (bins[k] > bins[best]) best = k;
            var total = bins.reduce(function (a, b) { return a + b; }, 0);
            if (total <= 0 || bins[best] / total < 0.15) return null;
            return buildTone(best * 30 + 15, (sumS / count) * 100);
        } catch (err) {
            return null;
        }
    }

    function ensureWallTone() {
        if (wall.mode !== 'custom' || !wall.src || wall.tone) return;
        var img = new Image();
        img.onload = function () {
            var tone = toneFromImage(img);
            if (!tone) return;
            wall.tone = tone;
            saveWall();
            applyWall();
            render();
        };
        img.src = wall.src;
    }

    function readWallFile(file) {
        return new Promise(function (resolve, reject) {
            var reader = new FileReader();
            reader.onerror = function () { reject(new Error('مقدرتش أقرا الصورة.')); };
            reader.onload = function () {
                var img = new Image();
                img.onerror = function () { reject(new Error('الصورة مش واضحة.')); };
                img.onload = function () {
                    var steps = [[1280, 0.82], [1280, 0.62], [960, 0.6], [760, 0.55]];
                    var best = '';
                    for (var i = 0; i < steps.length; i++) {
                        var max = steps[i][0];
                        var scale = Math.min(1, max / Math.max(img.width, img.height));
                        var canvas = document.createElement('canvas');
                        canvas.width = Math.max(1, Math.round(img.width * scale));
                        canvas.height = Math.max(1, Math.round(img.height * scale));
                        var ctx = canvas.getContext('2d');
                        if (!ctx) { reject(new Error('المتصفح مش سامح بالخلفية.')); return; }
                        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                        best = canvas.toDataURL('image/jpeg', steps[i][1]);
                        if (best.length < 2200000) break;
                    }
                    resolve({ src: best, img: img });
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        });
    }

    function setWallFromFile(file) {
        if (!file) return;
        if (file.type && file.type.indexOf('image/') !== 0) { toast('اختار صورة من معرض الصور.'); return; }
        readWallFile(file).then(function (out) {
            wall = { mode: 'custom', src: out.src, tone: toneFromImage(out.img) };
            var saved = saveWall();
            applyWall();
            render();
            toast(saved ? 'الخلفية اتظبطت.' : 'الخلفية اشتغلت، بس مش هتتحفظ بعد ما تقفل الصفحة.');
        }).catch(function (err) {
            toast(err && err.message ? err.message : 'مقدرتش أستخدم الصورة دي.');
        });
    }

    function clearWall() {
        wall = { mode: 'off', src: '', tone: null };
        saveWall();
        applyWall();
        render();
        toast('شيلنا الخلفية. تقدر ترجّعها من هنا في أي وقت.');
    }

    function useDefaultWall() {
        wall = { mode: 'default', src: '', tone: null };
        saveWall();
        applyWall();
        render();
        toast('رجّعنا خلفية أمنية.');
    }

    function save() {
        storage.set(KEY, {
            timer: state.timer,
            sessions: state.sessions,
            tasks: state.tasks,
            attempts: state.attempts,
            map: { open: state.map.open },
            ai: state.ai,
            cards: state.cards
        });
    }

    function restore() {
        var saved = storage.get(KEY, null);
        if (!saved) return;
        if (saved.timer) state.timer = saved.timer;
        if (saved.sessions) state.sessions = saved.sessions;
        if (saved.tasks) state.tasks = saved.tasks;
        if (saved.attempts) state.attempts = saved.attempts;
        if (saved.map && saved.map.open) state.map.open = saved.map.open;
        if (saved.ai) state.ai = saved.ai;
        if (saved.cards) state.cards = saved.cards;
    }

    /* ------------------------------------------------------- derived values */

    function minutesToday() {
        var today = dayKey(Date.now());
        return state.sessions.reduce(function (sum, s) {
            return sum + (dayKey(s.at) === today ? s.minutes : 0);
        }, 0);
    }

    function minutesWeek() {
        var from = Date.now() - 6 * 24 * 3600 * 1000;
        var start = new Date(from); start.setHours(0, 0, 0, 0);
        return state.sessions.reduce(function (sum, s) {
            return sum + (s.at >= start.getTime() ? s.minutes : 0);
        }, 0);
    }

    function streakDays() {
        var days = {};
        state.sessions.forEach(function (s) { days[dayKey(s.at)] = true; });
        var streak = 0;
        var cursor = new Date(); cursor.setHours(12, 0, 0, 0);
        if (!days[dayKey(cursor.getTime())]) cursor = new Date(cursor.getTime() - 24 * 3600 * 1000);
        while (days[dayKey(cursor.getTime())]) {
            streak += 1;
            cursor = new Date(cursor.getTime() - 24 * 3600 * 1000);
        }
        return streak;
    }

    function weekMinutes() {
        var out = [];
        for (var i = 6; i >= 0; i--) {
            var d = new Date(); d.setHours(0, 0, 0, 0);
            d = new Date(d.getTime() - i * 24 * 3600 * 1000);
            var key = dayKey(d.getTime());
            var total = state.sessions.reduce(function (sum, s) {
                return sum + (dayKey(s.at) === key ? s.minutes : 0);
            }, 0);
            out.push({ key: key, label: AR_DAYS_SHORT[d.getDay()], minutes: total, today: i === 0 });
        }
        return out;
    }

    function nextTask() {
        if (state.timer.taskId) {
            var assigned = state.tasks.filter(function (t) { return t.id === state.timer.taskId && !t.done; })[0];
            if (assigned) return assigned;
        }
        return state.tasks.filter(function (t) { return !t.done; })[0] || null;
    }

    function bestScore() {
        if (!state.attempts.length) return null;
        return state.attempts.reduce(function (best, a) {
            var pct = Math.round((a.score / a.total) * 100);
            return best == null || pct > best ? pct : best;
        }, null);
    }

    function weakTopics() {
        var counts = {};
        state.attempts.forEach(function (a) {
            (a.wrong || []).forEach(function (topic) {
                counts[topic] = (counts[topic] || 0) + 1;
            });
        });
        return Object.keys(counts).map(function (topic) {
            return { topic: topic, count: counts[topic] };
        }).sort(function (a, b) { return b.count - a.count; }).slice(0, 4);
    }

    function topicAr(topic) {
        var q = DATA.questions.filter(function (item) { return item.topic === topic; })[0];
        return q ? q.topicAr : topic;
    }

    /* ----------------------------------------------------------------- icons */

    var ICONS = {
        home: '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4v-6h-5v6h-4A1.5 1.5 0 0 1 4 19Z"/>',
        timer: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.4 1.6"/><path d="M9.5 3h5"/>',
        tasks: '<rect x="4" y="4.5" width="16" height="15" rx="3"/><path d="m8.5 11.5 2.2 2.2 4.3-4.4"/>',
        map: '<circle cx="12" cy="5.5" r="2.4"/><circle cx="5.5" cy="17.5" r="2.4"/><circle cx="18.5" cy="17.5" r="2.4"/><path d="M12 8v3.4M10.3 13.2 6.8 15.7M13.7 13.2l3.5 2.5"/>',
        book: '<path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H11a2.5 2.5 0 0 1 2.5 2.5V20a2 2 0 0 0-2-2H5Z"/><path d="M19 5.5A1.5 1.5 0 0 0 17.5 4H15a2.5 2.5 0 0 0-1.5.5V20a2 2 0 0 1 2-2H19Z"/>',
        chart: '<path d="M4 19h16"/><rect x="6" y="12" width="3" height="5" rx="1"/><rect x="11" y="8" width="3" height="9" rx="1"/><rect x="16" y="5" width="3" height="12" rx="1"/>',
        back: '<path d="M9 5l7 7-7 7"/>',
        spark: '<path d="M12 3.5l1.7 4.6 4.8 1.7-4.8 1.7L12 16.1l-1.7-4.6L5.5 9.8l4.8-1.7Z"/><path d="M18 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
        play: '<path d="M8 5.5v13l11-6.5Z"/>',
        pause: '<rect x="7" y="5.5" width="3.6" height="13" rx="1.2"/><rect x="13.4" y="5.5" width="3.6" height="13" rx="1.2"/>',
        reset: '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4 5v4h4"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
        up: '<path d="M12 19V6M6 12l6-6 6 6"/>',
        down: '<path d="M12 5v13M6 12l6 6 6-6"/>',
        trash: '<path d="M5 7h14M9.5 7V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V7"/><path d="M7 7l.8 11a2 2 0 0 0 2 1.9h4.4a2 2 0 0 0 2-1.9L17 7"/>',
        gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v2M12 18.5v2M4.6 7.8l1.7 1M17.7 15.2l1.7 1M4.6 16.2l1.7-1M17.7 8.8l1.7-1"/>',
        camera: '<path d="M4 8.5A2 2 0 0 1 6 6.5h1.8l1.2-2h6l1.2 2H18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><circle cx="12" cy="12.5" r="3.4"/>',
        close: '<path d="M6 6l12 12M18 6 6 18"/>',
        cards: '<rect x="3.5" y="7" width="12" height="13" rx="2.5"/><path d="M8 4h9.5A2.5 2.5 0 0 1 20 6.5V16"/>',
        send: '<path d="M4 12 20 5l-6.5 15-2.3-6.2Z"/>',
        flame: '<path d="M12 3.5c3.5 4 5.5 6.3 5.5 9.3A5.5 5.5 0 0 1 6.5 12.8c0-1.4.6-2.7 1.7-4 .3 1 .9 1.7 1.8 2 .3-2.6 1-4.6 2-7.3Z"/>'
    };

    function icon(name, cls) {
        return '<svg class="om-ico ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
    }

    /* ----------------------------------------------------------------- shell */

    var NAV = [
        { id: 'home', label: 'الرئيسية', icon: 'home' },
        { id: 'timer', label: 'المؤقت', icon: 'timer' },
        { id: 'tasks', label: 'المهام', icon: 'tasks' },
        { id: 'map', label: 'الخريطة', icon: 'map' },
        { id: 'study', label: 'مذاكرة', icon: 'book' }
    ];

    var root = null;
    var shell = null;

    function shellHTML() {
        var nav = NAV.map(function (item) {
            return '<button type="button" class="om-navitem" data-act="nav" data-view="' + item.id + '" data-nav="' + item.id + '">' +
                icon(item.icon, 'om-navico') + '<span>' + item.label + '</span></button>';
        }).join('');
        return '<div class="om-scroll"><main class="om-main" id="om-main"></main></div>' +
            '<nav class="om-nav" aria-label="أقسام أمنية">' + nav + '</nav>' +
            '<div class="om-sheets" id="om-sheets"></div>' +
            '<div class="om-toasts" id="om-toasts" aria-live="polite"></div>';
    }

    function setNavActive(view) {
        var base = ['home', 'timer', 'tasks', 'map', 'study'].indexOf(view) >= 0 ? view : (view === 'quiz' || view === 'cards' || view === 'progress' ? 'study' : 'home');
        Array.prototype.forEach.call(shell.querySelectorAll('[data-nav]'), function (btn) {
            btn.classList.toggle('is-active', btn.dataset.nav === base);
            if (btn.dataset.nav === base) btn.setAttribute('aria-current', 'page');
            else btn.removeAttribute('aria-current');
        });
    }

    function render() {
        var main = shell.querySelector('#om-main');
        var html = '';
        switch (state.view) {
            case 'home': html = viewHome(); break;
            case 'timer': html = viewTimer(); break;
            case 'tasks': html = viewTasks(); break;
            case 'map': html = viewMap(); break;
            case 'study': html = viewStudy(); break;
            case 'quiz': html = viewQuiz(); break;
            case 'cards': html = viewCards(); break;
            case 'progress': html = viewProgress(); break;
            case 'settings': html = viewSettings(); break;
            default: html = viewHome();
        }
        main.innerHTML = html;
        setNavActive(state.view);
        var scroll = shell.querySelector('.om-scroll');
        if (state.view !== 'map') scroll.scrollTop = 0;
        if (state.view === 'map') mountMap();
        if (state.view === 'timer') paintTimer();
        if (state.view === 'quiz') paintQuizFeedback();
    }

    function go(view, opts) {
        state.view = view;
        if (opts && opts.keepScroll === false) { /* noop */ }
        render();
    }

    function toast(message) {
        var host = shell.querySelector('#om-toasts');
        var el = document.createElement('div');
        el.className = 'om-toast';
        el.textContent = message;
        host.appendChild(el);
        setTimeout(function () { el.classList.add('is-in'); }, 20);
        setTimeout(function () {
            el.classList.remove('is-in');
            setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320);
        }, 4200);
    }

    /* ---------------------------------------------------------------- sheets */

    function openSheet(title, bodyHTML, opts) {
        opts = opts || {};
        var host = shell.querySelector('#om-sheets');
        var wrap = document.createElement('div');
        wrap.className = 'om-sheetwrap';
        wrap.innerHTML = '<div class="om-sheetback" data-act="sheet-close"></div>' +
            '<section class="om-sheet' + (opts.tall ? ' om-sheet--tall' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
            '<header class="om-sheethead"><h2>' + esc(title) + '</h2>' +
            '<button type="button" class="om-iconbtn" data-act="sheet-close" aria-label="اقفل">' + icon('close') + '</button></header>' +
            '<div class="om-sheetbody" id="om-sheetbody">' + bodyHTML + '</div></section>';
        host.appendChild(wrap);
        requestAnimationFrame(function () { wrap.classList.add('is-open'); });
        return wrap;
    }

    function closeSheet() {
        var host = shell.querySelector('#om-sheets');
        var wrap = host.lastElementChild;
        if (!wrap) return;
        wrap.classList.remove('is-open');
        setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 260);
    }

    function sheetBody() {
        return shell.querySelector('#om-sheetbody');
    }

    /* ------------------------------------------------------------- home view */

    function statChip(label, value, sub) {
        return '<div class="om-stat"><span class="om-stat-v">' + value + '</span><span class="om-stat-l">' + esc(label) + '</span>' + (sub ? '<span class="om-stat-s">' + esc(sub) + '</span>' : '') + '</div>';
    }

    function viewHome() {
        var now = Date.now();
        var focus = minutesToday();
        var streak = streakDays();
        var task = nextTask();
        var open = state.tasks.filter(function (t) { return !t.done; });
        var best = bestScore();
        var tasksHTML = open.length
            ? open.slice(0, 4).map(function (t) { return taskRow(t, 'home'); }).join('')
            : '<p class="om-empty">مفيش مهام لسه. اكتب أول حاجة عايز تخلصها النهاردة، وأمنية تعدّ معاك.</p>' +
              '<p class="om-chipshint">أو دوس على واحدة من الفصل، وهتتضاف كمهمة:</p>' +
              '<div class="om-chips">' +
              ['أراجع أماكن القياس', 'أحل كويز الحرارة', 'بطاقات ١٠ دقايق'].map(function (t) {
                  return '<button type="button" class="om-chip" data-act="task-quick" data-title="' + esc(t) + '">' + icon('plus', 'om-chipico') + esc(t) + '</button>';
              }).join('') + '</div>';

        return '' +
            '<header class="om-top">' +
                '<div class="om-brand"><span class="om-brandmark">' + icon('book') + '</span><div><p class="om-brandname">أمنية</p><p class="om-brandsub">مذاكرة التمريض، صفحة صفحة</p></div></div>' +
                '<button type="button" class="om-iconbtn" data-act="go" data-view="settings" aria-label="الذكاء والإعدادات">' + icon('spark') + '</button>' +
            '</header>' +
            '<section class="om-hello">' +
                '<p class="om-hello-hi">' + greeting(now) + ' يا محمد</p>' +
                '<h1 class="om-hello-h">' + (focus > 0 ? 'النهاردة ذاكرت ' + ar(focus) + ' دقيقة' : 'جاهز نبدأ النهاردة؟') + '</h1>' +
            '</section>' +
            '<section class="om-focus">' +
                '<div class="om-focus-top">' +
                    '<span class="om-eyebrow">جلسة النهاردة</span>' +
                    '<span class="om-streak">' + icon('flame', 'om-flame') + 'ستريك ' + ar(streak) + ' يوم</span>' +
                '</div>' +
                '<p class="om-focus-task">' + (task ? esc(task.title) : 'اختار مهمة من تحت، أو ابدأ من غير مهمة') + '</p>' +
                '<div class="om-focus-meta"><span>' + ar(state.timer.focusLen) + ' دقيقة تركيز</span><span class="om-dot"></span><span>بريك ' + ar(state.timer.breakLen) + ' دقايق</span></div>' +
                '<button type="button" class="om-primary" data-act="timer-start">' + icon('play', 'om-primary-ico') + 'ابدأ جلسة ' + ar(state.timer.focusLen) + ' دقيقة</button>' +
            '</section>' +
            '<section class="om-stats">' +
                statChip('النهاردة', ar(focus) + ' د', focus ? 'كمل كده' : 'لسه مفيش') +
                statChip('الأسبوع', ar(minutesWeek()) + ' د', 'آخر ٧ أيام') +
                statChip('أحسن نتيجة', best == null ? '—' : ar(best) + '٪', best == null ? 'لسه مفيش كويز' : 'كويز الحرارة') +
            '</section>' +
            '<section class="om-block">' +
                '<div class="om-blockhead"><h2>مهام النهاردة</h2><button type="button" class="om-textbtn" data-act="nav" data-view="tasks">كل المهام</button></div>' +
                tasksHTML +
            '</section>' +
            '<section class="om-block">' +
                '<div class="om-blockhead"><h2>المذاكرة</h2><button type="button" class="om-textbtn" data-act="go" data-view="progress">تقدمي</button></div>' +
                '<button type="button" class="om-subject" data-act="nav" data-view="study">' +
                    '<span class="om-subject-ico">' + icon('book') + '</span>' +
                    '<span class="om-subject-body"><span class="om-subject-title">حرارة الجسم</span><span class="om-subject-en">Body Temperature</span></span>' +
                    '<span class="om-subject-meta">' + ar(DATA.questions.length) + ' سؤال<br><small>كويز وبطاقات وخريطة</small></span>' +
                '</button>' +
                '<div class="om-soon"><span>نظافة اليدين</span><small>قريبًا</small></div>' +
                '<div class="om-soon"><span>الوقاية الشخصية PPE</span><small>قريبًا</small></div>' +
            '</section>' +
            '<button type="button" class="om-askbar" data-act="ai-ask">' +
                icon('spark', 'om-askbar-ico') + '<span>اسأل أمنية عن أي حاجة في الفصل</span>' + icon('send', 'om-askbar-send') +
            '</button>' +
            (storage.persistent ? '' : '<p class="om-note om-note--warn">النسخة دي شغالة جوه المعاينة، فمفيش حفظ للبيانات هنا. لما تفتحها من اللينك المباشر هتلاقي كل حاجة محفوظة على جهازك.</p>');
    }

    function taskRow(task, where) {
        var assigned = state.timer.taskId === task.id && !task.done;
        return '<div class="om-task' + (task.done ? ' is-done' : '') + (assigned ? ' is-assigned' : '') + '" data-task="' + task.id + '">' +
            '<button type="button" class="om-check' + (task.done ? ' is-on' : '') + '" data-act="task-toggle" data-id="' + task.id + '" aria-label="' + (task.done ? 'شيل علامة الإنجاز' : 'خلصت') + '">' + (task.done ? icon('check') : '') + '</button>' +
            '<span class="om-task-title">' + esc(task.title) + '</span>' +
            (where === 'tasks' ? '<span class="om-task-tools">' +
                '<button type="button" class="om-iconbtn om-iconbtn--sm' + (assigned ? ' is-on' : '') + '" data-act="task-assign" data-id="' + task.id + '" aria-label="' + (assigned ? 'شيلها من الجلسة الجاية' : 'خليها مهمة الجلسة الجاية') + '">' + icon('timer') + '</button>' +
                '<button type="button" class="om-iconbtn om-iconbtn--sm" data-act="task-up" data-id="' + task.id + '" aria-label="طلع لفوق">' + icon('up') + '</button>' +
                '<button type="button" class="om-iconbtn om-iconbtn--sm" data-act="task-down" data-id="' + task.id + '" aria-label="نزّل لتحت">' + icon('down') + '</button>' +
                '<button type="button" class="om-iconbtn om-iconbtn--sm" data-act="task-del" data-id="' + task.id + '" aria-label="امسح المهمة">' + icon('trash') + '</button>' +
            '</span>' : (assigned ? '<span class="om-badge">الجلسة الجاية</span>' : '')) +
        '</div>';
    }

    /* ------------------------------------------------------------ timer view */

    var RING_R = 104;
    var RING_C = 2 * Math.PI * RING_R;

    function timerRemaining() {
        var t = state.timer;
        if (t.running && t.endsAt) return Math.max(0, (t.endsAt - Date.now()) / 1000);
        return Math.max(0, t.remaining);
    }

    function timerTotal() {
        return (state.timer.mode === 'focus' ? state.timer.focusLen : state.timer.breakLen) * 60;
    }

    function viewTimer() {
        var t = state.timer;
        var remaining = timerRemaining();
        var task = nextTask();
        var sessions = state.sessions.slice(-6).reverse();
        var logHTML = sessions.length ? sessions.map(function (s) {
            return '<li class="om-logrow"><span class="om-logdot"></span><span class="om-logtitle">' + esc(s.task || 'جلسة تركيز') + '</span><span class="om-logmeta">' + ar(s.minutes) + ' د · ' + timeText(s.at) + '</span></li>';
        }).join('') : '<li class="om-empty">أول جلسة لسه. دوس ابدأ وهتلاقيها هنا.</li>';

        var presets = [
            { focus: 25, break: 5, big: '٢٥ دقيقة', small: 'بريك ٥' },
            { focus: 50, break: 10, big: '٥٠ دقيقة', small: 'بريك ١٠' }
        ];

        return '' +
            '<header class="om-pagehead"><h1>المؤقت</h1><p>' + (t.mode === 'focus' ? 'وقت التركيز. سيب الموبايل بعيد وابدأ.' : 'وقت البريك. قوم من مكانك شوية.') + '</p></header>' +
            '<div class="om-presets" role="group" aria-label="اختيار مدة الجلسة">' +
                presets.map(function (p) {
                    var on = t.focusLen === p.focus && t.breakLen === p.break;
                    return '<button type="button" class="om-preset' + (on ? ' is-on' : '') + '" data-act="timer-preset" data-focus="' + p.focus + '" data-break="' + p.break + '"><span class="om-preset-b">' + p.big + '</span><span class="om-preset-s">' + p.small + '</span></button>';
                }).join('') +
                '<button type="button" class="om-preset" data-act="timer-custom">مخصص</button>' +
            '</div>' +
            '<div class="om-ringwrap' + (t.mode === 'break' ? ' is-break' : '') + '">' +
                '<svg class="om-ring" viewBox="0 0 240 240" aria-hidden="true">' +
                    '<circle class="om-ring-track" cx="120" cy="120" r="' + RING_R + '"/>' +
                    '<circle class="om-ring-fill" id="om-ring-fill" cx="120" cy="120" r="' + RING_R + '" stroke-dasharray="' + RING_C.toFixed(2) + '" stroke-dashoffset="' + (RING_C * (1 - clamp(remaining / timerTotal(), 0, 1))).toFixed(2) + '"/>' +
                '</svg>' +
                '<div class="om-ringmid">' +
                    '<span class="om-mode" id="om-mode">' + (t.mode === 'focus' ? 'تركيز' : 'بريك') + '</span>' +
                    '<span class="om-time" id="om-time">' + ar(clockText(remaining)) + '</span>' +
                    '<span class="om-ringtask" id="om-ringtask">' + (t.mode === 'focus' && task ? esc(task.title) : (t.mode === 'break' ? 'خد نفس عميق' : 'من غير مهمة')) + '</span>' +
                '</div>' +
            '</div>' +
            '<div class="om-timerbtns">' +
                '<button type="button" class="om-primary om-primary--wide" id="om-timerbtn" data-act="timer-toggle">' +
                    (t.running ? icon('pause', 'om-primary-ico') + 'وقف مؤقت' : icon('play', 'om-primary-ico') + (remaining < timerTotal() && remaining > 0 ? 'كمّل' : 'ابدأ')) +
                '</button>' +
                '<button type="button" class="om-ghostbtn" data-act="timer-reset" aria-label="ابدأ من الأول">' + icon('reset') + '</button>' +
                '<button type="button" class="om-ghostbtn" data-act="timer-skip" aria-label="عدّي المرحلة دي">' + icon('down') + '</button>' +
            '</div>' +
            (t.mode === 'break'
                ? '<p class="om-breakhint">' + icon('spark', 'om-breakhint-ico') + 'قوم اتمدد، اشرب مية، وبص بعيد عن الشاشة ٢٠ ثانية.</p>'
                : '') +
            '<section class="om-stats om-stats--tight">' +
                statChip('النهاردة', ar(minutesToday()) + ' د', 'تركيز') +
                statChip('الأسبوع', ar(minutesWeek()) + ' د', 'آخر ٧ أيام') +
                statChip('جلسات', ar(state.sessions.length), 'من الأول') +
            '</section>' +
            '<section class="om-block">' +
                '<div class="om-blockhead"><h2>آخر الجلسات</h2></div>' +
                '<ul class="om-log">' + logHTML + '</ul>' +
            '</section>';
    }

    function paintTimer() {
        var fill = shell.querySelector('#om-ring-fill');
        var time = shell.querySelector('#om-time');
        if (!fill || !time) return;
        var remaining = timerRemaining();
        var ratio = clamp(remaining / timerTotal(), 0, 1);
        fill.setAttribute('stroke-dashoffset', (RING_C * (1 - ratio)).toFixed(2));
        time.textContent = ar(clockText(remaining));
        var btn = shell.querySelector('#om-timerbtn');
        if (btn) {
            var label = state.timer.running ? 'وقف مؤقت' : (remaining < timerTotal() && remaining > 0 ? 'كمّل' : 'ابدأ');
            btn.innerHTML = (state.timer.running ? icon('pause', 'om-primary-ico') : icon('play', 'om-primary-ico')) + label;
        }
        var mode = shell.querySelector('#om-mode');
        if (mode) mode.textContent = state.timer.mode === 'focus' ? 'تركيز' : 'بريك';
    }

    function beep() {
        try {
            var Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return;
            var ctx = new Ctx();
            [0, 0.18, 0.36].forEach(function (offset, i) {
                var osc = ctx.createOscillator();
                var gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.value = i === 2 ? 784 : 659;
                gain.gain.setValueAtTime(0.0001, ctx.currentTime + offset);
                gain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + offset + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + offset + 0.16);
                osc.connect(gain); gain.connect(ctx.destination);
                osc.start(ctx.currentTime + offset);
                osc.stop(ctx.currentTime + offset + 0.2);
            });
            setTimeout(function () { try { ctx.close(); } catch (e) {} }, 1200);
        } catch (err) { /* sound is a bonus */ }
    }

    function buzz() {
        try { if (navigator.vibrate) navigator.vibrate([90, 70, 90]); } catch (err) { /* ignore */ }
    }

    function startTimer() {
        var t = state.timer;
        if (t.running) return;
        var remaining = timerRemaining();
        if (!remaining || remaining <= 0) remaining = timerTotal();
        t.endsAt = Date.now() + remaining * 1000;
        t.remaining = remaining;
        t.running = true;
        t.finishedAt = null;
        save();
        if (state.view === 'timer') render(); else go('timer');
    }

    function pauseTimer() {
        var t = state.timer;
        if (!t.running) return;
        t.remaining = timerRemaining();
        t.running = false;
        t.endsAt = null;
        save();
        paintTimer();
    }

    function resetTimer() {
        var t = state.timer;
        t.running = false;
        t.endsAt = null;
        t.remaining = timerTotal();
        save();
        paintTimer();
        if (state.view === 'timer') render();
    }

    function setPreset(focus, breakLen) {
        var t = state.timer;
        t.focusLen = focus;
        t.breakLen = breakLen;
        t.preset = focus;
        if (!t.running) {
            t.mode = 'focus';
            t.remaining = focus * 60;
        }
        save();
        render();
    }

    function finishInterval(forced) {
        var t = state.timer;
        t.running = false;
        t.endsAt = null;
        if (t.mode === 'focus') {
            var minutes = t.focusLen;
            var task = nextTask();
            state.sessions.push({
                id: uid('s'),
                at: Date.now(),
                minutes: minutes,
                task: task ? task.title : ''
            });
            t.mode = 'break';
            t.remaining = t.breakLen * 60;
            save();
            if (!forced) { beep(); buzz(); }
            toast('خلصت ' + ar(minutes) + ' دقيقة تركيز. خد بريك ' + ar(t.breakLen) + ' دقايق.');
            if (state.view === 'timer') render();
        } else {
            t.mode = 'focus';
            t.remaining = t.focusLen * 60;
            save();
            if (!forced) { beep(); buzz(); }
            toast('البريك خلص. نرجع نذاكر؟');
            if (state.view === 'timer') render();
        }
    }

    function tick() {
        var t = state.timer;
        if (t.running && t.endsAt && Date.now() >= t.endsAt) {
            finishInterval(false);
            return;
        }
        if (state.view === 'timer' && t.running) paintTimer();
        if (state.view === 'timer' && !t.running) paintTimer();
    }

    /* ------------------------------------------------------------ tasks view */

    function viewTasks() {
        var open = state.tasks.filter(function (t) { return !t.done; });
        var done = state.tasks.filter(function (t) { return t.done; });
        return '' +
            '<header class="om-pagehead"><h1>المهام</h1><p>' + (open.length ? ar(open.length) + ' حاجة مستنياك' : 'كل حاجة خلصت. نضيف حاجة جديدة؟') + '</p></header>' +
            '<div class="om-addrow">' +
                '<input id="om-taskinput" class="om-input" type="text" placeholder="إيه اللي عايز تخلصه؟" autocomplete="off" enterkeyhint="done">' +
                '<button type="button" class="om-addbtn" data-act="task-add" aria-label="ضيف المهمة">' + icon('plus') + '</button>' +
            '</div>' +
            (open.length ? '<ul class="om-tasklist">' + open.map(function (t) { return '<li>' + taskRow(t, 'tasks') + '</li>'; }).join('') + '</ul>'
                : '<p class="om-empty">مفيش مهام. اكتب فوق أول حاجة، ولو مش عارف تبدأ منين ابدأ بأصعب حاجة في الفصل.</p>') +
            (done.length ? '<section class="om-block"><div class="om-blockhead"><h2>خلصت</h2><span class="om-count">' + ar(done.length) + '</span></div>' +
                '<ul class="om-tasklist om-tasklist--done">' + done.map(function (t) { return '<li>' + taskRow(t, 'done') + '</li>'; }).join('') + '</ul></section>' : '') +
            '<p class="om-note">دوس على أيقونة المؤقت جنب أي مهمة عشان تبقى هي مهمة الجلسة الجاية.</p>';
    }

    function addTask(title) {
        var text = String(title || '').trim();
        if (!text) return;
        state.tasks.unshift({ id: uid('t'), title: text, done: false, createdAt: Date.now() });
        if (!state.timer.taskId) state.timer.taskId = state.tasks[0].id;
        save();
        render();
        toast('ضفت: ' + text);
    }

    function moveTask(id, dir) {
        var i = state.tasks.findIndex(function (t) { return t.id === id; });
        if (i < 0) return;
        var j = i + dir;
        if (j < 0 || j >= state.tasks.length) return;
        var tmp = state.tasks[i];
        state.tasks[i] = state.tasks[j];
        state.tasks[j] = tmp;
        save();
        render();
    }

    /* ------------------------------------------------------------ study views */

    function viewStudy() {
        var best = bestScore();
        var attempts = state.attempts.length;
        return '' +
            '<header class="om-pagehead"><h1>مذاكرة</h1><p>فصل حرارة الجسم، بالكويز والبطاقات والخريطة.</p></header>' +
            '<section class="om-subjectcard">' +
                '<span class="om-subject-ico om-subject-ico--lg">' + icon('book') + '</span>' +
                '<div><h2>حرارة الجسم</h2><p>Body Temperature · ' + ar(DATA.questions.length) + ' سؤال</p></div>' +
            '</section>' +
            '<div class="om-tiles">' +
                '<button type="button" class="om-tile" data-act="quiz-start">' + icon('tasks', 'om-tile-ico') +
                    '<span class="om-tile-t">كويز</span><span class="om-tile-s">' + ar(DATA.questions.length) + ' سؤال، تصحيح فوري</span></button>' +
                '<button type="button" class="om-tile" data-act="cards-open">' + icon('cards', 'om-tile-ico') +
                    '<span class="om-tile-t">بطاقات</span><span class="om-tile-s">' + ar(DATA.questions.length) + ' بطاقة تقلبها</span></button>' +
                '<button type="button" class="om-tile" data-act="nav" data-view="map">' + icon('map', 'om-tile-ico') +
                    '<span class="om-tile-t">الخريطة</span><span class="om-tile-s">الفصل كله في خريطة واحدة</span></button>' +
                '<button type="button" class="om-tile" data-act="ai-gen">' + icon('camera', 'om-tile-ico') +
                    '<span class="om-tile-t">صوّر صفحة</span><span class="om-tile-s">أسئلة من صفحة في الملزمة</span></button>' +
            '</div>' +
            '<section class="om-stats om-stats--tight">' +
                statChip('محاولات', ar(attempts), 'كويز') +
                statChip('أحسن نتيجة', best == null ? '—' : ar(best) + '٪', best == null ? 'لسه' : 'من ١٠٠') +
                statChip('ستريك', ar(streakDays()) + ' يوم', 'متواصل') +
            '</section>' +
            '<button type="button" class="om-askbar" data-act="go" data-view="progress">' +
                icon('chart', 'om-askbar-ico') + '<span>شوف تقدمي كامل</span>' + icon('back', 'om-askbar-send') +
            '</button>';
    }

    function startQuiz() {
        state.quiz = { index: 0, answers: [], revealed: false, score: 0, finished: false, wrong: [], order: DATA.questions.map(function (q, i) { return i; }) };
        go('quiz');
    }

    function currentQuestion() {
        var q = state.quiz;
        return DATA.questions[q.order[q.index]];
    }

    function viewQuiz() {
        var q = state.quiz;
        if (!q) { startQuiz(); return ''; }
        if (q.finished) return quizResultHTML();
        var question = currentQuestion();
        var answered = q.answers[q.index];
        var pct = Math.round((q.index / DATA.questions.length) * 100);
        var options = question.options.map(function (opt, i) {
            var cls = 'om-opt';
            if (answered != null) {
                cls += ' is-locked';
                if (i === question.correct) cls += ' is-right';
                else if (i === answered) cls += ' is-wrong';
            }
            return '<button type="button" class="' + cls + '" data-act="quiz-answer" data-i="' + i + '"' + (answered != null ? ' disabled' : '') + '>' +
                '<span class="om-opt-key">' + 'ABCD'[i] + '</span><span class="om-opt-text">' + esc(opt) + '</span></button>';
        }).join('');

        var feedback = '';
        if (answered != null) {
            var right = answered === question.correct;
            feedback = '<div class="om-feedback ' + (right ? 'is-right' : 'is-wrong') + '" id="om-quizfb">' +
                '<p class="om-feedback-h">' + (right ? 'صح عليك' : 'مش صح. الإجابة الصح ' + 'ABCD'[question.correct]) + '</p>' +
                '<p class="om-feedback-en" dir="ltr">' + esc(question.whyEn) + '</p>' +
                '<p class="om-feedback-ar">' + esc(question.whyAr) + '</p>' +
                '<button type="button" class="om-primary" data-act="quiz-next">' + (q.index + 1 >= DATA.questions.length ? 'شوف النتيجة' : 'السؤال اللي بعده') + '</button>' +
            '</div>';
        }

        return '' +
            '<header class="om-quizhead">' +
                '<button type="button" class="om-iconbtn" data-act="go" data-view="study" aria-label="ارجع للمذاكرة">' + icon('back') + '</button>' +
                '<span class="om-quizcount">سؤال ' + ar(q.index + 1) + ' من ' + ar(DATA.questions.length) + '</span>' +
                '<span class="om-quizscore">' + ar(q.score) + ' صح</span>' +
            '</header>' +
            '<div class="om-progress"><span style="width:' + pct + '%"></span></div>' +
            '<section class="om-qcard">' +
                '<p class="om-qtopic">' + esc(question.topicAr) + '</p>' +
                '<h1 class="om-qprompt" dir="ltr">' + esc(question.prompt) + '</h1>' +
                '<div class="om-options" dir="ltr">' + options + '</div>' +
                feedback +
            '</section>';
    }

    function answerQuiz(i) {
        var q = state.quiz;
        if (!q || q.finished || q.answers[q.index] != null) return;
        var question = currentQuestion();
        q.answers[q.index] = i;
        if (i === question.correct) q.score += 1;
        else if (q.wrong.indexOf(question.topic) < 0) q.wrong.push(question.topic);
        render();
    }

    function nextQuiz() {
        var q = state.quiz;
        if (q.index + 1 >= DATA.questions.length) {
            q.finished = true;
            state.attempts.push({
                id: uid('a'),
                at: Date.now(),
                score: q.score,
                total: DATA.questions.length,
                wrong: q.wrong.slice()
            });
            save();
            render();
            return;
        }
        q.index += 1;
        render();
    }

    function quizResultHTML() {
        var q = state.quiz;
        var pct = Math.round((q.score / DATA.questions.length) * 100);
        var topics = q.wrong.length
            ? '<ul class="om-topics">' + q.wrong.map(function (t) { return '<li>' + esc(topicAr(t)) + '</li>'; }).join('') + '</ul>'
            : '<p class="om-good">مفيش حاجة غلط. جرب الكويز تاني بعد يومين عشان تثبّت.</p>';
        return '' +
            '<header class="om-quizhead"><button type="button" class="om-iconbtn" data-act="go" data-view="study" aria-label="ارجع للمذاكرة">' + icon('back') + '</button><span class="om-quizcount">نتيجة الكويز</span><span></span></header>' +
            '<section class="om-result">' +
                '<p class="om-result-num">' + ar(q.score) + '<span>/' + ar(DATA.questions.length) + '</span></p>' +
                '<p class="om-result-pct">' + ar(pct) + '٪</p>' +
                '<p class="om-result-line">' + (pct >= 80 ? 'ده مستوى ممتاز. الفصل ده بقى في جيبك.' : pct >= 50 ? 'كويس. في نقط محتاجة تثبيت، شوفها تحت.' : 'محتاج مراجعة. ابدأ بالخريطة وبعدها ارجع للكويز.') + '</p>' +
                '<div class="om-result-block"><h3>راجع النقط دي</h3>' + topics + '</div>' +
                '<div class="om-resultbtns">' +
                    '<button type="button" class="om-primary" data-act="quiz-start">حل تاني</button>' +
                    '<button type="button" class="om-ghostbtn om-ghostbtn--text" data-act="nav" data-view="map">افتح الخريطة</button>' +
                '</div>' +
            '</section>';
    }

    function viewCards() {
        var index = state.cards.index % DATA.questions.length;
        var question = DATA.questions[index];
        var flipped = !!state.cards.flipped;
        return '' +
            '<header class="om-quizhead">' +
                '<button type="button" class="om-iconbtn" data-act="go" data-view="study" aria-label="ارجع للمذاكرة">' + icon('back') + '</button>' +
                '<span class="om-quizcount">بطاقة ' + ar(index + 1) + ' من ' + ar(DATA.questions.length) + '</span><span></span>' +
            '</header>' +
            '<button type="button" class="om-card' + (flipped ? ' is-flipped' : '') + '" data-act="cards-flip" aria-label="' + (flipped ? 'ارجع للسؤال' : 'اقلب للجواب') + '">' +
                '<span class="om-cardface">' +
                    (flipped
                        ? '<span class="om-cardtag">الجواب</span>' +
                          '<span class="om-cardtext" dir="ltr">' + esc(question.options[question.correct]) + '</span>' +
                          '<span class="om-cardwhy">' + esc(question.whyAr) + '</span>'
                        : '<span class="om-cardtag">' + esc(question.topicAr) + '</span>' +
                          '<span class="om-cardtext" dir="ltr">' + esc(question.prompt) + '</span>' +
                          '<span class="om-cardhint">دوس على البطاقة تقلبها</span>') +
                '</span>' +
            '</button>' +
            '<div class="om-cardnav">' +
                '<button type="button" class="om-ghostbtn om-ghostbtn--text" data-act="cards-prev">اللي قبله</button>' +
                '<button type="button" class="om-primary om-cardnav-main" data-act="cards-next">اللي بعده</button>' +
            '</div>' +
            '<p class="om-note">البطاقات من نفس أسئلة الفصل، والجواب هو الإجابة الصح.</p>';
    }

    /* ----------------------------------------------------------- mind map view */

    var MAP = { size: 1400, root: { x: 700, y: 700 }, branchR: 235, childR: 245, spread: 108, scale: 0.78 };
    var mapR = MAP.branchR;
    var mapCtx = null;

    function nodeById(id) {
        if (id === 'root') return { id: 'root', label: DATA.mindmap.title, en: DATA.mindmap.en, kind: 'root', text: 'الفصل كله على خريطة واحدة: دوس على أي فرع تشوف تفاصيله، وكل نقطة تقدر تسأل أمنية تشرحها بمثال من المستشفى.' };
        var found = null;
        DATA.mindmap.branches.forEach(function (b) {
            if (b.id === id) found = { id: b.id, label: b.label, kind: 'branch', text: b.text, children: b.children };
            b.children.forEach(function (c) {
                if (c.id === id) found = { id: c.id, label: c.label, kind: 'child', text: c.text };
            });
        });
        return found;
    }

    function mapNodes() {
        var nodes = [{ id: 'root', label: DATA.mindmap.title, en: DATA.mindmap.en, kind: 'root', x: MAP.root.x, y: MAP.root.y }];
        var branches = DATA.mindmap.branches;
        var n = branches.length;
        branches.forEach(function (b, i) {
            var a = (-90 + (360 / n) * i) * Math.PI / 180;
            var bx = MAP.root.x + Math.cos(a) * mapR;
            var by = MAP.root.y + Math.sin(a) * mapR;
            nodes.push({ id: b.id, label: b.label, kind: 'branch', x: bx, y: by, parent: 'root' });
            if (state.map.open[b.id]) {
                var kids = b.children;
                var spread = (MAP.spread * Math.PI) / 180;
                var step = kids.length > 1 ? spread / (kids.length - 1) : 0;
                kids.forEach(function (c, j) {
                    var ca = a - spread / 2 + step * j;
                    nodes.push({
                        id: c.id, label: c.label, kind: 'child', parent: b.id,
                        x: bx + Math.cos(ca) * MAP.childR,
                        y: by + Math.sin(ca) * MAP.childR
                    });
                });
            }
        });
        return nodes;
    }

    function viewMap() {
        var openCount = Object.keys(state.map.open).filter(function (k) { return state.map.open[k]; }).length;
        return '' +
            '<header class="om-pagehead om-maphead">' +
                '<div class="om-maphead-top"><h1>خريطة الفصل</h1>' +
                '<button type="button" class="om-ghostbtn om-ghostbtn--text om-fitbtn" data-act="map-fit">' + icon('map', 'om-fitico') + 'الكل</button></div>' +
                '<p>' + (openCount ? 'دوس على أي نقطة تشرحها، أو اقفل الفرع' : 'دوس على أي فرع يفتح تفاصيله') + '</p>' +
            '</header>' +
            '<div class="om-map" id="om-map">' +
                '<div class="om-mapstage" id="om-mapstage">' +
                    '<svg class="om-maplines" id="om-maplines" viewBox="0 0 ' + MAP.size + ' ' + MAP.size + '" width="' + MAP.size + '" height="' + MAP.size + '"></svg>' +
                    '<div class="om-mapnodes" id="om-mapnodes"></div>' +
                '</div>' +
            '</div>' +
            '<p class="om-maphint">اسحب تنقل في الخريطة، وافرد صباعين تكبّر. دوس على أي نقطة تفتح شرحها.</p>';
    }

    function mountMap() {
        var stage = shell.querySelector('#om-mapstage');
        var mapEl = shell.querySelector('#om-map');
        var nodesEl = shell.querySelector('#om-mapnodes');
        var linesEl = shell.querySelector('#om-maplines');
        if (!stage || !mapEl) return;

        mapR = mapEl.clientWidth < 460 ? 160 : MAP.branchR;
        var nodes = mapNodes();
        var nodeHTML = nodes.map(function (n) {
            var isOpen = n.kind === 'branch' && state.map.open[n.id];
            return '<button type="button" class="om-node om-node--' + n.kind + (isOpen ? ' is-open' : '') + '" data-act="map-node" data-id="' + n.id + '" ' +
                'style="left:' + n.x + 'px;top:' + n.y + 'px">' +
                '<span class="om-node-label">' + esc(n.label) + '</span>' +
                (n.en ? '<span class="om-node-en" dir="ltr">' + esc(n.en) + '</span>' : '') +
                (n.kind === 'branch' ? '<span class="om-node-dot">' + (isOpen ? '−' : '+') + '</span>' : '') +
            '</button>';
        }).join('');
        nodesEl.innerHTML = nodeHTML;

        var lines = nodes.filter(function (n) { return n.parent; }).map(function (n) {
            var p = nodes.filter(function (m) { return m.id === n.parent; })[0];
            return '<line x1="' + p.x + '" y1="' + p.y + '" x2="' + n.x + '" y2="' + n.y + '"/>';
        }).join('');
        linesEl.innerHTML = lines;

        var vw = mapEl.clientWidth;
        var vh = mapEl.clientHeight;
        var m = state.map;
        if (!m.ready) {
            m.scale = MAP.scale;
            m.tx = vw / 2 - MAP.root.x * m.scale;
            m.ty = vh / 2 - MAP.root.y * m.scale;
            m.ready = true;
        }
        applyMapTransform(false);

        // pan + pinch + wheel
        var pointers = {};
        var drag = null;

        function localPoint(ev) {
            var rect = mapEl.getBoundingClientRect();
            return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
        }

        function applyScaleAt(newScale, cx, cy) {
            newScale = clamp(newScale, 0.22, 2.2);
            var ratio = newScale / m.scale;
            m.tx = cx - (cx - m.tx) * ratio;
            m.ty = cy - (cy - m.ty) * ratio;
            m.scale = newScale;
            applyMapTransform(false);
        }

        mapEl.addEventListener('wheel', function (ev) {
            ev.preventDefault();
            var p = localPoint(ev);
            applyScaleAt(m.scale * (ev.deltaY < 0 ? 1.12 : 0.89), p.x, p.y);
        }, { passive: false });

        mapEl.addEventListener('pointerdown', function (ev) {
            if (ev.target.closest('[data-act="map-node"]')) return;
            pointers[ev.pointerId] = localPoint(ev);
            if (Object.keys(pointers).length === 1) drag = { x: ev.clientX, y: ev.clientY, tx: m.tx, ty: m.ty, moved: 0 };
        });

        mapEl.addEventListener('pointermove', function (ev) {
            if (!pointers[ev.pointerId]) return;
            pointers[ev.pointerId] = localPoint(ev);
            var ids = Object.keys(pointers);
            if (ids.length >= 2) {
                var a = pointers[ids[0]], b = pointers[ids[1]];
                var dist = Math.hypot(a.x - b.x, a.y - b.y);
                if (m.pinch && m.pinch.dist) {
                    var mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
                    applyScaleAt(m.scale * (dist / m.pinch.dist), mid.x, mid.y);
                }
                m.pinch = { dist: dist };
                drag = null;
                return;
            }
            if (drag) {
                var dx = ev.clientX - drag.x;
                var dy = ev.clientY - drag.y;
                drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(dy));
                m.tx = drag.tx + dx;
                m.ty = drag.ty + dy;
                applyMapTransform(false);
            }
        });

        function endPointer(ev) {
            delete pointers[ev.pointerId];
            if (Object.keys(pointers).length < 2) m.pinch = null;
            if (!Object.keys(pointers).length) drag = null;
        }
        mapEl.addEventListener('pointerup', endPointer);
        mapEl.addEventListener('pointercancel', endPointer);
        mapEl.addEventListener('pointerleave', endPointer);

        mapCtx = { mapEl: mapEl, stage: stage };
    }

    function applyMapTransform(animate) {
        var stage = shell.querySelector('#om-mapstage');
        if (!stage) return;
        var m = state.map;
        stage.style.transition = animate ? 'transform 320ms cubic-bezier(.22,.61,.36,1)' : 'none';
        stage.style.transform = 'translate(' + m.tx.toFixed(1) + 'px,' + m.ty.toFixed(1) + 'px) scale(' + m.scale.toFixed(3) + ')';
    }

    function centerMapOn(x, y, scale, animate) {
        var mapEl = shell.querySelector('#om-map');
        if (!mapEl) return;
        var m = state.map;
        if (scale) m.scale = scale;
        m.tx = mapEl.clientWidth / 2 - x * m.scale;
        m.ty = mapEl.clientHeight / 2 - y * m.scale;
        applyMapTransform(animate !== false);
    }

    function fitMap() {
        var nodes = mapNodes();
        var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        nodes.forEach(function (n) {
            minX = Math.min(minX, n.x - 90); maxX = Math.max(maxX, n.x + 90);
            minY = Math.min(minY, n.y - 40); maxY = Math.max(maxY, n.y + 40);
        });
        var mapEl = shell.querySelector('#om-map');
        if (!mapEl) return;
        var scale = clamp(Math.min(mapEl.clientWidth / (maxX - minX), mapEl.clientHeight / (maxY - minY)) * 0.94, 0.22, 1.4);
        var m = state.map;
        m.scale = scale;
        m.tx = mapEl.clientWidth / 2 - ((minX + maxX) / 2) * scale;
        m.ty = mapEl.clientHeight / 2 - ((minY + maxY) / 2) * scale;
        applyMapTransform(true);
    }

    function tapMapNode(id) {
        var node = nodeById(id);
        if (!node) return;
        if (node.kind === 'branch') {
            var isOpen = !!state.map.open[id];
            state.map.open = {};
            if (!isOpen) state.map.open[id] = true;
            save();
            render();
            if (!isOpen) {
                var branchData = DATA.mindmap.branches.filter(function (b) { return b.id === id; })[0];
                var ids = [id].concat(branchData.children.map(function (c) { return c.id; }));
                var fan = mapNodes().filter(function (n) { return ids.indexOf(n.id) >= 0; });
                var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
                fan.forEach(function (n) {
                    minX = Math.min(minX, n.x - 78); maxX = Math.max(maxX, n.x + 78);
                    minY = Math.min(minY, n.y - 44); maxY = Math.max(maxY, n.y + 44);
                });
                var mapBox = shell.querySelector('#om-map');
                if (mapBox) {
                    var fit = clamp(Math.min(mapBox.clientWidth / (maxX - minX), mapBox.clientHeight / (maxY - minY)) * 0.94, 0.3, 0.95);
                    centerMapOn((minX + maxX) / 2, (minY + maxY) / 2, fit, true);
                }
            } else {
                var self = mapNodes().filter(function (n) { return n.id === id; })[0];
                if (self) centerMapOn(self.x, self.y, 0.82, true);
            }
            openNodeSheet(node);
        } else {
            openNodeSheet(node);
        }
    }

    function openNodeSheet(node) {
        var branch = node.kind === 'branch' ? DATA.mindmap.branches.filter(function (b) { return b.id === node.id; })[0] : null;
        var chips = branch ? '<div class="om-nodechips">' + branch.children.map(function (c) {
            return '<button type="button" class="om-chip" data-act="map-child" data-id="' + c.id + '">' + esc(c.label) + '</button>';
        }).join('') + '</div>' : '';
        openSheet(node.label, '' +
            '<p class="om-sheettext">' + esc(node.text || '') + '</p>' +
            chips +
            '<button type="button" class="om-primary om-primary--wide" data-act="ai-explain" data-id="' + node.id + '">' + icon('spark', 'om-primary-ico') + 'اشرحها لي بمثال من المستشفى</button>' +
            '<div id="om-aiout" class="om-aiout"></div>');
    }

    /* --------------------------------------------------------- progress view */

    function viewProgress() {
        var week = weekMinutes();
        var max = Math.max.apply(null, week.map(function (d) { return d.minutes; }).concat([25]));
        var bars = week.map(function (d) {
            var h = Math.round((d.minutes / max) * 100);
            return '<div class="om-bar' + (d.today ? ' is-today' : '') + '">' +
                '<span class="om-bar-v">' + (d.minutes ? ar(d.minutes) : '') + '</span>' +
                '<span class="om-bar-track"><span class="om-bar-fill" style="height:' + Math.max(d.minutes ? 6 : 2, h) + '%"></span></span>' +
                '<span class="om-bar-l">' + d.label + '</span></div>';
        }).join('');

        var attempts = state.attempts.slice(-5).reverse();
        var attemptsHTML = attempts.length ? '<ul class="om-log">' + attempts.map(function (a) {
            return '<li class="om-logrow"><span class="om-logdot"></span><span class="om-logtitle">كويز · ' + ar(a.score) + '/' + ar(a.total) + '</span><span class="om-logmeta">' + dateText(a.at) + '</span></li>';
        }).join('') + '</ul>' : '<p class="om-empty">لسه مفيش كويز. أول ما تحل واحد هتلاقي نتيجته هنا.</p>';

        var weak = weakTopics();
        var weakHTML = weak.length ? '<ul class="om-topics">' + weak.map(function (w) {
            return '<li><span>' + esc(topicAr(w.topic)) + '</span><small>' + ar(w.count) + ' غلطة</small></li>';
        }).join('') + '</ul>' : '<p class="om-empty">مفيش نقطة ضعيفة واضحة لسه. حل كويز الأول.</p>';

        return '' +
            '<header class="om-quizhead"><button type="button" class="om-iconbtn" data-act="nav" data-view="home" aria-label="ارجع للرئيسية">' + icon('back') + '</button><span class="om-quizcount">تقدمي</span><span></span></header>' +
            '<section class="om-block">' +
                '<div class="om-blockhead"><h2>دقايق المذاكرة</h2><span class="om-count">' + ar(minutesWeek()) + ' د / ٧ أيام</span></div>' +
                '<div class="om-bars">' + bars + '</div>' +
            '</section>' +
            '<section class="om-stats om-stats--tight">' +
                statChip('النهاردة', ar(minutesToday()) + ' د', 'تركيز') +
                statChip('ستريك', ar(streakDays()) + ' يوم', 'متواصل') +
                statChip('جلسات', ar(state.sessions.length), 'كل الوقت') +
            '</section>' +
            '<section class="om-block"><div class="om-blockhead"><h2>نتايج الكويز</h2></div>' + attemptsHTML + '</section>' +
            '<section class="om-block"><div class="om-blockhead"><h2>أضعف نقط</h2></div>' + weakHTML +
                (weak.length ? '<button type="button" class="om-ghostbtn om-ghostbtn--text" data-act="nav" data-view="map">راجعها على الخريطة</button>' : '') +
            '</section>' +
            (storage.persistent ? '<p class="om-note">كل حاجة محفوظة على جهازك لوحده. مفيش حساب ولا سيرفر.</p>'
                : '<p class="om-note om-note--warn">إنت في المعاينة، فالتقدم مش بيتحفظ. من اللينك المباشر كل حاجة بتتحفظ على جهازك.</p>');
    }

    /* --------------------------------------------------------- settings view */

    function wallPreviewHTML() {
        if (wall.mode === 'off') return '<p class="om-note">مفيش خلفية دلوقتي. الخلفية الافتراضية موجودة لو حبيت ترجّعها.</p>';
        var custom = wall.mode === 'custom' && wall.src;
        return '<div class="om-wallprev' + (custom ? '" style="background-image:url(' + wall.src + ')' : ' om-wallprev--default') + '">' +
            '<span class="om-wallprev-tag">' + (custom ? 'صورتك' : 'خلفية أمنية') + '</span></div>';
    }

    function viewSettings() {
        var ai = state.ai;
        var status = ai.key ? (ai.status === 'ok' ? 'المفتاح شغال' : ai.status === 'bad' ? 'المفتاح مش مقبول' : 'المفتاح متسجل، لسه مجربناهوش') : 'مفيش مفتاح';
        return '' +
            '<header class="om-quizhead"><button type="button" class="om-iconbtn" data-act="nav" data-view="home" aria-label="ارجع للرئيسية">' + icon('back') + '</button><span class="om-quizcount">الإعدادات</span><span></span></header>' +
            '<section class="om-block">' +
                '<h2 class="om-h2">الخلفية</h2>' +
                '<p class="om-p">خلفية أمنية صورة جوه التطبيق، وألوانه مأخوذة منها. تقدر تحط صورة من عندك، وبتفضل على جهازك ومش بتترفع لأي مكان.</p>' +
                wallPreviewHTML() +
                '<div class="om-rowbtns">' +
                    '<button type="button" class="om-ghostbtn om-ghostbtn--text" data-act="wall-pick">' + (wall.mode === 'custom' ? 'غيّر الصورة' : 'اختار صورة من جهازك') + '</button>' +
                    (wall.mode === 'default' ? '<button type="button" class="om-ghostbtn om-ghostbtn--text" data-act="wall-clear">شيل الخلفية</button>' : '') +
                    (wall.mode !== 'default' ? '<button type="button" class="om-ghostbtn om-ghostbtn--text" data-act="wall-default">رجّع خلفية أمنية</button>' : '') +
                '</div>' +
                '<input id="om-wallfile" class="om-hidden" type="file" accept="image/*">' +
                '<p class="om-note">' + (storage.persistent ? 'اختيارك محفوظ على الجهاز ده لوحده.' : 'إنت في المعاينة، فالتغيير هيفضل دلوقتي بس ومش هيتحفظ.') + '</p>' +
            '</section>' +
            '<section class="om-block">' +
                '<h2 class="om-h2">مفتاح Gemini</h2>' +
                '<p class="om-p">أمنية بتستخدم مفتاحك إنت، ومش بيتبعت لأي حد غير جوجل. بيتحفظ على جهازك بس.</p>' +
                '<div class="om-addrow">' +
                    '<input id="om-keyinput" class="om-input om-input--mono" type="password" dir="ltr" placeholder="AIza..." autocomplete="off" value="' + esc(ai.key) + '">' +
                    '<button type="button" class="om-addbtn" data-act="ai-key-save" aria-label="احفظ المفتاح">' + icon('check') + '</button>' +
                '</div>' +
                '<p class="om-status om-status--' + (ai.status || 'idle') + '">' + esc(status) + (ai.note ? ' · ' + esc(ai.note) : '') + '</p>' +
                '<div class="om-rowbtns">' +
                    '<button type="button" class="om-ghostbtn om-ghostbtn--text" data-act="ai-key-test">جرب المفتاح</button>' +
                    (ai.key ? '<button type="button" class="om-ghostbtn om-ghostbtn--text" data-act="ai-key-clear">امسح المفتاح</button>' : '') +
                '</div>' +
            '</section>' +
            '<section class="om-block">' +
                '<h2 class="om-h2">إزاي تجيب مفتاح مجاني</h2>' +
                '<ol class="om-steps">' +
                    '<li>افتح <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">aistudio.google.com/apikey</a> من المتصفح.</li>' +
                    '<li>ادخل بحساب جوجل، ودوس Create API key.</li>' +
                    '<li>انسخ المفتاح اللي هيظهر (بيبدأ بـ AIza) والصقه فوق.</li>' +
                '</ol>' +
                '<p class="om-note">الخطة المجانية كفاية للمذاكرة. لو خلصت الحصة، استنى شوية أو استخدم مفتاح تاني.</p>' +
            '</section>' +
            '<section class="om-block">' +
                '<h2 class="om-h2">من غير مفتاح</h2>' +
                '<p class="om-p">الكويز والبطاقات والخريطة والمؤقت والمهام شغالين عادي من غير أي مفتاح. المفتاح بيفتح بس: شرح أي نقطة بمثال من المستشفى، وتوليد أسئلة من صفحة، وصندوق السؤال الحر.</p>' +
            '</section>' +
            '<p class="om-note">' + (storage.persistent ? 'المفتاح محفوظ على الجهاز ده لوحده.' : 'إنت في المعاينة، فالمفتاح مش هيتحفظ بعد ما تقفل الصفحة.') + '</p>';
    }

    /* ------------------------------------------------------------------- AI */

    var AI_BASE = 'https://generativelanguage.googleapis.com/v1beta';

    function noKeyNote() {
        return '<div class="om-keynote">' +
            '<p class="om-keynote-h">' + icon('spark', 'om-keynote-ico') + 'الحتة دي محتاجة مفتاح Gemini</p>' +
            '<p>المفتاح مجاني من جوجل، وبيتحفظ على جهازك لوحده. من غير مفتاح كل حاجة تانية في أمنية شغالة عادي.</p>' +
            '<button type="button" class="om-primary om-primary--wide" data-act="ai-open-settings">إزاي أجيب مفتاح؟</button>' +
            '</div>';
    }

    function aiErrorText(err) {
        if (!err) return 'حصلت مشكلة مش معروفة.';
        if (err.code === 'nokey') return 'محتاج مفتاح الأول.';
        if (err.status === 400) return 'المفتاح غلط أو الطلب مش مقبول. جرب تنسخه تاني.';
        if (err.status === 403) return 'المفتاح ده مش مسموح له يستخدم الموديل. جرب تعمل مفتاح جديد.';
        if (err.status === 429) return 'خلصت الحصة المجانية دلوقتي. استنى دقيقة وجرب تاني.';
        if (err.status === 404) return 'الموديل مش متاح للمفتاح ده. جرب تحفظ المفتاح من الإعدادات تاني.';
        return err.message || 'معرفتش أوصل لجوجل. اتأكد من النت وجرب تاني.';
    }

    function aiPickModel(key) {
        return fetch(AI_BASE + '/models?key=' + encodeURIComponent(key)).then(function (res) {
            if (!res.ok) {
                var err = new Error('models ' + res.status);
                err.status = res.status;
                throw err;
            }
            return res.json();
        }).then(function (data) {
            var list = (data.models || []).filter(function (m) {
                return (m.supportedGenerationMethods || []).indexOf('generateContent') >= 0;
            });
            var scored = list.map(function (m) {
                var name = m.name.replace(/^models\//, '');
                var score = 0;
                if (/flash/i.test(name)) score += 4;
                if (/2\.5|3\./.test(name)) score += 2;
                if (/thinking|lite|exp|preview/i.test(name)) score -= 3;
                return { name: name, score: score };
            }).sort(function (a, b) { return b.score - a.score; });
            return scored.length ? scored[0].name : null;
        });
    }

    function aiAsk(parts, opts) {
        opts = opts || {};
        var key = state.ai.key;
        if (!key) return Promise.reject({ code: 'nokey' });
        var ready = state.ai.model ? Promise.resolve(state.ai.model) : aiPickModel(key).then(function (model) {
            if (!model) {
                var err = new Error('مفيش موديل متاح للمفتاح ده.');
                err.status = 404;
                throw err;
            }
            state.ai.model = model;
            state.ai.status = 'ok';
            save();
            return model;
        });
        return ready.then(function (model) {
            var body = {
                contents: [{ role: 'user', parts: parts }],
                generationConfig: { temperature: 0.65, maxOutputTokens: opts.max || 1600 }
            };
            if (opts.json) body.generationConfig.responseMimeType = 'application/json';
            return fetch(AI_BASE + '/models/' + model + ':generateContent?key=' + encodeURIComponent(key), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            }).then(function (res) {
                if (!res.ok) {
                    var err = new Error('generate ' + res.status);
                    err.status = res.status;
                    state.ai.status = res.status === 400 || res.status === 403 ? 'bad' : state.ai.status;
                    save();
                    throw err;
                }
                return res.json();
            });
        }).then(function (data) {
            var candidate = (data.candidates || [])[0] || {};
            var parts = ((candidate.content || {}).parts || []).map(function (p) { return p.text || ''; });
            var text = parts.join('\n').trim();
            if (!text) {
                var err = new Error('جوجل رجّع رد فاضي. جرب تصيغ السؤال بشكل تاني.');
                throw err;
            }
            return text;
        });
    }

    function aiWrite(container, html) {
        if (!container) return;
        container.innerHTML = html;
    }

    function aiLoading(container, label) {
        aiWrite(container, '<p class="om-ailoading"><span class="om-spinner"></span>' + esc(label || 'بفكر…') + '</p>');
    }

    function aiTextHTML(text) {
        return '<div class="om-aitext">' + esc(text).replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br>').replace(/^/, '<p>') + '</p></div>';
    }

    function explainNode(id) {
        var node = nodeById(id);
        var out = sheetBody() && shell.querySelector('#om-aiout');
        if (!state.ai.key) { aiWrite(out, noKeyNote()); return; }
        aiLoading(out, 'بشرحلك النقطة دي…');
        var prompt = 'إنت مدرّس تمريض مصري. اشرح النقطة دي لطالب سنة أولى تمريض: "' + node.label + '".\n' +
            'المعنى اللي في الكتاب: ' + (node.text || '') + '\n' +
            'اكتب ٤ لـ ٦ سطور بالمصري العامي، وبعدهم سطر واحد فيه مثال من شغل المستشفى (مريض، إجراء، رقم). ' +
            'متضيفش معلومات مش في الكتاب، ولو النقطة ناقصة قول إنها محتاجة مراجعة من الملزمة. من غير مقدمات ولا نقاط كتير.';
        aiAsk([{ text: prompt }]).then(function (text) {
            aiWrite(out, aiTextHTML(text));
        }).catch(function (err) {
            aiWrite(out, '<p class="om-aierror">' + esc(aiErrorText(err)) + '</p>');
        });
    }

    function openAskSheet() {
        openSheet('اسأل أمنية', '' +
            '<p class="om-sheettext">أي حاجة في الفصل، أو أي حاجة واقفة معاك في المذاكرة.</p>' +
            '<div class="om-askrow">' +
                '<textarea id="om-askinput" class="om-input om-input--area" rows="2" placeholder="مثال: إزاي أفرق بين conduction و convection؟"></textarea>' +
                '<button type="button" class="om-addbtn" data-act="ai-ask-send" aria-label="ابعت السؤال">' + icon('send') + '</button>' +
            '</div>' +
            '<div class="om-aiout" id="om-aiout"></div>' +
            (state.ai.key ? '' : noKeyNote()));
    }

    function sendAsk() {
        var input = shell.querySelector('#om-askinput');
        var out = shell.querySelector('#om-aiout');
        if (!input) return;
        var question = input.value.trim();
        if (!question) { input.focus(); return; }
        if (!state.ai.key) { aiWrite(out, noKeyNote()); return; }
        aiLoading(out, 'بفكر في سؤالك…');
        var prompt = 'إنت مساعد مذاكرة لطالب سنة أولى تمريض في مصر، والفصل اللي بيذاكره هو حرارة الجسم (Body Temperature).\n' +
            'السؤال: ' + question + '\n' +
            'جاوب بالمصري، مختصر ومباشر، وبمثال من المستشفى لو ينفع. لو السؤال مالوش علاقة بالتمريض، رجّعه بلطف للفصل.';
        aiAsk([{ text: prompt }]).then(function (text) {
            aiWrite(out, aiTextHTML(text));
        }).catch(function (err) {
            aiWrite(out, '<p class="om-aierror">' + esc(aiErrorText(err)) + '</p>');
        });
    }

    function openGenerateSheet() {
        openSheet('أسئلة من صفحة', '' +
            '<p class="om-sheettext">صوّر صفحة من الملزمة، أو الصق النص، وأمنية تعمل منه أسئلة على نفس الطريقة.</p>' +
            '<input id="om-photo" type="file" accept="image/*" capture="environment" class="om-hidden">' +
            '<button type="button" class="om-tile om-tile--wide" data-act="ai-gen-photo">' + icon('camera', 'om-tile-ico') +
                '<span class="om-tile-t">صوّر الصفحة</span><span class="om-tile-s">بتفتح كاميرا الموبايل</span></button>' +
            '<div class="om-askrow">' +
                '<textarea id="om-geninput" class="om-input om-input--area" rows="4" placeholder="أو الصق نص الصفحة هنا…"></textarea>' +
            '</div>' +
            '<button type="button" class="om-primary om-primary--wide" data-act="ai-gen-text">' + icon('spark', 'om-primary-ico') + 'اعمل الأسئلة</button>' +
            '<div class="om-aiout" id="om-aiout"></div>' +
            (state.ai.key ? '' : noKeyNote()));
    }

    var GEN_PROMPT = 'اقرأ النص أو الصورة دي من ملزمة تمريض (فصل حرارة الجسم) وطلع منها ٥ أسئلة اختيار من متعدد.\n' +
        'الشروط: الأسئلة بالإنجليزي زي أسئلة الكتاب، كل سؤال ٤ اختيارات وواحد بس صح، ومفيش سؤال إجابته مش موجودة في النص.\n' +
        'رجّع JSON فقط بالشكل ده: [{"prompt":"...","options":["...","...","...","..."],"correct":0,"whyAr":"شرح بالمصري"}]';

    function parseGenerated(text) {
        var start = text.indexOf('[');
        var end = text.lastIndexOf(']');
        if (start < 0 || end <= start) return null;
        var slice = text.slice(start, end + 1);
        var items;
        try { items = JSON.parse(slice); } catch (err) { return null; }
        if (!Array.isArray(items)) return null;
        return items.filter(function (item) {
            return item && typeof item.prompt === 'string' && Array.isArray(item.options) && item.options.length >= 2 &&
                typeof item.correct === 'number' && item.correct >= 0 && item.correct < item.options.length;
        }).slice(0, 8);
    }

    function generateFrom(parts, out) {
        aiLoading(out, 'بقرأ وأعمل الأسئلة…');
        aiAsk(parts, { json: true, max: 2200 }).then(function (text) {
            var items = parseGenerated(text);
            if (!items || !items.length) {
                aiWrite(out, '<p class="om-aierror">مقدرتش أطلع أسئلة من اللي اتبعت. جرب صورة أوضح أو نص أطول.</p>');
                return;
            }
            state.generated = { items: items, answers: {} };
            renderGenerated(out);
        }).catch(function (err) {
            aiWrite(out, '<p class="om-aierror">' + esc(aiErrorText(err)) + '</p>');
        });
    }

    function renderGenerated(out) {
        var gen = state.generated;
        if (!gen) return;
        var html = '<p class="om-genh">' + ar(gen.items.length) + ' أسئلة من الصفحة دي</p>' + gen.items.map(function (item, qi) {
            var answered = gen.answers[qi];
            var options = item.options.map(function (opt, oi) {
                var cls = 'om-opt om-opt--sm';
                if (answered != null) {
                    cls += ' is-locked';
                    if (oi === item.correct) cls += ' is-right';
                    else if (oi === answered) cls += ' is-wrong';
                }
                return '<button type="button" class="' + cls + '" data-act="gen-answer" data-q="' + qi + '" data-i="' + oi + '">' +
                    '<span class="om-opt-key">' + 'ABCD'[oi] + '</span><span class="om-opt-text">' + esc(opt) + '</span></button>';
            }).join('');
            return '<div class="om-genq"><p class="om-genq-p" dir="ltr">' + ar(qi + 1) + '. ' + esc(item.prompt) + '</p>' +
                '<div class="om-options" dir="ltr">' + options + '</div>' +
                (answered != null && item.whyAr ? '<p class="om-genwhy">' + esc(item.whyAr) + '</p>' : '') + '</div>';
        }).join('');
        aiWrite(out, html);
    }

    function shrinkImage(file) {
        return new Promise(function (resolve, reject) {
            var reader = new FileReader();
            reader.onerror = function () { reject(new Error('مقدرتش أقرا الصورة.')); };
            reader.onload = function () {
                var img = new Image();
                img.onerror = function () { reject(new Error('الصورة مش واضحة.')); };
                img.onload = function () {
                    var max = 1280;
                    var scale = Math.min(1, max / Math.max(img.width, img.height));
                    var canvas = document.createElement('canvas');
                    canvas.width = Math.round(img.width * scale);
                    canvas.height = Math.round(img.height * scale);
                    var ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    var dataUrl = canvas.toDataURL('image/jpeg', 0.82);
                    resolve({ data: dataUrl.split(',')[1], mime: 'image/jpeg' });
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        });
    }

    /* --------------------------------------------------------------- actions */

    function onAction(act, el) {
        var id = el.dataset.id;
        var view = el.dataset.view;
        switch (act) {
            case 'nav':
            case 'go':
                if (view === 'map') { state.map.ready = false; }
                go(view);
                break;
            case 'sheet-close':
                closeSheet();
                break;
            case 'timer-start':
                if (state.view !== 'timer') { go('timer'); }
                startTimer();
                break;
            case 'timer-toggle':
                if (state.timer.running) pauseTimer(); else startTimer();
                break;
            case 'timer-reset':
                resetTimer();
                break;
            case 'timer-skip':
                finishInterval(true);
                break;
            case 'timer-preset':
                setPreset(+el.dataset.focus, +el.dataset.break);
                break;
            case 'timer-custom':
                openSheet('مدة مخصصة', '' +
                    '<p class="om-sheettext">حدد مدة التركيز ومدة البريك.</p>' +
                    '<label class="om-field"><span>تركيز (دقايق)</span><input id="om-cfocus" class="om-input" type="number" inputmode="numeric" min="5" max="120" value="' + state.timer.focusLen + '"></label>' +
                    '<label class="om-field"><span>بريك (دقايق)</span><input id="om-cbreak" class="om-input" type="number" inputmode="numeric" min="1" max="60" value="' + state.timer.breakLen + '"></label>' +
                    '<button type="button" class="om-primary om-primary--wide" data-act="timer-custom-save">تمام</button>');
                break;
            case 'timer-custom-save':
                var f = parseInt((shell.querySelector('#om-cfocus') || {}).value, 10);
                var b = parseInt((shell.querySelector('#om-cbreak') || {}).value, 10);
                closeSheet();
                setPreset(clamp(isNaN(f) ? 25 : f, 5, 120), clamp(isNaN(b) ? 5 : b, 1, 60));
                break;
            case 'task-add':
                var input = shell.querySelector('#om-taskinput');
                if (input) { addTask(input.value); input.value = ''; }
                break;
            case 'task-quick':
                addTask(el.dataset.title);
                break;
            case 'task-toggle':
                state.tasks.forEach(function (t) { if (t.id === id) t.done = !t.done; });
                save(); render();
                break;
            case 'task-assign':
                state.timer.taskId = state.timer.taskId === id ? null : id;
                save(); render();
                toast(state.timer.taskId ? 'المهمة دي بقت مهمة الجلسة الجاية.' : 'شيلناها من الجلسة الجاية.');
                break;
            case 'task-up':
                moveTask(id, -1);
                break;
            case 'task-down':
                moveTask(id, 1);
                break;
            case 'task-del':
                state.tasks = state.tasks.filter(function (t) { return t.id !== id; });
                if (state.timer.taskId === id) state.timer.taskId = null;
                save(); render();
                break;
            case 'quiz-start':
                startQuiz();
                break;
            case 'quiz-answer':
                answerQuiz(+el.dataset.i);
                break;
            case 'quiz-next':
                nextQuiz();
                break;
            case 'cards-open':
                state.cards.flipped = false;
                go('cards');
                break;
            case 'cards-flip':
                state.cards.flipped = !state.cards.flipped;
                save(); render();
                break;
            case 'cards-next':
                state.cards.index = (state.cards.index + 1) % DATA.questions.length;
                state.cards.flipped = false;
                save(); render();
                break;
            case 'cards-prev':
                state.cards.index = (state.cards.index - 1 + DATA.questions.length) % DATA.questions.length;
                state.cards.flipped = false;
                save(); render();
                break;
            case 'map-node':
                tapMapNode(id);
                break;
            case 'map-child':
                var child = nodeById(id);
                if (child) {
                    closeSheet();
                    setTimeout(function () { openNodeSheet(child); }, 200);
                }
                break;
            case 'map-fit':
                fitMap();
                break;
            case 'ai-explain':
                explainNode(id);
                break;
            case 'ai-ask':
                openAskSheet();
                break;
            case 'ai-ask-send':
                sendAsk();
                break;
            case 'ai-open-settings':
                closeSheet();
                go('settings');
                break;
            case 'ai-gen':
                openGenerateSheet();
                break;
            case 'ai-gen-photo':
                var photo = shell.querySelector('#om-photo');
                if (photo) photo.click();
                break;
            case 'ai-gen-text':
                var ta = shell.querySelector('#om-geninput');
                var out = shell.querySelector('#om-aiout');
                if (!state.ai.key) { aiWrite(out, noKeyNote()); return; }
                var text = ta ? ta.value.trim() : '';
                if (text.length < 40) { aiWrite(out, '<p class="om-aierror">الصق نص أطول شوية (٤٠ حرف على الأقل) أو صوّر الصفحة.</p>'); return; }
                generateFrom([{ text: GEN_PROMPT + '\n\nالنص:\n' + text }], out);
                break;
            case 'gen-answer':
                if (!state.generated) return;
                var qi = +el.dataset.q;
                if (state.generated.answers[qi] != null) return;
                state.generated.answers[qi] = +el.dataset.i;
                renderGenerated(shell.querySelector('#om-aiout'));
                break;
            case 'wall-pick':
                var wallInput = shell.querySelector('#om-wallfile');
                if (wallInput) wallInput.click();
                break;
            case 'wall-clear':
                clearWall();
                break;
            case 'wall-default':
                useDefaultWall();
                break;
            case 'ai-key-save':
                var keyInput = shell.querySelector('#om-keyinput');
                var value = keyInput ? keyInput.value.trim() : '';
                state.ai.key = value;
                state.ai.model = '';
                state.ai.status = value ? 'idle' : '';
                state.ai.note = '';
                save();
                if (value) testKey(true); else render();
                break;
            case 'ai-key-test':
                testKey(false);
                break;
            case 'ai-key-clear':
                state.ai = { key: '', model: '', status: '', note: '' };
                save(); render();
                toast('مسحنا المفتاح من الجهاز.');
                break;
        }
    }

    function testKey(silent) {
        if (!state.ai.key) { toast('مفيش مفتاح لسه.'); return; }
        state.ai.status = 'idle';
        state.ai.note = 'بنجرب…';
        render();
        aiPickModel(state.ai.key).then(function (model) {
            if (!model) throw new Error('مفيش موديل');
            state.ai.model = model;
            state.ai.status = 'ok';
            state.ai.note = 'الموديل: ' + model;
            save(); render();
            if (!silent) toast('المفتاح شغال.');
        }).catch(function (err) {
            state.ai.status = 'bad';
            state.ai.note = aiErrorText(err);
            save(); render();
        });
    }

    /* ------------------------------------------------------------------ boot */

    function createApp(rootEl, opts) {
        opts = opts || {};
        root = rootEl;
        if (!root) return null;
        root.classList.add('om-app');
        root.setAttribute('dir', 'rtl');
        if (opts.height) {
            root.classList.add('om-app--fixed');
            root.style.height = opts.height;
        }
        root.innerHTML = shellHTML();
        shell = root;

        restore();
        loadWall();
        applyWall();
        ensureWallTone();

        if (state.timer.running && state.timer.endsAt && Date.now() >= state.timer.endsAt) {
            finishInterval(true);
        }

        root.addEventListener('click', function (ev) {
            var target = ev.target.closest('[data-act]');
            if (!target || !root.contains(target)) return;
            if (target.disabled) return;
            ev.preventDefault();
            onAction(target.dataset.act, target);
        });

        root.addEventListener('keydown', function (ev) {
            if (ev.key !== 'Enter') return;
            if (ev.target.id === 'om-taskinput') {
                ev.preventDefault();
                addTask(ev.target.value);
                ev.target.value = '';
            } else if (ev.target.id === 'om-askinput' && (ev.ctrlKey || ev.metaKey)) {
                ev.preventDefault();
                sendAsk();
            } else if (ev.target.id === 'om-keyinput') {
                ev.preventDefault();
                onAction('ai-key-save', ev.target);
            }
        });

        root.addEventListener('change', function (ev) {
            if (ev.target.id === 'om-wallfile') {
                var picked = ev.target.files && ev.target.files[0];
                ev.target.value = '';
                if (picked) setWallFromFile(picked);
                return;
            }
            if (ev.target.id === 'om-photo' && ev.target.files && ev.target.files[0]) {
                var out = shell.querySelector('#om-aiout');
                aiLoading(out, 'ببص على الصورة…');
                shrinkImage(ev.target.files[0]).then(function (img) {
                    generateFrom([
                        { text: GEN_PROMPT },
                        { inlineData: { mimeType: img.mime, data: img.data } }
                    ], out);
                }).catch(function (err) {
                    aiWrite(out, '<p class="om-aierror">' + esc(err.message || 'الصورة مش واضحة.') + '</p>');
                });
            }
        });

        render();
        setInterval(tick, 500);
        return {
            destroy: function () { root.innerHTML = ''; }
        };
    }

    window.Omnia = { createApp: createApp, go: go, render: render, save: save, tapMapNode: tapMapNode, state: state, data: DATA };

    if (!window.__OMNIA_NO_AUTO) {
        var boot = function () {
            var el = document.getElementById('omnia-root');
            if (el) createApp(el);
        };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
        else boot();
    }
})();
