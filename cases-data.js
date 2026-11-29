/**
 * OSCE Clinical Steps - Comprehensive Bilingual Medical Cases Database
 * Full coverage across all 6 core medical internship specialties:
 * Cardiology, Pulmonology, General Surgery, Neurology, Pediatrics, OB/GYN
 */

window.OSCE_SPECIALTIES = [
  { id: 'all', nameAr: 'الكل', nameEn: 'All', icon: '🩺' },
  { id: 'cardio', nameAr: 'القلب', nameEn: 'Cardiology', icon: '❤️' },
  { id: 'resp', nameAr: 'الصدرية', nameEn: 'Pulmonology', icon: '🫁' },
  { id: 'surg', nameAr: 'الجراحة', nameEn: 'Surgery', icon: '🔪' },
  { id: 'neuro', nameAr: 'الأعصاب', nameEn: 'Neurology', icon: '🧠' },
  { id: 'peds', nameAr: 'الأطفال', nameEn: 'Pediatrics', icon: '👶' },
  { id: 'obgyn', nameAr: 'النساء والتوليد', nameEn: 'OB/GYN', icon: '🤰' }
];

window.DEFAULT_OSCE_CASES = [
  {
    id: 'case-cardio-acs',
    specialty: 'cardio',
    stationNumber: 1,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ القلب',
    titleAr: 'ألم الصدر الحاد (Acute Coronary Syndrome)',
    titleEn: 'Acute Chest Pain - SOCRATES & ACS Protocol',
    stationTypeAr: 'تاريخ مرضي وتدبير طارئ',
    candidateInstructionsAr: 'رجل 55 عاماً في الطوارئ يشكو من ألم عاصر بمنتصف الصدر منذ 45 دقيقة. خذ تاريخاً مرضياً مركزاً (SOCRATES)، حدد عوامل الخطورة، وابدأ خطة الطوارئ.',
    patientProfile: {
      name: 'أحمد محمود',
      age: '55 سنة',
      chiefComplaint: 'ألم عاصر بمنتصف الصدر منذ 45 دقيقة'
    },
    vitals: {
      bp: '155/95',
      hr: '108 bpm',
      rr: '22 /min',
      temp: '37.1°C',
      spo2: '95%'
    },
    redFlags: [
      'ألم يمتد للذراع الأيسر أو الفك مع تعرق غزير وغثيان (Crushing pain + Diaphoresis)',
      'تأخير رسم القلب (12-Lead ECG) لأكثر من 10 دقائق من وصول المريض',
      'إعطاء النيترات (GTN) دون السؤال عن تناول مثبطات PDE-5 (مثل Sildenafil) أو مع هبوط الضغط',
      'إغفال استبعاد انسلاخ الأورطي (Aortic Dissection) والجلطة الرئوية (PE)'
    ],
    clinicalPearls: 'قاعدة ذهبية لطبيب الامتياز: أي ألم صدر حاد يستلزم 12-Lead ECG خلال أقل من 10 دقائق! لا تعطِ أكسجين روتيني في الـ ACS إلا إذا كان التشبع SpO2 أقل من 90-94%.',
    steps: [
      {
        stageTitleEn: '1. Introduction & Stability (التعريف وتقييم الاستقرار)',
        patientSay: 'آه يا دكتور... صدري كأن فيه صخرة كاتمة على نفسي من نص ساعة ومش قادر آخد نفسي!',
        systemAsk: 'المريض يتألم في الطوارئ. ما هي خطوتك الأولى وفق معايير الـ OSCE؟',
        clinicalNote: 'WIPER + Rapid ABCDE stability assessment before detailed questioning.',
        options: [
          {
            text: 'أعقم يدي، أعرف بنفسي، أتأكد من هوية المريض واستقرار (ABCDE) والعلامات الحيوية، وأطمئنه لبدء أسئلة سريعة ومركزة',
            correct: true,
            feedback: '✅ ممتاز! بدأت بالتعريف وتأمين استقرار المريض (ABCDE) وتهدئته.'
          },
          {
            text: 'أعطيه مسكن مورفين فوراً قبل أخذ أي بيانات أو علامات حيوية',
            correct: false,
            feedback: '❌ خطأ: يجب أولاً التعريف بالنفس والتأكد من العلامات الحيوية والحساسية قبل إعطاء أي دواء.'
          },
          {
            text: 'أرسله لقسم الأشعة المقطعية قبل سماع شكواه أو عمل رسم قلب',
            correct: false,
            feedback: '❌ خطر على المريض: نقل مريض ألم صدر حاد قبل عمل ECG وتقييم أولي غير آمن.'
          }
        ]
      },
      {
        stageTitleEn: '2. Pain Analysis - SOCRATES (تحليل الألم)',
        patientSay: 'اسمي أحمد يا دكتور... الألم في نص صدري، بدأ فجأة وأنا طالع السلم من 45 دقيقة ومش راضي يروح حتى لما قعدت.',
        systemAsk: 'ما هي أهم الأسئلة لاستكمال تحليل الألم بنظام SOCRATES؟',
        clinicalNote: 'Character (Crushing/Heavy), Radiation (Left arm/jaw), Associations (Sweating, nausea, dyspnea), Severity (1-10).',
        options: [
          {
            text: 'أسأل عن طبيعة الألم (Character)، وهل يسمّع في الذراع الأيسر أو الفك (Radiation)، وهل يصاحبه تعرق أو غثيان (Associations)، وشدته من 10',
            correct: true,
            feedback: '✅ إجابة مثالية! استكملت عناصر SOCRATES المميزة لآلام الشرايين التاجية.'
          },
          {
            text: 'أسأله فقط عن نوع الأكل الذي تناوله بالأمس',
            correct: false,
            feedback: '❌ غير كافٍ: إغفال امتداد الألم للذراع الأيسر والتعرق يفقدك تشخيص الجلطة القلبية.'
          }
        ]
      },
      {
        stageTitleEn: '3. Life-Threatening Differentials (التشخيص التفريقي الحرج)',
        patientSay: 'فعلاً الألم بيسمّع في دراعي الشمال ورقبتي، وعرقان جداً وحاسس بغثيان، وشدته 9 من 10!',
        systemAsk: 'كيف تستبعد الأسباب القاتلة الأخرى لألم الصدر الحاد؟',
        clinicalNote: 'Rule out Aortic Dissection (tearing back pain) & Pulmonary Embolism (pleuritic pain, DVT, hemoptysis).',
        options: [
          {
            text: 'أسأل هل الألم يمزق ويمتد للظهر (Aortic Dissection)، أو يزداد مع الشهيق ومصاحب لكحة دم أو تورم بالساق (Pulmonary Embolism)',
            correct: true,
            feedback: '✅ رائع! استبعاد انسلاخ الأورطي والجلطة الرئوية يميز الطبيب المتقن في الأوسكي.'
          },
          {
            text: 'أسأله عن آلام المفاصل المزمنة أو الصداع النصفي',
            correct: false,
            feedback: '❌ خارج السياق الطارئ لمحطة ألم الصدر.'
          }
        ]
      },
      {
        stageTitleEn: '4. Risk Factors & Contraindications (عوامل الخطورة والأدوية)',
        patientSay: 'لا يا دكتور مفيش كحة ولا ألم في الظهر، هي كتمة وعصر في نص الصدر.',
        systemAsk: 'ماذا ستسأل في التاريخ المرضي والدوائي قبل إعطاء علاج الطوارئ؟',
        clinicalNote: 'CAD Risk Factors (HTN, DM, Smoking, Family Hx) + Aspirin Allergy + Recent PDE-5 inhibitors (Sildenafil).',
        options: [
          {
            text: 'أسأل عن الضغط، السكر، التدخين، التاريخ العائلي، حساسية الأسبرين، وأي أدوية تناولها مؤخراً (مثل Sildenafil قبل إعطاء النيترات)',
            correct: true,
            feedback: '✅ نقطة ذهبية! التأكد من عدم تناول Sildenafil يحمي المريض من هبوط ضغط قاتل مع النيتروجليسرين.'
          },
          {
            text: 'أسأل فقط عن عمليات الطفولة دون السؤال عن الحساسية أو الأدوية',
            correct: false,
            feedback: '❌ ناقص: يجب معرفة عوامل خطورة القلب وحساسية الأسبرين.'
          }
        ]
      },
      {
        stageTitleEn: '5. Immediate ECG & ACS Management (التدبير الإسعافي الفوري)',
        patientSay: 'أنا بدخن من 20 سنة وعندي ضغط وسكر، ومش باخد أدوية تانية ولا عندي حساسية.',
        systemAsk: 'ما هي الفحوصات الفورية وخطة العلاج الأولية الآن؟',
        clinicalNote: '12-Lead ECG < 10 mins, Cardiac Troponin, Aspirin 300mg chewed, P2Y12 inhibitor, Sublingual GTN, Morphine if needed.',
        options: [
          {
            text: 'عمل 12-Lead ECG خلال 10 دقائق، سحب Troponin، توصيل مونيتور، وإعطاء Aspirin 300mg مضغاً + Nitroglycerin تحت اللسان + مسكن للألم',
            correct: true,
            feedback: '✅ إجابة احترافية متكاملة! أنهيت المحطة بنجاح كامل.'
          },
          {
            text: 'إعطاء مضاد حيوي وحجز المريض لعمل رسم قلب غداً صباحاً',
            correct: false,
            feedback: '❌ خطأ جسيم: تأخير الـ ECG والأسبرين يؤدي لتلف عضلة القلب.'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. التهيئة والتقييم الأولي (Introduction & ABCDE)',
        items: [
          { id: 'c1', textEn: 'Hand hygiene, self-introduction & patient identity confirmation', textAr: 'تعقيم اليدين، التعريف بالنفس، والتأكد من هوية المريض', weight: 1, critical: false },
          { id: 'c2', textEn: 'Ensures hemodynamic stability (ABCDE) & checks Vitals monitor', textAr: 'التأكد من استقرار مجرى الهواء والعلامات الحيوية (ABCDE)', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. تحليل ألم الصدر (SOCRATES Pain History)',
        items: [
          { id: 'c3', textEn: 'Site, Onset, Character & Radiation (left arm/neck/jaw)', textAr: 'تحليل المكان، البداية، طبيعة الألم العاصرة، وامتداده للذراع الأيسر أو الفك', weight: 2, critical: true },
          { id: 'c4', textEn: 'Associated symptoms (diaphoresis, nausea, dyspnea) & Severity (1-10)', textAr: 'السؤال عن التعرق الغزير، الغثيان، ضيق التنفس، وتقييم الشدة من 10', weight: 1, critical: false },
          { id: 'c5', textEn: 'Excludes differentials: Aortic Dissection & Pulmonary Embolism', textAr: 'استبعاد انسلاخ الأورطي والجلطة الرئوية', weight: 2, critical: false }
        ]
      },
      {
        categoryEn: '3. عوامل الخطورة والتدبير الطارئ (Risk Factors & ACS Care)',
        items: [
          { id: 'c6', textEn: 'Assesses CAD risk factors (HTN, DM, Smoking, Dyslipidemia, Family Hx)', textAr: 'تقييم عوامل خطورة الشرايين التاجية (ضغط، سكر، تدخين، تاريخ عائلي)', weight: 1, critical: false },
          { id: 'c7', textEn: 'Checks Aspirin allergy & PDE-5 inhibitor use before Nitrates', textAr: 'التحقق من حساسية الأسبرين وموانع النيترات', weight: 2, critical: true },
          { id: 'c8', textEn: 'Orders 12-lead ECG (<10 min), Troponin & gives Chewed Aspirin 300mg + GTN', textAr: 'طلب رسم قلب خلال 10 دقائق، تروبونين، وإعطاء أسبرين 300 مجم مضغاً ونيتروجليسرين', weight: 2, critical: true }
        ]
      }
    ]
  },
  {
    id: 'case-resp-asthma',
    specialty: 'resp',
    stationNumber: 2,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ الصدرية',
    titleAr: 'نوبة الربو الحادة (Acute Severe Asthma)',
    titleEn: 'Acute Asthma Exacerbation - Triage & Management',
    stationTypeAr: 'تقييم سريري وتدبير طارئ',
    candidateInstructionsAr: 'شاب 24 عاماً حضر بضيق تنفس شديد وتزييق بالصدر. قيّم شدة النوبة، ابدأ البروتوكول الإسعافي الفوري، وحدد دواعي التصعيد للعناية المركزة.',
    patientProfile: {
      name: 'كريم طارق',
      age: '24 سنة',
      chiefComplaint: 'ضيق تنفس شديد وتزييق بالصدر منذ 4 ساعات'
    },
    vitals: {
      bp: '125/80',
      hr: '118 bpm',
      rr: '28 /min',
      temp: '37.2°C',
      spo2: '91%'
    },
    redFlags: [
      'عدم القدرة على إكمال جملة في نفس واحد (Inability to complete sentences)',
      'غياب أصوات التنفس بالسماعة (Silent Chest) أو هبوط SpO2 تحت 92%',
      'ارتفاع أو حتى طبيعية PaCO2 في غازات الدم (علامة إجهاد عضلات التنفس!)',
      'إعطاء أي مهدئات (Sedatives) لمريض نوبة الربو الحادة'
    ],
    clinicalPearls: 'تذكر ثلاثية العلاج الفوري لنوبة الربو الحادة: (1) أكسجين لرفع SpO2 إلى 94-98%، (2) جلسات استنشاق SABA + Ipratropium مدفوعة بالأكسجين، (3) كورتيزون جهازي مبكر (Prednisolone 40-50mg أو Hydrocortisone IV).',
    steps: [
      {
        stageTitleEn: '1. Severity Classification & Oxygen (تصنيف الشدة والأكسجين)',
        patientSay: 'مش... قادر... آخد... نفسي... البخاخة... مش... جايبة... نتيجة!',
        systemAsk: 'المريض يتحدث بكلمات متقطعة، التنفس 28، النبض 118، والأكسجين 91%. ما تصنيفك وأول إجراء؟',
        clinicalNote: 'SpO2 < 92% + Unable to complete sentences = Acute Severe approaching Life-Threatening Asthma.',
        options: [
          {
            text: 'أصنفها نوبة شديدة/مهددة للحياة، أجلِس المريض قائماً وأبدأ فوراً بأكسجين عالي التدفق لضبط SpO2 بين 94-98%',
            correct: true,
            feedback: '✅ ممتاز! التقطت نقص الأكسجين (< 92%) وبدأت بالأكسجين الفوري في وضع الجلوس.'
          },
          {
            text: 'أطلب منه الاستلقاء وأرسله لعمل وظائف رئة في العيادة',
            correct: false,
            feedback: '❌ خطأ خطير: الاستلقاء يزيد الاختناق وتأخير الأكسجين يهدد حياته.'
          }
        ]
      },
      {
        stageTitleEn: '2. First-Line Nebulizers & Steroids (موسعات الشعب والكورتيزون)',
        patientSay: 'النفس لسه ضيق يا دكتور بعد ما ركبت ماسك الأكسجين.',
        systemAsk: 'ما هي الأدوية الإسعافية الفورية من الخط الأول؟',
        clinicalNote: 'Oxygen-driven Nebulized Salbutamol 5mg + Ipratropium 0.5mg + Systemic Corticosteroids.',
        options: [
          {
            text: 'جلسات استنشاق بالأكسجين (Salbutamol 5mg + Ipratropium 0.5mg) مع كورتيزون جهازي مبكر (Prednisolone بالفم أو Hydrocortisone IV)',
            correct: true,
            feedback: '✅ إجابة قياسية وفق بروتوكول BTS/GINA!'
          },
          {
            text: 'إعطاء مهدئ لتقليل التوتر مع شراب مذيب للبلغم',
            correct: false,
            feedback: '❌ ممنوع منعاً باتاً! المهدئات تثبط مركز التنفس.'
          }
        ]
      },
      {
        stageTitleEn: '3. Focused History & Investigations (التاريخ والفحوصات)',
        patientSay: 'حاسس إن صدري بدأ يفك شوية بعد الجلسة... أنا بقالي أسبوع ناسي بخاخة الكورتيزون.',
        systemAsk: 'ما هي أهم الأسئلة والفحوصات لتقييم الخطورة؟',
        clinicalNote: 'Previous ICU/intubation history, ICS compliance, PEFR measurement, ABG, and CXR if pneumothorax suspected.',
        options: [
          {
            text: 'أسأل عن دخول العناية المركزة سابقاً، الالتزام بالبخاخ الوقائي، المسكنات (NSAIDs)، مع قياس PEFR وعمل ABG وفحص الصدر بالسماعة',
            correct: true,
            feedback: '✅ ممتاز! تاريخ دخول الـ ICU ومتابعة ABG و PEFR أساسيان.'
          },
          {
            text: 'لا داعي لأي فحوصات أو أسئلة طالما تحسن قليلاً',
            correct: false,
            feedback: '❌ ناقص: يجب تقييم PEFR وغازات الدم واستبعاد المضاعفات.'
          }
        ]
      },
      {
        stageTitleEn: '4. Escalation for Refractory Asthma (التصعيد عند عدم الاستجابة)',
        patientSay: 'الممتحن: ماذا لو لم يستجب المريض وبدأ يظهر خمول أو Silent Chest؟',
        systemAsk: 'ما هي خطوات التصعيد العلاجي الفورية؟',
        clinicalNote: 'IV Magnesium Sulfate (1.2-2g over 20 mins), urgent ICU call for intubation, CXR to exclude Pneumothorax.',
        options: [
          {
            text: 'إعطاء Magnesium Sulfate (1.2-2g IV) على 20 دقيقة، استدعاء العناية المركزة/التخدير فوراً، وعمل Chest X-ray لاستبعاد Pneumothorax',
            correct: true,
            feedback: '✅ إجابة متكاملة لطبيب امتياز متفوق!'
          },
          {
            text: 'كتابة روشتة للمنزل وموعد متابعة بعد أسبوع',
            correct: false,
            feedback: '❌ خطأ قاتل: Silent Chest يستلزم تدخل العناية المركزة فوراً.'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. التقييم السريع وتصنيف الشدة (Rapid Severity Assessment)',
        items: [
          { id: 'a1', textEn: 'Assesses ABCDE, speech (sentences vs words), Vitals & PEFR', textAr: 'تقييم ABCDE، القدرة على الكلام، العلامات الحيوية و PEFR', weight: 2, critical: true },
          { id: 'a2', textEn: 'Auscultates chest (wheeze vs Silent Chest) & recognizes SpO2 < 92%', textAr: 'سماع الصدر وتحديد علامات النوبة المهددة للحياة (SpO2 < 92%)', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. البروتوكول الإسعافي الفوري (Immediate Management)',
        items: [
          { id: 'a3', textEn: 'High-flow Oxygen to maintain SpO2 94–98%', textAr: 'إعطاء أكسجين عالي التدفق للحفاظ على التشبع 94-98%', weight: 2, critical: true },
          { id: 'a4', textEn: 'Nebulized Salbutamol 5mg + Ipratropium 0.5mg + Systemic Steroids', textAr: 'جلسات Salbutamol + Ipratropium مع كورتيزون جهازي مبكر', weight: 2, critical: true },
          { id: 'a5', textEn: 'Orders ABG, CXR & considers IV Magnesium Sulfate + ICU review if poor response', textAr: 'طلب ABG وأشعة صدر وإعطاء مغنيسيوم وريدي مع استدعاء العناية عند عدم الاستجابة', weight: 2, critical: false }
        ]
      }
    ]
  },
  {
    id: 'case-surg-appendicitis',
    specialty: 'surg',
    stationNumber: 3,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ الجراحة',
    titleAr: 'التهاب الزائدة الدودية الحاد (Acute Appendicitis)',
    titleEn: 'Acute RLQ Abdominal Pain - Surgical OSCE Station',
    stationTypeAr: 'تاريخ مرضي، فحص بطن، وتجهيز جراحي',
    candidateInstructionsAr: 'شابة 21 عاماً تشكو من ألم بالبطن بدأ حول السرة ثم انتقل للجانب الأيمن السفلي (RIF). خذ التاريخ المرضي، اذكر علامات الفحص السريري، وخطة التجهيز الجراحي.',
    patientProfile: {
      name: 'سارة خالد',
      age: '21 سنة',
      chiefComplaint: 'ألم بالربع السفلي الأيمن للبطن منذ 18 ساعة'
    },
    vitals: {
      bp: '115/75',
      hr: '98 bpm',
      rr: '18 /min',
      temp: '38.1°C',
      spo2: '99%'
    },
    redFlags: [
      'إغفال طلب اختبار الحمل (β-hCG) لأي أنثى في سن الإنجاب تعاني من ألم بطن حاد لاستبعاد الحمل خارج الرحم!',
      'البدء بالضغط المباشر القوي على منطقة الألم أثناء فحص البطن',
      'تخشب البطن العام (Generalized rigidity) علامة انفجار الزائدة والتهاب البريتون'
    ],
    clinicalPearls: 'في أي محطة ألم بطن لأنثى في سن الإنجاب: اسأل دائماً عن موعد آخر دورة شهرية (LMP) واطلب اختبار حمل (Urine/Serum β-hCG) كخطوة إلزامية قبل الجراحة.',
    steps: [
      {
        stageTitleEn: '1. Migratory Pain & Murphy Triad (تحليل الألم المتنقل)',
        patientSay: 'بطني بتوجعني جداً من امبارح... الألم بدأ حوالين السرة ودلوقتي استقر في الجنب اليمين تحت، وماليش نفس للأكل خالص.',
        systemAsk: 'كيف تستكمل تحليل الألم والأعراض الهضمية المصاحبة؟',
        clinicalNote: 'Periumbilical colicky pain shifting to constant sharp RIF pain + Anorexia, Nausea/Vomiting, Low-grade fever.',
        options: [
          {
            text: 'أسأل عن تحول الألم لألم حاد مستمر في الـ RIF يزداد بالحركة أو الكحة، وعن فقدان الشهية (Anorexia)، القيء، السخونة، وحركة الأمعاء',
            correct: true,
            feedback: '✅ أحسنت! وصفت التسلسل الكلاسيكي لالتهاب الزائدة الدودية.'
          },
          {
            text: 'أشخصها قولون عصبي وأصرف لها مهضمات',
            correct: false,
            feedback: '❌ خطأ: ألم منتقل للـ RIF مع حرارة 38.1 وفقدان شهية هو التهاب زائدة حاد حتى يثبت العكس.'
          }
        ]
      },
      {
        stageTitleEn: '2. Obgyn & Urinary Exclusion (استبعاد أسباب النساء والمسالك)',
        patientSay: 'رجعت مرتين الصبح يا دكتور، والألم بيزيد مع أي حركة.',
        systemAsk: 'المريضة أنثى عمرها 21 عاماً. ما هي الأسئلة الإلزامية لاستبعاد التشخيصات المشابهة؟',
        clinicalNote: 'Always ask about Last Menstrual Period (LMP), ectopic pregnancy risk, vaginal discharge, and dysuria.',
        options: [
          {
            text: 'أسأل بلباقة عن موعد آخر دورة شهرية (LMP)، احتمال الحمل، الإفرازات المهبلية، وأعراض المسالك البولية (حرقان البول)',
            correct: true,
            feedback: '✅ ممتاز! استبعاد الحمل خارج الرحم ومشاكل المبيض الأيمن درجة أساسية في الأوسكي.'
          },
          {
            text: 'لا داعي للسؤال عن الدورة الشهرية طالما الألم في مكان الزائدة',
            correct: false,
            feedback: '❌ خطأ شائع يفقد درجات حرجة في الامتحان.'
          }
        ]
      },
      {
        stageTitleEn: '3. Abdominal Examination Signs (علامات فحص البطن)',
        patientSay: 'الدورة منتظمة وكانت من أسبوعين، ومفيش حرقان في البول.',
        systemAsk: 'ما هي خطواتك وعلاماتك الخاصة عند فحص بطن المريضة؟',
        clinicalNote: 'Chaperone, warm hands, start palpation away from pain (LIF), check McBurney point, Rovsing, Psoas, Obturator & Percussion tenderness.',
        options: [
          {
            text: 'أستأذن بوجود ممرضة (Chaperone)، أبدأ الجس من الجهة البعيدة عن الألم (LIF)، وأفحص McBurney point و Rovsing و Psoas و Obturator signs',
            correct: true,
            feedback: '✅ إجابة نموذجية! البدء بعيداً عن مكان الألم يظهر مهارة سريرية عالية.'
          },
          {
            text: 'أضغط بقوة مباشرة على مكان الألم في الجانب الأيمن السفلي أولاً',
            correct: false,
            feedback: '❌ خطأ في تكنيك الفحص السريري.'
          }
        ]
      },
      {
        stageTitleEn: '4. Workup & Pre-op Management (الفحوصات والتجهيز الجراحي)',
        patientSay: 'الممتحن: الفحص أظهر Rebound tenderness في نقطة McBurney. ما خطتك؟',
        systemAsk: 'ما هي الفحوصات والتجهيزات الجراحية قبل العملية؟',
        clinicalNote: 'Mandatory β-hCG, CBC, CRP, Urinalysis, Ultrasound + NPO, IV Fluids, IV Antibiotics, Analgesia, Consent for Appendectomy.',
        options: [
          {
            text: 'طلب اختبار حمل (β-hCG)، تحليل بول، CBC/CRP، وسونار بطن وحوض، مع تصويم المريضة (NPO)، محاليل ومضاد حيوي وريدي، وموافقة لعملية استئصال الزائدة',
            correct: true,
            feedback: '✅ ممتاز! جمعت بين الفحوصات التأكيدية والتجهيز الجراحي الكامل (NPO, Fluids, Antibiotics, Consent).'
          },
          {
            text: 'إعطاء ملينات قوية وإرسالها للمنزل',
            correct: false,
            feedback: '❌ خطر شديد: الملينات قد تسبب انفجار الزائدة الملتهبة.'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. التاريخ المرضي الموجه (Focused Surgical History)',
        items: [
          { id: 's1', textEn: 'Elicits migratory pain (umbilicus to RIF), anorexia, vomiting & fever', textAr: 'استنباط انتقال الألم من السرة إلى RIF مع فقدان الشهية والقيء والحرارة', weight: 2, critical: true },
          { id: 's2', textEn: 'Takes thorough OB/GYN history (LMP, pregnancy) & urinary symptoms', textAr: 'السؤال عن الدورة الشهرية واحتمال الحمل وأعراض المسالك البولية', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. الفحص السريري والتجهيز الجراحي (Exam & Pre-op Plan)',
        items: [
          { id: 's3', textEn: 'Palpates starting away from pain (LIF) & checks McBurney, Rovsing, Psoas signs', textAr: 'البدء بالجس بعيداً عن الألم وفحص علامات McBurney و Rovsing و Psoas', weight: 2, critical: true },
          { id: 's4', textEn: 'Orders mandatory β-hCG pregnancy test, CBC, CRP, Urinalysis & Ultrasound', textAr: 'طلب اختبار الحمل إلزامياً، صورة دم، تحليل بول، وسونار', weight: 2, critical: true },
          { id: 's5', textEn: 'Pre-op preparation: NPO, IV fluids, analgesia, IV antibiotics & surgical consent', textAr: 'التجهيز الجراحي: تصويم NPO، محاليل، مضاد حيوي وريدي، وموافقة العملية', weight: 2, critical: false }
        ]
      }
    ]
  },
  {
    id: 'case-neuro-stroke',
    specialty: 'neuro',
    stationNumber: 4,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ الأعصاب',
    titleAr: 'السكتة الدماغية الحادة (Acute Ischemic Stroke)',
    titleEn: 'Acute Stroke Triage & Thrombolysis (rtPA)',
    stationTypeAr: 'تقييم عصبي طارئ وقرار مذيب الجلطة',
    candidateInstructionsAr: 'رجل 63 عاماً حضر بضعف مفاجئ في الجانب الأيمن وثقل باللسان منذ 90 دقيقة. حدد توقيت البداية، استبعد مقلدات الجلطة، وراجع شروط مذيب الجلطة (rtPA).',
    patientProfile: {
      name: 'محمود عبد العزيز',
      age: '63 سنة',
      chiefComplaint: 'ضعف مفاجئ بالجانب الأيمن وثقل باللسان منذ 90 دقيقة'
    },
    vitals: {
      bp: '175/100',
      hr: '88 bpm',
      rr: '16 /min',
      temp: '36.9°C',
      spo2: '97%'
    },
    redFlags: [
      'إغفال قياس سكر الدم العشوائي الفوري (Hypoglycemia هي أشهر مقلد للسكتة الدماغية!)',
      'إعطاء الأسبرين أو أي مسيلات قبل عمل أشعة مقطعية بدون صبغة (Non-Contrast CT) لاستبعاد النزيف',
      'إعطاء مذيب الجلطة (rtPA) إذا كان ضغط الدم أعلى من 185/110 دون خفضه أولاً'
    ],
    clinicalPearls: 'في محطة الـ Stroke: أول فحص بجانب السرير هو قياس سكر الدم (Fingerstick Glucose)، وأول أشعة هي Non-Contrast Brain CT لاستبعاد النزيف، ونافذة مذيب الجلطة الوريدي هي 4.5 ساعات من آخر وقت كان فيه المريض طبيعياً (Last Known Well).',
    steps: [
      {
        stageTitleEn: '1. Last Known Well & Blood Glucose (توقيت البداية وسكر الدم)',
        patientSay: 'ابن المريض: والدي كان فايق وبيتكلم طبيعي الساعة 8:30، وفجأة الساعة 9:00 كوباية الشاي وقعت من إيده اليمين ولسانه تقل!',
        systemAsk: 'مر 90 دقيقة على الأعراض. ما هما أول خطوتين حاسمتين الآن؟',
        clinicalNote: 'Confirm ABCDE + Exact Last Known Well time (< 4.5h window) + Immediate Bedside Blood Glucose.',
        options: [
          {
            text: 'تأمين ABCDE، توثيق وقت البداية الدقيق (داخل نافذة 4.5 ساعات)، وقياس سكر الدم الفوري لاستبعاد هبوط السكر المقلد للجلطة',
            correct: true,
            feedback: '✅ ممتاز! قياس السكر الفوري وتحديد وقت البداية هما مفتاح محطة السكتة الدماغية.'
          },
          {
            text: 'إعطاؤه أسبرين وهيبارين فوراً قبل عمل الأشعة',
            correct: false,
            feedback: '❌ خطأ قاتل! يمنع إعطاء أي مسيلات قبل استبعاد نزيف المخ بالأشعة المقطعية.'
          }
        ]
      },
      {
        stageTitleEn: '2. NIHSS Exam & Emergent CT Brain (الفحص العصبي والأشعة)',
        patientSay: 'قياس السكر العشوائي طلع 135 mg/dL يا دكتور.',
        systemAsk: 'ما هو التقييم العصبي والأشعة الفورية المطلوبة؟',
        clinicalNote: 'Focused NIHSS assessment + Emergent Non-Contrast CT Brain.',
        options: [
          {
            text: 'تقييم عصبي سريع بمقياس NIHSS وطلب أشعة مقطعية على المخ بدون صبغة فوراً (Urgent Non-Contrast CT Brain) مع ECG',
            correct: true,
            feedback: '✅ إجابة دقيقة! الأشعة المقطعية الفورية بدون صبغة تحسم استبعاد النزيف.'
          },
          {
            text: 'حجز موعد رنين مغناطيسي بعد يومين في العيادة',
            correct: false,
            feedback: '❌ خطأ جسيم: Time is Brain!'
          }
        ]
      },
      {
        stageTitleEn: '3. Thrombolysis Contraindications (مراجعة موانع مذيب الجلطة)',
        patientSay: 'الممتحن: الأشعة المقطعية أظهرت عدم وجود نزيف، والضغط 175/100. تفكر في إعطاء IV Alteplase (rtPA).',
        systemAsk: 'ما هي أهم موانع إعطاء مذيب الجلطة التي تراجعها مع الأسرة؟',
        clinicalNote: 'Prior ICH, stroke/head trauma/major surgery in past 3 months, active bleeding, anticoagulant use, BP > 185/110.',
        options: [
          {
            text: 'أسأل عن تاريخ نزيف سابق بالمخ، أو جراحة كبرى/إصابة رأس خلال 3 أشهر، أو تناول أدوية سيولة، مع التأكد أن الضغط أقل من 185/110',
            correct: true,
            feedback: '✅ رائع! مراجعة موانع الـ rtPA خطوة حرجة لسلامة المريض.'
          },
          {
            text: 'إعطاء المذيب دون سؤال الأسرة عن أي أدوية أو عمليات',
            correct: false,
            feedback: '❌ خطر شديد قد يسبب نزيفاً دماغياً قاتلاً.'
          }
        ]
      },
      {
        stageTitleEn: '4. rtPA Protocol & Post-Thrombolysis Care (إعطاء المذيب والرعاية)',
        patientSay: 'لا توجد أي موانع يا دكتور، والأسرة موافقة.',
        systemAsk: 'ما هي خطة إعطاء المذيب والتعليمات التالية له؟',
        clinicalNote: 'IV Alteplase 0.9 mg/kg (max 90mg), NPO until swallow screen, withhold Aspirin/Anticoagulants for 24h post-rtPA.',
        options: [
          {
            text: 'إعطاء IV Alteplase (0.9 mg/kg)، تقييم الحاجة لـ Mechanical Thrombectomy، إبقاء المريض صائماً لحين اختبار البلع (Swallow Screen)، وتأجيل الأسبرين 24 ساعة',
            correct: true,
            feedback: '✅ إجابة استشاري! اختبار البلع وتأجيل الأسبرين 24 ساعة بعد المذيب يضمنان الدرجة النهائية.'
          },
          {
            text: 'إعطاء المذيب مع أسبرين في نفس الوقت وإطعام المريض بالفم فوراً',
            correct: false,
            feedback: '❌ خطأ: يمنع الأسبرين أول 24 ساعة بعد المذيب ويمنع الأكل قبل اختبار البلع.'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. التقييم الأولي والأشعة الطارئة (Triage & Brain Imaging)',
        items: [
          { id: 'n1', textEn: 'Establishes exact "Last Known Well" time & checks bedside Blood Glucose', textAr: 'تحديد وقت البداية الدقيق وقياس سكر الدم الفوري لاستبعاد هبوط السكر', weight: 2, critical: true },
          { id: 'n2', textEn: 'Performs NIHSS assessment & orders immediate Non-Contrast CT Brain', textAr: 'إجراء تقييم NIHSS وطلب أشعة مقطعية عاجلة بدون صبغة لاستبعاد النزيف', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. بروتوكول مذيب الجلطة (Thrombolysis Safety & Care)',
        items: [
          { id: 'n3', textEn: 'Verifies < 4.5h window, BP < 185/110 & screens for rtPA contraindications', textAr: 'التأكد من نافذة 4.5 ساعات، الضغط أقل من 185/110، وعدم وجود موانع للإذابة', weight: 2, critical: true },
          { id: 'n4', textEn: 'Administers IV Alteplase (0.9 mg/kg), orders Swallow Screen & holds Aspirin 24h', textAr: 'إعطاء Alteplase بالجرعة القياسية، طلب اختبار البلع، وتأجيل الأسبرين 24 ساعة', weight: 2, critical: false }
        ]
      }
    ]
  },
  {
    id: 'case-peds-gastro',
    specialty: 'peds',
    stationNumber: 5,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ الأطفال',
    titleAr: 'النزلة المعوية وتقييم الجفاف عند الأطفال (Pediatric Dehydration)',
    titleEn: 'Pediatric Acute Gastroenteritis & Dehydration Assessment',
    stationTypeAr: 'تقييم درجة الجفاف وخطة الإرواء',
    candidateInstructionsAr: 'رضيع عمره 10 أشهر أحضرته والدته بسبب إسهال مائي وقيء منذ يومين. المطلوب: تقييم درجة الجفاف سريرياً (Mild / Moderate / Severe)، استبعاد علامات الخطورة، ووصف خطة الإرواء المناسبة.',
    patientProfile: {
      name: 'الطفل عمر',
      age: '10 أشهر',
      chiefComplaint: 'إسهال مائي وقيء متكرر منذ يومين'
    },
    vitals: {
      bp: '85/55',
      hr: '132 bpm',
      rr: '34 /min',
      temp: '37.9°C',
      spo2: '98%'
    },
    redFlags: [
      'خمول شديد أو فقدان الوعي أو تشنجات (Lethargy / Convulsions)',
      'قيء مدمم أو صفراوي أخضر (Bilious vomiting - استبعد الانسداد المعوي!)',
      'براز مدمم كالهلام (Red currant jelly stool - استبعد الانغلاف المعوي Intussusception)',
      'زمن امتلاء الشعيرات > 3 ثوانٍ مع برودة الأطراف (علامة صدمة الجفاف الشديد)'
    ],
    clinicalPearls: 'تقييم الجفاف في الأطفال يعتمد على: الحالة العامة (Alert vs Irritable vs Lethargic)، العيون الغائرة، الدموع، جفاف الفم، مرونة الجلد (Skin Turgor)، واليافوخ الأمامي (Anterior Fontanelle) وكمية البول.',
    steps: [
      {
        stageTitleEn: '1. Dehydration Clinical Assessment (تقييم درجة الجفاف)',
        patientSay: 'الأم: يا دكتور عمر بيعمل إسهال مية 7 مرات في اليوم وبيرجع، وحاساه عطشان جداً وبيعيط من غير دموع وعينيه داخلة لجوه شوية.',
        systemAsk: 'ما هي أهم العلامات التي تفحصها وتستفسر عنها لتحديد درجة الجفاف؟',
        clinicalNote: 'Check general appearance, sunken eyes/fontanelle, tears, mucous membranes, skin pinch (turgor), capillary refill time, and urine output (wet diapers).',
        options: [
          {
            text: 'أسأل عن عدد الحفاضات المبللة (كمية البول)، وأفحص درجة الوعي، اليافوخ الأمامي، العيون، جفاف اللسان، مرونة الجلد (Skin pinch)، وزمن امتلاء الشعيرات (Capillary Refill)',
            correct: true,
            feedback: '✅ ممتاز! غطيت كافة عناصر جدول تقييم الجفاف القياسي لمنظمة الصحة العالمية (WHO).'
          },
          {
            text: 'أكتفي بوزن الطفل فقط دون فحص سريري أو سؤال عن البول',
            correct: false,
            feedback: '❌ ناقص: كمية البول وعلامات الفحص السريري أساسية لتصنيف الجفاف.'
          }
        ]
      },
      {
        stageTitleEn: '2. Surgical & Red Flag Exclusion (استبعاد الطوارئ الجراحية)',
        patientSay: 'الأم: الحفاضة ناشفة من 6 ساعات، والطفل صاحي بس متضايق وبيشرب المية بلهفة. ومقياس Capillary refill ثانيتين.',
        systemAsk: 'قبل تشخيص نزلة معوية بسيطة مع جفاف متوسط (Some/Moderate Dehydration)، ما العلامات الخطيرة التي تستبعدها؟',
        clinicalNote: 'Rule out Bilious (green) vomiting (obstruction), bloody/currant-jelly stool (Intussusception), high fever/neck stiffness.',
        options: [
          {
            text: 'أسأل هل القيء لونه أخضر (Bilious)، أو البراز مدمم disertai نوبات صراخ متقطعة (Intussusception)، وهل توجد تشنجات',
            correct: true,
            feedback: '✅ رائع! استبعاد الانغلاف المعوي والانسداد في طفل يقيء نقطة ذهبية في أوسكي الأطفال.'
          },
          {
            text: 'لا داعي للسؤال عن لون القيء أو البراز',
            correct: false,
            feedback: '❌ خطأ: القيء الأخضر في الرضيع طارئة جراحية حتى يثبت العكس.'
          }
        ]
      },
      {
        stageTitleEn: '3. Rehydration Plan B (خطة الإرواء للجفاف المتوسط)',
        patientSay: 'الأم: لا يا دكتور مفيش دم ولا قيء أخضر.',
        systemAsk: 'الطفل يعاني من جفاف متوسط (Moderate Dehydration) وقادر على الشرب. ما هي خطة العلاج القياسية (WHO Plan B)؟',
        clinicalNote: 'Oral Rehydration Solution (ORS) 75 ml/kg over 4 hours in small frequent sips + Zinc supplementation + Continue breastfeeding, avoid antidiarrheals/routine antibiotics.',
        options: [
          {
            text: 'إعطاء محلول معالجة الجفاف بالفم (ORS) بجرعة 75 مل/كجم على مدار 4 ساعات بكميات صغيرة متكررة، مع استمرار الرضاعة الطبيعية وإعطاء الزنك، وعدم إعطاء أدوية إيقاف الإسهال',
            correct: true,
            feedback: '✅ إجابة نموذجية! محلول الجفاف (75 ml/kg over 4h) مع الزنك واستمرار الرضاعة هو البروتوكول القياسي.'
          },
          {
            text: 'إيقاف الرضاعة الطبيعية تماماً وإعطاء مضاد حيوي ودواء لإيقاف حركة الأمعاء (Loperamide)',
            correct: false,
            feedback: '❌ خطأ خطير: يمنع منعاً باتاً إعطاء مثبطات حركة الأمعاء للرضع، ولا توقف الرضاعة الطبيعية.'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. تقييم درجة الجفاف واستبعاد الخطورة (Dehydration & Red Flags)',
        items: [
          { id: 'p1', textEn: 'Assesses urine output (wet diapers), sunken eyes, fontanelle, tears, skin turgor & CRT', textAr: 'تقييم كمية البول، العيون، اليافوخ، الدموع، مرونة الجلد، وزمن امتلاء الشعيرات', weight: 2, critical: true },
          { id: 'p2', textEn: 'Excludes red flags: bilious vomiting, bloody stool (intussusception) & lethargy', textAr: 'استبعاد القيء الأخضر، البراز المدمم (الانغلاف المعوي)، والخمول الشديد', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. خطة الإرواء وتثقيف الأم (Rehydration Plan & Counseling)',
        items: [
          { id: 'p3', textEn: 'Prescribes ORS (75 ml/kg over 4 hours) + oral Zinc & continues breastfeeding', textAr: 'وصف محلول معالجة الجفاف (75 مل/كجم خلال 4 ساعات) مع الزنك واستمرار الرضاعة', weight: 2, critical: true },
          { id: 'p4', textEn: 'Avoids antimotility drugs & educates mother on return warning signs', textAr: 'تجنب مثبطات الإسهال وتوعية الأم بعلامات الخطورة التي تستدعي العودة للطوارئ', weight: 1, critical: false }
        ]
      }
    ]
  },
  {
    id: 'case-obgyn-preeclampsia',
    specialty: 'obgyn',
    stationNumber: 6,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ التوليد',
    titleAr: 'تسمم الحمل الشديد (Severe Pre-eclampsia)',
    titleEn: 'Severe Pre-eclampsia - Assessment & Seizure Prophylaxis',
    stationTypeAr: 'تقييم وتدبير طارئ في التوليد',
    candidateInstructionsAr: 'سيدة حامل في الأسبوع 34 حضرت للطوارئ تشكو من صداع شديد وزغللة في العين، وضغط الدم 170/115. المطلوب: تقييم علامات تسمم الحمل الشديد وبدء بروتوكول حماية الأم والجنين.',
    patientProfile: {
      name: 'منى إبراهيم',
      age: '29 سنة (G1P0 - 34 أسبوعاً)',
      chiefComplaint: 'صداع شديد وزغللة بالعين مع ارتفاع ضغط الدم 170/115'
    },
    vitals: {
      bp: '170/115',
      hr: '92 bpm',
      rr: '18 /min',
      temp: '37.0°C',
      spo2: '98%'
    },
    redFlags: [
      'أعراض ما قبل التشنج (Imminent Eclampsia): صداع جبهي شديد، زغللة/وميض بالعين، ألم بأعلى البطن (Epigastric/RUQ pain)، وفرط المنعكسات (Hyperreflexia/Clonus)',
      'تأخير إعطاء سلفات المغنيسيوم (Magnesium Sulfate) للوقاية من تشنجات الحمل (Eclampsia)',
      'إعطاء مدرات البول أو مثبطات ACE/ARBs للحامل، أو خفض الضغط بسرعة مفرطة تضر تروية المشيمة'
    ],
    clinicalPearls: 'في محطة تسمم الحمل الشديد (Severe Pre-eclampsia): الدواء الأول لمنع التشنجات هو Magnesium Sulfate (جرعة تحميل 4g IV ثم 1g/hr مع مراقبة التنفس والمنعكسات والبول)، مع خافض ضغط آمن مثل Labetalol أو Hydralazine أو Nifedipine.',
    steps: [
      {
        stageTitleEn: '1. Imminent Eclampsia Symptoms & Signs (علامات التسمم الشديد)',
        patientSay: 'حاسّة بصداع هيفجر راسي يا دكتور، وبشوف فلاشات نور قدام عيني، وبطني من فوق بتوجعني.',
        systemAsk: 'ضغط المريضة 170/115 في الأسبوع 34. ما هي الأسئلة والفحوصات السريرية لتقييم خطورة الحالة؟',
        clinicalNote: 'Check headache, visual scotoma, epigastric/RUQ pain (liver capsule stretch/HELLP), fetal movements, patellar reflexes & clonus.',
        options: [
          {
            text: 'أسأل عن حركة الجنين وألم أعلى البطن (RUQ/Epigastric)، وأفحص المنعكسات العصبية (Hyperreflexia & Ankle Clonus) والتورم وفحص قاع العين ونبض الجنين',
            correct: true,
            feedback: '✅ ممتاز! ألم أعلى البطن مع الصداع والزغللة والـ Clonus هي علامات Imminent Eclampsia.'
          },
          {
            text: 'أعطها مسكن باراسيتامول للصداع وأطلب منها الراحة في المنزل',
            correct: false,
            feedback: '❌ خطأ قاتل: المريضة على وشك الدخول في تشنجات تسمم الحمل (Eclampsia) أو نزيف بالمخ.'
          }
        ]
      },
      {
        stageTitleEn: '2. Seizure Prophylaxis & BP Control (منع التشنجات وضبط الضغط)',
        patientSay: 'الممتحن: فحص البول أظهر زلال +3، ويوجد Hyperreflexia. ما هو تدخلك الدوائي الفوري؟',
        systemAsk: 'ما الدواء الأساسي لمنع التشنجات وما الدواء الآمن لخفض ضغط الدم الحاد؟',
        clinicalNote: 'Magnesium Sulfate (4g IV loading dose over 15-20 min, then 1g/hr infusion) + Antihypertensive (IV Labetalol, IV Hydralazine, or Oral Nifedipine).',
        options: [
          {
            text: 'إعطاء Magnesium Sulfate (4g IV loading ثم 1g/hr) للوقاية من التشنجات، مع خافض ضغط آمن (Labetalol أو Nifedipine) للوصول بالضغط تحت 160/110 تدريجياً',
            correct: true,
            feedback: '✅ إجابة قياسية! سلفات المغنيسيوم هي خط الدفاع الأول لمنع تشنجات الـ Eclampsia.'
          },
          {
            text: 'إعطاء عقار ACE Inhibitor مع ديازيبام كخط أول',
            correct: false,
            feedback: '❌ خطأ: مثبطات ACE ممنوعة في الحمل، وسلفات المغنيسيوم تتفوق على الديازيبام في منع التشنجات.'
          }
        ]
      },
      {
        stageTitleEn: '3. HELLP Workup, Monitoring & Delivery Plan (المتابعة وخطة الولادة)',
        patientSay: 'الممتحن: بدأت إعطاء سلفات المغنيسيوم. كيف تراقب المريضة من التسمم بالمغنيسيوم وما الفحوصات المطلوبة؟',
        systemAsk: 'ما هي علامات مراقبة المغنيسيوم (MgSO4 Toxicity) وما الترياق المضاد؟',
        clinicalNote: 'Monitor Patellar Reflex, Respiratory Rate (>12/min), Urine Output (>30ml/hr). Antidote: 10% Calcium Gluconate 10ml IV. Labs: CBC (platelets), LFTs, Creatinine (HELLP screen) + CTG.',
        options: [
          {
            text: 'أراقب منعكس الركبة، معدل التنفس، وكمية البول بالقسطرة (مع تجهيز الترياق Calcium Gluconate)، وأطلب CBC ووظائف كبد وكلى (لاستبعاد HELLP) مع CTG للجنين وتحضير قرار الولادة بعد استقرار الأم',
            correct: true,
            feedback: '✅ إجابة متكاملة! مراقبة التنفس والمنعكسات والبول وتجهيز Calcium Gluconate تضمن لك الدرجة النهائية.'
          },
          {
            text: 'لا يحتاج المغنيسيوم لأي مراقبة سريرية',
            correct: false,
            feedback: '❌ خطأ: زيادة المغنيسيوم قد تسبب توقف التنفس وتستلزم مراقبة لصيقة.'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. تقييم علامات تسمم الحمل الشديد (Severe Pre-eclampsia Assessment)',
        items: [
          { id: 'o1', textEn: 'Assesses headache, visual disturbance, epigastric pain, fetal movement & Clonus', textAr: 'تقييم الصداع، الزغللة، ألم أعلى البطن، حركة الجنين، وفحص المنعكسات (Clonus)', weight: 2, critical: true },
          { id: 'o2', textEn: 'Orders urine protein, CBC (platelets), LFTs, Creatinine (HELLP) & fetal CTG', textAr: 'طلب زلال البول، الصفائح، إنزيمات الكبد والكلى (لاستبعاد HELLP) وتخطيط نبض الجنين', weight: 2, critical: false }
        ]
      },
      {
        categoryEn: '2. الوقاية من التشنجات وضبط الضغط (MgSO4 & BP Control)',
        items: [
          { id: 'o3', textEn: 'Initiates IV Magnesium Sulfate loading + maintenance & monitors reflexes/RR/urine (Calcium Gluconate ready)', textAr: 'إعطاء سلفات المغنيسيوم ومراقبة التنفس والمنعكسات والبول مع تجهيز الترياق Calcium Gluconate', weight: 2, critical: true },
          { id: 'o4', textEn: 'Administers safe antihypertensive (Labetalol / Hydralazine / Nifedipine) & plans stabilization before delivery', textAr: 'إعطاء خافض ضغط آمن وتثبيت حالة الأم قبل قرار إنهاء الحمل', weight: 2, critical: true }
        ]
      }
    ]
  }
];
