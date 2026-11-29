/**
 * OSCE Clinical Steps - Comprehensive Bilingual Medical Cases Database
 * Compatible with legacy JSON format (steps -> patientSay, systemAsk, options)
 * Plus full OSCE Checklist, Vitals, Station Instructions, and Bilingual Terms
 */

window.OSCE_SPECIALTIES = [
  { id: 'all', nameAr: 'جميع التخصصات', nameEn: 'All Specialties', icon: '🩺', color: '#0284c7' },
  { id: 'cardio', nameAr: 'أمراض القلب', nameEn: 'Cardiology', icon: '❤️', color: '#e11d48' },
  { id: 'resp', nameAr: 'الجهاز التنفسي', nameEn: 'Pulmonology', icon: '🫁', color: '#0ea5e9' },
  { id: 'surg', nameAr: 'الجراحة العامة', nameEn: 'General Surgery', icon: '🔪', color: '#d97706' },
  { id: 'neuro', nameAr: 'المخ والأعصاب', nameEn: 'Neurology', icon: '🧠', color: '#7c3aed' },
  { id: 'peds', nameAr: 'طب الأطفال', nameEn: 'Pediatrics', icon: '👶', color: '#10b981' },
  { id: 'obgyn', nameAr: 'النساء والتوليد', nameEn: 'OB/GYN', icon: '🤰', color: '#db2777' }
];

window.DEFAULT_OSCE_CASES = [
  {
    id: 'case-cardio-acs',
    specialty: 'cardio',
    stationNumber: 1,
    stationDurationMinutes: 8,
    difficulty: 'Intermediate',
    difficultyAr: 'متوسط',
    titleAr: 'ألم الصدر الحاد (Acute Coronary Syndrome)',
    titleEn: 'Acute Chest Pain - History & Initial Management',
    stationType: 'History Taking & Emergency Management',
    stationTypeAr: 'أخذ التاريخ المرضي والتعامل الطارئ',
    candidateInstructionsAr: 'رجل يبلغ من العمر 55 عاماً حضر إلى قسم الطوارئ يشكو من ألم شديد في منتصف الصدر منذ 45 دقيقة. المطلوب: أخذ تاريخ مرضي مركز (Focused History) باستخدام نظام SOCRATES، تحديد عوامل الخطورة، وطلب الفحوصات والإجراءات الإسعافية الأولية.',
    candidateInstructionsEn: 'A 55-year-old male presents to the ED with severe central chest pain for 45 minutes. Take a focused history (SOCRATES), assess risk factors, and initiate emergency workup and management.',
    patientProfile: {
      name: 'أحمد محمود (Ahmed Mahmoud)',
      age: '55 سنة (55 yrs)',
      gender: 'ذكر (Male)',
      occupation: 'محاسب (Accountant)',
      chiefComplaint: 'Central crushing chest pain for 45 minutes (ألم عاصر في منتصف الصدر منذ 45 دقيقة)'
    },
    vitals: {
      bp: '155/95 mmHg',
      hr: '108 bpm',
      rr: '22 /min',
      temp: '37.1 °C',
      spo2: '95% on Room Air'
    },
    redFlags: [
      'Crushing central chest pain radiating to left arm/jaw (ألم يمتد للذراع الأيسر أو الفك)',
      'Associated diaphoresis / sweating & nausea (تعرق غزير وغثيان مصاحب للألم)',
      'Hemodynamic instability or arrhythmia (عدم استقرار العلامات الحيوية)',
      'Contraindications before giving Nitrates or Thrombolytics (موانع إعطاء النيترات أو مذيبات الجلطة)'
    ],
    clinicalPearls: 'تذكر قاعدة SOCRATES لتحليل الألم: Site, Onset, Character, Radiation, Associations, Time course, Exacerbating/Relieving factors, Severity. في حالة اشتباه ACS يجب عمل 12-lead ECG خلال أقل من 10 دقائق من وصول المريض!',
    steps: [
      {
        stageTitleEn: 'Step 1: Introduction & WIPER (التعريف والتهيئة)',
        patientSay: 'آه يا دكتور... صدري كأن فيه صخرة طاحونة كاتمة على نفسي من نص ساعة ومش قادر آخد نفسي!',
        systemAsk: 'المريض يتألم بشدة في غرفة الطوارئ. ما هي خطوتك الأولى وفق معايير الـ OSCE القياسية (Introduction & Initial Assessment)؟',
        clinicalNote: 'WIPER: Wash hands, Introduce yourself, Patient identity confirmation, Explain & obtain consent, Reassure / Check ABCDE stability.',
        options: [
          {
            text: 'أطلب منه الهدوء فوراً وأعطيه مسكن مورفين مباشرة دون سؤال',
            correct: false,
            feedback: '❌ خطأ إكلينيكي: في محطة الأوسكي يجب أولاً التعريف بنفسك، التأكد من هوية المريض واستقرار ABCDE، وعدم إعطاء أدوية قبل تقييم سريع للعلامات الحيوية والحساسية.'
          },
          {
            text: 'أعقم يدي، أعرف بنفسي، أتأكد من اسم المريض واستقرار مجرى الهواء والعلامات الحيوية (ABCDE)، وأطمئنه لبدء أسئلة سريعة ومركزة',
            correct: true,
            feedback: '✅ ممتاز! بدأت بخطوة التعقيم والتعريف (Introduction & Identity) مع تقييم سريع لاستقرار الحالة (ABCDE assessment) وتهدئة المريض.'
          },
          {
            text: 'أحوله فوراً لقسم الأشعة المقطعية على الصدر قبل سماع شكواه',
            correct: false,
            feedback: '❌ غير صحيح: نقل مريض يعاني من ألم صدر حاد غير مستقر للأشعة قبل عمل ECG وتقييم أولي يشكل خطراً على حياته.'
          }
        ]
      },
      {
        stageTitleEn: 'Step 2: Pain Analysis - SOCRATES (تحليل طبيعة الألم)',
        patientSay: 'اسمي أحمد يا دكتور... الألم في نص صدري بالظبط، بدأ فجأة وأنا طالع السلم من 45 دقيقة ومش راضي يروح حتى لما قعدت استريحت.',
        systemAsk: 'بعد معرفة المكان (Site) والبداية (Onset)، ما هي أهم الأسئلة لاستكمال تحليل الألم بنظام SOCRATES؟',
        clinicalNote: 'Character (Crushing/Heavy), Radiation (Left arm, neck, jaw, back), Associated symptoms (Sweating, nausea, dyspnea), Severity (1-10).',
        options: [
          {
            text: 'أسأل عن طبيعة الألم (Character)، وهل يسمّع في الكتف الأيسر أو الفك (Radiation)، وهل يصاحبه عرق غزير أو غثيان (Associations)، وشدته من 1 إلى 10',
            correct: true,
            feedback: '✅ إجابة مثالية! استكملت عناصر SOCRATES الأساسية لتفريق الذبحة/الجلطة القلبية (Ischemic Chest Pain) عن الأسباب الأخرى.'
          },
          {
            text: 'أسأله فقط عن نوع الأكل الذي تناوله بالأمس وهل يشرب قهوة',
            correct: false,
            feedback: '❌ غير كافٍ: التركيز على الطعام فقط يتجاهل علامات الجلطة القلبية الحادة (MI) مثل امتداد الألم للذراع الأيسر والتعرق.'
          },
          {
            text: 'أكتفي بما قاله وأنتقل مباشرة للسؤال عن تاريخ العائلة',
            correct: false,
            feedback: '❌ ناقص في الأوسكي: إغفال السؤال عن الـ Radiation و Associated Symptoms يفقدك درجات أساسية في قائمة التقييم.'
          }
        ]
      },
      {
        stageTitleEn: 'Step 3: Differential Diagnosis & Red Flags (التشخيص التفريقي)',
        patientSay: 'فعلاً يا دكتور الألم بيسمّع في دراعي الشمال ورقبتي، وعرقان جداً وحاسس بغثيان، وشدته 9 من 10!',
        systemAsk: 'ما هي الأسئلة الضرورية لاستبعاد التشخيصات التفريقية الخطيرة الأخرى لألم الصدر الحاد (Life-Threatening Differentials)؟',
        clinicalNote: 'Always rule out: Aortic Dissection (tearing pain radiating to back), Pulmonary Embolism (pleuritic pain, hemoptysis, DVT), Pneumothorax.',
        options: [
          {
            text: 'أسأل هل الألم يمزق ويمتد للظهر (Aortic Dissection)، أو يزداد مع الشهيق ومصاحب لكحة دم أو تورم بالساق (Pulmonary Embolism)، وهل توجد حمى',
            correct: true,
            feedback: '✅ رائع! في الأوسكي، استبعاد الأسباب القاتلة الأخرى لألم الصدر (Aortic Dissection, PE, Pneumothorax, Pericarditis) يميز الطالب المتفوق.'
          },
          {
            text: 'أسأله عن وجود ألم في الركبة أو المفاصل المزمن',
            correct: false,
            feedback: '❌ خارج السياق الطارئ: في محطة ألم الصدر الحاد يجب أن تكون الأسئلة موجهة للأسباب القلبية والصدرية الحرجة.'
          }
        ]
      },
      {
        stageTitleEn: 'Step 4: Cardiovascular Risk Factors & AMPLE History (عوامل الخطورة)',
        patientSay: 'لا يا دكتور مفيش كحة ولا ألم في الظهر، هو كتمة وعصر في نص الصدر ودراعي الشمال.',
        systemAsk: 'الآن ننتقل للتاريخ المرضي السابق وعوامل الخطورة (Cardiovascular Risk Factors & Drug/Allergy History). ماذا ستسأل؟',
        clinicalNote: 'Major CAD Risk Factors: Hypertension, Diabetes, Dyslipidemia, Smoking, Family history of premature IHD. Plus Allergies (especially Aspirin) & recent PDE-5 inhibitors (Viagra).',
        options: [
          {
            text: 'أسأل عن الضغط، السكر، الكوليسترول، التدخين، التاريخ العائلي للقلب، الحساسية الدوائية (خاصة الأسبرين)، وأي أدوية تناولها مؤخراً (مثل Sildenafil)',
            correct: true,
            feedback: '✅ ممتاز جداً! السؤال عن حساسية الأسبرين وتناول مثبطات PDE-5 (التي تمنع إعطاء النيتروجليسرين لتجنب هبوط الضغط الحاد) نقطة ذهبية في الأوسكي.'
          },
          {
            text: 'أسأل فقط عن العمليات الجراحية في الطفولة',
            correct: false,
            feedback: '❌ غير دقيق: أهملت عوامل خطورة الشرايين التاجية (HTN, DM, Smoking) وحساسية الأدوية اللازمة للعلاج الفوري.'
          }
        ]
      },
      {
        stageTitleEn: 'Step 5: Immediate Investigations & Emergency Management (الفحوصات والعلاج الفوري)',
        patientSay: 'أنا بدخن علبة سجاير يومياً من 20 سنة، وعندي ضغط وسكر، ومش باخد أدوية تانية ولا عندي حساسية من أي دواء.',
        systemAsk: 'أنهيت التاريخ المرضي المركز. يسألك الممتحن: ما هي الفحوصات الفورية وخطة العلاج الأولية (Initial Management of Suspected ACS)؟',
        clinicalNote: '12-Lead ECG within 10 mins + Cardiac Troponin. Initial ACS care: Aspirin 300mg chewed, Clopidogrel/Ticagrelor, Sublingual GTN, Morphine if severe pain (MONA protocol, O2 only if SpO2 < 90-94%).',
        options: [
          {
            text: 'عمل رسم قلب (12-Lead ECG) خلال 10 دقائق، سحب Cardiac Troponin، توصيل مونيتور، وإعطاء Aspirin 300mg مضغاً + Nitroglycerin تحت اللسان + مسكن للألم، مع عدم إعطاء أكسجين روتيني لأن SpO2 95%',
            correct: true,
            feedback: '✅ إجابة احترافية متكاملة! ذكرت الـ ECG في أقل من 10 دقائق، التروبونين، الأسبرين مضغاً، والانتباه للتوصيات الحديثة بعدم إعطاء الأكسجين إلا إذا قل التشبع عن 90-94%.'
          },
          {
            text: 'إعطاء مضاد حيوي وريدي وحجز المريض لعمل رسم قلب في اليوم التالي',
            correct: false,
            feedback: '❌ خطأ جسيم: تأخير رسم القلب والأسبرين في حالة اشتباه جلطة القلب يؤدي لتلف عضلة القلب.'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. Introduction & Communication (التعريف والتواصل)',
        items: [
          { id: 'c1', textEn: 'Washes/sanitizes hands & introduces self clearly with role', textAr: 'تعقيم اليدين والتعريف بالنفس والصفة الطبية بوضوح', weight: 1, critical: false },
          { id: 'c2', textEn: 'Confirms patient identity (Name & Age) and obtains verbal consent', textAr: 'التأكد من هوية المريض (الاسم والعمر) واستئذانه', weight: 1, critical: false },
          { id: 'c3', textEn: 'Ensures hemodynamic stability (ABCDE) & patient comfort first', textAr: 'التأكد من استقرار العلامات الحيوية ومجرى الهواء والاطمئنان على راحة المريض', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. History of Presenting Complaint - SOCRATES (تحليل شكوى ألم الصدر)',
        items: [
          { id: 'c4', textEn: 'Site & Onset: Clarifies exact site (central/retrosternal) and acute onset', textAr: 'تحديد مكان الألم بدقة وكيفية بدايته (Site & Onset)', weight: 1, critical: false },
          { id: 'c5', textEn: 'Character & Radiation: Elicits crushing/heavy nature and radiation to left arm/neck/jaw', textAr: 'السؤال عن طبيعة الألم العاصرة وامتداده للذراع الأيسر أو الرقبة والفك', weight: 2, critical: true },
          { id: 'c6', textEn: 'Associations: Asks about sweating (diaphoresis), nausea, vomiting, and dyspnea', textAr: 'السؤال عن الأعراض المصاحبة (التعرق الغزير، الغثيان، ضيق التنفس)', weight: 1, critical: false },
          { id: 'c7', textEn: 'Timing, Exacerbating/Relieving factors & Severity (1-10 scale)', textAr: 'السؤال عن المدة، العوامل التي تزيد أو تقلل الألم، وتقييم الشدة من 1 إلى 10', weight: 1, critical: false }
        ]
      },
      {
        categoryEn: '3. Differential Diagnosis & Red Flags (التشخيص التفريقي)',
        items: [
          { id: 'c8', textEn: 'Screens for Aortic Dissection (tearing pain radiating to interscapular back)', textAr: 'استبعاد انسلخ الأورطي (ألم حاد يمتد للظهر بين لوحي الكتف)', weight: 1, critical: false },
          { id: 'c9', textEn: 'Screens for Pulmonary Embolism (pleuritic pain, hemoptysis, DVT risk/leg swelling)', textAr: 'استبعاد الجلطة الرئوية (ألم مع التنفس، نفث دموي، تورم الساق)', weight: 1, critical: false }
        ]
      },
      {
        categoryEn: '4. Cardiovascular Risk Factors & Past History (عوامل الخطورة والتاريخ الدوائي)',
        items: [
          { id: 'c10', textEn: 'Assesses major CAD risk factors (HTN, DM, Dyslipidemia, Smoking, Family Hx)', textAr: 'تقييم عوامل خطورة الشرايين التاجية (الضغط، السكر، الدهون، التدخين، التاريخ العائلي)', weight: 2, critical: false },
          { id: 'c11', textEn: 'Checks drug allergies (especially Aspirin) & contraindications to Nitrates (PDE-5 inhibitors)', textAr: 'التحقق من حساسية الأدوية (الأسبرين) وموانع النيترات (مثل تناول Sildenafil)', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '5. Immediate Investigations & ACS Management (الفحوصات والتدبير الطارئ)',
        items: [
          { id: 'c12', textEn: 'Orders immediate 12-lead ECG (within 10 minutes) & Serial High-Sensitivity Troponin', textAr: 'طلب رسم قلب 12-lead ECG خلال 10 دقائق وإنزيمات القلب (Troponin)', weight: 2, critical: true },
          { id: 'c13', textEn: 'Initiates acute ACS therapy: Chewed Aspirin 300mg, Antiplatelet, Sublingual GTN, Analgesia', textAr: 'البدء ببروتوكول العلاج الفوري (أسبرين 300 مجم مضغاً، نيتروجليسرين تحت اللسان، مسكن)', weight: 2, critical: true },
          { id: 'c14', textEn: 'Summarizes findings systematically and communicates empathetically', textAr: 'تلخيص الحالة بشكل منظم والتواصل بلباقة وتعاطف مع المريض', weight: 1, critical: false }
        ]
      }
    ]
  },
  {
    id: 'case-resp-asthma',
    specialty: 'resp',
    stationNumber: 2,
    stationDurationMinutes: 8,
    difficulty: 'Intermediate',
    difficultyAr: 'متوسط',
    titleAr: 'نوبة الربو الحادة وتقييم الخطورة (Acute Severe Asthma)',
    titleEn: 'Acute Asthma Exacerbation - Assessment & Management',
    stationType: 'Emergency Physical Assessment & Management',
    stationTypeAr: 'التقييم الإكلينيكي والتدبير الطارئ',
    candidateInstructionsAr: 'شاب يبلغ من العمر 24 عاماً حضر للطوارئ يعاني من ضيق تنفس شديد وتزييق بالصدر (Wheezing). المطلوب: تقييم شدة النوبة (Acute Severe vs Life-Threatening Asthma)، أخذ تاريخ مركز للمحفزات، ووصف خطة العلاج الطارئة.',
    candidateInstructionsEn: 'A 24-year-old male presents with acute shortness of breath and wheezing. Assess severity (Severe vs Life-Threatening Asthma), identify triggers/history, and outline immediate management.',
    patientProfile: {
      name: 'كريم طارق (Karim Tarek)',
      age: '24 سنة (24 yrs)',
      gender: 'ذكر (Male)',
      occupation: 'طالب جامعي (University Student)',
      chiefComplaint: 'Severe shortness of breath and wheezing for 4 hours (ضيق تنفس شديد وتزييق بالصدر منذ 4 ساعات)'
    },
    vitals: {
      bp: '125/80 mmHg',
      hr: '118 bpm',
      rr: '28 /min',
      temp: '37.2 °C',
      spo2: '91% on Room Air'
    },
    redFlags: [
      'Inability to complete sentences in one breath (عدم القدرة على إكمال جملة واحدة في نفس واحد)',
      'Silent chest on auscultation (غياب أصوات التنفس - علامة نوبة مهددة للحياة!)',
      'PEFR < 33% or SpO2 < 92% or PaCO2 normal/high (نقص الأكسجين أو احتباس ثاني أكسيد الكربون)',
      'History of previous ICU admission / intubation for asthma (تاريخ سابق لدخول العناية المركزة)'
    ],
    clinicalPearls: 'في امتحان الـ OSCE، تذكر علامات Acute Severe Asthma: (PEFR 33-50%, RR >= 25, HR >= 110, Unable to complete sentences). أما علامات Life-Threatening Asthma فتشمل: (SpO2 < 92%, Silent Chest, Cyanosis, Bradycardia, Exhaustion/Confusion).',
    steps: [
      {
        stageTitleEn: 'Step 1: Rapid Severity & ABCDE Assessment (تقييم شدة النوبة)',
        patientSay: 'مش... قادر... آخد... نفسي... البخاخة... مش... جايبة... نتيجة!',
        systemAsk: 'المريض يتحدث بكلمات متقطعة ولا يستطيع إكمال جملة واحدة، معدل التنفس 28، النبض 118، والأكسجين 91%. كيف تصنف الحالة وما أول إجراء؟',
        clinicalNote: 'Inability to complete sentences + RR >= 25 + HR >= 110 + SpO2 < 92% indicates Severe approaching Life-Threatening Asthma! Immediate High-Flow Oxygen is priority.',
        options: [
          {
            text: 'أصنفها نوبة ربو شديدة/مهددة للحياة (Acute Severe / Life-Threatening Asthma)، أضع المريض في وضع الجلوس وأبدأ فوراً بأكسجين عالي التدفق للوصول بـ SpO2 إلى 94-98%',
            correct: true,
            feedback: '✅ ممتاز! التقطت العلامات الحرجة (عدم إكمال الجملة + SpO2 91%) وبدأت بالأولوية القصوى: الأكسجين لضبط التشبع بين 94-98%.'
          },
          {
            text: 'أطلب من المريض الاستلقاء على ظهره وأرسله لعمل وظائف تنفس كاملة في العيادة',
            correct: false,
            feedback: '❌ خطأ خطير: مريض الربو الحاد لا يستطيع الاستلقاء، وتأخير الأكسجين وجلسات البخاخ يشكل خطراً مباشراً.'
          }
        ]
      },
      {
        stageTitleEn: 'Step 2: First-Line Bronchodilators & Steroids (جلسات الاستنشاق والكورتيزون)',
        patientSay: 'حاسس بتحسن بسيط مع ماسك الأكسجين بس لسه صدري مقفول يا دكتور.',
        systemAsk: 'بعد توصيل الأكسجين، ما هي الأدوية الإسعافية من الخط الأول (First-Line Pharmacotherapy) التي يجب إعطاؤها فوراً؟',
        clinicalNote: 'Oxygen-driven Nebulized SABA (Salbutamol 5mg) + SAMA (Ipratropium Bromide 0.5mg) + Early Systemic Corticosteroids (Oral Prednisolone 40-50mg or IV Hydrocortisone 100mg).',
        options: [
          {
            text: 'إعطاء جلسات استنشاق مدفوعة بالأكسجين (Salbutamol 5mg + Ipratropium bromide 0.5mg) مع البدء المبكر بالكورتيزون الجهازي (Prednisolone 40-50mg بالفم أو Hydrocortisone 100mg وريدياً)',
            correct: true,
            feedback: '✅ إجابة قياسية! الجمع بين SABA و Ipratropium مع الكورتيزون المبكر هو حجر الأساس في بروتوكول BTS/GINA لنوبات الربو الحادة.'
          },
          {
            text: 'إعطاء مهدئ (Sedative) لتهدئة روع المريض مع مضاد للسعال',
            correct: false,
            feedback: '❌ ممنوع منعاً باتاً! المهدئات (Sedatives) تثبط مركز التنفس في مريض الربو الحاد وقد تؤدي لتوقف التنفس.'
          }
        ]
      },
      {
        stageTitleEn: 'Step 3: Focused History & High-Risk Background (التاريخ المركز وعوامل الخطورة)',
        patientSay: 'بدأت أقدر أتكلم أحسن شوية يا دكتور بعد الجلسة... النوبة بدأت بعد ما اتعرضت لتراب ودخان، وبقالي أسبوع بنسى آخد بخاخة الكورتيزون الوقائية.',
        systemAsk: 'المريض بدأ يستجيب. ما هي أهم الأسئلة التاريخية والفحوصات لتقييم خطورة الحالة؟',
        clinicalNote: 'Ask about previous ICU admissions/intubation, frequency of SABA use, compliance with ICS inhaler, NSAID/Beta-blocker exposure, and check PEFR & ABG.',
        options: [
          {
            text: 'أسأل عن تاريخ دخول العناية المركزة أو التنبيب سابقاً، مدى الالتزام ببخاخ الكورتيزون (ICS)، تناول مسكنات NSAIDs أو Beta-blockers، مع قياس PEFR وعمل ABG وفحص الصدر بالسماعة',
            correct: true,
            feedback: '✅ ممتاز! السؤال عن دخول العناية سابقاً وتناول NSAIDs/Beta-blockers مع متابعة PEFR وغازات الدم (ABG) يغطي كافة نقاط التقييم.'
          },
          {
            text: 'أكتفي بسماع الصدر ولا داعي للسؤال عن الأدوية أو النوبات السابقة',
            correct: false,
            feedback: '❌ غير كافٍ: معرفة تاريخ دخول الـ ICU سابقاً وعدم الانتظام على البخاخ الوقائي أساسي لقرار التنويم وتعديل الخطة.'
          }
        ]
      },
      {
        stageTitleEn: 'Step 4: Second-Line Escalation if Refractory (التصعيد العلاجي عند عدم الاستجابة)',
        patientSay: 'الممتحن يسألك: ماذا لو لم يستجب المريض لجلسات الاستنشاق المتكررة وبدأ يظهر خمول أو Silent Chest؟',
        systemAsk: 'ما هي خطوات التصعيد العلاجي (Escalation of Care) في حالة عدم الاستجابة للعلاج الأولي؟',
        clinicalNote: 'IV Magnesium Sulfate (1.2 - 2g over 20 mins), urgent ICU/Anesthesia consultation for possible mechanical ventilation, Chest X-ray to rule out Pneumothorax.',
        options: [
          {
            text: 'إعطاء Magnesium Sulfate (1.2-2g IV) على مدار 20 دقيقة، استدعاء فريق العناية المركزة/التخدير فوراً لاحتمال التنبيب، وعمل Chest X-ray لاستبعاد استرواح الصدر (Pneumothorax)',
            correct: true,
            feedback: '✅ إجابة متكاملة! المغنيسيوم الوريدي واستدعاء العناية المبكر واستبعاد الـ Pneumothorax هي الإجابات النموذجية لدرجة الامتياز.'
          },
          {
            text: 'كتابة روشتة للمنزل وتحديد موعد متابعة بعد أسبوعين',
            correct: false,
            feedback: '❌ خطأ قاتل: ظهور Silent Chest أو الخمول يعني نوبة مهددة للحياة تتطلب تدخل العناية المركزة فوراً.'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. Initial Rapid Assessment & Severity Classification (التقييم السريع وتصنيف الشدة)',
        items: [
          { id: 'a1', textEn: 'Assesses ABCDE and identifies inability to complete sentences', textAr: 'تقييم ABCDE وملاحظة عدم قدرة المريض على إكمال جملة في نفس واحد', weight: 2, critical: true },
          { id: 'a2', textEn: 'Checks vital signs & PEFR; recognizes Life-Threatening feature (SpO2 < 92%)', textAr: 'مراجعة العلامات الحيوية و PEFR وتحديد علامات الخطورة (SpO2 < 92%)', weight: 2, critical: true },
          { id: 'a3', textEn: 'Auscultates chest for wheeze vs Silent Chest & checks for cyanosis/exhaustion', textAr: 'فحص الصدر بالسماعة للتفريق بين الـ Wheezes والـ Silent Chest', weight: 2, critical: false }
        ]
      },
      {
        categoryEn: '2. Emergency Management Protocol (التدبير الإسعافي الفوري)',
        items: [
          { id: 'a4', textEn: 'Administers high-flow supplemental Oxygen to maintain SpO2 94–98%', textAr: 'إعطاء أكسجين عالي التدفق للحفاظ على نسبة التشبع بين 94-98%', weight: 2, critical: true },
          { id: 'a5', textEn: 'Orders oxygen-driven nebulized Salbutamol (5mg) + Ipratropium Bromide (0.5mg)', textAr: 'إعطاء جلسات استنشاق Salbutamol مع Ipratropium مدفوعة بالأكسجين', weight: 2, critical: true },
          { id: 'a6', textEn: 'Administers early systemic corticosteroids (Oral Prednisolone 40-50mg or IV Hydrocortisone)', textAr: 'إعطاء كورتيزون جهازي مبكر (Prednisolone بالفم أو Hydrocortisone وريدياً)', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '3. Focused History & Investigations (التاريخ المرضي والفحوصات)',
        items: [
          { id: 'a7', textEn: 'Asks about triggers (allergens, URTI, NSAIDs, Beta-blockers) & inhaler compliance', textAr: 'السؤال عن محفزات النوبة، المسكنات/حاصرات بيتا، والالتزام بالبخاخ الوقائي', weight: 1, critical: false },
          { id: 'a8', textEn: 'Checks history of previous hospital/ICU admissions or mechanical ventilation', textAr: 'السؤال عن تاريخ دخول المستشفى أو العناية المركزة سابقاً بسبب الربو', weight: 1, critical: false },
          { id: 'a9', textEn: 'Orders ABG (noting normal/raised PaCO2 as ominous sign) & CXR if pneumothorax suspected', textAr: 'طلب غازات الدم الشريانية ABG وأشعة الصدر لاستبعاد Pneumothorax', weight: 2, critical: false }
        ]
      },
      {
        categoryEn: '4. Escalation & Discharge Planning (التصعيد وخطة المتابعة)',
        items: [
          { id: 'a10', textEn: 'Mentions IV Magnesium Sulfate (1.2–2g) & ICU review if poor response', textAr: 'ذكر إعطاء سلفات المغنيسيوم وريدياً واستدعاء العناية المركزة عند عدم الاستجابة', weight: 2, critical: false },
          { id: 'a11', textEn: 'Plans inhaler technique check, written Asthma Action Plan & step-up therapy before discharge', textAr: 'التخطيط لمراجعة طريقة استخدام البخاخ وخطة عمل مكتوبة للربو قبل الخروج', weight: 1, critical: false }
        ]
      }
    ]
  },
  {
    id: 'case-surg-appendicitis',
    specialty: 'surg',
    stationNumber: 3,
    stationDurationMinutes: 8,
    difficulty: 'Beginner',
    difficultyAr: 'أساسي',
    titleAr: 'ألم البطن الحاد والتهاب الزائدة الدودية (Acute Appendicitis)',
    titleEn: 'Acute Abdominal Pain (RLQ) - Surgical OSCE Station',
    stationType: 'History, Physical Examination & Surgical Plan',
    stationTypeAr: 'تاريخ مرضي، فحص سريري، وخطة جراحية',
    candidateInstructionsAr: 'شابة تبلغ من العمر 21 عاماً تشكو من ألم في البطن بدأ حول السرة ثم انتقل للجانب الأيمن السفلي (Right Iliac Fossa). المطلوب: أخذ التاريخ المرضي، ذكر العلامات السريرية الخاصة بالتهاب الزائدة، وخطة الفحوصات والتجهيز الجراحي.',
    candidateInstructionsEn: 'A 21-year-old female presents with abdominal pain migrating from the umbilicus to the Right Iliac Fossa (RIF). Take a focused history, describe key physical signs, and outline surgical management.',
    patientProfile: {
      name: 'سارة خالد (Sara Khaled)',
      age: '21 سنة (21 yrs)',
      gender: 'أنثى (Female)',
      occupation: 'طالبة (Student)',
      chiefComplaint: 'Right lower quadrant abdominal pain for 18 hours (ألم في الربع السفلي الأيمن للبطن منذ 18 ساعة)'
    },
    vitals: {
      bp: '115/75 mmHg',
      hr: '98 bpm',
      rr: '18 /min',
      temp: '38.1 °C',
      spo2: '99% on Room Air'
    },
    redFlags: [
      'Every female of childbearing age with abdominal pain MUST have a Pregnancy Test (β-hCG) to rule out Ectopic Pregnancy!',
      'Generalized guarding/rigidity indicates perforation & generalized peritonitis (تخشب البطن علامة انفجار الزائدة)',
      'Sudden temporary relief of pain followed by worsening peritonitis (علامة انثقاب الزائدة)'
    ],
    clinicalPearls: 'لا تنسَ أبداً في محطة ألم البطن عند أي سيدة في سن الإنجاب السؤال عن الدورة الشهرية (LMP) وطلب اختبار حمل (β-hCG) لاستبعاد الحمل خارج الرحم (Ectopic Pregnancy)؛ إغفال هذه النقطة في الأوسكي يؤدي لخصم كبير!',
    steps: [
      {
        stageTitleEn: 'Step 1: Migratory Pain & GI Symptoms (تحليل الألم المتنقل والأعراض)',
        patientSay: 'أهلاً يا دكتور، بطني بتوجعني جداً من امبارح بالليل... الألم بدأ حوالين السرة ودلوقتي نزل واستقر في الجنب اليمين تحت، وبقالي يوم ماليش نفس للأكل خالص.',
        systemAsk: 'بعد الترحيب بالمريضة، كيف تستكمل تحليل الألم والأعراض المصاحبة الكلاسيكية (Murphy’s Triad)؟',
        clinicalNote: 'Classic Appendicitis sequence: Periumbilical colicky pain shifting to sharp constant RIF pain + Anorexia, Nausea/Vomiting, and Low-grade fever.',
        options: [
          {
            text: 'أسأل عن تغير طبيعة الألم (من مغص حول السرة لألم حاد مستمر في RIF يزداد بالحركة أو الكحة)، وعن الغثيان/القيء، فقدان الشهية (Anorexia)، السخونة، وتغير حركة الأمعاء',
            correct: true,
            feedback: '✅ أحسنت! وصفت التسلسل الكلاسيكي لالتهاب الزائدة الدودية مع السؤال عن الأعراض الهضمية المصاحبة.'
          },
          {
            text: 'أخبرها أنه قولون عصبي وأصف لها مهضمات',
            correct: false,
            feedback: '❌ خطأ: الألم المنتقل للـ RIF مع حرارة 38.1 وفقدان شهية هو التهاب زائدة حاد حتى يثبت العكس.'
          }
        ]
      },
      {
        stageTitleEn: 'Step 2: Gynecological & Urological History (استبعاد أسباب النساء والمسالك)',
        patientSay: 'رجعت مرتين الصبح يا دكتور، والألم بيزيد جداً مع أي حركة أو لو كحيت.',
        systemAsk: 'المريضة أنثى عمرها 21 عاماً. ما هي الأسئلة الحاسمة التي يجب طرحها قبل الانتقال للفحص السريري؟',
        clinicalNote: 'Crucial in female patients: Last Menstrual Period (LMP), vaginal bleeding/discharge (Ectopic pregnancy, PID, Ovarian torsion/cyst), and urinary symptoms (UTI/Ureteric colic).',
        options: [
          {
            text: 'أسأل بلباقة عن موعد آخر دورة شهرية (LMP)، احتمال وجود حمل، أي إفرازات أو نزيف مهبلي، بالإضافة لأعراض المسالك البولية (حرقان أو دم بالبول)',
            correct: true,
            feedback: '✅ ممتاز جداً! السؤال عن الدورة الشهرية واستبعاد الحمل خارج الرحم ومشاكل المبيض في أنثى بعمر الإنجاب خطوة أساسية في الأوسكي.'
          },
          {
            text: 'لا داعي للسؤال عن تاريخ النساء طالما الألم في جهة الزائدة',
            correct: false,
            feedback: '❌ خطأ شائع في الأوسكي: التواء المبيض أو الحمل خارج الرحم بالجهة اليمنى يتشابه تماماً مع التهاب الزائدة.'
          }
        ]
      },
      {
        stageTitleEn: 'Step 3: Focused Abdominal Examination Signs (علامات الفحص الإكلينيكي)',
        patientSay: 'الدورة منتظمة وكانت من أسبوعين، ومفيش أي حرقان في البول.',
        systemAsk: 'يطلب منك الممتحن إجراء فحص البطن وذكر العلامات السريرية الخاصة بالتهاب الزائدة الدودية. ماذا ستفعل؟',
        clinicalNote: 'Warm hands, expose from nipples to knees (with chaperone), start palpation away from pain (LIF), check McBurney’s point tenderness, Rovsing’s sign, Psoas sign, Obturator sign, and Rebound/Percussion tenderness.',
        options: [
          {
            text: 'أستأذن بوجود ممرضة (Chaperone)، أبدأ الجس السطحي من الجهة البعيدة عن الألم (LIF) وصولاً لـ RIF، وأفحص McBurney’s point tenderness، وعلامات Rovsing، Psoas، Obturator، و Percussion tenderness',
            correct: true,
            feedback: '✅ إجابة نموذجية! البدء بعيداً عن مكان الألم واستخدام الـ Percussion tenderness بدلاً من الضغط العنيف يظهر مهارة سريرية عالية.'
          },
          {
            text: 'أضغط بقوة مباشرة على مكان الألم في الجانب الأيمن السفلي كأول خطوة',
            correct: false,
            feedback: '❌ خطأ في الفحص السريري: البدء بالضغط المباشر على منطقة الألم يسبب إيلاماً شديداً للمريض ويفقدك درجات الفحص في الأوسكي.'
          }
        ]
      },
      {
        stageTitleEn: 'Step 4: Workup & Pre-operative Preparation (الفحوصات والتجهيز الجراحي)',
        patientSay: 'الممتحن يخبرك: الفحص أظهر Tenderness & Rebound في نقطة McBurney مع إيجابية علامة Rovsing. ما هي خطتك؟',
        systemAsk: 'ما هي الفحوصات المطلوبة وخطة التجهيز قبل عملية استئصال الزائدة (Pre-op Management)؟',
        clinicalNote: 'Urine β-hCG (mandatory!), Urinalysis, CBC/CRP, Pelvic/Abdominal Ultrasound. Pre-op: NPO (Nil Per Os), IV fluids, IV Analgesia, Prophylactic Broad-Spectrum IV Antibiotics, Surgical Consent for Laparoscopic Appendectomy.',
        options: [
          {
            text: 'طلب اختبار حمل (β-hCG)، تحليل بول، CBC & CRP، وسونار للبطن والحوض (US)، مع تصويم المريضة (NPO)، محاليل وريدية، مسكن ومضاد حيوي وقائي وريدي، وأخذ موافقة لعملية Laparoscopic Appendectomy',
            correct: true,
            feedback: '✅ ممتاز! جمعت بين الفحوصات التأكيدية (بما فيها اختبار الحمل والسونار) وبين خطوات التجهيز الجراحي القياسية (NPO, IV Fluids, Antibiotics, Consent).'
          },
          {
            text: 'إعطاء ملينات قوية للمريضة وإرسالها للمنزل',
            correct: false,
            feedback: '❌ خطأ خطير: إعطاء ملينات في التهاب الزائدة الحاد قد يؤدي لانفجارها (Perforation).'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. History of Acute Abdominal Pain (تاريخ ألم البطن الحاد)',
        items: [
          { id: 's1', textEn: 'Elicits migratory pain pattern (Periumbilical to Right Iliac Fossa)', textAr: 'استنباط انتقال الألم من حول السرة إلى الربع السفلي الأيمن (RIF)', weight: 2, critical: true },
          { id: 's2', textEn: 'Asks about associated anorexia, nausea/vomiting, fever, and bowel habit changes', textAr: 'السؤال عن فقدان الشهية، الغثيان والقيء، الحرارة، وتغير الإخراج', weight: 1, critical: false },
          { id: 's3', textEn: 'Takes thorough Gynecological history (LMP, pregnancy possibility, discharge) & Urinary symptoms', textAr: 'أخذ تاريخ مفصل للدورة الشهرية واحتمال الحمل وأعراض المسالك البولية', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. Abdominal Physical Examination Technique (مهارة فحص البطن)',
        items: [
          { id: 's4', textEn: 'Requests a chaperone, positions patient supine with arms at sides, warms hands', textAr: 'طلب وجود مرافق/ممرضة، وضع المريضة بشكل صحيح، وتدفئة اليدين', weight: 1, critical: false },
          { id: 's5', textEn: 'Starts light then deep palpation away from site of pain (starts in LIF) watching patient’s face', textAr: 'البدء بالجس بعيداً عن مكان الألم مع مراقبة تعابير وجه المريضة', weight: 2, critical: true },
          { id: 's6', textEn: 'Correctly assesses McBurney’s point tenderness, guarding & percussion/rebound tenderness', textAr: 'فحص نقطة McBurney والـ Guarding والـ Percussion/Rebound tenderness بدقة', weight: 2, critical: true },
          { id: 's7', textEn: 'Demonstrates special appendicitis signs (Rovsing’s, Psoas, Obturator signs)', textAr: 'تطبيق العلامات الخاصة بالزائدة (Rovsing, Psoas, Obturator signs)', weight: 2, critical: false }
        ]
      },
      {
        categoryEn: '3. Investigations & Pre-operative Plan (الفحوصات والخطة الجراحية)',
        items: [
          { id: 's8', textEn: 'Orders mandatory Urine/Serum β-hCG pregnancy test & Urinalysis', textAr: 'طلب اختبار الحمل (β-hCG) إلزامياً وتحليل البول', weight: 2, critical: true },
          { id: 's9', textEn: 'Orders CBC, CRP, and Abdominal/Pelvic Ultrasound (can calculate Alvarado Score)', textAr: 'طلب صورة دم كاملة، CRP، وسونار للبطن والحوض (مع حساب Alvarado Score)', weight: 1, critical: false },
          { id: 's10', textEn: 'Initiates pre-op care: NPO, IV fluids, analgesia, IV antibiotics, surgical consent for Appendectomy', textAr: 'بدء التجهيز الجراحي (تصويم NPO، محاليل، مضاد حيوي وريدي، وموافقة الجراحة)', weight: 2, critical: true }
        ]
      }
    ]
  },
  {
    id: 'case-neuro-stroke',
    specialty: 'neuro',
    stationNumber: 4,
    stationDurationMinutes: 8,
    difficulty: 'Advanced',
    difficultyAr: 'متقدم',
    titleAr: 'السكتة الدماغية الحادة ونافذة الإذابة (Acute Ischemic Stroke)',
    titleEn: 'Acute Stroke Assessment & Thrombolysis Eligibility',
    stationType: 'Emergency Neurological Triage & Management',
    stationTypeAr: 'تقييم عصبي طارئ وقرار مذيب الجلطة',
    candidateInstructionsAr: 'رجل يبلغ من العمر 63 عاماً أحضرته أسرته للطوارئ بسبب ضعف مفاجئ في الجانب الأيمن من الجسم وصعوبة في النطق. المطلوب: تحديد وقت بداية الأعراض بدقة (Last Known Well)، تقييم FAST/NIHSS، طلب الأشعة الفورية، ومراجعة شروط وموانع إعطاء مذيب الجلطة (rtPA / Alteplase).',
    candidateInstructionsEn: 'A 63-year-old male presents with sudden right-sided weakness and slurred speech. Determine exact "Last Known Well" time, perform focused neuro assessment, order emergent imaging, and evaluate thrombolysis (rtPA) eligibility.',
    patientProfile: {
      name: 'محمود عبد العزيز (Mahmoud Abdelaziz)',
      age: '63 سنة (63 yrs)',
      gender: 'ذكر (Male)',
      occupation: 'مهندس بالمعاش (Retired Engineer)',
      chiefComplaint: 'Sudden right arm/leg weakness and slurred speech for 90 minutes (ضعف مفاجئ بالجانب الأيمن وثقل باللسان منذ ساعة ونصف)'
    },
    vitals: {
      bp: '175/100 mmHg',
      hr: '88 bpm (Irregular)',
      rr: '16 /min',
      temp: '36.9 °C',
      spo2: '97% on Room Air'
    },
    redFlags: [
      'Always check Capillary Blood Glucose first! Hypoglycemia is the #1 stroke mimic (نقص السكر يقلد أعراض الجلطة الدماغية)',
      'Never give Aspirin or Anticoagulants before a Non-Contrast Brain CT excludes hemorrhage! (ممنوع إعطاء أسبرين قبل الأشعة المقطعية)',
      'Exact "Last Known Well" time determines eligibility for IV Thrombolysis (< 4.5 hours window)',
      'BP must be lowered below 185/110 mmHg before giving IV rtPA (ضبط الضغط قبل إعطاء مذيب الجلطة)'
    ],
    clinicalPearls: 'في محطة السكتة الدماغية (Stroke OSCE): أول فحص بجانب السرير هو قياس سكر الدم العشوائي (Fingerstick Glucose) لاستبعاد نقص السكر، وأول أشعة هي Non-Contrast CT Brain لاستبعاد النزيف قبل أي دواء مسيل!',
    steps: [
      {
        stageTitleEn: 'Step 1: ABCDE, Blood Glucose & Last Known Well Time (توقيت البداية وسكر الدم)',
        patientSay: 'ابن المريض: والدي كان بيتكلم معانا كويس جداً على الفطار الساعة 8:30 الصبح، وفجأة الساعة 9:00 كوباية الشاي وقعت من إيده اليمين ولسانه تقل!',
        systemAsk: 'الساعة الآن 10:30 صباحاً (مر 90 دقيقة). ما هي أول خطوتين حاسمتين في التقييم السريري الأولي؟',
        clinicalNote: 'Confirm ABCDE & Exact "Last Known Well" time (within 4.5h window for IV thrombolysis) + Immediate bedside Capillary Blood Glucose to rule out hypoglycemia mimic.',
        options: [
          {
            text: 'تأمين ABCDE، توثيق وقت البداية الدقيق (منذ 90 دقيقة - داخل نافذة الـ 4.5 ساعات)، وقياس سكر الدم الفوري (Capillary Blood Glucose) لاستبعاد نقص السكر المقلد للجلطة',
            correct: true,
            feedback: '✅ ممتاز! قياس السكر الفوري وتحديد وقت Last Known Well هما أهم نقطتين في بداية محطة الـ Stroke.'
          },
          {
            text: 'إعطاؤه قرصين أسبرين فوراً في الاستقبال قبل عمل أي فحص',
            correct: false,
            feedback: '❌ خطأ قاتل! لا يجوز أبداً إعطاء أسبرين أو مضادات تجلط لمريض اشتباه سكتة دماغية قبل استبعاد النزيف بالأشعة المقطعية.'
          }
        ]
      },
      {
        stageTitleEn: 'Step 2: Focused Neuro Exam (NIHSS) & Emergent Brain CT (الفحص العصبي والأشعة)',
        patientSay: 'ابن المريض: قياس السكر طلع 135 mg/dL يا دكتور.',
        systemAsk: 'السكر طبيعي. ما هو الفحص العصبي السريع الذي ستجريه وما هي الأشعة الفورية المطلوبة؟',
        clinicalNote: 'Focused neurological assessment using NIHSS (Facial palsy, Arm/Leg motor drift, Speech/Aphasia, Gaze, Visual fields) + Immediate Non-Contrast CT Brain (and CT Angiography for LVO).',
        options: [
          {
            text: 'إجراء تقييم عصبي مركز بمقياس NIHSS (الوجه، قوة الطرفين، النطق، مجال الإبصار) وطلب أشعة مقطعية بدون صبغة فوراً (Urgent Non-Contrast CT Brain) مع ECG',
            correct: true,
            feedback: '✅ إجابة دقيقة! مقياس NIHSS يحدد شدة الجلطة، والـ Non-Contrast CT Brain الفوري هو الفاصل لاستبعاد النزيف الدماغي.'
          },
          {
            text: 'انتظار يومين لعمل رنين مغناطيسي غير عاجل في العيادة الخارجية',
            correct: false,
            feedback: '❌ خطأ جسيم: "Time is Brain" - كل دقيقة تأخير تدمر ملايين الخلايا العصبية وتضيع فرصة إذابة الجلطة.'
          }
        ]
      },
      {
        stageTitleEn: 'Step 3: Thrombolysis Contraindications Check (مراجعة موانع مذيب الجلطة)',
        patientSay: 'الممتحن: الأشعة المقطعية أظهرت عدم وجود نزيف (No Intracranial Hemorrhage)، ومقياس NIHSS = 11. أنت تفكر في إعطاء IV Alteplase (rtPA).',
        systemAsk: 'ما هي أهم الأسئلة التي يجب مراجعتها مع الأسرة للتأكد من عدم وجود موانع لإعطاء مذيب الجلطة (Contraindications to IV Thrombolysis)؟',
        clinicalNote: 'Key Contraindications: Prior intracranial hemorrhage, stroke/head trauma/major surgery in past 3 months, active internal bleeding, current anticoagulant use (DOACs/Warfarin with INR > 1.7), severe uncontrolled BP > 185/110.',
        options: [
          {
            text: 'أسأل عن أي تاريخ نزيف بالمخ سابقاً، أو جراحة كبرى/إصابة رأس خلال آخر 3 أشهر، أو نزيف نشط، وهل يتناول مضادات تخثر (Warfarin أو DOACs)، مع مراقبة ضغط الدم ليكون أقل من 185/110',
            correct: true,
            feedback: '✅ رائع! مراجعة قائمة موانع الـ rtPA وضبط الضغط تحت 185/110 هي خطوة критиكية لسلامة المريض في الأوسكي.'
          },
          {
            text: 'إعطاء مذيب الجلطة فوراً دون سؤال الأسرة عن أي أدوية أو عمليات سابقة',
            correct: false,
            feedback: '❌ خطر شديد: إعطاء rtPA لمريض يتناول مضادات سيولة أو أجرى جراحة حديثة قد يسبب نزيفاً دماغياً قاتلاً.'
          }
        ]
      },
      {
        stageTitleEn: 'Step 4: Thrombolysis Administration & Stroke Unit Care (خطة العلاج ووحدة السكتة)',
        patientSay: 'ابن المريض: والدي مش بياخد أي أدوية سيولة ولا عمل أي عمليات، وضغطه حالياً 175/100.',
        systemAsk: 'المريض مؤهل تماماً ومضى ساعتان فقط من بداية الأعراض. ما هي خطتك العلاجية النهائية؟',
        clinicalNote: 'Obtain informed consent, administer IV Alteplase (0.9 mg/kg, max 90mg; 10% bolus, 90% over 60 mins) or Tenecteplase, evaluate for Mechanical Thrombectomy if Large Vessel Occlusion (LVO), keep NPO until swallow screen, admit to Stroke Unit, delay Aspirin for 24h post-rtPA.',
        options: [
          {
            text: 'شرح الفوائد والمخاطر وأخذ الموافقة لإعطاء IV Alteplase (0.9 mg/kg)، تقييم الحاجة لـ Mechanical Thrombectomy، إبقاء المريض صائماً لحين اختبار البلع (Swallow Screen)، وتأجيل الأسبرين لمدة 24 ساعة بعد المذيب',
            correct: true,
            feedback: '✅ إجابة استشاري! تذكرك لاختبار البلع (Swallow assessment) لتجنب الالتهاب الرئوي الاستنشاقي وتأجيل الأسبرين 24 ساعة بعد الـ rtPA يدل على إتقان تام.'
          },
          {
            text: 'إعطاء مذيب الجلطة مع أسبرين وهيبارين في نفس اللحظة وإطعام المريض بالفم فوراً',
            correct: false,
            feedback: '❌ خطأ: يمنع إعطاء الأسبرين أو الهيبارين خلال أول 24 ساعة من إعطاء مذيب الجلطة، ويمنع الأكل قبل تقييم البلع.'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. Initial Triage & Stroke Mimic Exclusion (التقييم الأولي واستبعاد المقلدات)',
        items: [
          { id: 'n1', textEn: 'Assesses ABCDE and establishes exact "Last Known Well" time', textAr: 'تقييم ABCDE وتحديد وقت بداية الأعراض الدقيق (Last Known Well)', weight: 2, critical: true },
          { id: 'n2', textEn: 'Checks immediate bedside Capillary Blood Glucose to exclude hypoglycemia', textAr: 'قياس سكر الدم الفوري بجانب السرير لاستبعاد هبوط السكر', weight: 2, critical: true },
          { id: 'n3', textEn: 'Performs focused neurological assessment & calculates NIHSS score', textAr: 'إجراء فحص عصبي مركز وتقييم شدة الحالة بمقياس NIHSS', weight: 2, critical: false }
        ]
      },
      {
        categoryEn: '2. Emergent Neuroimaging & Diagnostics (الأشعة والفحوصات الطارئة)',
        items: [
          { id: 'n4', textEn: 'Orders immediate Non-Contrast CT Brain to rule out Intracranial Hemorrhage', textAr: 'طلب أشعة مقطعية عاجلة على المخ بدون صبغة لاستبعاد النزيف', weight: 2, critical: true },
          { id: 'n5', textEn: 'Orders CT Angiography (for Large Vessel Occlusion), 12-lead ECG (noted AFib), CBC, Coagulation profile (INR)', textAr: 'طلب أشعة بالصبغة للشرايين، رسم قلب (للبحث عن الرجفان الأذيني)، وصورة دم وسيولة INR', weight: 1, critical: false }
        ]
      },
      {
        categoryEn: '3. Thrombolysis Eligibility & Safety Checklist (شروط وموانع مذيب الجلطة)',
        items: [
          { id: 'n6', textEn: 'Confirms patient is within 4.5-hour window and checks BP (< 185/110 mmHg)', textAr: 'التأكد من وجود المريض داخل نافذة 4.5 ساعات وأن الضغط أقل من 185/110', weight: 2, critical: true },
          { id: 'n7', textEn: 'Screens for contraindications (prior ICH, recent surgery/trauma, anticoagulant use, bleeding)', textAr: 'مراجعة موانع الإذابة (نزيف سابق بالمخ، جراحة حديثة، تناول أدوية سيولة)', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '4. Reperfusion Therapy & Stroke Unit Care (العلاج والرعاية بوحدة السكتة)',
        items: [
          { id: 'n8', textEn: 'Counsels family on benefits/risks and initiates IV Alteplase (0.9 mg/kg, max 90mg)', textAr: 'شرح الفوائد والمخاطر للأسرة وبدء إعطاء IV Alteplase بالجرعة القياسية', weight: 2, critical: true },
          { id: 'n9', textEn: 'Withholds antiplatelets/anticoagulants for 24h post-rtPA & orders NPO until dysphagia screen', textAr: 'منع الأسبرين لمدة 24 ساعة بعد المذيب وإبقاء المريض صائماً لحين تقييم البلع', weight: 2, critical: false }
        ]
      }
    ]
  }
];
