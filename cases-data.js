/**
 * OSCE Clinical Steps - 100 Complete ER & OSCE Clinical Cases Library (Emtiazology Edition)
 * Organized by Medical Rotation Specialty AND 3-Second Emergency Chief Complaint Triage!
 */

window.OSCE_SPECIALTIES = [
  { id: 'all', nameAr: 'كل التخصصات (100)', nameEn: 'All Rotations', icon: '🩺' },
  { id: 'cardio', nameAr: 'القلب والأوعية', nameEn: 'Cardiology', icon: '🫀' },
  { id: 'resp', nameAr: 'الصدرية والتنفس', nameEn: 'Pulmonology', icon: '🫁' },
  { id: 'internal', nameAr: 'الباطنة والغدد والكلى', nameEn: 'Internal Medicine', icon: '💉' },
  { id: 'gi', nameAr: 'الجهاز الهضمي والكبد', nameEn: 'GI & Hepatology', icon: '🩺' },
  { id: 'surg', nameAr: 'الجراحة والمسالك والعظام', nameEn: 'Surgery & Ortho', icon: '🏥' },
  { id: 'peds', nameAr: 'الأطفال وحديثي الولادة', nameEn: 'Pediatrics & NICU', icon: '👶' },
  { id: 'obgyn', nameAr: 'النساء والتوليد', nameEn: 'OB/GYN', icon: '🤰' },
  { id: 'neuro', nameAr: 'المخ والأعصاب', nameEn: 'Neurology', icon: '🧠' },
  { id: 'tox', nameAr: 'السموم والعضات', nameEn: 'Toxicology', icon: '🧪' },
  { id: 'ent', nameAr: 'أنف وأذن ورمد', nameEn: 'ENT & Ophtha', icon: '👁️' }
];

window.ER_COMPLAINT_TAGS = [
  { id: 'all', label: '⚡ كل الطوارئ (100)', icon: '⚡' },
  { id: 'chest', label: '🫀 ألم صدر ونهجان وضغط', icon: '🫀' },
  { id: 'neuro', label: '🧠 غيبوبة وتشنج وصداع', icon: '🧠' },
  { id: 'abdomen', label: '🤢 ألم بطن وقيء ومغص', icon: '🤢' },
  { id: 'bleeding', label: '🩸 نزيف وصدمة وحساسية', icon: '🩸' },
  { id: 'fever', label: '🌡️ سخونة وعدوى حرجة', icon: '🌡️' },
  { id: 'trauma', label: '🚑 سموم وحوادث وحروق', icon: '🚑' },
  { id: 'peds_ob', label: '👶 طوارئ أطفال وحوامل', icon: '👶' }
];

window.INTERN_ROTATIONS = [
  { id: 'internal', label: 'امتياز باطنة وطوارئ استقبال' },
  { id: 'cardio', label: 'امتياز قلب ورعاية مركزة' },
  { id: 'surg', label: 'امتياز جراحة عامة ومسالك وعظام' },
  { id: 'peds', label: 'امتياز أطفال وحضانات' },
  { id: 'obgyn', label: 'امتياز نساء وتوليد' },
  { id: 'neuro', label: 'امتياز مخ وأعصاب وسموم' },
  { id: 'all', label: 'طبيب تكليف / ممارس عام (كل الأقسام)' }
];

window.DEFAULT_OSCE_CASES = [
{
    id: 'case-resp-pe',
    complaintTag: 'chest',
    keywords: 'جلطة رئوية نهجان مفاجئ كليكسان زاريلتو ويلز pulmonary embolism pe clexane xarelto dvt',
    specialty: 'resp',
    stationNumber: 1,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ الصدرية والقلب',
    titleAr: 'الجلطة الرئوية الحادة (Pulmonary Embolism)',
    titleEn: 'Acute Pulmonary Embolism - Wells Score & Anticoagulation',
    stationTypeAr: 'تشخيص وتدبير طارئ في الاستقبال',
    candidateInstructionsAr: 'سيدة 48 عاماً حضرت للطوارئ بنهجان مفاجئ (Sudden Dyspnea) ونغزة في الصدر تزيد مع النفس، بعد عملية تثبيت كسر بالحوض منذ 10 أيام.',
    patientProfile: {
      name: 'هدى كمال',
      age: '48 سنة (بعد جراحة عظام منذ 10 أيام)',
      chiefComplaint: 'نهجان مفاجئ وألم صدري يزداد مع الشهيق وكحة مدممة'
    },
    vitals: {
      bp: '112/72',
      hr: '118 bpm',
      rr: '28 /min',
      temp: '37.4°C',
      spo2: '89%'
    },
    emtiazologyRx: [
      '1️⃣ أكسجين فوراً عبر ماسك لرفع SpO2 فوق 94% + تركيب 2 كانيولا وسحب (CBC, Creatinine, Coagulation, Troponin).',
      '2️⃣ مضاد التجلط الفوري (طالما المريضة مستقرة ضغطها > 90 ولا يوجد نزيف): Clexane (Enoxaparin) 1 mg/kg تحت الجلد كل 12 ساعة (مثلاً وزن 80 كجم = Clexane 80 mg SC / 12h) — وإذا كانت وظائف الكلى عالية نستخدم Unfractionated Heparin وريدي (Bolus 80 IU/kg ثم 18 IU/kg/hr).',
      '3️⃣ العلاج الفموي المباشر بعد التأكيد (DOACs): Xarelto (Rivaroxaban) 15 mg قرص مرتين يومياً مع الأكل لمدة 21 يوماً، ثم 20 mg قرص مرة يومياً — أو Eliquis (Apixaban) 10 mg مرتين يومياً لمدة 7 أيام ثم 5 mg مرتين يومياً.',
      '4️⃣ لو المريض دخل في هبوط ضغط شديد (Massive PE: SBP < 90 mmHg): يدخل رعاية مركزة ويأخذ مذيب جلطة Actilyse (Alteplase / rtPA) 100 mg وريدي على مدار ساعتين!'
    ],
    redFlags: [
      'طلب تحليل D-dimer وتأخير الأشعة في مريض احتمالية الجلطة الرئوية لديه عالية (High Wells Score > 4) — ادخل CTPA مباشرة واستبق بجرعة السيولة!',
      'إعطاء Clexane بجرعة علاجية دون مراجعة وظائف الكلى (Creatinine Clearance < 30 يستلزم Heparin عادي)',
      'هبوط ضغط الدم (SBP < 90 mmHg) مع احتقان أوردة الرقبة يعني Massive PE تستلزم مذيب جلطة (Thrombolysis) وليس مجرد سيولة عادية'
    ],
    clinicalPearls: 'قاعدة امتيازولوجي الذهبية: مريض بعد عملية جراحية أو كسر عظام + نهجان مفاجئ وتسرع ضربات القلب (Sinus Tachycardia هو أشهر تغير في الـ ECG، وليس فقط S1Q3T3!) = جلطة رئوية (PE) حتى يثبت العكس! احسب Wells Score فوراً.',
    steps: [
      {
        stageTitleEn: '1. Clinical Suspicion & Stabilization (الاشتباه السريري والإسعاف الأولي)',
        patientSay: 'الحقني يا دكتور... نفسي اتقطع فجأة من ساعة، وكل ما آخد نفس عميق بحس بسكينة في جنبي اليمين، وكحيت بلغم فيه عرق دم! أنا عاملة عملية شرائح في الحوض من 10 أيام وراقـدة في السرير.',
        systemAsk: 'المريضة تعاني من نهجان مفاجئ، النبض 118، والأكسجين 89%، وضغطها 112/72. ما هو تشخيصك المبدئي وأول إجراء في الاستقبال؟',
        clinicalNote: 'Sudden dyspnea + Pleuritic chest pain + Hemoptysis + Post-op immobilization = Classic Pulmonary Embolism (PE).',
        rxTip: '💊 إسعاف أولي بالاستقبال: توصيل O2 عبر Nasal Cannula أو Simple Mask لرفع SpO2 > 94% + عمل 12-Lead ECG فوري (لاستبعاد MI؛ وأشهر علامة للـ PE هي Sinus Tachycardia أو S1Q3T3) + مسكن للألم مثل Perfalgan 1g IV infusion.',
        options: [
          {
            text: 'أشتبه فوراً في جلطة رئوية حادة (Pulmonary Embolism)، أوصل المريضة بمونيتور وأكسجين لرفع SpO2 فوق 94%، وأفحص الساقين بحثاً عن علامات جلطة وريدية (DVT) مع عمل ECG فوري',
            correct: true,
            feedback: '✅ تشخيص دقيق وسريع! الثالوث الكلاسيكي (نهجان مفاجئ + ألم صدري مع الشهيق + كحة دم) بعد جراحة عظام هو سيناريو الجلطة الرئوية النموذجي.'
          },
          {
            text: 'أشخصها نزلة شعبية حادة وأكتب لها مضاد حيوي ومذيب بلغم وتخرج للمنزل',
            correct: false,
            feedback: '❌ خطأ قاتل في الاستقبال! صرف مريض جلطة رئوية للمنزل قد يؤدي لوفاة مفاجئة.'
          },
          {
            text: 'أعطيها جلسات فاركولين فقط دون فحص الساقين أو عمل رسم قلب',
            correct: false,
            feedback: '❌ غير صحيح: سبب نقص الأكسجين هنا وعائي رئوي (V/Q mismatch) وليس مجرد حساسية صدر.'
          }
        ]
      },
      {
        stageTitleEn: '2. Wells Score & Diagnostic Workup (تحديد خطة التشخيص: D-dimer أم CTPA؟)',
        patientSay: 'رجلي الشمال وارمة فعلاً وبتوجعني من يومين يا دكتور، ورسم القلب طلع ضربات سريعة (Sinus Tachycardia 118/min).',
        systemAsk: 'بحساب مقياس Wells Score: (علامات DVT = 3 + الجلطة الرئوية هي التشخيص الأول = 3 + نبض >100 = 1.5 + جراحة حديثة = 1.5) المجموع = 9 نقاط (High Probability). ما هو الفحص التشخيصي الصحيح الآن؟',
        clinicalNote: 'Wells Score > 4 (PE Likely) -> Go directly to CT Pulmonary Angiography (CTPA), DO NOT waste time on D-dimer!',
        rxTip: '💊 تحاليل تسحب قبل صبغة الأشعة والسيولة: Creatinine (مهم جداً لصبغة الـ CTPA ولجرعة الكليكسان!) + CBC + INR/aPTT + Troponin (لتقييم إجهاد البطين الأيمن).',
        options: [
          {
            text: 'طالما الاحتمالية الإكلينيكية عالية (Wells > 4)، لا ننتظر D-dimer؛ نسحب وظائف الكلى (Creatinine) ونطلب فوراً أشعة مقطعية بالصبغة على الشريان الرئوي (CT Pulmonary Angiography - CTPA)',
            correct: true,
            feedback: '✅ معلم! في حالات الـ High Wells Score لا نضيع الوقت في انتظار D-dimer لأنه حتى لو طلع إيجابي سنحتاج CTPA، والـ CTPA هو الفحص الذهبي الحاسم.'
          },
          {
            text: 'نسحب تحليل D-dimer فقط وننتظر نتيجته غداً بدون عمل أشعة أو إعطاء أي علاج',
            correct: false,
            feedback: '❌ خطأ شائع: تحليل D-dimer يُستخدم فقط للاستبعاد في الحالات ذات الاحتمالية المنخفضة (Low Risk)، ولا يؤخر الـ CTPA في الحالات العالية.'
          },
          {
            text: 'نكتفي بعمل أشعة عادية على الصدر (Plain Chest X-Ray) لاستبعاد الجلطة الرئوية نهائياً',
            correct: false,
            feedback: '❌ غير صحيح: أشعة الصدر العادية تكون طبيعية في أغلب حالات الـ PE ولا تستبعد الجلطة الرئوية إطلاقاً.'
          }
        ]
      },
      {
        stageTitleEn: '3. Anticoagulation Regimen - Emtiazology Style (جرعات أدوية السيولة بالأسماء والتركيزات)',
        patientSay: 'الممتحن: وظائف الكلى طبيعية (Creatinine 0.8)، والأشعة بالصبغة (CTPA) أكدت وجود جلطة في الفرع الأيمن للشريان الرئوي، وضغط المريضة مستقر (115/75). ما هي روشتة العلاج بالجرعات؟',
        systemAsk: 'المريضة مستقرة هيموديناميكياً (Hemodynamically Stable PE) ووزنها 80 كجم ولا يوجد موانع للسيولة. اختر بروتوكول العلاج الدوائي الدقيق:',
        clinicalNote: 'Stable PE -> Therapeutic LMWH (Enoxaparin 1 mg/kg SC q12h) or Direct Oral Anticoagulants (Rivaroxaban 15mg BID x21d then 20mg OD, or Apixaban 10mg BID x7d then 5mg BID).',
        rxTip: '💊 روشتة امتيازولوجي للـ Stable PE:\n• حقن البداية في المستشفى: Clexane 80 mg SC كل 12 ساعة (بجرعة 1 mg/kg كل 12 ساعة، وليست جرعة وقائية مرة واحدة!).\n• أو أقراص DOACs الحديثة مباشرة: Xarelto 15 mg قرص كل 12 ساعة مع الأكل لمدة 21 يوماً، ثم Xarelto 20 mg قرص يومياً لمدة 3-6 أشهر (أو Eliquis 10 mg قرص كل 12 ساعة لمدة 7 أيام ثم 5 mg كل 12 ساعة).',
        options: [
          {
            text: 'إعطاء كليكسان 40 مجم مرة واحدة فقط يومياً مع قرص أسبرين 75 مجم والخروج فوراً',
            correct: false,
            feedback: '❌ خطأ علاجي جسيم! كليكسان 40 مرة يومياً هي جرعة "وقائية" وليست علاجية لجلطة موجودة بالفعل، والأسبرين لا يعالج الجلطة الوريدية الرئوية.'
          },
          {
            text: 'إعطاء Clexane بجرعة علاجية (1 mg/kg تحت الجلد كل 12 ساعة = Clexane 80mg SC /12h)، والتحويل لأقراص Xarelto (15mg مرتين يومياً لـ 21 يوماً ثم 20mg يومياً) أو Eliquis لمدة لا تقل عن 3 أشهر',
            correct: true,
            feedback: '✅ روشتة امتيازولوجي نموذجية! فرّقت بدقة بين الجرعة العلاجية للكليكسان (مرتين يومياً 1mg/kg) والجرعة الوقائية، وذكرت نظام الـ Xarelto / Eliquis القياسي.'
          },
          {
            text: 'إعطاء مذيب الجلطة Actilyse 100mg روتينياً لكل مرضى الـ PE حتى لو الضغط مستقر',
            correct: false,
            feedback: '❌ غير صحيح: مذيب الجلطة (Actilyse) يقتصر على حالات هبوط الضغط الحاد (Massive PE) بسبب خطر النزيف.'
          }
        ]
      },
      {
        stageTitleEn: '4. Massive PE & Thrombolysis (ماذا لو هبط الضغط؟)',
        patientSay: 'الممتحن يسألك سؤال التميز: ماذا لو هبط ضغط المريضة فجأة وأصبح 75/45 mmHg مع برودة بالأطراف (High-Risk / Massive PE)؟',
        systemAsk: 'في حالة الجلطة الرئوية المصحوبة بصدمة هبوط ضغط (Massive PE with Shock)، ما هو العلاج المنقذ للحياة؟',
        clinicalNote: 'Massive PE (SBP < 90 mmHg) requires immediate Systemic Thrombolysis (rtPA / Alteplase 100 mg IV over 2 hours) + Vasopressors (Norepinephrine) in ICU.',
        rxTip: '💊 طوارئ الـ Massive PE في الرعاية:\n• مذيب الجلطة: Actilyse (Alteplase) 100 mg IV infusion على مدار ساعتين (أو Streptokinase 250,000 IU bolus over 30m ثم 100,000 IU/hr لـ 24 ساعة في حال عدم توفر Actilyse).\n• رافع ضغط: Levophed (Norepinephrine) IV infusion مع حذر شديد من إعطاء محاليل كثيرة (تجنب Fluid overload كي لا يتمدد البطين الأيمن وينهار!).',
        options: [
          {
            text: 'إعطاء 3 لتر محلول ملح سريعاً بالوريد والانتظار على أقراص الماريفان',
            correct: false,
            feedback: '❌ خطأ قاتل: السوائل الكثيرة تزيد تمدد البطين الأيمن فتضغط على البطين الأيسر وتوقف القلب، والماريفان يحتاج أياماً ليعمل!'
          },
          {
            text: 'إعطاء حقنة لازيكس (Lasix 40mg IV) وقرص نيتروجليسرين تحت اللسان',
            correct: false,
            feedback: '❌ خطأ مميت: المدرات والنيترات تخفض الضغط أكثر وتسبب توقف الدورة الدموية فوراً.'
          },
          {
            text: 'نقل فوري للرعاية المركزة وإعطاء مذيب الجلطة الوريدي Actilyse (Alteplase 100 mg IV على مدار ساعتين) بعد استبعاد موانع النزيف، مع دعم الضغط بـ Norepinephrine وتجنب السوائل الغزيرة',
            correct: true,
            feedback: '✅ إجابة استشاري طوارئ! عدم إغراق مريض الـ Massive PE بالمحاليل وإعطاؤه Actilyse 100mg IV هو طوق النجاة الوحيد.'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. التقييم السريري وحساب الاحتمالية (Triage & Wells Score)',
        items: [
          { id: 'pe1', textEn: 'Recognizes PE triad, checks Vitals/SpO2, inspects legs for DVT & orders 12-lead ECG', textAr: 'الاشتباه في الجلطة الرئوية، إعطاء أكسجين، فحص الساقين للـ DVT، وعمل رسم قلب فوري', weight: 2, critical: true },
          { id: 'pe2', textEn: 'Calculates Wells Score (>4) and orders immediate CTPA (checks Creatinine first)', textAr: 'حساب مقياس Wells وطلب أشعة CTPA بالصبغة مباشرة مع فحص الكرياتينين', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. بروتوكول أدوية السيولة والإذابة (Anticoagulation & Thrombolysis)',
        items: [
          { id: 'pe3', textEn: 'Prescribes therapeutic Enoxaparin (Clexane 1 mg/kg SC q12h) & DOAC regimen (Xarelto/Eliquis)', textAr: 'وصف Clexane بجرعة علاجية (1 مجم/كجم كل 12 ساعة) ونظام أقراص Xarelto أو Eliquis', weight: 2, critical: true },
          { id: 'pe4', textEn: 'Identifies Massive PE (SBP < 90) indication for IV Alteplase (Actilyse 100mg over 2h)', textAr: 'معرفة دواعي مذيب الجلطة Actilyse 100mg في حالات هبوط الضغط الحاد (Massive PE)', weight: 2, critical: false }
        ]
      }
    ]
  },
  {
    id: 'case-internal-dka',
    complaintTag: 'neuro',
    keywords: 'غيبوبة سكر كيتونية اسيتون اكترابيد بوتاسيوم محلول ملح dka diabetic ketoacidosis insulin',
    specialty: 'internal',
    stationNumber: 2,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ الباطنة',
    titleAr: 'غيبوبة السكر الكيتونية (Diabetic Ketoacidosis - DKA)',
    titleEn: 'Acute DKA Management - Fluids, Potassium & Insulin Protocol',
    stationTypeAr: 'بروتوكول طوارئ الباطنة والرعاية',
    candidateInstructionsAr: 'شاب 19 عاماً مريض سكر من النوع الأول أحضره أهله للطوارئ يعاني من قيء متكرر، وجع بالبطن، ونهجان سريع مع رائحة أسيتون بالفم، وسكر الدم 480 mg/dL.',
    patientProfile: {
      name: 'يوسف سامي',
      age: '19 سنة (Type 1 DM)',
      chiefComplaint: 'قيء وألم بطن وتنفس سريع عميق (Kussmaul breathing) وسكر 480'
    },
    vitals: {
      bp: '95/60',
      hr: '124 bpm',
      rr: '30 /min',
      temp: '37.8°C',
      spo2: '98%'
    },
    emtiazologyRx: [
      '1️⃣ المحاليل الوريدية أولاً (أهم من الإنسولين في أول ساعة!): 1 لتر محلول ملح 0.9% Normal Saline في أول ساعة، ثم 500 مل/ساعة خلال الساعات التالية حسب الجفاف والضغط.',
      '2️⃣ قاعدة البوتاسيوم الذهبية قبل الإنسولين: لو K+ أقل من 3.3 mEq/L أوقف الإنسولين تماماً وأعطِ 20-40 mEq Potassium Chloride على لتر المحلول؛ لو K+ بين 3.3 و 5.2 أضف 20-30 mEq KCl لكل لتر محلول مع تشغيل الإنسولين؛ لو K+ فوق 5.2 شغّل الإنسولين بدون بوتاسيوم وتابع كل ساعتين.',
      '3️⃣ مضخة الإنسولين المائي (Regular Insulin - Actrapid): يُحضر 50 وحدة Actrapid في 50 سم محلول ملح بالسرنجة الكهربائية (كل 1 سم = 1 وحدة)، ويضبط بمعدل 0.1 وحدة/كجم/ساعة (مثلاً وزن 70 كجم = 7 سم/ساعة).',
      '4️⃣ لما السكر ينزل تحت 200-250 mg/dL: لا توقف الإنسولين فجأة قبل اختفاء الحموضة! أضف محلول جلوكوز 5% (D5W) بالتوازي واخفض معدل مضخة الأكترابيد للنصف (0.05 U/kg/hr) حتى يغلق الـ Anion Gap وترتفع الـ pH > 7.3 و HCO3 > 18.'
    ],
    redFlags: [
      'إعطاء الإنسولين الوريدي قبل معرفة نسبة البوتاسيوم (K+) قد يدخل المريض في توقف قلب قاتل (Hypokalemic Cardiac Arrest)!',
      'إيقاف مضخة الإنسولين الوريدي بمجرد نزول السكر لـ 180 دون تصحيح حموضة الدم (Acidosis) يؤدي لانتكاس الـ DKA فوراً',
      'نسيان إعطاء الإنسولين القاعدي تحت الجلد (مثل Lantus) قبل فصل مضخة الإنسولين الوريدي بـ 1-2 ساعة'
    ],
    clinicalPearls: 'ثلاثية تشخيص الـ DKA: (1) سكر > 250، (2) حموضة بغازات الدم pH < 7.3 أو HCO3 < 18 مع ارتفاع Anion Gap، (3) أسيتون بالبول أو كيتونات بالدم. تذكر ترتيب الإنقاذ: Fluids -> Potassium -> Insulin -> Search for Cause (Infection / Missed Dose).',
    steps: [
      {
        stageTitleEn: '1. Diagnosis & First-Hour IV Fluids (التشخيص ومحاليل الساعة الأولى)',
        patientSay: 'الأب: يوسف عنده سكر نوع أول وبقاله يومين تعبان ومش بياخد الإنسولين عشان مش بياكل، ومن الصبح بيرجع وبطنه بتوجعه ونفسه سريع جداً!',
        systemAsk: 'قياس السكر 480، أسيتون البول +3، وغازات الدم (VBG) أظهرت pH = 7.14 و HCO3 = 9. ما هي الخطوة العلاجية الأولى فوراً قبل أي دواء آخر؟',
        clinicalNote: 'Step 1 in DKA is aggressive IV Fluid Resuscitation (0.9% Normal Saline 1000 ml over the 1st hour) while awaiting serum Potassium!',
        rxTip: '💊 الخطوة الأولى في شيفت الطوارئ:\n• ركّب 2 كانيولا واسعة (رمادي أو خضراء) واسحب (VBG, Na, K, Cl, Creatinine, CBC, Urine Ketones, ECG).\n• علّق فوراً زجاجتين (1000 مل) محلول ملح عادي (0.9% Normal Saline) تخلص خلال الساعة الأولى كاملة قبل بدء الإنسولين حتى تظهر نتيجة البوتاسيوم!',
        options: [
          {
            text: 'تركيب 2 كانيولا، سحب المعامل (أهمها البوتاسيوم K+ ووظائف الكلى وصورة الدم)، والبدء فوراً بـ 1000 مل محلول ملح 0.9% Normal Saline خلال الساعة الأولى قبل إعطاء الإنسولين',
            correct: true,
            feedback: '✅ بداية صحيحة 100%! المحاليل الوريدية وحدها تخفض السكر وتحسن تروية الكلى، ولا يُبدأ الإنسولين أبداً قبل الاطمئنان على رقم البوتاسيوم.'
          },
          {
            text: 'إعطاء 20 وحدة إنسولين مائي بالوريد دفعة واحدة فوراً في الاستقبال قبل ظهور التحاليل',
            correct: false,
            feedback: '❌ خطأ قاتل! الإنسولين يدخل البوتاسيوم داخل الخلايا؛ فإذا كان البوتاسيوم منخفضاً أصلاً سيتوقف قلب المريض!'
          },
          {
            text: 'إعطاء بيكربونات صوديوم (Sodium Bicarbonate) روتينياً لكل مرضى الـ DKA كخطوة أولى',
            correct: false,
            feedback: '❌ غير صحيح: لا تُعطى البيكربونات في الـ DKA إلا في الحموضة الشديدة المهددة للحياة (pH < 6.9) لأنها تزيد نقص البوتاسيوم ووذمة المخ.'
          }
        ]
      },
      {
        stageTitleEn: '2. The Golden Potassium Rule & Insulin Pump (قاعدة البوتاسيوم ومضخة الأكترابيد)',
        patientSay: 'الممرضة: يا دكتور المريض أخد أول لتر محلول ملح، ونتيجة البوتاسيوم طلعت K+ = 3.9 mEq/L، ووزن المريض 70 كجم.',
        systemAsk: 'البوتاسيوم 3.9 mEq/L (بين 3.3 و 5.2). كيف تضبط البوتاسيوم ومضخة الإنسولين الآن؟',
        clinicalNote: 'If K+ is 3.3–5.2 mEq/L: Add 20–30 mEq KCl per liter of IV fluid AND start Regular Insulin (Actrapid) IV infusion at 0.1 units/kg/hr.',
        rxTip: '💊 تحضيرة مضخة الإنسولين والبوتاسيوم (امتيازولوجي):\n• البوتاسيوم: أضف أمبولات Potassium Chloride بمقدار 20–30 mEq على كل لتر محلول وريدي (مع متابعة البوتاسيوم كل ساعتين).\n• سرنجة الإنسولين: اسحب 50 وحدة Actrapid (إنسولين مائي صافي) وأكملها لـ 50 سم محلول ملح في السرنجة الكهربائية (1 سم = 1 وحدة)، واضبط المعدل 0.1 وحدة/كجم/ساعة = 7 سم/ساعة لوزن 70 كجم!',
        options: [
          {
            text: 'إعطاء إنسولين معكر (Mixtard) بالوريد بدون إضافة بوتاسيوم',
            correct: false,
            feedback: '❌ كارثة طبية! لا يُعطى بالوريد إلا الإنسولين المائي الصافي (Regular / Actrapid) فقط، وعدم تعويض البوتاسيوم سيؤدي لنقصه الحاد.'
          },
          {
            text: 'إضافة 20-30 mEq بوتاسيوم كلورايد (KCl) على لتر المحلول الوريدي، وتشغيل سرنجة إنسولين مائي (Actrapid) بمعدل 0.1 وحدة/كجم/ساعة (7 وحدات/ساعة) مع قياس السكر كل ساعة',
            correct: true,
            feedback: '✅ ممتاز! طبقت قاعدة البوتاسيوم ومعدل السرنجة الكهربائية (50 وحدة أكترابيد في 50 سم ملح بمعدل 7 سم/ساعة) باحترافية.'
          },
          {
            text: 'إعطاء أمبولات البوتاسيوم مركزة مباشرة في الوريد السريع (IV Push) لرفع البوتاسيوم بسرعة',
            correct: false,
            feedback: '❌ خطأ مميت (Never IV Push KCl!): حقن البوتاسيوم المباشر يسبب توقف القلب الفوري؛ يُعطى دائماً مخففاً بالتنقيط البطيء داخل المحلول.'
          }
        ]
      },
      {
        stageTitleEn: '3. Dextrose Transition & Stopping Criteria (إضافة الجلوكوز وشروط فصل المضخة)',
        patientSay: 'بعد 4 ساعات من العلاج: السكر نزل إلى 190 mg/dL، لكن غازات الدم ما زالت pH = 7.24 و HCO3 = 14.',
        systemAsk: 'السكر نزل تحت 200 ولكن الحموضة (Acidosis) لم تنتهِ بعد! ماذا تفعل في المحاليل ومضخة الأكترابيد الآن؟',
        clinicalNote: 'Never stop IV insulin before ketoacidosis resolves! Add Dextrose 5% (D5W) alongside saline and reduce insulin infusion to 0.05 U/kg/hr until pH > 7.3, HCO3 >= 18, and Anion Gap closes.',
        rxTip: '💊 تريكة الرعاية المهمة جداً:\n• لما السكر يوصل 200: علّق جلوكوز 5% (Dextrose 5%) بجانب محلول الملح، واخفض سرعة مضخة الأكترابيد للنصف (من 7 سم/ساعة إلى 3.5 سم/ساعة).\n• عند فك الحموضة وأكل المريض: احقن الإنسولين القاعدي تحت الجلد (مثل Lantus) وانتظر ساعتين كاملتين (Overlap) قبل إغلاق مضخة الأكترابيد الوريدي!',
        options: [
          {
            text: 'أغلق سرنجة الإنسولين فوراً وأحوله للقسم الداخلي طالما السكر وصل 190',
            correct: false,
            feedback: '❌ خطأ شائع جداً في النبطشيات: إغلاق الإنسولين قبل انتهاء الحموضة وبدون إعطاء إنسولين تحت الجلد يعيد المريض لغيبوبة كيتونية خلال ساعات!'
          },
          {
            text: 'أضاعف سرعة سرنجة الإنسولين إلى 14 وحدة/ساعة بدون إضافة جلوكوز',
            correct: false,
            feedback: '❌ خطأ خطير: مضاعفة الإنسولين مع سكر 190 بدون جلوكوز سيدخل المريض في غيبوبة نقص سكر حادة (Severe Hypoglycemia).'
          },
          {
            text: 'لا أوقف الإنسولين! أضيف محلول جلوكوز 5% (D5W) لحماية المريض من الهبوط، وأخفض سرعة مضخة الأكترابيد للنصف (0.05 U/kg/hr) حتى تغلق الفجوة الأنيونية وترتفع الـ pH فوق 7.3، مع البحث عن سبب الـ DKA (عدوى)',
            correct: true,
            feedback: '✅ إجابة عبقري طوارئ! الإنسولين في الـ DKA وظيفته إيقاف تصنيع الكيتونات والحموضة وليس فقط خفض رقم السكر.'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. التشخيص والإنعاش بالسوائل (Diagnosis & Fluid Resuscitation)',
        items: [
          { id: 'd1', textEn: 'Confirms DKA triad (Glucose >250, Ketones, pH <7.3 / HCO3 <18) & looks for precipitating infection', textAr: 'تأكيد ثلاثية الـ DKA والبحث عن السبب المرسب (العدوى أو إيقاف الإنسولين)', weight: 2, critical: false },
          { id: 'd2', textEn: 'Starts 1L 0.9% Normal Saline IV in 1st hour BEFORE insulin', textAr: 'البدء بـ 1 لتر محلول ملح 0.9% في الساعة الأولى قبل تشغيل الإنسولين', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. قاعدة البوتاسيوم وبروتوكول الإنسولين (Potassium & Insulin Pump)',
        items: [
          { id: 'd3', textEn: 'Checks serum K+ before insulin (holds insulin if K+ < 3.3; supplements KCl if 3.3–5.2)', textAr: 'مراجعة البوتاسيوم قبل الإنسولين وإضافة KCl بالجرعة الصحيحة', weight: 2, critical: true },
          { id: 'd4', textEn: 'Runs Regular Insulin (Actrapid) 0.1 U/kg/hr IV; adds D5W when BG <200 & overlaps SC basal insulin by 2h', textAr: 'تشغيل Actrapid بمعدل 0.1 وحدة/كجم/ساعة، وإضافة جلوكوز 5% عند نزول السكر لـ 200، وعمل Overlap ساعتين مع الإنسولين تحت الجلد', weight: 2, critical: true }
        ]
      }
    ]
  },
  {
    id: 'case-cardio-acs',
    complaintTag: 'chest',
    keywords: 'الم الصدر الحاد جلطة القلب ذبحة صدرية اسبوسيد بلافيكس بريليك داينيترا رسم قلب acs mi stemi chest pain',
    specialty: 'cardio',
    stationNumber: 3,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ القلب',
    titleAr: 'ألم الصدر الحاد والجلطة القلبية (Acute Coronary Syndrome)',
    titleEn: 'Acute Chest Pain - SOCRATES & ACS Drug Protocol',
    stationTypeAr: 'تاريخ مرضي وروشتة طوارئ القلب',
    candidateInstructionsAr: 'رجل 55 عاماً في الطوارئ يشكو من ألم عاصر بمنتصف الصدر منذ 45 دقيقة. خذ تاريخاً مرضياً مركزاً (SOCRATES)، وابدأ بروتوكول أدوية الـ ACS بالجرعات.',
    patientProfile: {
      name: 'أحمد محمود',
      age: '55 سنة',
      chiefComplaint: 'ألم عاصر بمنتصف الصدر منذ 45 دقيقة يمتد للذراع الأيسر'
    },
    vitals: {
      bp: '155/95',
      hr: '108 bpm',
      rr: '22 /min',
      temp: '37.1°C',
      spo2: '95%'
    },
    emtiazologyRx: [
      '1️⃣ مضادات الصفائح الفورية (Loading Antiplatelets): Aspocid 75 mg (4 أقراص = 300 مجم مضغاً وليس بلعاً!) + Plavix 75 mg (4 أقراص = 300 مجم، أو 8 أقراص 600 مجم لو داخل قسطرة أولية Primary PCI) أو Brilique (Ticagrelor) 90 mg قرصين (180 مجم).',
      '2️⃣ موسع الشرايين التاجية وتسكين الألم: Dinitra 5 mg أو Nitromak قرص تحت اللسان (بشرط الضغط > 90/60 وعدم أخذ Viagra/Cialis آخر 24-48 ساعة) + Morphine 2–4 mg IV ببطء لو الألم شديد مستمر مع أمبول Primperan أو Zofran لمنع القيء.',
      '3️⃣ الستاتين عالي الكثافة والسيولة: Atorva / Lipitor 80 mg قرص مساءً + Clexane 1 mg/kg SC (أو Heparin IV حسب خطة القسطرة) + Pantoloc / Controloc 40 mg لحماية المعدة.'
    ],
    redFlags: [
      'تأخير رسم القلب (12-Lead ECG) لأكثر من 10 دقائق من دخول المريض باب الطوارئ',
      'إعطاء النيترات (Dinitra / Tridil) لمريض تناول Sildenafil أو يعاني من جلطة البطين الأيمن (Right Ventricular MI) وهبوط الضغط',
      'نسيان استبعاد انسلاخ الأورطي (Aortic Dissection) قبل إعطاء أدوية السيولة القوية'
    ],
    clinicalPearls: 'قاعدة امتيازولوجي لألم الصدر: رسم قلب خلال 10 دقائق + إعادة رسم القلب كل 15-30 دقيقة لو الألم مستمر! لا تعطِ أكسجين إلا لو SpO2 أقل من 90-94%.',
    steps: [
      {
        stageTitleEn: '1. Introduction & Rapid Triage (التعريف وتقييم الاستقرار)',
        patientSay: 'آه يا دكتور... صدري كأن فيه صخرة كاتمة على نفسي من نص ساعة ومش قادر آخد نفسي!',
        systemAsk: 'المريض يتألم بشدة في الطوارئ. ما هي خطوتك الأولى فوراً؟',
        clinicalNote: 'WIPER + ABCDE stability + Immediate 12-lead ECG within 10 minutes.',
        rxTip: '💊 أول دقيقة في الطوارئ: إجلاس المريض نصف جالس (Semi-sitting) + توصيل مونيتور القلب + طلب 12-Lead ECG فوراً قبل أي شيء + تركيب كانيولا وسحب عينة Troponin.',
        options: [
          {
            text: 'أعرف بنفسي، أؤمن ABCDE وأوصل المريض بالمونيتور، وأطلب عمل 12-Lead ECG فوري خلال أقل من 10 دقائق مع بدء أسئلة سريعة ومركزة',
            correct: true,
            feedback: '✅ ممتاز! رسم القلب خلال أول 10 دقائق وتوصيل المونيتور هما أهم خطوة لإنقاذ عضلة القلب.'
          },
          {
            text: 'أعطيه مسكن فولتارين عضل وأرسله للمنزل ليرتاح',
            correct: false,
            feedback: '❌ خطأ قاتل! مضادات الالتهاب (NSAIDs مثل الفولتارين) ممنوعة في جلطة القلب وتزيد خطر الوفاة وتمزق العضلة.'
          },
          {
            text: 'أنتظر نتيجة إنزيمات القلب (Troponin) بعد ساعتين قبل عمل رسم القلب',
            correct: false,
            feedback: '❌ خطأ جسيم: قرار الـ STEMI والقسطرة الفورية يُتخذ بناءً على رسم القلب خلال 10 دقائق دون انتظار نتيجة المعمل!'
          }
        ]
      },
      {
        stageTitleEn: '2. SOCRATES & Differentials (تحليل الألم واستبعاد الممزقات)',
        patientSay: 'الألم في نص صدري، بيسمّع في دراعي الشمال والفك، وعرقان جداً، ومافيش ألم بيمزق في ضهري.',
        systemAsk: 'بعد التأكد من طبيعة الألم الإقفاري (Ischemic Pain)، ماذا تسأل عن الأدوية والحساسية قبل إعطاء روشتة الطوارئ؟',
        clinicalNote: 'Check Aspirin allergy, active GI bleeding, and recent PDE-5 inhibitors (Sildenafil/Tadalafil) before Nitrates.',
        rxTip: '💊 تحذير دوائي حرج: الجمع بين Dinitra / Tridil وأدوية الضعف الجنسي (Viagra / Sildenafil خلال 24 ساعة أو Cialis خلال 48 ساعة) يسبب هبوط ضغط قاتل لا يستجيب بسهولة!',
        options: [
          {
            text: 'لا داعي للسؤال عن أي أدوية سابقة وأبدأ النيتروجليسرين الوريدي فوراً',
            correct: false,
            feedback: '❌ خطر شديد قد يسبب صدمة هبوط ضغط حادة.'
          },
          {
            text: 'أسأل عن الضغط والسكر والتدخين، وأتأكد من عدم وجود حساسية للأسبرين أو قرحة نازفة، وعدم تناول منشطات مثل Sildenafil خلال آخر 24-48 ساعة قبل إعطاء النيترات',
            correct: true,
            feedback: '✅ سؤال ذهبي يحمي المريض من مضاعفات الأدوية!'
          },
          {
            text: 'أسأل فقط عن التاريخ العائلي لمرض السكر وأتجاهل التاريخ الدوائي',
            correct: false,
            feedback: '❌ ناقص: إغفال حساسية الأسبرين وموانع النيترات يعرض المريض لمضاعفات خطيرة.'
          }
        ]
      },
      {
        stageTitleEn: '3. Acute ACS Loading Prescription (جرعة التحميل الدوائية في الاستقبال)',
        patientSay: 'أنا مدخن وعندي ضغط وسكر، ومش واخد أي أدوية منشطات ولا عندي حساسية من الأسبرين.',
        systemAsk: 'اختر روشتة التحميل الإسعافية الصحيحة بالأسماء والجرعات لمريض الـ ACS في الطوارئ:',
        clinicalNote: 'Dual Antiplatelet Loading + Sublingual GTN + High-intensity Statin + Anticoagulation + Urgent Cardiology PCI.',
        rxTip: '💊 روشتة تحميل ACS في الاستقبال (امتيازولوجي):\n• Aspocid 75 mg: عدد 4 أقراص مضغاً (300 mg chewed).\n• Brilique 90 mg قرصين (180 mg) أو Plavix 75 mg عدد 4 إلى 8 أقراص (300-600 mg).\n• Dinitra 5 mg قرص تحت اللسان (يمكن تكراره حتى 3 مرات كل 5 دقائق لو الضغط يسمح) + Morphine 2-4 mg IV لو الألم لم يتحسن.\n• Atorva 80 mg قرص + استدعاء نائب القلب فوراً للقسطرة (Primary PCI)!',
        options: [
          {
            text: 'قرص أسبرين واحد بلع بدون مضغ مع شراب حموضة والانتظار للغد',
            correct: false,
            feedback: '❌ غير كافٍ تماماً: يجب مضغ 300 مجم أسبرين لسرعة الامتصاص مع إضافة مضاد صفائح ثانٍ (P2Y12) والتحضير للقسطرة.'
          },
          {
            text: 'كبسولة Epilat مفروغة تحت اللسان لخفض الضغط بسرعة مع حقنة فولتارين للألم',
            correct: false,
            feedback: '❌ ممنوع تماماً! الـ Epilat تحت اللسان يسبب نقص تروية الشرايين التاجية التفاعلي (Reflex Tachycardia & Ischemia)، والفولتارين ممنوع في الـ MI.'
          },
          {
            text: 'إعطاء 4 أقراص Aspocid 75mg مضغاً (300 مجم) + قرصين Brilique 90mg (أو 4-8 أقراص Plavix 75mg) + قرص Dinitra 5mg تحت اللسان + Atorva 80mg، واستدعاء القلب فوراً للقسطرة',
            correct: true,
            feedback: '✅ روشتة طوارئ قلب متكاملة 100% بالجرعات العملية الدقيقة!'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. التقييم السريع وتحليل الألم (Triage & SOCRATES)',
        items: [
          { id: 'c1', textEn: 'Orders 12-lead ECG within 10 mins, connects monitor & checks ABCDE', textAr: 'عمل رسم قلب خلال 10 دقائق وتوصيل المونيتور وتأمين ABCDE', weight: 2, critical: true },
          { id: 'c2', textEn: 'Analyzes chest pain (SOCRATES), excludes dissection/PE & checks Nitrate contraindications', textAr: 'تحليل الألم واستبعاد انسلاخ الأورطي وموانع النيترات (Sildenafil)', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. روشتة التحميل الطارئة (ACS Loading Regimen)',
        items: [
          { id: 'c3', textEn: 'Gives Chewed Aspirin 300mg + Ticagrelor 180mg (or Clopidogrel 300-600mg) + Atorvastatin 80mg', textAr: 'إعطاء 4 أقراص Aspocid مضغاً + تحميل Brilique أو Plavix + ستاتين 80 مجم', weight: 2, critical: true },
          { id: 'c4', textEn: 'Gives Sublingual GTN / IV Morphine as indicated & activates Cardiology reperfusion (PCI)', textAr: 'إعطاء Dinitra تحت اللسان ومورفين عند اللزوم وتفعيل القسطرة القلبية العاجلة', weight: 2, critical: false }
        ]
      }
    ]
  },
  {
    id: 'case-resp-asthma',
    complaintTag: 'chest',
    keywords: 'نوبة ربو حادة حساسية صدر تزييق فاركولين اتروفنت سولوكورتيف مغنيسيوم asthma wheezing nebulizer',
    specialty: 'resp',
    stationNumber: 4,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ الصدرية',
    titleAr: 'نوبة الربو الحادة (Acute Severe Asthma)',
    titleEn: 'Acute Asthma Exacerbation - Nebulizers & Emergency Drugs',
    stationTypeAr: 'تقييم سريري وروشتة جلسات الصدر',
    candidateInstructionsAr: 'شاب 24 عاماً حضر بضيق تنفس شديد وتزييق بالصدر ولا يستطيع إكمال جملة واحدة، والأكسجين 91%. ابدأ جلسات الطوارئ والأدوية بالجرعات.',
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
    emtiazologyRx: [
      '1️⃣ جلسة الاستنشاق في الطوارئ (Oxygen-Driven Nebulizer): 1 سم (5 مجم) محلول Farcolin (Salbutamol) + 2 سم (500 mcg) محلول Atrovent (Ipratropium) + تكملة بـ 2 سم محلول ملح، تُشغل على الأكسجين وتُكرر كل 20 دقيقة خلال الساعة الأولى!',
      '2️⃣ الكورتيزون المبكر (أساسي لفك التهاب الشعب): أمبول Solu-Cortef 100 mg IV (أو 2 أمبول = 200 مجم هيدروكورتيزون وريدي) — أو لو يقدر يبلع: أقراص Hostacortin / Solupred بمقدار 40–50 mg بالفم.',
      '3️⃣ لو لم يستجب بعد الجلسات (Refractory Severe Asthma): أمبول Magnesium Sulfate 2g (20 مل من تركيز 10%) يُخفف على 100 سم محلول ملح أو جلوكوز 5% ويُعطى بالتنقيط الوريدي البطيء على 20 دقيقة + استدعاء الرعاية المركزة!'
    ],
    redFlags: [
      'الصدر الصامت بالسماعة (Silent Chest) أو هبوط الأكسجين تحت 92% علامة نوبة مهددة للحياة تستلزم حضور نائب الرعاية فوراً',
      'إعطاء أي مهدئات (مثل Dormicum أو Valium) أو حاصرات بيتا (Inderal / Concor) لمريض الربو الحاد قد يوقف تنفسه!',
      'ارتفاع أو حتى طبيعية PaCO2 في تحليل غازات الدم (ABG) تعني إجهاد عضلات التنفس وبداية فشل تنفسي'
    ],
    clinicalPearls: 'لا تنسَ تحضيرة الجلسة العملية في الاستقبال: Farcolin 1ml + Atrovent 2ml + 2ml Normal Saline على مخرج الأكسجين بمعدل 6-8 لتر/دقيقة مع أمبول Solu-Cortef 100-200mg IV فوراً!',
    steps: [
      {
        stageTitleEn: '1. Severity Assessment & Oxygen (تقييم الشدة والأكسجين)',
        patientSay: 'مش... قادر... آخد... نفسي... البخاخة... مش... جايبة... نتيجة!',
        systemAsk: 'المريض يتحدث بكلمات متقطعة و SpO2 = 91%. كيف تبدأ التعامل في أول دقيقة؟',
        clinicalNote: 'Sit patient upright + High-flow Oxygen to target SpO2 94–98%.',
        rxTip: '💊 إجراء فوري: إجلاس المريض قائماً (Upright) وتوصيل الأكسجين لضبط التشبع بين 94-98% مع تحضير ماكينة الجلسات مدفوعة بالأكسجين.',
        options: [
          {
            text: 'أصنفها نوبة شديدة/مهددة للحياة، أجلس المريض قائماً وأوصل أكسجين عالي التدفق لضبط SpO2 بين 94-98%',
            correct: true,
            feedback: '✅ ممتاز! وضع الجلوس والأكسجين الفوري هما الخطوة الأولى.'
          },
          {
            text: 'أعطيه حقنة مهدئ ليهدأ توتره وأطلب منه الاستلقاء على ظهره',
            correct: false,
            feedback: '❌ ممنوع منعاً باتاً! المهدئات تثبط مركز التنفس والاستلقاء يزيد الاختناق.'
          },
          {
            text: 'أعطيه حاصرات بيتا (Inderal) لتهدئة سرعة ضربات القلب المصاحبة للنهجان',
            correct: false,
            feedback: '❌ خطأ قاتل! حاصرات بيتا تسبب تشنجاً شعبياً حاداً (Severe Bronchospasm) في مريض الربو.'
          }
        ]
      },
      {
        stageTitleEn: '2. Nebulizer Mix & IV Steroids (تحضيرة الجلسات والكورتيزون بالجرعات)',
        patientSay: 'لسه صدري مقفول وبيصفّر جامد يا دكتور.',
        systemAsk: 'اختر تحضيرة الجلسات والأدوية الوريدية الصحيحة لمريض نوبة الربو الحادة في الاستقبال:',
        clinicalNote: 'Back-to-back Nebulized SABA (Salbutamol 5mg) + SAMA (Ipratropium 0.5mg) q20min + IV Hydrocortisone 100mg (or Prednisolone 40-50mg PO).',
        rxTip: '💊 تحضيرة الجلسة في الاستقبال:\n• Farcolin respirator solution: 1 سم (5 mg) + Atrovent vial: 500 mcg + 2 سم محلول ملح، وتكرر كل 20 دقيقة لـ 3 جلسات.\n• الكورتيزون: أمبول Solu-Cortef 100 mg IV وريدي (أو أقراص Solupred 20mg قرصين بالفم لو قادر على البلع).',
        options: [
          {
            text: 'إعطاء مضاد حيوي وريدي ودواء كحة فقط بدون جلسات أو كورتيزون',
            correct: false,
            feedback: '❌ خطأ: حجر الأساس في نوبة الربو هو موسعات الشعب الاستنشاقية والكورتيزون الجهازي المبكر.'
          },
          {
            text: 'جلسات استنشاق بالأكسجين (1 سم Farcolin + 500mcg Atrovent + 2 سم ملح كل 20 دقيقة) مع إعطاء Solu-Cortef 100mg IV (أو Prednisolone 40-50mg بالفم) مبكراً',
            correct: true,
            feedback: '✅ تحضيرة امتيازولوجي عملية ودقيقة 100%!'
          },
          {
            text: 'الاكتفاء ببخاخ الكورتيزون الاستنشاقي فقط دون إعطاء موسع شعب سريع',
            correct: false,
            feedback: '❌ غير كافٍ في الطوارئ: النوبة الحادة تحتاج موسعات شعب بالنبولايزر وكورتيزون جهازي (وريدي أو فموي).'
          }
        ]
      },
      {
        stageTitleEn: '3. Refractory Asthma Escalation (جرعة سلفات المغنيسيوم عند عدم الاستجابة)',
        patientSay: 'الممتحن: أخذ 3 جلسات متتالية وما زال التزييق شديداً و PEFR أقل من 33%. ما هو الدواء الوريدي التالي؟',
        systemAsk: 'ما هي جرعة وطريقة إعطاء الخط الثاني الوريدي وتصعيد الرعاية؟',
        clinicalNote: 'IV Magnesium Sulfate 1.2–2g diluted over 20 minutes + ABG + CXR + Urgent ICU consultation.',
        rxTip: '💊 جرعة الإنقاذ الثانية:\n• أمبول Magnesium Sulfate (2 جرام) على 100 سم محلول ملح بالتنقيط الوريدي البطيء خلال 20 دقيقة مع مراقبة الضغط والنبض، وسحب ABG وأشعة صدر لاستبعاد Pneumothorax واستدعاء الرعاية.',
        options: [
          {
            text: 'إعطاء المغنيسيوم بالوريد دفعة سريعة مباشرة بدون تخفيف وصرف المريض للمنزل',
            correct: false,
            feedback: '❌ خطر: الحقن السريع غير المخفف للمغنيسيوم يسبب هبوط ضغط حاد وتوقف بالقلب!'
          },
          {
            text: 'إعطاء حقنة أدرينالين وريدية سريعة بجرعة كاملة مثل حالات توقف القلب',
            correct: false,
            feedback: '❌ خطأ خطير يسبب رجفاناً بطينياً؛ الخط الوريدي القياسي هو سلفات المغنيسيوم بالتنقيط على 20 دقيقة.'
          },
          {
            text: 'إعطاء Magnesium Sulfate 2g IV مخففاً على 100 سم محلول ملح خلال 20 دقيقة، سحب ABG وعمل CXR، واستدعاء نائب الرعاية المركزة فوراً',
            correct: true,
            feedback: '✅ ممتاز! المغنيسيوم الوريدي البطيء يوسع الشعب الهوائية في الحالات المقاومة للجسات.'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. التقييم والأكسجين وجلسات الطوارئ (Oxygen & Nebulizers)',
        items: [
          { id: 'a1', textEn: 'Recognizes severe/life-threatening signs & gives O2 to keep SpO2 94–98%', textAr: 'تقييم شدة النوبة وإعطاء أكسجين لضبط التشبع 94-98%', weight: 2, critical: true },
          { id: 'a2', textEn: 'Administers O2-driven Farcolin (5mg) + Atrovent (0.5mg) nebulizers + IV Solu-Cortef 100mg', textAr: 'إعطاء جلسات Farcolin + Atrovent المتكررة مع Solu-Cortef 100mg وريدياً', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. التصعيد والمتابعة (Magnesium Sulfate & ICU Review)',
        items: [
          { id: 'a3', textEn: 'Orders ABG, CXR & gives IV Magnesium Sulfate 2g over 20 mins + ICU call if refractory', textAr: 'طلب ABG وأشعة صدر وإعطاء سلفات المغنيسيوم 2 جرام على 20 دقيقة واستدعاء الرعاية', weight: 2, critical: false }
        ]
      }
    ]
  },
  {
    id: 'case-surg-appendicitis',
    complaintTag: 'abdomen',
    keywords: 'التهاب الزائدة الدودية الحاد الم الجنب اليمين تحت ماكبرني سونار حمل appendicitis mcburney',
    specialty: 'surg',
    stationNumber: 5,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ الجراحة',
    titleAr: 'التهاب الزائدة الدودية الحاد (Acute Appendicitis)',
    titleEn: 'Acute Appendicitis - Exam & Pre-op ER Prescription',
    stationTypeAr: 'فحص بطن وتجهيز جراحي بالاستقبال',
    candidateInstructionsAr: 'شابة 21 عاماً تشكو من ألم بالبطن انتقل من حول السرة إلى الجانب الأيمن السفلي (RIF) مع فقدان شهية وحرارة 38.1.',
    patientProfile: {
      name: 'سارة خالد',
      age: '21 سنة',
      chiefComplaint: 'ألم بالربع السفلي الأيمن للبطن منذ 18 ساعة مع قيء'
    },
    vitals: {
      bp: '115/75',
      hr: '98 bpm',
      rr: '18 /min',
      temp: '38.1°C',
      spo2: '99%'
    },
    emtiazologyRx: [
      '1️⃣ التصويم التام والمحاليل: NPO (صائمة تماماً عن الأكل والشرب) + تعليق محلول Ringer’s Lactate أو Normal Saline بمعدل 100–125 مل/ساعة.',
      '2️⃣ التسكين ومضاد القيء (التوصيات الحديثة تسمح بتسكين المريض باعتدال دون إخفاء العلامات!): Perfalgan 1g IV infusion + أمبول Zofran (Ondansetron) 4–8 mg IV للقيء.',
      '3️⃣ المضاد الحيوي الوريدي قبل الجراحة (تغطية Gram-negative + Anaerobes): فيال Ceftriaxone 1–2 g IV + زجاجة Flagyl (Metronidazole) 500 mg IV infusion قبل فتح الجلد بـ 30–60 دقيقة.'
    ],
    redFlags: [
      'نسيان طلب اختبار حمل (β-hCG) لأي أنثى في سن الإنجاب لاستبعاد الحمل خارج الرحم (Ectopic Pregnancy)!',
      'الضغط المباشر العنيف على مكان الألم أول الفحص، أو إعطاء ملينات وحقن شرجية قد تسبب انفجار الزائدة'
    ],
    clinicalPearls: 'ثلاثية ميرفي (Murphy Triad): ألم يبدأ حول السرة ثم يستقر في الـ RIF + فقدان شهية وقيء + ارتفاع طفيف بالحرارة. دائماً اطلب β-hCG وتحليل بول وسونار بطن وحوض!',
    steps: [
      {
        stageTitleEn: '1. Migratory Pain & Obgyn Exclusion (تاريخ الألم واستبعاد الحمل خارج الرحم)',
        patientSay: 'بطني بتوجعني من امبارح... الألم بدأ حوالين السرة ودلوقتي نزل في الجنب اليمين تحت، ورجعت مرتين وماليش نفس للأكل.',
        systemAsk: 'المريضة أنثى 21 عاماً. ما أهم ما تسأل عنه قبل الفحص لتجنب خطأ قاتل في الطوارئ؟',
        clinicalNote: 'Mandatory gynecological history (LMP, ectopic pregnancy exclusion) + urinary symptoms.',
        rxTip: '💊 معمل طوارئ إلزامي قبل أي قرار: Urine/Serum β-hCG (اختبار حمل) + Urine Analysis (لاستبعاد حصوة الحالب أو صديد البول) + CBC & CRP.',
        options: [
          {
            text: 'أستكمل أسئلة الألم وفقدان الشهية، وأسأل بلباقة عن موعد آخر دورة شهرية (LMP) واحتمال الحمل وأعراض حرقان البول',
            correct: true,
            feedback: '✅ ممتاز! استبعاد الحمل خارج الرحم والتواء المبيض أساسي في أي أنثى بعمر الإنجاب.'
          },
          {
            text: 'أكتب لها مطهر معوي وملين للمنزل دون فحص أو تحاليل',
            correct: false,
            feedback: '❌ خطأ خطير قد يؤدي لانفجار الزائدة الملتهبة.'
          },
          {
            text: 'أطلب أشعة مقطعية على البطن فوراً دون السؤال عن الدورة الشهرية أو عمل اختبار حمل',
            correct: false,
            feedback: '❌ خطأ في سلامة المريض: يجب دائماً استبعاد الحمل باختبار β-hCG قبل تعريض أنثى في سن الإنجاب لأشعة مقطعية!'
          }
        ]
      },
      {
        stageTitleEn: '2. Abdominal Exam & Pre-op Prescription (الفحص السريري وروشتة التجهيز الجراحي)',
        patientSay: 'الدورة منتظمة واختبار الحمل سلبي، والفحص أظهر إيلام ارتدادي في نقطة McBurney وعلامة Rovsing إيجابية، والسونار أكد التهاب الزائدة.',
        systemAsk: 'نائب الجراحة قرر دخولها عمليات لاستئصال الزائدة (Appendectomy). ما هي أوامر وتجهيزات الاستقبال الدوائية الصحيحة؟',
        clinicalNote: 'NPO + IV Crystalloids + IV Paracetamol/Ondansetron + Pre-op IV Ceftriaxone & Metronidazole + Informed Consent.',
        rxTip: '💊 تذكرة التجهيز الجراحي بالاستقبال (امتيازولوجي):\n• صيام تام (NPO) + محلول Ringer Lactate 500ml / 4-6h.\n• مسكن ومضاد قيء: زجاجة Perfalgan 1g IV + أمبول Zofran 4mg IV.\n• مضاد حيوي وقائي وريدي: Ceftriaxone 1g IV + زجاجة Flagyl 500mg IV infusion + أخذ إقرار الموافقة الجراحية.',
        options: [
          {
            text: 'إطعام المريضة وجبة خفيفة وإعطاؤها مضاد حيوي شراب فقط',
            correct: false,
            feedback: '❌ ممنوع الأكل والشرب قبل التخدير العام لتجنب الارتجاع الرئوي (Aspiration)!'
          },
          {
            text: 'تصويم المريضة (NPO)، تعليق محلول رينجر، إعطاء Perfalgan 1g IV + Zofran 4mg IV، ومضاد حيوي وريدي (Ceftriaxone 1g + Flagyl 500mg IV) مع تحضير موافقة العملية',
            correct: true,
            feedback: '✅ تجهيز جراحي متكامل ودقيق جداً!'
          },
          {
            text: 'إعطاء حقنة شرجية لتنظيف القولون قبل عملية الزائدة الحادة',
            correct: false,
            feedback: '❌ ممنوع تماماً! الحقن الشرجية والملينات ترفع الضغط داخل الأمعاء وقد تسبب انثقاب الزائدة الملتهبة.'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. التشخيص واستبعاد الحمل خارج الرحم (History, Exam & β-hCG)',
        items: [
          { id: 's1', textEn: 'Elicits migratory RIF pain, checks LMP & orders mandatory β-hCG + Urinalysis + US', textAr: 'تحليل الألم المتنقل، السؤال عن الدورة، وطلب اختبار الحمل وتحليل البول والسونار', weight: 2, critical: true },
          { id: 's2', textEn: 'Starts palpation away from pain (LIF) & checks McBurney / Rovsing signs', textAr: 'بدء فحص البطن بعيداً عن الألم وفحص علامتي McBurney و Rovsing', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. أوامر التجهيز الجراحي (Pre-operative ER Orders)',
        items: [
          { id: 's3', textEn: 'Orders NPO, IV fluids, Perfalgan/Zofran & IV Ceftriaxone + Flagyl + Surgical Consent', textAr: 'تصويم NPO، محاليل، مسكن ومضاد قيء، و Ceftriaxone + Flagyl وريدياً مع موافقة الجراحة', weight: 2, critical: true }
        ]
      }
    ]
  },
  {
    id: 'case-neuro-stroke',
    complaintTag: 'neuro',
    keywords: 'سكتة دماغية جلطة مخية شلل نصفي ثقل لسان اكتيليز مذيب جلطة اشعة مقطعية stroke rtpa alteplase',
    specialty: 'neuro',
    stationNumber: 6,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ الأعصاب',
    titleAr: 'السكتة الدماغية الحادة (Acute Ischemic Stroke)',
    titleEn: 'Acute Stroke Triage & rtPA / Antiplatelet Regimen',
    stationTypeAr: 'طوارئ المخ والأعصاب ونافذة الإذابة',
    candidateInstructionsAr: 'رجل 63 عاماً حضر بضعف مفاجئ في الجانب الأيمن وثقل باللسان منذ 90 دقيقة، وضغطه 175/100.',
    patientProfile: {
      name: 'محمود عبد العزيز',
      age: '63 سنة',
      chiefComplaint: 'ضعف نصفي أيمن مفاجئ وثقل باللسان منذ 90 دقيقة'
    },
    vitals: {
      bp: '175/100',
      hr: '88 bpm',
      rr: '16 /min',
      temp: '36.9°C',
      spo2: '97%'
    },
    emtiazologyRx: [
      '1️⃣ أول ثانية في الاستقبال: جهاز السكر العشوائي (RBS) فوراً! وممنوع إعطاء Aspocid أو Clexane قبل عمل CT Brain بدون صبغة!',
      '2️⃣ لو داخل نافذة الـ 4.5 ساعات ولا يوجد نزيف ولا موانع والضغط < 185/110: يُعطى Actilyse (Alteplase) بجرعة 0.9 mg/kg (بحد أقصى 90 مجم): 10% من الجرعة وريدي خلال دقيقة، و90% بالتنقيط على مدار 60 دقيقة، مع منع الأسبرين تماماً لمدة 24 ساعة بعد المذيب!',
      '3️⃣ لو الضغط فوق 185/110 قبل المذيب: يُخفض تدريجياً بـ Labetalol 10–20 mg IV أو Nicardipine infusion (ولو المريض خارج نافذة المذيب: لا نخفض الضغط في أول 24 ساعة إلا لو تخطى 220/120!).',
      '4️⃣ لو خارج نافذة الإذابة واستبعدنا النزيف بالأشعة: Aspocid 75 mg (4 أقراص = 300 مجم، ولو يعاني صعوبة بلع تُعطى عبر Ryle أو لبوس) + Atorva 80 mg.'
    ],
    redFlags: [
      'إعطاء أسبرين أو كليكسان لمريض شلل نصفي في الاستقبال قبل رؤية الأشعة المقطعية (قد يكون نزيفاً بالمخ فتقتله!)',
      'خفض ضغط الدم بعنف بكبسولة تحت اللسان في مريض جلطة مخية (يدمر تروية منطقة الـ Penumbra ويزيد الشلل!)'
    ],
    clinicalPearls: 'قاعدتان لا تنساهما في نبطشية الأعصاب: (1) قِس السكر قبل أي شيء، (2) لا تعطِ أي مسيل ولا تخفض الضغط بعنف قبل Non-Contrast CT Brain!',
    steps: [
      {
        stageTitleEn: '1. Glucose Check & Urgent Non-Contrast CT (قياس السكر والأشعة العاجلة)',
        patientSay: 'ابن المريض: والدي فجأة الساعة 9 الصبح إيده ورجله اليمين وقفوا ولسانه تقل، يعني بقاله ساعة ونص بالظبط!',
        systemAsk: 'ما هما أول خطوتين في الطوارئ قبل إعطاء أي دواء؟',
        clinicalNote: 'Check Fingerstick Blood Glucose immediately + Urgent Non-Contrast CT Brain (No Aspirin before CT!).',
        rxTip: '💊 تحذير الاستقبال رقم 1: إيّاك أن تعطي قرص أسبرين أو أمبول كليكسان أو تخفض الضغط بـ Epilat تحت اللسان قبل عمل CT Brain بدون صبغة!',
        options: [
          {
            text: 'تأمين ABCDE، قياس سكر الدم العشوائي فوراً لاستبعاد غيبوبة نقص السكر، وإرساله فوراً لعمل Non-Contrast CT Brain مع توثيق وقت البداية (90 دقيقة)',
            correct: true,
            feedback: '✅ ممتاز! قياس السكر والأشعة المقطعية العاجلة بدون صبغة هما مفتاح النجاة.'
          },
          {
            text: 'إعطاؤه 4 أقراص أسبرين وحقنة كليكسان في الاستقبال قبل الأشعة لكسب الوقت',
            correct: false,
            feedback: '❌ خطأ قاتل إذا كانت الأعراض بسبب نزيف في المخ (Intracranial Hemorrhage)!'
          },
          {
            text: 'خفض ضغط الدم فوراً إلى 120/80 بكبسولة تحت اللسان قبل عمل الأشعة',
            correct: false,
            feedback: '❌ خطأ جسيم: الخفض الحاد للضغط في السكتة الدماغية يدمر الخلايا العصبية القابلة للإنقاذ (Ischemic Penumbra).'
          }
        ]
      },
      {
        stageTitleEn: '2. Actilyse (rtPA) Dosing & Post-Care (جرعة مذيب الجلطة وتعليمات الـ 24 ساعة)',
        patientSay: 'الممتحن: السكر 130، الأشعة استبعدت النزيف، لا توجد موانع للمذيب، الضغط 175/100، ووزن المريض 80 كجم.',
        systemAsk: 'اختر جرعة Actilyse الدقيقة وتعليمات الأدوية والبلع خلال أول 24 ساعة:',
        clinicalNote: 'IV Alteplase 0.9 mg/kg (max 90mg): 10% IV bolus over 1 min + 90% infusion over 60 mins. Keep NPO until swallow screen & hold Aspirin for 24h.',
        rxTip: '💊 حسبة جرعة Actilyse لوزن 80 كجم:\n• إجمالي الجرعة = 0.9 × 80 = 72 مجم (تُعطى 7.2 مجم وريدي خلال دقيقة، و64.8 مجم بالتنقيط خلال ساعة).\n• يُمنع تماماً إعطاء Aspocid أو Clexane أول 24 ساعة حتى تُعاد أشعة المخ وتطمئن لعدم حدوث نزيف، ويُمنع الأكل والشرب لحين عمل اختبار البلع (Swallow Test)!',
        options: [
          {
            text: 'إعطاء Actilyse مع 4 أقراص أسبرين وحقنة كليكسان في نفس اللحظة وإطعامه بالفم',
            correct: false,
            feedback: '❌ خطأ يرفع خطر النزيف الدماغي والالتهاب الرئوي الاستنشاقي بشكل كبير.'
          },
          {
            text: 'إعطاء الجرعة كاملة دفعة واحدة بالوريد السريع خلال 30 ثانية بدون تنقيط',
            correct: false,
            feedback: '❌ خطأ في طريقة الإعطاء: الـ Alteplase يُعطى 10% فقط Bolus و90% بالتنقيط على مدار 60 دقيقة.'
          },
          {
            text: 'إعطاء Actilyse بجرعة 0.9 mg/kg (72 مجم: 10% دفعة وريدية و90% على مدار ساعة)، منع الأسبرين ومضادات التجلط لمدة 24 ساعة، وإبقاء المريض صائماً (NPO) لحين اختبار البلع',
            correct: true,
            feedback: '✅ حسبة دقيقة وبروتوكول رعاية السكتة الدماغية القياسي!'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. فرز السكتة الدماغية والأشعة (Stroke Triage & CT)',
        items: [
          { id: 'n1', textEn: 'Checks immediate blood glucose, documents Last Known Well & orders Non-Contrast CT Brain before any antithrombotic', textAr: 'قياس السكر الفوري، توثيق وقت البداية، وطلب CT بدون صبغة قبل أي مسيلات', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. بروتوكول Actilyse والرعاية (Thrombolysis & Stroke Care)',
        items: [
          { id: 'n2', textEn: 'Verifies BP < 185/110 & no contraindications; administers Actilyse 0.9 mg/kg (max 90mg)', textAr: 'مراجعة الضغط والموانع وإعطاء Actilyse بجرعة 0.9 مجم/كجم', weight: 2, critical: true },
          { id: 'n3', textEn: 'Holds Aspirin/anticoagulants for 24h post-rtPA & keeps NPO until swallow screen', textAr: 'تأجيل الأسبرين 24 ساعة بعد المذيب وتصويم المريض لحين اختبار البلع', weight: 2, critical: false }
        ]
      }
    ]
  },
  {
    id: 'case-peds-gastro',
    complaintTag: 'peds_ob',
    keywords: 'نزلة معوية اطفال جفاف رضيع محلول معالجة الجفاف زنك اسهال وقيء pediatric dehydration ors',
    specialty: 'peds',
    stationNumber: 7,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ الأطفال',
    titleAr: 'النزلة المعوية وجفاف الأطفال (Pediatric Dehydration)',
    titleEn: 'Pediatric Gastroenteritis - ORS & Zinc Prescription',
    stationTypeAr: 'تقييم الجفاف وروشتة الأطفال العملية',
    candidateInstructionsAr: 'رضيع عمره 10 أشهر (وزنه 9 كجم) يعاني من إسهال مائي وقيء منذ يومين مع عطش شديد وعيون غائرة قليلاً (جفاف متوسط).',
    patientProfile: {
      name: 'الطفل عمر',
      age: '10 أشهر (الوزن 9 كجم)',
      chiefComplaint: 'إسهال مائي 7 مرات يومياً وقيء متكرر'
    },
    vitals: {
      bp: '85/55',
      hr: '132 bpm',
      rr: '34 /min',
      temp: '37.9°C',
      spo2: '98%'
    },
    emtiazologyRx: [
      '1️⃣ محلول معالجة الجفاف بالفم (ORS - مثل أكياس Rehydran / Lohydran / Hydrosafe): يُحل الكيس على 200 سم ماء سبق غليه وتبريده؛ في الجفاف المتوسط (Plan B) الجرعة = 75 مل × الوزن (9 كجم) = حوالي 675 مل تُعطى بالملعقة أو السرنجة رشفات صغيرة على مدار 4 ساعات (ولو تقيأ ننتظر 10 دقائق ونكمل ببطء).',
      '2️⃣ للقيء الشديد المتكرر (فوق 6 أشهر): يمكن إعطاء جرعة واحدة من Zofran (Ondansetron) 0.15 mg/kg لمساعدته على تقبل محلول الجفاف بالفم.',
      '3️⃣ شراب الزنك (إلزامي لتقليل مدة وشدة الإسهال!): Sulfozinc / Zinc Origin شراب: 20 mg يومياً لمدة 10–14 يوماً (تحت 6 أشهر الجرعة 10 mg يومياً) + استمرار الرضاعة الطبيعية.'
    ],
    redFlags: [
      'القيء الأخضر الصفراوي (Bilious vomiting) أو البراز المدمم كالهلام (Red currant jelly) يعني طوارئ جراحة أطفال (انسداد / انغلاف معوي Intussusception)!',
      'وصف أدوية إيقاف حركة الأمعاء (مثل Imodium / Loperamide) للرضع والأطفال ممنوع تماماً ويسبب شللاً معوياً خطيراً!'
    ],
    clinicalPearls: 'حسبة الـ ORS السريعة في شيفت الأطفال: الجفاف البسيط (Plan A) = 10 مل/كجم بعد كل إسهال بالمنزل؛ الجفاف المتوسط (Plan B) = 75 مل/كجم خلال 4 ساعات تحت الملاحظة؛ الجفاف الشديد مع صدمة (Plan C) = محلول رينجر/ملح وريدي 20 مل/كجم ثم 100 مل/كجم!',
    steps: [
      {
        stageTitleEn: '1. Dehydration Grading & Surgical Red Flags (تقييم الجفاف واستبعاد الجراحة)',
        patientSay: 'الأم: عمر بيعمل إسهال مية كتير وبيرجع، وبيعيط من غير دموع وريـقه ناشف وبقاله 6 ساعات مبلّش الحفاضة، بس مفيش دم ولا قيء أخضر.',
        systemAsk: 'زمن امتلاء الشعيرات ثانيتين والطفل متيقظ ويشرب بلهفة (Moderate Dehydration). ما هي العلامات التي تفحصها لتأكيد التصنيف؟',
        clinicalNote: 'Check fontanelle, sunken eyes, tears, oral mucosa, skin pinch (<2s vs >2s), capillary refill, and wet diapers.',
        rxTip: '💊 تقييم سريع: طالما الطفل متيقظ أو متهيج ويشرب بلهفة بدون خمول شديد أو برودة أطراف -> الجفاف متوسط (Plan B) وعلاجه الأول الإرواء الفموي (ORS) وليس المضادات الحيوية!',
        options: [
          {
            text: 'أفحص اليافوخ الأمامي، مرونة الجلد (Skin pinch)، اللسان، وزمن امتلاء الشعيرات، وأصنف الحالة جفافاً متوسطاً (Some/Moderate Dehydration)',
            correct: true,
            feedback: '✅ تقييم سريري سليم وفق جدول منظمة الصحة العالمية (WHO)!'
          },
          {
            text: 'لا أفحص الطفل وأكتب له حقنة مضاد حيوي ودواء إيموديوم لإيقاف الإسهال',
            correct: false,
            feedback: '❌ خطأ خطير: مضادات حركة الأمعاء ممنوعة تماماً في الأطفال، وأغلب النزلات المعوية فيروسية.'
          }
        ]
      },
      {
        stageTitleEn: '2. Exact ORS & Zinc Prescription (روشتة محلول الجفاف والزنك لوزن 9 كجم)',
        patientSay: 'الأم: طب هيمشي على إيه دلوقتي يا دكتور وإزاي أديله المحلول من غير ما يرجعه؟',
        systemAsk: 'وزن الرضيع 9 كجم وعمره 10 أشهر. اختر الروشتة والجرعة الدقيقة لخطة الإرواء (Plan B):',
        clinicalNote: 'ORS 75 ml/kg over 4 hours (~675 ml) in small frequent sips + Zinc 20 mg PO daily for 10-14 days + Continue breastfeeding.',
        rxTip: '💊 روشتة امتيازولوجي للأطفال (وزن 9 كجم - عمر 10 شهور):\n• أكياس Lohydran / Rehydran: يُذاب الكيس في 200 مل ماء سبق غليه وتبريده، ويُعطى 675 مل (75 مل/كجم) خلال 4 ساعات (ملعقة صغيرة كل دقيقة-دقيقتين).\n• شراب Sulfozinc (10mg/5ml): 10 سم (20 مجم) مرة يومياً لمدة 14 يوماً + استمرار الرضاعة الطبيعية + خافض حرارة Cetal نقط عند اللزوم.',
        options: [
          {
            text: 'إعطاء محلول معالجة الجفاف (Rehydran / ORS) بجرعة 75 مل/كجم (حوالي 675 مل على مدار 4 ساعات برشفات صغيرة بالملعقة)، مع شراب الزنك (Sulfozinc 20mg يومياً لـ 14 يوماً) واستمرار الرضاعة الطبيعية',
            correct: true,
            feedback: '✅ روشتة أطفال نموذجية بالجرعات وطريقة التحضير الصحيحة!'
          },
          {
            text: 'منع الرضاعة الطبيعية لمدة يومين وإعطاؤه مياه غازية وعصائر محلاة بدلاً من محلول الجفاف',
            correct: false,
            feedback: '❌ خطأ شائع: العصائر السكرية والمياه الغازية تزيد الإسهال الأسموزي، ولا يجوز إيقاف الرضاعة الطبيعية.'
          },
          {
            text: 'إذابة كيس محلول الجفاف في 50 سم ماء فقط ليكون مركزاً جداً',
            correct: false,
            feedback: '❌ خطأ خطير: تركيز محلول الجفاف في ماء أقل من 200 مل يسبب ارتفاع الصوديوم الحاد بالدم (Hypernatremia)!'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. تقييم الجفاف وروشتة الإرواء (Dehydration & ORS Regimen)',
        items: [
          { id: 'p1', textEn: 'Grades dehydration clinically & rules out bilious vomiting / intussusception', textAr: 'تقييم درجة الجفاف سريرياً واستبعاد القيء الأخضر والانغلاف المعوي', weight: 2, critical: true },
          { id: 'p2', textEn: 'Prescribes ORS 75 ml/kg over 4h + Zinc 20mg daily x14d & continues breastfeeding (no antimotility drugs)', textAr: 'وصف محلول الجفاف 75 مل/كجم خلال 4 ساعات + زنك 20 مجم لـ 14 يوماً واستمرار الرضاعة', weight: 2, critical: true }
        ]
      }
    ]
  },
  {
    id: 'case-obgyn-preeclampsia',
    complaintTag: 'peds_ob',
    keywords: 'تسمم الحمل الشديد ضغط الحمل صداع زغللة سلفات المغنيسيوم لابيتالول كالسيوم جلوكونات preeclampsia eclampsia',
    specialty: 'obgyn',
    stationNumber: 8,
    stationDurationMinutes: 8,
    difficultyAr: 'طوارئ التوليد',
    titleAr: 'تسمم الحمل الشديد (Severe Pre-eclampsia)',
    titleEn: 'Severe Pre-eclampsia - MgSO4 & BP Protocol',
    stationTypeAr: 'طوارئ النساء والتوليد ومنع التشنجات',
    candidateInstructionsAr: 'سيدة حامل في الأسبوع 34 حضرت للطوارئ بصداع شديد وزغللة بالعين وألم بأعلى البطن، وضغط الدم 170/115.',
    patientProfile: {
      name: 'منى إبراهيم',
      age: '29 سنة (حامل 34 أسبوعاً)',
      chiefComplaint: 'صداع شديد وزغللة بالعين وضغط 170/115'
    },
    vitals: {
      bp: '170/115',
      hr: '92 bpm',
      rr: '18 /min',
      temp: '37.0°C',
      spo2: '98%'
    },
    emtiazologyRx: [
      '1️⃣ الوقاية من تشنجات الحمل (Magnesium Sulfate - Zuspan Regimen): جرعة التحميل (Loading) = 4 جرام سلفات مغنيسيوم (40 مل من تركيز 10%) تُخفف على 100 مل محلول ملح وتُعطى وريدياً ببطء على مدار 15–20 دقيقة، ثم جرعة الاستمرار (Maintenance) = 1 جرام/ساعة بالسرنجة أو التنقيط الوريدي.',
      '2️⃣ خافض الضغط الآمن في الطوارئ (هدفنا نزول الضغط تدريجياً إلى 140-150 / 90-100): Trandate (Labetalol) 20 mg IV ببطء على دقيقتين (أو Epilat / Nifedipine 10 mg قرص بلع بالفم وليس تفريغاً تحت اللسان! أو Hydralazine 5 mg IV).',
      '3️⃣ الترياق الجاهز بجانب السرير دائماً: أمبول Calcium Gluconate 10% (10 مل وريدي ببطء على 10 دقائق) يُعطى فوراً إذا حدث تسمم بالمغنيسيوم (اختفاء منعكس الركبة أو هبوط التنفس < 12/دقيقة)!'
    ],
    redFlags: [
      'ثقب كبسولة Epilat تحت اللسان يسبب هبوطاً حاداً ومفاجئاً في الضغط يدمر تروية المشيمة ويخنق الجنين (Fetal Distress)! يُعطى Nifedipine بلعاً فقط!',
      'عدم تركيب قسطرة بولية وعدم مراقبة التنفس ومنعكس الركبة أثناء إعطاء سلفات المغنيسيوم (خطر MgSO4 Toxicity)'
    ],
    clinicalPearls: 'ألم فم المعدة أو الجانب الأيمن العلوي (Epigastric/RUQ pain) في الحامل مع ضغط عالٍ = علامة تمدد كبسولة الكبد ومتلازمة HELLP واقتراب التشنج (Imminent Eclampsia) وليست مجرد حموضة معدة!',
    steps: [
      {
        stageTitleEn: '1. Recognizing Imminent Eclampsia (التقاط علامات ما قبل التشنج)',
        patientSay: 'دماغي هتنفجر من الصداع يا دكتور، وبشوف فلاشات قدام عيني وفم معدتي بيوجعني أوي!',
        systemAsk: 'ضغط المريضة 170/115 وزلال البول +3. ما الفحوصات الفورية لتقييم الأم والجنين ومتلازمة HELLP؟',
        clinicalNote: 'Check reflexes/clonus, fetal CTG, and urgent HELLP labs (CBC/Platelets, AST/ALT, LDH, Creatinine).',
        rxTip: '💊 تحاليل طوارئ التوليد الفورية: صورة دم كاملة (ركّز على نقص الصفائح Platelets < 100k) + إنزيمات الكبد AST/ALT + الكرياتينين + تخطيط نبض الجنين (CTG) وتركيب قسطرة بولية Foley catheter لحساب كمية البول بالساعة.',
        options: [
          {
            text: 'فحص المنعكسات العصبية (Patellar reflex & Clonus)، تركيب قسطرة بولية، سحب تحاليل متلازمة HELLP (CBC, AST/ALT, Creatinine)، وعمل تخطيط نبض الجنين (CTG)',
            correct: true,
            feedback: '✅ ممتاز! التقطت خطورة ألم أعلى البطن والزغللة كعلامات Imminent Eclampsia & HELLP.'
          },
          {
            text: 'إعطاؤها فوار للحموضة ومسكن للصداع وإرسالها للمنزل',
            correct: false,
            feedback: '❌ خطأ قاتل يعرض الأم والجنين لتشنجات الـ Eclampsia ونزيف المخ.'
          }
        ]
      },
      {
        stageTitleEn: '2. MgSO4 & Antihypertensive Regimen (بروتوكول المغنيسيوم وخافض الضغط بالجرعات)',
        patientSay: 'الممتحن: المريضة في غرفة الملاحظة الحرجة. اكتب أمر العلاج الدوائي الفوري والترياق الاحتياطي.',
        systemAsk: 'اختر البروتوكول الدوائي القياسي لمنع التشنجات وخفض الضغط بأمان:',
        clinicalNote: 'MgSO4 4g IV loading over 20 min then 1g/hr + IV Labetalol 20mg (or oral Nifedipine) + 10% Calcium Gluconate at bedside.',
        rxTip: '💊 روشتة امتيازولوجي لتسمم الحمل الشديد:\n• سلفات المغنيسيوم (MgSO4): 4 جرام وريدي مخفف على 20 دقيقة (Loading)، ثم 1 جرام/ساعة (Maintenance).\n• خافض الضغط: Labetalol 20 mg IV أو أقراص Nifedipine 10 mg بلع بالفم (ممنوع كسر الكبسولة تحت اللسان!).\n• الترياق بجانب السرير: أمبول Calcium Gluconate 10% (10 مل IV) في حال هبوط التنفس أو اختفاء منعكس الركبة.',
        options: [
          {
            text: 'إعطاء Magnesium Sulfate (4g IV ببطء على 20 دقيقة ثم 1g/hr) مع تجهيز الترياق Calcium Gluconate بجانب السرير، وخفض الضغط تدريجياً بـ Labetalol 20mg IV أو Nifedipine بلع بالفم، وتحضير قرار الولادة بعد استقرار الأم',
            correct: true,
            feedback: '✅ بروتوكول توليد مثالي وآمن 100% للأم والجنين!'
          },
          {
            text: 'ثقب كبسولة Epilat تحت اللسان لخفض الضغط في دقيقتين مع إعطاء عقار Captopril',
            correct: false,
            feedback: '❌ خطأ مزدوج خطير! الـ Epilat تحت اللسان يسبب هبوطاً كارثياً لتروية الجنين، ومثبطات ACE (Captopril) مشوهة وسامة لكلى الجنين.'
          },
          {
            text: 'إعطاء أمبول لازيكس (Lasix) وريدياً كعلاج أولي لتقليل التورم والضغط في تسمم الحمل',
            correct: false,
            feedback: '❌ غير صحيح: مريضة تسمم الحمل تعاني أصلاً من انكماش الحجم داخل الأوعية (Intravascular depletion)، والمدرات لا تُعطى إلا في ارتشاح الرئة!'
          }
        ]
      }
    ],
    checklist: [
      {
        categoryEn: '1. تقييم تسمم الحمل الشديد ومتلازمة HELLP',
        items: [
          { id: 'o1', textEn: 'Checks reflexes/clonus, inserts Foley catheter, orders HELLP labs & fetal CTG', textAr: 'فحص المنعكسات، تركيب قسطرة بولية، طلب تحاليل HELLP، وعمل CTG للجنين', weight: 2, critical: true }
        ]
      },
      {
        categoryEn: '2. بروتوكول سلفات المغنيسيوم وضبط الضغط',
        items: [
          { id: 'o2', textEn: 'Gives MgSO4 (4g IV loading over 20m then 1g/hr) & keeps 10% Calcium Gluconate ready', textAr: 'إعطاء سلفات المغنيسيوم (4 جرام تحميل ثم 1 جرام/ساعة) وتجهيز Calcium Gluconate', weight: 2, critical: true },
          { id: 'o3', textEn: 'Lowers BP safely with IV Labetalol or oral Nifedipine (avoids sublingual nifedipine & ACEi)', textAr: 'خفض الضغط بأمان بـ Labetalol أو Nifedipine بلع وتجنب الكبسولة تحت اللسان ومثبطات ACE', weight: 2, critical: true }
        ]
      }
    ]
  },
{
    "id": "case-cardio-ape",
    "specialty": "cardio",
    "complaintTag": "chest",
    "keywords": "ارتشاح الرئة الحاد كرش نفس نهجان لازيكس نيتروجليسرين ضغط عالي فشل قلبي pulmonary edema lasix furosemide orthopnea",
    "difficultyAr": "طوارئ القلب والرعاية",
    "titleAr": "ارتشاح الرئة القلبي الحاد (Acute Pulmonary Edema)",
    "titleEn": "Acute Cardiogenic Pulmonary Edema (Flash Edema)",
    "patientProfile": {
      "name": "الحاج سعيد",
      "age": "64 سنة",
      "chiefComplaint": "اختناق حاد لا يستطيع النوم مسطحاً مع بلغم رغوي وردي"
    },
    "vitals": {
      "bp": "195/115",
      "hr": "122 bpm",
      "rr": "34 /min",
      "temp": "36.8°C",
      "spo2": "86%"
    },
    "emtiazologyRx": [
      "1️⃣ الوضع والأكسجين فوراً: إجلاس المريض قائماً وتدلي الساقين (Sitting upright, legs dangling لتقليل العائد الوريدي) + ماسك أكسجين عالي التدفق أو جهاز CPAP/BiPAP (يقلل الحاجة للتنبيب فوراً!).",
      "2️⃣ موسع الأوردة السريع (طالما الضغط الانقباضي > 100-110): Dinitra 5mg تحت اللسان فوراً ثم Tridil (Nitroglycerin) بالتنقيط الوريدي لضبط الضغط وتقليل الحمل على القلب.",
      "3️⃣ مدر البول الوريدي: Lasix (Furosemide) 40–80 mg IV (2 إلى 4 أمبولات وريدي؛ ولو المريض ماشي على لازيكس بالبيت أعطِ ضعف جرعته اليومية وريدياً!) مع تركيب قسطرة بولية لحساب الخارج."
    ],
    "redFlags": [
      "إعطاء محاليل ملحية وريدية لمريض ارتشاح الرئة الحاد يغرقه فوراً!",
      "جعل المريض يستلقي مسطحاً على السرير يزيد الاختناق وتوقف التنفس",
      "إعطاء Lasix و Tridil إذا كان المريض في صدمة قلبية وضغطه أقل من 90/60 (وقتها يحتاج Inotropes/Vasopressors برعاية القلب)"
    ],
    "clinicalPearls": "سماع خراخر رطبة ثنائية الجانب (Bilateral Basal/Diffuse Crackles) + ضغط مرتفع 195/115 + نهجان شديد بالليل = Flash Pulmonary Edema؛ الدواء رقم 1 الذي ينقذه في دقائق مع الجلوس والأكسجين هو النيتروجليسرين (Tridil/Dinitra) واللازيكس الوريدي!",
    "steps": [
      {
        "stageTitleEn": "1. Positioning & Non-Invasive Oxygenation",
        "patientSay": "بغرق يا دكتور مش قادر آخد نفسي ولا قادر أنام على ضهري، وبكح رغاوي محمرّة!",
        "systemAsk": "ضغط المريض 195/115، الأكسجين 86%، وبسماع الصدر توجد خراخر مائية منتشرة بالرئتين (Bilateral Crackles). ما أول إجراء فوري؟",
        "clinicalNote": "Sit upright with legs dependent + High-flow O2 / CPAP + IV access & ECG.",
        "rxTip": "💊 أول 60 ثانية: قعّد العيان رجليه نازلة من السرير + وصّل ماسك أكسجين بالخزان (Non-rebreather) أو CPAP لو متاح + اعمل ECG لاستبعاد جلطة القلب المسببة للارتشاح!",
        "options": [
          {
            "text": "إجلاس المريض قائماً مع تدلي ساقيه، توصيل أكسجين عالي التدفق (أو CPAP)، وتوصيل مونيتور ورسم قلب",
            "correct": true,
            "feedback": "✅ ممتاز! وضع الجلوس وتدلي الساقين يقلل الـ Preload فوراً قبل حتى عمل الأدوية."
          },
          {
            "text": "جعل المريض ينام مسطحاً وتعليق 500 سم محلول ملح سريعاً",
            "correct": false,
            "feedback": "❌ خطأ قاتل! المحاليل والاستلقاء يغرقان الحويصلات الهوائية أكثر."
          },
          {
            "text": "إعطاؤه جلسات فاركولين فقط واعتبارها نوبة ربو عادية",
            "correct": false,
            "feedback": "❌ احذر من الـ Cardiac Asthma: الخراخر المائية مع ضغط 195/115 وبلغم وردي تعني ارتشاح رئة قلبي."
          }
        ]
      },
      {
        "stageTitleEn": "2. Nitrates & Loop Diuretics Dosing",
        "patientSay": "المريض جلس على حافة السرير وتركبت له كانيولا وقسطرة بولية، وضغطه ما زال 190/110.",
        "systemAsk": "ما هي ثنائية الأدوية المنقذة للحياة الآن بالجرعات الصحيحة؟",
        "clinicalNote": "Nitrates (preload/afterload reduction) + IV Furosemide (Lasix 40-80mg IV).",
        "rxTip": "💊 روشتة امتيازولوجي لارتشاح الرئة مع ضغط عالي:\n• قرص Dinitra 5mg تحت اللسان فوراً ثم محلول Tridil بالسرنجة الكهربائية.\n• أمبولات Lasix 20mg: أعطِ 2 إلى 4 أمبولات (40-80 مجم) وريدي مباشر وتابع إدرار البول في القسطرة.",
        "options": [
          {
            "text": "إعطاء Dinitra تحت اللسان متبوعاً بـ Tridil وريدي + حقن Lasix 40-80mg IV ومراقبة الضغط وإدرار البول",
            "correct": true,
            "feedback": "✅ روشتة طوارئ مثالية! النيترات تخفض الاحتقان خلال دقائق واللازيكس يفرغ السوائل الزائدة."
          },
          {
            "text": "إعطاء أمبول Inderal وريدي لتهدئة ضربات القلب السريعة",
            "correct": false,
            "feedback": "❌ ممنوع تماماً! حاصرات بيتا في الفشل القلبي الحاد المحتقن تثبط عضلة القلب وتدخل المريض في صدمة قلبية."
          },
          {
            "text": "الاكتفاء بقرص لازيكس بالفم وانتظار مفعوله بعد 4 ساعات",
            "correct": false,
            "feedback": "❌ خطأ: في ارتشاح الرئة الحاد يكون جدار الأمعاء محتقناً فلا يمتص الأقراص جيداً؛ لا بد من الحقن الوريدي!"
          }
        ]
      }
    ],
    "stationNumber": 9,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-cardio-ape_chk_1",
            "textEn": "1. Positioning & Non-Invasive Oxygenation",
            "textAr": "إجلاس المريض قائماً مع تدلي ساقيه، توصيل أكسجين عالي التدفق (أو CPAP)، وتوصيل مونيتور ورسم قلب",
            "weight": 2,
            "critical": true
          },
          {
            "id": "case-cardio-ape_chk_2",
            "textEn": "2. Nitrates & Loop Diuretics Dosing",
            "textAr": "إعطاء Dinitra تحت اللسان متبوعاً بـ Tridil وريدي + حقن Lasix 40-80mg IV ومراقبة الضغط وإدرار البول",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-cardio-htn-crisis",
    "specialty": "cardio",
    "complaintTag": "chest",
    "keywords": "ارتفاع ضغط الدم الحاد كابوتين ايبيلات صداع نزيف شبكية hypertensive emergency urgency capoten labetalol",
    "difficultyAr": "طوارئ الباطنة والقلب",
    "titleAr": "أزمة ارتفاع الضغط: طارئة أم عاجلة؟ (Hypertensive Crisis)",
    "titleEn": "Hypertensive Emergency vs Urgency Management",
    "patientProfile": {
      "name": "مدام نادية",
      "age": "58 سنة",
      "chiefComplaint": "قاست الضغط في الصيدلية طلع 200/115 مع صداع خفيف بدون أعراض أخرى"
    },
    "vitals": {
      "bp": "200/115",
      "hr": "84 bpm",
      "rr": "16 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ فرّق أولاً بالسؤال والفحص عن تلف الأعضاء الحيوية (End-Organ Damage): ألم صدر/ECG، نهجان وارتشاح رئة، ضعف أعصاب/تشوش وعي، زغللة حادة، أو فشل كلوي حاد.",
      "2️⃣ لو لا يوجد أي تلف بالأعضاء (Hypertensive Urgency - مثل حالتنا): ممنوع الحقن الوريدية وممنوع Epilat تحت اللسان! يُعاد علاجها المزمن أو تُعطى قرص Capoten 25mg بلع أو Amlodipine 5-10mg أو Concor 5mg بالفم لخفض الضغط ببطء على مدار 24–48 ساعة!",
      "3️⃣ لو يوجد تلف بأحد الأعضاء (Hypertensive Emergency): دخول رعاية مركزة وخفض متوسط الضغط (MAP) بنسبة لا تزيد عن 20–25% في أول ساعة بأدوية وريدية مثل Trandate (Labetalol) أو Tridil!"
    ],
    "redFlags": [
      "الجريمة الأشهر في الاستقبال: تفريغ كبسولة Epilat (Nifedipine) تحت اللسان! يسبب هبوط ضغط مفاجئ وجلطة مخية أو قلبية (Ischemic Stroke / MI)!",
      "خفض الضغط من 210/120 إلى 120/80 في نصف ساعة لمريض ضغط مزمن يدمر التروية الذاتية للمخ والكلى"
    ],
    "clinicalPearls": "إحنا بنعالج العيان مش بنعالج رقم جهاز الضغط! ضغط فوق 180/120 بدون تلف أعضاء = Urgency (أقراص بالفم وراحة وهدوء). ضغط فوق 180/120 مع تلف أعضاء = Emergency (رعاية وأدوية وريدية محسوبة).",
    "steps": [
      {
        "stageTitleEn": "1. Screening for End-Organ Damage",
        "patientSay": "يا دكتور قست الضغط في الصيدلية طلع 200 على 115 واتخضيت وجيت جري، عندي بس صداع بسيط لأني نسيت دواء الضغط يومين.",
        "systemAsk": "أعدت قياس الضغط بهدوء فكان 195/112. ما أول خطوة حاسمة لتصنيف الحالة؟",
        "clinicalNote": "Differentiate Hypertensive Emergency vs Urgency by checking Brain, Heart, Lungs, Kidneys, and Eyes.",
        "rxTip": "💊 فحص سريع في الاستقبال: اسأل عن ألم الصدر والنهجان والزغللة، افحص الأعصاب والصدر بالسماعة، واعمل ECG وتحليل بول/كرياتينين عند الاشتباه.",
        "options": [
          {
            "text": "أسأل وأفحص المريضة لاستبعاد أي علامات تلف بالأعضاء الحيوية (ألم صدر، ارتشاح رئة، علامات عصبية بؤرية، أو زغللة حادة) مع عمل ECG",
            "correct": true,
            "feedback": "✅ ممتاز! الفاصل الوحيد بين الـ Emergency والـ Urgency هو وجود End-organ damage وليس الرقم فقط."
          },
          {
            "text": "أثقب لها كبسولة Epilat تحت اللسان فوراً قبل أي سؤال لينزل الضغط لـ 120/80",
            "correct": false,
            "feedback": "❌ خطأ كارثي محرم دولياً! الـ Epilat تحت اللسان يسبب جلطة مخية أو ذبحة صدرية بسبب الهبوط الحاد للضغط."
          },
          {
            "text": "أعطيها أمبول لازيكس وريدي روتينياً لكل ضغط مرتفع",
            "correct": false,
            "feedback": "❌ غير صحيح: اللازيكس الوريدي ليس الخط الأول لـ Hypertensive Urgency غير المصحوبة بارتشاح رئوي."
          }
        ]
      },
      {
        "stageTitleEn": "2. Safe Oral Management of Hypertensive Urgency",
        "patientSay": "فحص الأعصاب والصدر ورسم القلب كلها سليمة تماماً ولا توجد أي شكوى أخرى.",
        "systemAsk": "الحالة إذن Hypertensive Urgency. ما هي خطة العلاج الصحيحة بالاستقبال؟",
        "clinicalNote": "Oral antihypertensives + 30-60 min rest in quiet room; lower BP gradually over 24-48 hours.",
        "rxTip": "💊 روشتة الـ Hypertensive Urgency بالاستقبال:\n• إراحة المريضة في غرفة هادئة + إعادة تشغيل دوائها المعتاد، أو إعطاء قرص Capoten 25mg بالفم (أو Norvasc / Amlodipine 5mg) ومتابعة القياس بعد ساعة، ثم تنظيم علاجها المزمن للبيت.",
        "options": [
          {
            "text": "تهدئة المريضة وإعطاؤها علاجاً فموياً آمن المفعول (مثل إعادة دوائها المنتظم أو Capoten 25mg / Amlodipine 5mg بالفم) لخفض الضغط تدريجياً خلال 24-48 ساعة",
            "correct": true,
            "feedback": "✅ تصرف طبي حكيم وآمن 100% وفق أحدث التوصيات العالمية!"
          },
          {
            "text": "حجزها بالرعاية المركزة وتشغيل Nitroprusside وريدي لتنزيل الضغط لـ 110/70 في عشر دقائق",
            "correct": false,
            "feedback": "❌ خطأ خطير: الخفض الوريدي الحاد في الـ Urgency يسبب نقص تروية للمخ والكلى."
          },
          {
            "text": "صرفها للمنزل بدون إعادة دواء الضغط وإخبارها بتناول الكركديه فقط",
            "correct": false,
            "feedback": "❌ غير كافٍ: يجب استئناف العلاج الدوائي الفموي وضبط المتابعة."
          }
        ]
      }
    ],
    "stationNumber": 10,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-cardio-htn-crisis_chk_1",
            "textEn": "1. Screening for End-Organ Damage",
            "textAr": "أسأل وأفحص المريضة لاستبعاد أي علامات تلف بالأعضاء الحيوية (ألم صدر، ارتشاح رئة، علامات عصبية بؤرية، أو زغللة حادة) مع عمل ECG",
            "weight": 2,
            "critical": true
          },
          {
            "id": "case-cardio-htn-crisis_chk_2",
            "textEn": "2. Safe Oral Management of Hypertensive Urgency",
            "textAr": "تهدئة المريضة وإعطاؤها علاجاً فموياً آمن المفعول (مثل إعادة دوائها المنتظم أو Capoten 25mg / Amlodipine 5mg بالفم) لخفض الضغط تدريجياً خلال 24-48 ساعة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-cardio-afib",
    "specialty": "cardio",
    "complaintTag": "chest",
    "keywords": "رفرفة اذينية رجفان أذيني ضربات قلب سريعة غير منتظمة صدمة كهربائية كونكور كوردارون atrial fibrillation afib",
    "difficultyAr": "طوارئ القلب",
    "titleAr": "الرجفان الأذيني السريع (Rapid Atrial Fibrillation)",
    "titleEn": "Acute Rapid AFib - Unstable vs Rate Control",
    "patientProfile": {
      "name": "الحاج مصطفى",
      "age": "61 سنة",
      "chiefComplaint": "رفرفة وخفقان سريع بالصدر منذ 6 ساعات"
    },
    "vitals": {
      "bp": "130/82",
      "hr": "146 bpm (Irregular)",
      "rr": "20 /min",
      "temp": "37.0°C",
      "spo2": "97%"
    },
    "emtiazologyRx": [
      "1️⃣ لو المريض غير مستقر (ضغط < 90، ألم ذبحة، ارتشاح رئة، اضطراب وعي): صدمة كهربائية متزامنة فوراً (Synchronized DC Cardioversion 120–200 J) بعد تهدئة سريعة!",
      "2️⃣ لو المريض مستقر (مثل حالتنا BP 130/82): التحكم في سرعة النبض (Rate Control target HR < 110): أمبول أو أقراص حاصرات بيتا مثل Concor (Bisoprolol 2.5–5mg PO) أو Metoprolol 5mg IV ببطء، أو كالسيوم مثل Isoptin (Verapamil 5mg IV ببطء) بشرط عدم وجود ضعف بعضلة القلب (HFrEF) وعدم وجود WPW!",
      "3️⃣ لو يوجد هبوط بعضلة القلب مع AFib سريع: نستخدم Lanoxin (Digoxin 0.5mg IV في محلول على 30 دقيقة) أو Cordarone (Amiodarone 150-300mg IV على جلوكوز 5%) + تقييم السيولة بمقياس CHA2DS2-VASc (Xarelto / Eliquis)!"
    ],
    "redFlags": [
      "عمل تقويم نظم دوائي بـ Cordarone أو كهربائي لمريض AFib مستمر منذ أكثر من 48 ساعة (وهو مستقر) بدون سيولة 3 أسابيع أو منظار قلب TEE -> يطلق جلطة من الأذين للمخ فوراً!",
      "إعطاء Isoptin أو Digoxin لمريض AFib مصحوب بمتلازمة WPW (عريضة وغير منتظمة) يسبب VF وتوقف قلب!"
    ],
    "clinicalPearls": "نبض غير منتظم تماماً (Irregularly Irregular) وغياب موجة P في الـ ECG = Atrial Fibrillation. اسأل نفسك سؤالين فوراً: (1) مستقر ولا غير مستقر؟ (2) بقاله أقل ولا أكتر من 48 ساعة؟",
    "steps": [
      {
        "stageTitleEn": "1. Stability Check & ECG Confirmation",
        "patientSay": "قلبي بيدق بسرعة وملخبط كأنه عصفور بيرفرف في صدري من 6 ساعات يا دكتور، بس مفيش وجع صدر ولا دوخة.",
        "systemAsk": "النبض 146 غير منتظم تماماً، الضغط 130/82، ورسم القلب أظهر غياب P waves وضيق QRS بدون WPW. ما هي استراتيجيتك الأولى؟",
        "clinicalNote": "Hemodynamically stable AFib -> Rate Control first + Check onset duration & underlying cause (Thyroid, Electrolytes, Infection).",
        "rxTip": "💊 فحوصات السبب الخفي للـ AFib: سحب K+, Mg++, TSH (فرط الدرقية!), CBC, Troponin + إيكو على القلب لتقييم كفاءة العضلة.",
        "options": [
          {
            "text": "المريض مستقر هيموديناميكياً؛ نبدأ بخطة تهدئة سرعة النبض (Rate Control) وسحب تحاليل البوتاسيوم والمغنيسيوم والغدة الدرقية",
            "correct": true,
            "feedback": "✅ ممتاز! المريض مستقر فلا يحتاج صدمة كهربائية عاجلة؛ الأولوية لـ Rate Control والبحث عن السبب."
          },
          {
            "text": "إعطاؤه صدمة كهربائية غير متزامنة (Defibrillation) وهو مستيقظ",
            "correct": false,
            "feedback": "❌ خطأ مزدوج: المريض مستقر أصلاً، وحتى في غير المستقر تُستخدم صدمة متزامنة (Synchronized) مع تخدير خفيف!"
          },
          {
            "text": "إعطاؤه أمبول أدرينالين بالوريد",
            "correct": false,
            "feedback": "❌ الأدرينالين يسرّع القلب أكثر ويدخله في اضطراب خطير."
          }
        ]
      },
      {
        "stageTitleEn": "2. Rate Control Drug & Stroke Prevention",
        "patientSay": "المريض عنده ضغط وسكر وكفاءة عضلة القلب طبيعية (EF 60%).",
        "systemAsk": "ما هو الدواء الأنسب لضبط النبض، وما قرار السيولة لمنع جلطة المخ (CHA2DS2-VASc = 2)؟",
        "clinicalNote": "Beta-blocker (Bisoprolol/Metoprolol) or Diltiazem/Verapamil for rate control + Oral Anticoagulation (DOACs like Apixaban/Rivaroxaban) if CHA2DS2-VASc >= 2 in men.",
        "rxTip": "💊 روشتة امتيازولوجي للـ Stable AFib:\n• ضبط النبض: Concor 5mg قرص (أو Metoprolol 5mg IV ببطء).\n• منع جلطات المخ (CHA2DS2-VASc >= 2): Eliquis 5mg قرص كل 12 ساعة (أو Xarelto 20mg قرص يومياً مع الأكل) وليس الأسبرين!",
        "options": [
          {
            "text": "إعطاء حاصرات بيتا (مثل Metoprolol IV أو Concor 5mg) لخفض النبض تحت 110، مع بدء مضاد تجلط فموي (Eliquis أو Xarelto) للوقاية من السكتة الدماغية",
            "correct": true,
            "feedback": "✅ إجابة متكاملة! الأسبرين لم يعد مقبولاً لمنع جلطات الـ AFib؛ الـ DOACs هي المعيار الذهبي."
          },
          {
            "text": "الاكتفاء بأسبرين أطفال 75 مجم فقط بدون مضاد تجلط ولا مهدئ للنبض",
            "correct": false,
            "feedback": "❌ خطأ: الأسبرين وحده لا يحمي من جلطات الأذين في الـ AFib."
          },
          {
            "text": "إعطاء أمبول أتروبين 1 مجم بالوريد",
            "correct": false,
            "feedback": "❌ الأتروبين يُستخدم لبطء القلب وليس لتسرع القلب!"
          }
        ]
      }
    ],
    "stationNumber": 11,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-cardio-afib_chk_1",
            "textEn": "1. Stability Check & ECG Confirmation",
            "textAr": "المريض مستقر هيموديناميكياً؛ نبدأ بخطة تهدئة سرعة النبض (Rate Control) وسحب تحاليل البوتاسيوم والمغنيسيوم والغدة الدرقية",
            "weight": 2,
            "critical": true
          },
          {
            "id": "case-cardio-afib_chk_2",
            "textEn": "2. Rate Control Drug & Stroke Prevention",
            "textAr": "إعطاء حاصرات بيتا (مثل Metoprolol IV أو Concor 5mg) لخفض النبض تحت 110، مع بدء مضاد تجلط فموي (Eliquis أو Xarelto) للوقاية من السكتة الدماغية",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-cardio-svt",
    "specialty": "cardio",
    "complaintTag": "chest",
    "keywords": "تسارع القلب فوق البطيني ادينوزين خفقان مفاجئ ايزوبتين مناورة فالسالفا svt adenosine valsalva",
    "difficultyAr": "طوارئ القلب",
    "titleAr": "تسرع القلب فوق البطيني (Paroxysmal SVT)",
    "titleEn": "Acute SVT - Modified Valsalva & Adenosine Push",
    "patientProfile": {
      "name": "آية سمير",
      "age": "26 سنة",
      "chiefComplaint": "خفقان سريع جداً بدأ فجأة كضغطة زر بالصدر"
    },
    "vitals": {
      "bp": "118/76",
      "hr": "188 bpm (Regular)",
      "rr": "20 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ الخط الأول بدون أدوية (للمستقر): مناورة فالسالفا المعدلة (Modified Valsalva Maneuver): تنفخ بقوة في سرنجة 10 سم فارغة لمدة 15 ثانية وهي نصف جالسة، ثم تنام مسطحة فوراً وترفع ساقيها 45 درجة لـ 15 ثانية!",
      "2️⃣ الخط الدوائي الأول: Adenosine 6 mg IV (أمبول 2 مل) بالحقن الوريدي السريع الخاطف في كانيولا بمرفق اليد (Antecubital) يتبعه فوراً 20 سم محلول ملح دفعة سريعة في نفس اللحظة (Double-syringe flush)! لو لم تفك خلال دقيقتين: أعطِ 12 mg IV بنفس الطريقة.",
      "3️⃣ بديل عملي في حال عدم توفر الأدينوزين (بشرط QRS ضيقة وضغط مستقر): Isoptin (Verapamil) 5 mg IV ببطء شديد على مدار 2-3 دقائق مع مراقبة الضغط والمونيتور."
    ],
    "redFlags": [
      "حقن الـ Adenosine ببطء أو بدون دفع محلول ملح وراءه يجعله يتكسر في الدم في ثوانٍ قبل أن يصل للقلب فلا يعمل!",
      "إعطاء Adenosine لمريض ربو شعبي شديد يسبب تضيقاً حاداً بالشعب (Bronchospasm) — استبدله بـ Verapamil/Diltiazem!"
    ],
    "clinicalPearls": "رسم قلب ضرباته منتظمة جداً (Regular Narrow-Complex Tachycardia) بسرعة 170–220 في شاب أو شابة = SVT! نبه المريض دائماً قبل حقن الأدينوزين أنه سيشعر بسخونة وكتمة صدر لـ 5 ثوانٍ ثم يعود قلبه طبيعياً حتى لا يفزع!",
    "steps": [
      {
        "stageTitleEn": "1. Modified Valsalva Maneuver First",
        "patientSay": "قلبي بيدق بسرعة رهيبة فجأة وأنا قاعدة بذاكر يا دكتور، بس مش دايخة ولا عندي وجع صدر.",
        "systemAsk": "رسم القلب أظهر Regular Narrow-Complex Tachycardia بسرعة 188/دقيقة والضغط 118/76 مستقر. بماذا تبدأ فوراً قبل الأدوية؟",
        "clinicalNote": "Modified Valsalva maneuver converts up to 43% of stable SVTs safely at bedside!",
        "rxTip": "💊 تريكة Modified Valsalva: خلي المريضة تنفخ في طرف سرنجة 10 سم لـ 15 ثانية، وبمجرد ما تخلص نفخ نيمها مسطحة وارفع رجليها الاتنين 45 درجة لمدة 15 ثانية وعينك على المونيتور!",
        "options": [
          {
            "text": "توصيل مونيتور مستمر وتجربة المناورات المبهمية أولاً وأفضلها مناورة فالسالفا المعدلة (Modified Valsalva Maneuver)",
            "correct": true,
            "feedback": "✅ ممتاز! مناورة فالسالفا المعدلة آمنة وتنجح في فك الـ SVT في ثوانٍ دون أي دواء."
          },
          {
            "text": "الضغط القوي على العينين (Ocular pressure) لفك التسرع",
            "correct": false,
            "feedback": "❌ ممنوع طبياً! الضغط على العين قد يسبب انفصالاً بالشبكية."
          },
          {
            "text": "إعطاء صدمة كهربائية 200 جول بدون تجربة أي مناورات أو أدوية رغم استقرار الضغط",
            "correct": false,
            "feedback": "❌ الصدمة الكهربائية في الـ SVT مخصصة فقط للمريض غير المستقر (هبوط ضغط حاد أو إغماء)."
          }
        ]
      },
      {
        "stageTitleEn": "2. Exact Adenosine IV Push Technique",
        "patientSay": "جربنا مناورة فالسالفا وما زالت الضربات 188/دقيقة، والمريضة ليس لديها تاريخ حساسية صدر (ربو).",
        "systemAsk": "ما هو الدواء القياسي الأول وكيف يُعطى بالضبط لكي ينجح؟",
        "clinicalNote": "Adenosine 6mg rapid IV bolus via large proximal vein followed immediately by 20ml NS flush (repeat 12mg if needed).",
        "rxTip": "💊 طريقة إعطاء Adenosine الصحيحة:\n• كانيولا قريبة للقلب (الكوع) + وصلة ثلاثية (3-way stopcock).\n• طمّن المريضة الأول، ثم احقن Adenosine 6mg دفعة واحدة خاطفة وادفع وراءه 20 سم محلول ملح فوراً وسجل شريط ECG أثناء الفك! (البديل لو غير متاح: Isoptin 5mg IV ببطء على 3 دقائق).",
        "options": [
          {
            "text": "إعطاء Adenosine 6 mg IV دفعة سريعة خاطفة بكانيولا الكوع متبوعاً فوراً بـ 20 سم محلول ملح (وإذا لم تفك نعطي 12 مجم)",
            "correct": true,
            "feedback": "✅ معلم طوارئ! نصف عمر الأدينوزين أقل من 10 ثوانٍ، لذا الحقن السريع مع الـ Flush هو سر نجاحه."
          },
          {
            "text": "تذويب أمبول الأدينوزين في 500 سم محلول ملح بالتنقيط البطيء على ساعتين",
            "correct": false,
            "feedback": "❌ لن يصل منه شيء للقلب! الأدينوزين يتكسر في الدم خلال ثوانٍ ولا يُعطى بالتنقيط أبداً."
          },
          {
            "text": "إعطاء أمبول أدرينالين عضل",
            "correct": false,
            "feedback": "❌ خطأ خطير يزيد سرعة القلب."
          }
        ]
      }
    ],
    "stationNumber": 12,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-cardio-svt_chk_1",
            "textEn": "1. Modified Valsalva Maneuver First",
            "textAr": "توصيل مونيتور مستمر وتجربة المناورات المبهمية أولاً وأفضلها مناورة فالسالفا المعدلة (Modified Valsalva Maneuver)",
            "weight": 2,
            "critical": true
          },
          {
            "id": "case-cardio-svt_chk_2",
            "textEn": "2. Exact Adenosine IV Push Technique",
            "textAr": "إعطاء Adenosine 6 mg IV دفعة سريعة خاطفة بكانيولا الكوع متبوعاً فوراً بـ 20 سم محلول ملح (وإذا لم تفك نعطي 12 مجم)",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-cardio-brady",
    "specialty": "cardio",
    "complaintTag": "chest",
    "keywords": "بطء ضربات القلب اتروبين دوخة اغماء منظم ضربات bradycardia atropine heart block",
    "difficultyAr": "طوارئ القلب",
    "titleAr": "بطء القلب العرضي الحاد (Symptomatic Bradycardia)",
    "titleEn": "Acute Symptomatic Bradycardia - Atropine & Pacing",
    "patientProfile": {
      "name": "عم رجب",
      "age": "68 سنة",
      "chiefComplaint": "دوخة شديدة وزغللة كاد يغمى عليه"
    },
    "vitals": {
      "bp": "80/50",
      "hr": "36 bpm",
      "rr": "18 /min",
      "temp": "36.7°C",
      "spo2": "95%"
    },
    "emtiazologyRx": [
      "1️⃣ الدواء الأول فوراً (للبطء المصحوب بهبوط ضغط أو دوخة/ألم صدر): Atropine 1 mg IV (أو 0.5–1 مجم وريدي وفق ACLS الحديث)، يُكرر كل 3–5 دقائق بحد أقصى إجمالي 3 مجم.",
      "2️⃣ لو لم يستجب للأتروبين (خصوصاً في سدة القلب الكاملة Complete Heart Block): ركّب منظم ضربات عبر الجلد (Transcutaneous Pacing) أو شغّل سرنجة Dopamine (5–20 mcg/kg/min) أو Adrenaline (2–10 mcg/min) لحين تركيب منظم مؤقت برعاية القلب!",
      "3️⃣ ابحث عن السبب القابل للعكس (5H/5T + الأدوية): ارتفاع البوتاسيوم (Hyperkalemia)، جرعة زائدة من Concor/Isoptin/Digoxin، أو جلطة الشريان التاجي السفلي (Inferior MI)!"
    ],
    "redFlags": [
      "بطء القلب بدون أي أعراض وبضغط طبيعي (مثلاً رياضي نبضه 45) لا يحتاج أتروبين أصلاً؛ نحن نعالج البطء غير المستقر!",
      "الاعتماد على الأتروبين وحده في Mobitz II أو Complete Heart Block عريض الـ QRS؛ حضّر الـ Pacing والأدرينالين/الدوبامين مبكراً!"
    ],
    "clinicalPearls": "جرعة الأتروبين في تحديث ACLS هي 1 مجم وريدي (حد أقصى 3 مجم). إيّاك أن تعطي أقل من 0.5 مجم لأن الجرعات الضئيلة جداً قد تسبب بطئاً عكسياً (Paradoxical Bradycardia)!",
    "steps": [
      {
        "stageTitleEn": "1. First-Line ACLS Drug for Unstable Bradycardia",
        "patientSay": "الدنيا بتسود في عيني وحاسس إني هقع من طولي يا دكتور!",
        "systemAsk": "النبض 36/دقيقة والضغط 80/50 (Unstable Symptomatic Bradycardia). ما أول دواء تعطيه بالوريد فوراً؟",
        "clinicalNote": "ACLS Bradycardia Algorithm: Atropine 1 mg IV bolus first line (repeat q3-5m up to 3mg max).",
        "rxTip": "💊 أول خطوة بالاستقبال: أكسجين + مونيتور + 12-Lead ECG + حقن Atropine 1 mg IV فوراً مع مراجعة أدوية المريض وبوتاسيوم الدم!",
        "options": [
          {
            "text": "توصيل مونيتور وأكسجين وإعطاء Atropine 1 mg IV فوراً (تكرر كل 3-5 دقائق حتى 3 مجم كحد أقصى) مع عمل ECG",
            "correct": true,
            "feedback": "✅ ممتاز! الأتروبين 1 مجم وريدي هو الخط الأول الفوري لكل بطء قلب غير مستقر."
          },
          {
            "text": "إعطاء أمبول Isoptin بالوريد",
            "correct": false,
            "feedback": "❌ خطأ قاتل! الأيزوبتين يغلق العقدة الأذينية البطينية تماماً ويوقف القلب."
          },
          {
            "text": "انتظار تحاليل المعمل بعد ساعتين دون تدخل رغم أن الضغط 80/50",
            "correct": false,
            "feedback": "❌ المريض في حالة عدم استقرار هيموديناميكي ويحتاج تدخلاً بالثانية."
          }
        ]
      },
      {
        "stageTitleEn": "2. Escalation When Atropine Fails",
        "patientSay": "أخذ 3 مجم أتروبين ولم يرتفع النبض، ورسم القلب أظهر انقطاع ضفيرة كامل (Complete 3rd-Degree Heart Block).",
        "systemAsk": "ماذا تفعل الآن لإنقاذ حياة المريض ريثما يصل فريق قسطرة القلب؟",
        "clinicalNote": "If Atropine is ineffective -> Transcutaneous Pacing AND/OR IV Dopamine (5-20 mcg/kg/min) or Epinephrine (2-10 mcg/min) infusion.",
        "rxTip": "💊 الخط الثاني في الرعاية:\n• شغّل خاصية الـ Pacing على جهاز الصدمات (Transcutaneous Pacing مع مسكن/مهدئ خفيف).\n• أو شغّل سرنجة Adrenaline (2-10 mcg/min) أو Dopamine (5-20 mcg/kg/min) واستدعِ القلب لتركيب Temporary Pacemaker!",
        "options": [
          {
            "text": "تشغيل منظم الضربات الخارجي عبر الجلد (Transcutaneous Pacing) أو بدء تنقيط Dopamine / Adrenaline وريدي واستدعاء القلب لمنظم مؤقت",
            "correct": true,
            "feedback": "✅ إجابة منقذة للحياة وفق خوارزمية ACLS!"
          },
          {
            "text": "الاستمرار في حقن 10 أمبولات إضافية من الأتروبين",
            "correct": false,
            "feedback": "❌ تجاوز 3 مجم أتروبين لا يفيد ويسبب تسمماً مضاداً للكولين (Anticholinergic toxicity)."
          },
          {
            "text": "إعطاء صدمة كهربائية 200 جول (DC Shock)",
            "correct": false,
            "feedback": "❌ الصدمة الكهربائية تُستخدم للتسرع وليس لبطء القلب؛ البطء يحتاج Pacing!"
          }
        ]
      }
    ],
    "stationNumber": 13,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-cardio-brady_chk_1",
            "textEn": "1. First-Line ACLS Drug for Unstable Bradycardia",
            "textAr": "توصيل مونيتور وأكسجين وإعطاء Atropine 1 mg IV فوراً (تكرر كل 3-5 دقائق حتى 3 مجم كحد أقصى) مع عمل ECG",
            "weight": 2,
            "critical": true
          },
          {
            "id": "case-cardio-brady_chk_2",
            "textEn": "2. Escalation When Atropine Fails",
            "textAr": "تشغيل منظم الضربات الخارجي عبر الجلد (Transcutaneous Pacing) أو بدء تنقيط Dopamine / Adrenaline وريدي واستدعاء القلب لمنظم مؤقت",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-cardio-pericarditis",
    "specialty": "cardio",
    "complaintTag": "chest",
    "keywords": "التهاب التامور غشاء القلب الم صدر يتحسن بالميل للامام كولشيسين pericarditis colchicine",
    "difficultyAr": "باطنة وقلب",
    "titleAr": "التهاب التامور الحاد (Acute Pericarditis)",
    "titleEn": "Acute Pericarditis - ECG & Colchicine Therapy",
    "patientProfile": {
      "name": "طارق عادل",
      "age": "29 سنة",
      "chiefComplaint": "ألم حاد كالسكين في الصدر يزداد عند النوم على الظهر ويتحسن بالميل للأمام"
    },
    "vitals": {
      "bp": "122/78",
      "hr": "96 bpm",
      "rr": "18 /min",
      "temp": "37.8°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ العلاج الأساسي المزدوج: Ibuprofen 600 mg كل 8 ساعات (أو Aspirin 750–1000 mg كل 8 ساعات) بعد الأكل مع واقي معدة Controloc 40mg يومياً لمدة 1-2 أسبوع وتُسحب تدريجياً.",
      "2️⃣ إضافة Colchicine 0.5 mg مرتين يومياً (أو مرة يومياً لو الوزن < 70 كجم) لمدة 3 أشهر كاملة (يمنع انتكاس الالتهاب بنسبة 50%!).",
      "3️⃣ راحة تامة ومنع المجهود الرياضي العنيف حتى اختفاء الأعراض وعودة CRP والإيكو للطبيعي."
    ],
    "redFlags": [
      "خلط رفع الـ ST المقعر المنتشر (Diffuse Concave ST Elevation + PR Depression) مع جلطة القلب وإعطاء مذيب جلطة فيحدث نزيف داخل التامور ودكاك قلبي (Cardiac Tamponade)!",
      "إعطاء الكورتيزون كخط أول روتيني لالتهاب التامور الفيروسي يزيد نسبة الانتكاس المزمن!"
    ],
    "clinicalPearls": "ألم صدر يقل بالميل للأمام ويزيد بالنوم على الظهر + صوت احتكاك التامور بالسماعة (Pericardial Friction Rub) + رفع ST مقعر في كل الاتجاهات مع هبوط PR = Acute Pericarditis! اطلب إيكو دائماً لاستبعاد ارتشاح التامور الضاغط (Tamponade).",
    "steps": [
      {
        "stageTitleEn": "1. Differentiating Pericarditis from STEMI",
        "patientSay": "يا دكتور صدري بينغزني جامد لما أنام على ضهري أو آخد نفس، وبيرتاح أول ما أقعد وأوطي لقدام! وكان عندي دور برد من أسبوع.",
        "systemAsk": "رسم القلب أظهر Diffuse Concave ST-elevation في معظم الاتجاهات مع PR-segment depression. ما التشخيص والفحص المكمل؟",
        "clinicalNote": "Positional pleuritic chest pain relieved by leaning forward + diffuse concave ST elevation & PR depression = Acute Pericarditis.",
        "rxTip": "💊 اطلب Echocardiography للتأكد من عدم وجود سائل غزير حول القلب (Pericardial Effusion / Tamponade) + Troponin & CRP.",
        "options": [
          {
            "text": "التهاب التامور الحاد (Acute Pericarditis)؛ نسمع الصدر للـ Friction rub ونطلب إيكو على القلب و CRP وتروبونين",
            "correct": true,
            "feedback": "✅ تشخيص ذكي جنّب المريض قسطرة أو مذيب جلطة خاطئ!"
          },
          {
            "text": "جلطة قلبية حادة وتحتاج حقن مذيب جلطة (Streptokinase) فوراً",
            "correct": false,
            "feedback": "❌ خطأ كارثي! إعطاء مذيب جلطة لالتهاب التامور يسبب نزيفاً حول القلب (Hemopericardium & Tamponade)."
          },
          {
            "text": "تمزق بالمريء ويحتاج منظار جراحي عاجل",
            "correct": false,
            "feedback": "❌ العلامات السريرية وتغيرات الـ ECG كلاسيكية لالتهاب التامور."
          }
        ]
      },
      {
        "stageTitleEn": "2. First-Line Anti-inflammatory + Colchicine",
        "patientSay": "الإيكو سليم بدون ارتشاح كبير والتروبونين طبيعي.",
        "systemAsk": "ما هي الروشتة القياسية من الخط الأول لمنع الألم ومنع تكرار النوبة؟",
        "clinicalNote": "High-dose NSAID/Aspirin + Colchicine for 3 months + PPI gastroprotection.",
        "rxTip": "💊 روشتة التهاب التامور:\n• Brufen 600mg كل 8 ساعات بعد الأكل + Controloc 40mg صباحاً.\n• أقراص Colchicine 0.5mg (مرة أو مرتين يومياً حسب الوزن) لمدة 3 أشهر لمنع الـ Recurrence.",
        "options": [
          {
            "text": "مضاد التهاب بجرعة كاملة (Ibuprofen 600mg /8h أو Aspirin) مع واقي معدة + إضافة Colchicine 0.5mg لمدة 3 أشهر ومنع الرياضة العنيفة",
            "correct": true,
            "feedback": "✅ روشتة قياسية 100%! الكولشيسين يقلل عودة المرض للنصف."
          },
          {
            "text": "إعطاء كورتيزون بجرعات عالية كخط أول وحيد للجميع",
            "correct": false,
            "feedback": "❌ الكورتيزون يزيد احتمالية انتكاس التهاب التامور الفيروسي ولا يُعطى إلا عند فشل أو موانع العلاج الأول."
          },
          {
            "text": "إعطاء كليكسان بجرعة علاجية كاملة",
            "correct": false,
            "feedback": "❌ مضادات التجلط الكاملة ممنوعة في التهاب التامور لخطر النزيف التاموري."
          }
        ]
      }
    ],
    "stationNumber": 14,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-cardio-pericarditis_chk_1",
            "textEn": "1. Differentiating Pericarditis from STEMI",
            "textAr": "التهاب التامور الحاد (Acute Pericarditis)؛ نسمع الصدر للـ Friction rub ونطلب إيكو على القلب و CRP وتروبونين",
            "weight": 2,
            "critical": true
          },
          {
            "id": "case-cardio-pericarditis_chk_2",
            "textEn": "2. First-Line Anti-inflammatory + Colchicine",
            "textAr": "مضاد التهاب بجرعة كاملة (Ibuprofen 600mg /8h أو Aspirin) مع واقي معدة + إضافة Colchicine 0.5mg لمدة 3 أشهر ومنع الرياضة العنيفة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-cardio-dissection",
    "specialty": "cardio",
    "complaintTag": "chest",
    "keywords": "انسلاخ الاورطي تمزق الشريان الأورطي ألم ظهر حاد فرق ضغط الذراعين aortic dissection labetalol",
    "difficultyAr": "طوارئ القلب والجراحة",
    "titleAr": "انسلاخ الشريان الأورطي الحاد (Acute Aortic Dissection)",
    "titleEn": "Acute Aortic Dissection - Anti-Impulse Therapy",
    "patientProfile": {
      "name": "الحاج فاروق",
      "age": "62 سنة",
      "chiefComplaint": "ألم صدري خارق يمزق إلى الظهر بين لوحي الكتف بدأ في ثانية واحدة"
    },
    "vitals": {
      "bp": "210/115 (Right) | 165/95 (Left)",
      "hr": "106 bpm",
      "rr": "22 /min",
      "temp": "37.0°C",
      "spo2": "97%"
    },
    "emtiazologyRx": [
      "1️⃣ التحكم الدوائي الفوري (Anti-Impulse Therapy): ابدأ بحاصرات بيتا وريدية أولاً (Esmolol أو Trandate / Labetalol 20mg IV) لخفض النبض أولاً تحت 60/دقيقة ثم خفض الضغط الانقباضي إلى 100–120 mmHg!",
      "2️⃣ تسكين الألم القوي: Morphine 2–4 mg IV (لأن الألم الشديد يرفع الأدرينالين والضغط فيزيد التمزق!).",
      "3️⃣ الفحص التأكيدي واستدعاء الجراحة: CT Angiography على الأورطي + استدعاء جراحة القلب والصدر فوراً لو النوع أ (Stanford Type A الصاعد)."
    ],
    "redFlags": [
      "إعطاء أسبرين أو كليكسان أو مذيب جلطة لمريض انسلاخ الأورطي اعتقاداً أنه MI يسبب انفجار الأورطي والموت الفوري!",
      "إعطاء موسع شرايين مثل Hydralazine أو Nitroprusside بمفرده قبل إعطاء Beta-blocker يسبب تسرع قلب انعكاسي (Reflex tachycardia) يزيد قوى القص ويمزق الأورطي أكثر!"
    ],
    "clinicalPearls": "ألم صدر بلغ أقصى شدته في اللحظة الأولى ويمزق للظهر + فرق ضغط بين الذراعين > 20 مم زئبق + اتساع المنصف بأشعة الصدر (Widened Mediastinum) = Aortic Dissection!",
    "steps": [
      {
        "stageTitleEn": "1. Clinical Recognition & Diagnostic CT Angiography",
        "patientSay": "حاسس بسكينة بتشق صدري وبتسمّع في ضهري بين كتافي من ربع ساعة، والألم بدأ بأقوى درجة في ثانية!",
        "systemAsk": "الضغط بالذراع الأيمن 210/115 وبالأيسر 165/95. ما التشخيص والفحص الحاسم وماذا تحذر من إعطائه؟",
        "clinicalNote": "Tearing interscapular pain + BP differential >20 mmHg -> Acute Aortic Dissection! Confirm with CT Aortogram (CTA). NO Anticoagulants!",
        "rxTip": "💊 قِس الضغط في الذراعين دائماً في ألم الصدر الحاد! إياك تعطي Aspocid أو Clexane قبل استبعاد الـ Dissection!",
        "options": [
          {
            "text": "اشتباه انسلاخ الأورطي الحاد (Aortic Dissection)؛ أمنع أي مسيلات تماماً وأطلب CT Angiography عاجل على الأورطي مع تحضير فصيلة دم",
            "correct": true,
            "feedback": "✅ أنقذت حياته! الامتناع عن المسيلات وطلب CTA هما القرار الفاصل."
          },
          {
            "text": "إعطاؤه 4 أقراص أسبرين ومذيب جلطة فوراً",
            "correct": false,
            "feedback": "❌ خطأ مميت يسبب نزيفاً قاتلاً من الأورطي المنسلخ."
          },
          {
            "text": "الاكتفاء بمسكن عضلي وصرفه للمنزل",
            "correct": false,
            "feedback": "❌ حالة طوارئ قصوى نسبة الوفاة فيها تزيد 1-2% كل ساعة بدون علاج."
          }
        ]
      },
      {
        "stageTitleEn": "2. Anti-Impulse Sequence (HR First, Then BP!)",
        "patientSay": "المريض يتألم وضغطه 210/115 ونبضه 106/دقيقة أثناء التجهيز للأشعة والجراحة.",
        "systemAsk": "ما هو الترتيب الدوائي الصحيح لخفض الجهد على جدار الأورطي (Anti-impulse therapy)؟",
        "clinicalNote": "IV Beta-blocker FIRST (Labetalol / Esmolol) to target HR < 60 bpm & SBP 100-120 mmHg + IV Morphine analgesia.",
        "rxTip": "💊 قاعدة امتيازولوجي الذهبية:\n• نزّل النبض الأول تحت 60 بحاصرات بيتا وريدية (Trandate / Labetalol 20mg IV أو Esmolol) + Morphine IV للألم، وبعدها فقط لو لسه الضغط عالي أضف موسع شرايين مثل Nitroprusside!",
        "options": [
          {
            "text": "البدء بحاصرات بيتا وريدية (IV Labetalol أو Esmolol) لخفض النبض تحت 60 والضغط لـ 100-120 مع Morphine IV لتسكين الألم واستدعاء جراحة القلب",
            "correct": true,
            "feedback": "✅ ترتيب دوائي عبقري يمنع امتداد التمزق!"
          },
          {
            "text": "البدء بـ Hydralazine وريدي بمفرده دون حاصرات بيتا",
            "correct": false,
            "feedback": "❌ توسيع الشرايين بدون غلق البيتا يسبب Reflex tachycardia تزيد قوى التمزيق على جدار الأورطي."
          },
          {
            "text": "رفع الضغط بمحلول ملح ونورأدرينالين",
            "correct": false,
            "feedback": "❌ الضغط مرتفع أصلاً (210/115) ويهدد بانفجار الأورطي."
          }
        ]
      }
    ],
    "stationNumber": 15,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-cardio-dissection_chk_1",
            "textEn": "1. Clinical Recognition & Diagnostic CT Angiography",
            "textAr": "اشتباه انسلاخ الأورطي الحاد (Aortic Dissection)؛ أمنع أي مسيلات تماماً وأطلب CT Angiography عاجل على الأورطي مع تحضير فصيلة دم",
            "weight": 2,
            "critical": true
          },
          {
            "id": "case-cardio-dissection_chk_2",
            "textEn": "2. Anti-Impulse Sequence (HR First, Then BP!)",
            "textAr": "البدء بحاصرات بيتا وريدية (IV Labetalol أو Esmolol) لخفض النبض تحت 60 والضغط لـ 100-120 مع Morphine IV لتسكين الألم واستدعاء جراحة القلب",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-cardio-dvt",
    "specialty": "cardio",
    "complaintTag": "chest",
    "keywords": "جلطة الساق العميقة تورم رجل واحدة دوبلكس أوردة كليكسان زاريلتو dvt deep vein thrombosis",
    "difficultyAr": "باطنة وأوعية دموية",
    "titleAr": "جلطة الأوردة العميقة بالساق (Acute Lower Limb DVT)",
    "titleEn": "Acute Deep Vein Thrombosis - Duplex & DOACs",
    "patientProfile": {
      "name": "سميرة فؤاد",
      "age": "52 سنة",
      "chiefComplaint": "تورم واحمرار وألم في بطة الساق اليسرى فقط بعد سفر طويل"
    },
    "vitals": {
      "bp": "126/80",
      "hr": "88 bpm",
      "rr": "16 /min",
      "temp": "37.3°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ الفحص التشخيصي الأول: أشعة دوبلكس ملون على أوردة الطرف السفلي (Venous Compression Duplex Ultrasound) + سحب CBC و Creatinine.",
      "2️⃣ العلاج الدوائي الفوري (لو المريضة مستقرة والكرياتينين طبيعي): Xarelto (Rivaroxaban) 15 mg قرص مرتين يومياً مع الأكل لمدة 21 يوماً، ثم 20 mg قرص مرة يومياً لمدة 3 أشهر على الأقل — أو Clexane 1 mg/kg SC كل 12 ساعة.",
      "3️⃣ ممنوع التدليك العنيف للساق المصابة نهائياً حتى لا تنفصل الجلطة وتذهب للرئة (PE)!"
    ],
    "redFlags": [
      "عمل مساج أو تدليك لعضلة السمانة المتورمة قد يحرك الجلطة إلى الشريان الرئوي فيقتل المريض!",
      "صرف المريض بمضاد التهاب ودهان موضعي لتورم ساق أحادي الجانب دون استبعاد DVT بالدوبلكس"
    ],
    "clinicalPearls": "أي تورم في ساق واحدة (Unilateral calf swelling > 3 cm difference) هو DVT حتى يثبت العكس بالدوبلكس! اسأل دائماً عن النهجان وألم الصدر لاستبعاد حدوث جلطة رئوية مصاحبة.",
    "steps": [
      {
        "stageTitleEn": "1. Wells DVT Assessment & Venous Duplex",
        "patientSay": "رجلي الشمال لوحدها وارمة وسخنة وبتشد عليا من إمبارح بعد سفر 10 ساعات في الأتوبيس.",
        "systemAsk": "قطر السمانة اليسرى أكبر بـ 4 سم من اليمنى ولا يوجد نهجان. ما الفحص التشخيصي الأول وما التحذير المهم؟",
        "clinicalNote": "High Wells DVT score -> Compression Venous Duplex Ultrasound + Avoid leg massage.",
        "rxTip": "💊 اطلب Venous Duplex على أوردة الطرف السفلي فوراً + Creatinine & CBC، وحذّر المريضة من فرك أو تدليك الساق!",
        "options": [
          {
            "text": "طلب دوبلكس على أوردة الطرف السفلي (Venous Duplex US) مع منع تدليك الساق والسؤال عن أي نهجان أو ألم صدري",
            "correct": true,
            "feedback": "✅ ممتاز! الدوبلكس آمن ودقيق لحسم تشخيص الـ DVT."
          },
          {
            "text": "دهان مرهم مضاد للتورم مع عمل جلسة تدليك قوية لعضلة السمانة",
            "correct": false,
            "feedback": "❌ خطر قاتل! تدليك الـ DVT يحولها إلى جلطة رئوية مميتة."
          },
          {
            "text": "عمل أشعة سينية عادية على عظام الساق فقط",
            "correct": false,
            "feedback": "❌ الأشعة العادية لا تُظهر الجلطات الوريدية."
          }
        ]
      },
      {
        "stageTitleEn": "2. Outpatient Anticoagulation Prescription",
        "patientSay": "الدوبلكس أثبت وجود جلطة في الوريد الفخذي (Proximal Femoral DVT) ووظائف الكلى سليمة والـ SpO2 98%.",
        "systemAsk": "ما هي روشتة السيولة العلاجية القياسية؟",
        "clinicalNote": "Direct Oral Anticoagulant (Rivaroxaban 15mg BID x21d then 20mg OD, or Apixaban) or therapeutic Enoxaparin 1mg/kg q12h for >= 3 months.",
        "rxTip": "💊 روشتة الـ DVT (امتيازولوجي):\n• أقراص Xarelto 15mg كل 12 ساعة وسط الأكل لمدة 21 يوماً، ثم Xarelto 20mg مرة يومياً لمدة 3 أشهر (أو Eliquis 10mg كل 12 ساعة لـ 7 أيام ثم 5mg كل 12 ساعة).",
        "options": [
          {
            "text": "بدء مضاد تجلط علاجي مثل Xarelto 15mg مرتين يومياً لـ 21 يوماً ثم 20mg يومياً (أو Clexane 1mg/kg كل 12 ساعة) لمدة 3 أشهر على الأقل",
            "correct": true,
            "feedback": "✅ روشتة عملية قياسية تغني عن سحب INR المتكرر للماريفان!"
          },
          {
            "text": "وصف أسبرين 75 مجم مع دافلون فقط",
            "correct": false,
            "feedback": "❌ الأسبرين والدافلون لا يذيبان ولا يوقفان امتداد الجلطة الوريدية العميقة!"
          },
          {
            "text": "إعطاء كليكسان 20 مجم مرة يومياً لثلاثة أيام فقط",
            "correct": false,
            "feedback": "❌ جرعة ومدة غير كافية تماماً وتعرضها لعودة الجلطة والـ PE."
          }
        ]
      }
    ],
    "stationNumber": 16,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-cardio-dvt_chk_1",
            "textEn": "1. Wells DVT Assessment & Venous Duplex",
            "textAr": "طلب دوبلكس على أوردة الطرف السفلي (Venous Duplex US) مع منع تدليك الساق والسؤال عن أي نهجان أو ألم صدري",
            "weight": 2,
            "critical": true
          },
          {
            "id": "case-cardio-dvt_chk_2",
            "textEn": "2. Outpatient Anticoagulation Prescription",
            "textAr": "بدء مضاد تجلط علاجي مثل Xarelto 15mg مرتين يومياً لـ 21 يوماً ثم 20mg يومياً (أو Clexane 1mg/kg كل 12 ساعة) لمدة 3 أشهر على الأقل",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-cardio-syncope",
    "specialty": "cardio",
    "complaintTag": "neuro",
    "keywords": "اغماء فقدان وعي مؤقت هبوط رسم قلب syncope vasovagal arrhythmia",
    "difficultyAr": "طوارئ الباطنة والقلب",
    "titleAr": "الإغماء المفاجئ وتفريق الخطر القلبي (Syncope Triage)",
    "titleEn": "Syncope Evaluation - Vasovagal vs Cardiac Red Flags",
    "patientProfile": {
      "name": "عماد حسن",
      "age": "59 سنة",
      "chiefComplaint": "أغمي عليه فجأة أثناء المشي بدون مقدمات وأفاق بعد دقيقة"
    },
    "vitals": {
      "bp": "115/72",
      "hr": "52 bpm",
      "rr": "16 /min",
      "temp": "36.9°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ الفحوصات الإلزامية لكل مريض إغماء في الطوارئ: 12-Lead ECG + قياس سكر الدم العشوائي (RBS) + قياس الضغط مستلقياً وواقفاً (Orthostatic BP) + اختبار حمل للسيدات.",
      "2️⃣ متى تحجز مريض الإغماء في المستشفى فوراً (San Francisco Syncope Rule): أي خلل في الـ ECG، تاريخ فشل قلبي، نهجان، هيموجلوبين/هيماتوكريت منخفض (<30%)، ضغط انقباضي <90، أو إغماء أثناء المجهود أو الاستلقاء!",
      "3️⃣ الإغماء الوعائي المبهمي البسيط (Vasovagal) في شاب مع مقدمات تعرق وغثيان وECG سليم تماماً: طمأنة + سوائل كافية وتمارين قبض الساقين."
    ],
    "redFlags": [
      "إغماء يحدث أثناء المجهود (Exertional syncope - فكّر في ضيق الصمام الأورطي Aortic Stenosis أو HOCM) أو بدون أي مقدمات (Sudden arrhythmia)!",
      "صرف مسن أغمي عليه فجأة دون عمل ECG (قد يكون Complete Heart Block متقطع أو Long QT أو Brugada)!"
    ],
    "clinicalPearls": "الفرق بين الإغماء والتشنجات: مريض الإغماء يفيق سريعاً في أقل من دقيقة بوعي كامل، بينما مريض الصرع يدخل في توهان وخمول ما بعد النوبة (Post-ictal confusion) وعض جانب اللسان!",
    "steps": [
      {
        "stageTitleEn": "1. Bedside Syncope Workup & Red Flags",
        "patientSay": "كنت ماشي في الشارع يا دكتور وفجأة من غير أي دوخة ولا عرق لقيت نفسي واقع على الأرض وفقت بعد ثواني صاحي ومركز، ووالدي اتوفى فجأة بقلبه وهو صغير.",
        "systemAsk": "إغماء بدون مقدمات أثناء المشي + تاريخ عائلي للموت المفاجئ. ما أول فحوصات طارئة وقرارك؟",
        "clinicalNote": "Sudden syncope on exertion without prodrome + family history of sudden cardiac death = High-Risk Cardiac Syncope!",
        "rxTip": "💊 اعمل فوراً: 12-Lead ECG (ابحث عن Heart block, Brugada, Long QT, HOCM, Ishcemia) + RBS + CBC & Electrolytes + حجز على مونيتور وعمل Echo و Holter!",
        "options": [
          {
            "text": "عمل 12-Lead ECG وسكر عشوائي فوراً، وتصنيفها High-Risk Cardiac Syncope تستلزم حجز المريض تحت الملاحظة بالمونيتور وعمل إيكو على القلب",
            "correct": true,
            "feedback": "✅ قرار صائب ينقذ حياته من توقف قلب مفاجئ!"
          },
          {
            "text": "إعطاؤه عصير وصرفه للمنزل فوراً باعتباره مجرد إرهاق",
            "correct": false,
            "feedback": "❌ خطأ قاتل! غياب المقدمات وحدوث الإغماء مع المشي وتاريخ العائلة كلها علامات خطر قلبي قصوى."
          },
          {
            "text": "البدء الفوري بدواء صرع (Epanutin) مدى الحياة دون عمل رسم قلب",
            "correct": false,
            "feedback": "❌ المريض أفاق فوراً بوعي كامل بدون Post-ictal state؛ السبب قلبي وعائي حتى يثبت العكس."
          }
        ]
      }
    ],
    "stationNumber": 17,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-cardio-syncope_chk_1",
            "textEn": "1. Bedside Syncope Workup & Red Flags",
            "textAr": "عمل 12-Lead ECG وسكر عشوائي فوراً، وتصنيفها High-Risk Cardiac Syncope تستلزم حجز المريض تحت الملاحظة بالمونيتور وعمل إيكو على القلب",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-resp-copd",
    "specialty": "resp",
    "complaintTag": "chest",
    "keywords": "سدة رئوية مزمنة مدخن نهجان بلغم صديدي اكسجين محسوب فنتوري بايباب copd exacerbation venturi bipap",
    "difficultyAr": "طوارئ الصدرية",
    "titleAr": "تفاقم السدة الرئوية المزمنة (Acute COPD Exacerbation)",
    "titleEn": "COPD Exacerbation - Controlled O2 (88-92%) & BiPAP",
    "patientProfile": {
      "name": "عم عبد التواب",
      "age": "66 سنة (مدخن شَرِه منذ 40 سنة)",
      "chiefComplaint": "زيادة النهجان وكمية البلغم وتغير لونه للأصفر المخضر منذ 3 أيام"
    },
    "vitals": {
      "bp": "138/84",
      "hr": "108 bpm",
      "rr": "26 /min",
      "temp": "37.7°C",
      "spo2": "84%"
    },
    "emtiazologyRx": [
      "1️⃣ الأكسجين المحسوب بدقة (تريكة الحياة والموت!): استخدم ماسك Venturi 24-28% لرفع SpO2 إلى 88–92% فقط! (إياك أن ترفع الأكسجين لـ 100% فتدخل المريض في غيبوبة ثاني أكسيد الكربون CO2 Narcosis!).",
      "2️⃣ جلسات الاستنشاق (يفضل تشغيلها على الهواء المضغوط Air-driven وليس الأكسجين الصرف!): Farcolin 1ml + Atrovent 500mcg + 2ml ملح كل 20-30 دقيقة ثم كل 4-6 ساعات.",
      "3️⃣ الكورتيزون والمضاد الحيوي: أقراص Solupred / Prednisolone 40 mg يومياً لمدة 5 أيام فقط (أو Solu-Cortef 100mg IV) + مضاد حيوي (لو زاد النهجان وحجم وصديدية البلغم): Augmentin 1g /12h أو Azithromycin 500mg يومياً أو Levofloxacin.",
      "4️⃣ لو غازات الدم ABG أظهرت حموضة تنفسية (pH < 7.35 مع PaCO2 > 45): جهاز تنفس غير اختراقي BiPAP فوراً!"
    ],
    "redFlags": [
      "فتح الأكسجين على آخره (10-15 لتر/دقيقة) لمريض COPD مزمن يرفع CO2 ويسبب خمولاً وغيبوبة وتوقف تنفس!",
      "تأخير جهاز الـ BiPAP عند ظهور pH بين 7.25 و 7.35 مع ارتفاع PaCO2 في تحليل الـ ABG"
    ],
    "clinicalPearls": "الهدف الذهبي للتشبع في مريض الـ COPD هو 88–92% (وليس 99%!). واسحب دائماً ABG بعد ضبط الأكسجين للاطمئنان على الـ pH والـ PaCO2.",
    "steps": [
      {
        "stageTitleEn": "1. Controlled Oxygen Target (88-92%)",
        "patientSay": "أنا صدري تعبان من السجاير من زمان يا دكتور، بس من 3 أيام الكحة زادت والبلغم بقى أخضر ونفسي مقطوع!",
        "systemAsk": "تشبع الأكسجين 84%. كيف تضبط الأكسجين لمريض الـ COPD ولأي نسبة مستهدفة؟",
        "clinicalNote": "Target SpO2 88–92% using controlled Venturi mask (24% or 28%) to avoid hypercapnic respiratory acidosis.",
        "rxTip": "💊 ركّب Venturi Mask 28% واضبط الهدف SpO2 = 88% إلى 92% فقط، واسحب ABG شرياني لمتابعة PaCO2 والـ pH!",
        "options": [
          {
            "text": "أعطي أكسجين محسوباً عبر Venturi Mask 24-28% للوصول بـ SpO2 إلى هدف 88–92% فقط مع سحب غازات دم شريانية (ABG)",
            "correct": true,
            "feedback": "✅ ممتاز! حميت المريض من غيبوبة احتباس ثاني أكسيد الكربون (CO2 Narcosis)."
          },
          {
            "text": "أفتح ماسك أكسجين 15 لتر/دقيقة حتى يصل التشبع إلى 100%",
            "correct": false,
            "feedback": "❌ خطأ شهير وخطير جداً في مريض الـ COPD يرفع الـ PaCO2 ويخمد التنفس!"
          },
          {
            "text": "أمنع عنه الأكسجين تماماً وأتركه على 84%",
            "correct": false,
            "feedback": "❌ نقص الأكسجين الحاد (<88%) قاتل؛ الحل هو الأكسجين المحسوب لهدف 88-92%."
          }
        ]
      },
      {
        "stageTitleEn": "2. Bronchodilators, Steroids, Antibiotics & BiPAP",
        "patientSay": "الأكسجين ضبط على 90%، لكن غازات الدم أظهرت pH = 7.30 و PaCO2 = 58 mmHg مع بلغم صديدي غزير.",
        "systemAsk": "ما هي خطتك الدوائية والتنفسية الكاملة الآن؟",
        "clinicalNote": "Nebulized SABA+SAMA + Systemic Steroid (Prednisolone 40mg x5d) + Antibiotic (Anthonisen triad) + Immediate BiPAP (NIV) for pH < 7.35!",
        "rxTip": "💊 روشتة تفاقم الـ COPD مع الحموضة التنفسية:\n• جلسات Farcolin + Atrovent + كورتيزون (Solu-Cortef 100mg IV أو Prednisolone 40mg لـ 5 أيام) + مضاد حيوي (Augmentin أو Levofloxacin).\n• توصيل جهاز BiPAP (Non-Invasive Ventilation) فوراً لأن pH < 7.35!",
        "options": [
          {
            "text": "جلسات Farcolin + Atrovent، كورتيزون جهازي، مضاد حيوي للبلغم الصديدي، وتوصيل جهاز BiPAP فوراً لتصحيح الحموضة التنفسية (pH 7.30)",
            "correct": true,
            "feedback": "✅ تدبير رعاية صدرية متكامل يقلل الوفيات والحاجة للتنبيب الحنجري!"
          },
          {
            "text": "إعطاء منوم ليسترخي المريض وينام",
            "correct": false,
            "feedback": "❌ المنومات قاتلة تماماً في فشل التنفس الاحتباسي (Type 2 Respiratory Failure)."
          },
          {
            "text": "الاكتفاء بدواء طارد للبلغم فقط وصرفه للمنزل",
            "correct": false,
            "feedback": "❌ وجود pH 7.30 يعني فشل تنفسي حاد يستلزم دخول رعاية وتوصيل BiPAP."
          }
        ]
      }
    ],
    "stationNumber": 18,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-resp-copd_chk_1",
            "textEn": "1. Controlled Oxygen Target (88-92%)",
            "textAr": "أعطي أكسجين محسوباً عبر Venturi Mask 24-28% للوصول بـ SpO2 إلى هدف 88–92% فقط مع سحب غازات دم شريانية (ABG)",
            "weight": 2,
            "critical": true
          },
          {
            "id": "case-resp-copd_chk_2",
            "textEn": "2. Bronchodilators, Steroids, Antibiotics & BiPAP",
            "textAr": "جلسات Farcolin + Atrovent، كورتيزون جهازي، مضاد حيوي للبلغم الصديدي، وتوصيل جهاز BiPAP فوراً لتصحيح الحموضة التنفسية (pH 7.30)",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-resp-pneumothorax",
    "specialty": "resp",
    "complaintTag": "trauma",
    "keywords": "استرواح الصدر الضاغط انبوبة صدرية هواء حول الرئة انحراف القصبة الهوائية tension pneumothorax needle decompression",
    "difficultyAr": "طوارئ الحوادث والصدر",
    "titleAr": "استرواح الصدر الضاغط (Tension Pneumothorax)",
    "titleEn": "Tension Pneumothorax - Immediate Needle Decompression",
    "patientProfile": {
      "name": "كريم مجدي",
      "age": "23 سنة",
      "chiefComplaint": "اختناق حاد وهبوط ضغط بعد خبطة في الصدر بحادث موتوسيكل"
    },
    "vitals": {
      "bp": "75/45",
      "hr": "136 bpm",
      "rr": "34 /min",
      "temp": "36.8°C",
      "spo2": "82%"
    },
    "emtiazologyRx": [
      "1️⃣ تشخيص سريري فوري بالثانية (ممنوع انتظار أشعة الصدر!): غياب صوت التنفس في جهة + رنين طبلي بالقرع (Hyperresonance) + احتقان أوردة الرقبة + انحراف القصبة الهوائية للجهة السليمة + صدمة هبوط ضغط.",
      "2️⃣ الإجراء الفوري المنقذ للحياة (Needle Decompression): غرس كانيولا واسعة عريضة (مقاس 14G أو 16G برتقالي/رمادي) في المسافة الضلعية الخامسة على خط الإبط الأمامي/الأوسط (5th ICS mid/anterior axillary line وفق ATLS الحديث - أو المسافة الثانية منتصف الترقوة 2nd ICS MCL) فوق الحافة العلوية للضلع لسماع خروج الهواء (Hiss of air)!",
      "3️⃣ الإجراء النهائي مباشرة بعدها: تركيب أنبوبة صدرية (Chest Tube 28-32 Fr) متصلة بـ Underwater seal في مثلث الأمان (Triangle of Safety)."
    ],
    "redFlags": [
      "الجملة الأشهر في امتحانات الـ OSCE والـ ATLS: (إرسال مريض Tension Pneumothorax لقسم الأشعة لعمل CXR قبل تفريغ الهواء بالإبرة يساوي وفاة المريض في الممر!)"
    ],
    "clinicalPearls": "دائماً أدخل الكانيولا أو الأنبوبة الصدرية فوق الحافة العلوية للضلع السفلي (Above the upper border of the lower rib) لتجنب إصابة الحزمة العصبية الوعائية التي تسير تحت الضلع!",
    "steps": [
      {
        "stageTitleEn": "1. Clinical Diagnosis Without Waiting for X-Ray",
        "patientSay": "المصاب يختنق بشدة وعروقه نافرة في رقبته وضغطه 75/45!",
        "systemAsk": "بالفحص: لا تسمع أي هواء في الرئة اليمنى مع رنين عالٍ بالقرع وانحراف القصبة الهوائية لليسار. ما هو قرارك في هذه الثانية؟",
        "clinicalNote": "Tension Pneumothorax is a CLINICAL diagnosis! Perform immediate Needle Decompression BEFORE Chest X-Ray!",
        "rxTip": "💊 أكسجين 100% + كانيولا عريضة (14G برتقالي) تُغرس عمودياً في 5th ICS خط الإبط الأمامي (أو 2nd ICS خط منتصف الترقوة) بالجهة المصابة (اليمنى) فوراً، ثم جهّز Chest Tube!",
        "options": [
          {
            "text": "تشخيص استرواح صدري ضاغط سريرياً، وتفريغ الهواء فوراً بكانيولا عريضة (Needle Decompression) دون انتظار الأشعة ثم تركيب أنبوبة صدرية (Chest Tube)",
            "correct": true,
            "feedback": "✅ أنقذت حياته في 10 ثوانٍ! تفريغ الهواء يحول الاسترواح الضاغط القاتل لاسترواح بسيط ويعيد ضغط الدم فوراً."
          },
          {
            "text": "إرساله لقسم الأشعة أولاً لعمل أشعة عادية للتأكد قبل لمس صدره",
            "correct": false,
            "feedback": "❌ خطأ قاتل! سيتوقف قلبه بسبب انسداد العائد الوريدي قبل وصوله لغرفة الأشعة."
          },
          {
            "text": "الاكتفاء بإعطائه مسكناً ومحلول ملح",
            "correct": false,
            "feedback": "❌ الصدمة هنا انسدادية (Obstructive Shock) لن تنفك إلا بإخراج الهواء المحبوس."
          }
        ]
      }
    ],
    "stationNumber": 19,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-resp-pneumothorax_chk_1",
            "textEn": "1. Clinical Diagnosis Without Waiting for X-Ray",
            "textAr": "تشخيص استرواح صدري ضاغط سريرياً، وتفريغ الهواء فوراً بكانيولا عريضة (Needle Decompression) دون انتظار الأشعة ثم تركيب أنبوبة صدرية (Chest Tube)",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-resp-pneumonia",
    "specialty": "resp",
    "complaintTag": "fever",
    "keywords": "التهاب رئوي حاد سخونة كحة بلغم نهجان مضاد حيوي كيرب pneumonia curb-65 ceftriaxone azithromycin",
    "difficultyAr": "باطنة وصدرية",
    "titleAr": "الالتهاب الرئوي المكتسب ومقياس (CAP & CURB-65)",
    "titleEn": "Community-Acquired Pneumonia - CURB-65 & Antibiotics",
    "patientProfile": {
      "name": "الحاج نبيل",
      "age": "68 سنة",
      "chiefComplaint": "حمى شديدة ورعشة وكحة ببلغم صدئي ونهجان وتوهان خفيف"
    },
    "vitals": {
      "bp": "88/58",
      "hr": "112 bpm",
      "rr": "32 /min",
      "temp": "39.2°C",
      "spo2": "91%"
    },
    "emtiazologyRx": [
      "1️⃣ احسب CURB-65 لتقرر (بيت ولا مستشفى ولا رعاية؟): Confusion (توهان=1)، Urea >7 mmol / BUN >19 (=1)، RR >=30 (=1)، BP <90/60 (=1)، Age >=65 (=1). مجموع 0-1: علاج بالمنزل؛ مجموع 2: حجز بالقسم الداخلي؛ مجموع 3–5: حجز بالرعاية المركزة!",
      "2️⃣ روشتة الحجز بالمستشفى/الرعاية: Ceftriaxone 1–2 g IV يومياً (أو Ampicillin-Sulbactam / Unictam 1.5g IV /6h) + Azithromycin 500 mg IV/PO يومياً (أو بديل مفرد: Levofloxacin / Tavanic 750 mg IV يومياً) + أكسجين ومحاليل وخافض حرارة Perfalgan.",
      "3️⃣ لو مريض شاب سليم CURB-65 = 0 بالعيادة: Augmentin 1g كل 12 ساعة + Azithromycin 500mg يومياً (أو Doxycycline 100mg مرتين) لـ 5-7 أيام."
    ],
    "redFlags": [
      "صرف مسن لديه توهان حديث (Confusion) أو تنفس >= 30 أو هبوط ضغط للمنزل بدلاً من حجزه بالرعاية المركزة!"
    ],
    "clinicalPearls": "التوهان المفاجئ في كبار السن (Delirium / Confusion) غالباً ما يكون أول علامة لالتهاب رئوي أو التهاب مجرى البول ومؤشر خطورة عالٍ في CURB-65!",
    "steps": [
      {
        "stageTitleEn": "1. CURB-65 Calculation & Disposition",
        "patientSay": "الابن: والدي سخن جداً وبيكح بلغم غامق ومن الصبح تايه ومش مركز هو فين!",
        "systemAsk": "العمر 68، التنفس 32، الضغط 88/58، ولديه توهان ذهني، وأشعة الصدر أظهرت عتامة بالفص الأيمن السفلي. كم نقاط CURB-65 وأين يعالج؟",
        "clinicalNote": "Confusion (1) + RR >=30 (1) + BP <90/60 (1) + Age >=65 (1) = At least 4/5 -> Severe CAP requiring ICU admission!",
        "rxTip": "💊 المريض حقق 4 نقاط حتى قبل ظهور اليوريا! يُحجز فوراً بالرعاية المركزة مع أكسجين ومحاليل ومضاد حيوي وريدي مزدوج خلال الساعة الأولى.",
        "options": [
          {
            "text": "مقياس CURB-65 لا يقل عن 4 نقاط (التهاب رئوي شديد)؛ يُحجز بالرعاية المركزة فوراً مع أكسجين، إرواء وريدي، وسحب مزارع دم والبدء بـ Ceftriaxone + Azithromycin وريدياً",
            "correct": true,
            "feedback": "✅ ممتاز! طبقت CURB-65 وبروتوكول المضادات التجريبية بدقة."
          },
          {
            "text": "كتابة كبسولات أموكسيسيلين ومذيب بلغم للمنزل والمتابعة بعد أسبوع",
            "correct": false,
            "feedback": "❌ خطأ جسيم! مريض CURB-65 = 4 نسبة الوفاة لديه عالية جداً إن لم يُعالج بالرعاية."
          },
          {
            "text": "تأجيل المضاد الحيوي 3 أيام حتى تظهر نتيجة مزرعة الدم",
            "correct": false,
            "feedback": "❌ نسحب المزرعة أولاً ثم نعطي المضاد الحيوي التجريبي فوراً في أول ساعة دون انتظار النتيجة!"
          }
        ]
      }
    ],
    "stationNumber": 20,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-resp-pneumonia_chk_1",
            "textEn": "1. CURB-65 Calculation & Disposition",
            "textAr": "مقياس CURB-65 لا يقل عن 4 نقاط (التهاب رئوي شديد)؛ يُحجز بالرعاية المركزة فوراً مع أكسجين، إرواء وريدي، وسحب مزارع دم والبدء بـ Ceftriaxone + Azithromycin وريدياً",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-resp-hemoptysis",
    "specialty": "resp",
    "complaintTag": "bleeding",
    "keywords": "كحة مدممة نفث دموي نزيف الصدر كابرون درن تبركلوزس hemoptysis kapron tranexamic",
    "difficultyAr": "طوارئ الصدرية",
    "titleAr": "النفث الدموي الحاد - كحة الدم (Acute Hemoptysis)",
    "titleEn": "Acute / Massive Hemoptysis Stabilization",
    "patientProfile": {
      "name": "فوزي جلال",
      "age": "50 سنة",
      "chiefComplaint": "كحة مصحوبة بدم أحمر فاتح رغوي بكمية حوالي نصف كوب"
    },
    "vitals": {
      "bp": "110/70",
      "hr": "106 bpm",
      "rr": "24 /min",
      "temp": "37.6°C",
      "spo2": "92%"
    },
    "emtiazologyRx": [
      "1️⃣ وضع المريض الذهبي في النزيف الرئوي الغزير: لو معروف أي رئة تنزف (مثلاً كهف درن أو توسع شعب باليمنى)، ينام المريض على الجنب الذي ينزف لأسفل (Bleeding side DOWN) لحماية الرئة السليمة من الغرق بالدم!",
      "2️⃣ إيقاف النزيف الدوائي: أمبول Kapron (Tranexamic Acid) 500–1000 mg IV ببطء كل 8 ساعات (ويمكن أيضاً عمل جلسة استنشاق بأمبول Kapron 500mg مباشر في النبولايزر — فعالة جداً في الطوارئ!).",
      "3️⃣ تأمين 2 كانيولا وفصيلة دم + إيقاف أي أدوية سيولة/أسبرين + مضاد حيوي لو السبب عدوى وتوسع شعب + استدعاء الصدرية والأشعة التداخلية (CT Chest + Bronchoscopy / Bronchial Artery Embolization)."
    ],
    "redFlags": [
      "المريض في الـ Massive Hemoptysis لا يموت من فقر الدم بل يموت من الاختناق بدمه (Asphyxiation)؛ لذا حماية مجرى الهواء والرئة السليمة هي الأولوية رقم 1!"
    ],
    "clinicalPearls": "فرّق كحة الدم (Hemoptysis: دم أحمر فاتح رغوي قلوي مصحوب بكحة) عن قيء الدم (Hematemesis: دم غامق كالقهوة حامضي مصحوب بقيء وبراز أسود Melena)!",
    "steps": [
      {
        "stageTitleEn": "1. Airway Protection, Positioning & Tranexamic Acid",
        "patientSay": "كحيت دم أحمر صافي فيه رغاوي ملى نص كوباية يا دكتور، وأنا عندي تمدد شعب في الرئة اليمين!",
        "systemAsk": "المريض ينزف من الرئة اليمنى و SpO2 = 92%. ما هو الوضع الصحيح للجسم والعلاج الإسعافي الأولي؟",
        "clinicalNote": "Place patient in lateral decubitus with BLEEDING LUNG DOWN to protect the healthy lung + O2 + IV/Nebulized Tranexamic acid (Kapron).",
        "rxTip": "💊 تريكة الطوارئ:\n• نيّمه على جنبه اليمين (الناحية اللي بتنزف لتحت!) + أكسجين + 2 كانيولا.\n• أعطِ Kapron 1g IV ببطء + جلسة استنشاق Kapron 500mg neb + سحب CBC, Coagulation, Crossmatch واستدعاء الصدرية!",
        "options": [
          {
            "text": "وضعه على جانبه الأيمن (الرئة النازفة لأسفل لحماية الرئة اليسرى السليمة)، توصيل أكسجين و2 كانيولا، وإعطاء Kapron (Tranexamic acid) وريدي/استنشاق مع حجز دم واستدعاء الصدرية",
            "correct": true,
            "feedback": "✅ إجابة منقذة للحياة! وضع الرئة النازفة لأسفل يمنع الدم من إغراق الرئة السليمة."
          },
          {
            "text": "وضعه على جانبه الأيسر بحيث تكون الرئة النازفة لأعلى",
            "correct": false,
            "feedback": "❌ كارثة! الجاذبية ستسيل الدم من الرئة اليمنى إلى القصبة الهوائية والرئة اليسرى فيختنق فوراً!"
          },
          {
            "text": "إعطاؤه مذيب بلغم وأسبرين وصرفه للمنزل",
            "correct": false,
            "feedback": "❌ الأسبرين يزيد النزيف، والكحة المدممة بهذه الكمية طارئة تستلزم حجزاً."
          }
        ]
      }
    ],
    "stationNumber": 21,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-resp-hemoptysis_chk_1",
            "textEn": "1. Airway Protection, Positioning & Tranexamic Acid",
            "textAr": "وضعه على جانبه الأيمن (الرئة النازفة لأسفل لحماية الرئة اليسرى السليمة)، توصيل أكسجين و2 كانيولا، وإعطاء Kapron (Tranexamic acid) وريدي/استنشاق مع حجز دم واستدعاء الصدرية",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-resp-effusion",
    "specialty": "resp",
    "complaintTag": "chest",
    "keywords": "ارتشاح بلوري مية على الرئة بذل صديد بلوري pleural effusion thoracentesis empyema",
    "difficultyAr": "باطنة وصدرية",
    "titleAr": "الانصباب البلوري والصديد البلوري (Pleural Effusion & Empyema)",
    "titleEn": "Pleural Effusion Workup & Chest Tube Indications",
    "patientProfile": {
      "name": "صابر خليل",
      "age": "57 سنة",
      "chiefComplaint": "نهجان تدريجي وحرارة وكحة بعد التهاب رئوي منذ أسبوع"
    },
    "vitals": {
      "bp": "124/78",
      "hr": "102 bpm",
      "rr": "24 /min",
      "temp": "38.5°C",
      "spo2": "93%"
    },
    "emtiazologyRx": [
      "1️⃣ الفحص السريري لـ (مية على الرئة): مكتومية حجرية بالقرع (Stony Dullness on Percussion) + غياب صوت التنفس والـ TVF في قاعدة الرئة.",
      "2️⃣ البذل التشخيصي الموجه بالسونار (Ultrasound-guided Diagnostic Thoracentesis): اسحب عينة لـ (Protein, LDH لتطبيق معايير Light's Criteria + pH + Glucose + Gram stain/Culture + Cytology).",
      "3️⃣ متى تركب أنبوبة صدرية فوراً (Empyema / Complicated Parapneumonic Effusion)؟ إذا كان السائل صديداً صريحاً، أو بكتيريا إيجابية، أو pH السائل < 7.20، أو جلوكوز السائل < 60 mg/dL مع مضادات حيوية وريدية!"
    ],
    "redFlags": [
      "تفريغ أكثر من 1 إلى 1.5 لتر سائل بلوري دفعة واحدة يسبب ارتشاح رئة تمددي خطير (Re-expansion Pulmonary Edema)!",
      "ترك الصديد البلوري (Empyema / pH < 7.2) على المضاد الحيوي فقط بدون درنقة/أنبوبة صدرية!"
    ],
    "clinicalPearls": "السماعة والقرع يفرقان فوراً في الامتحان: رنين طبلي عالٍ (Hyperresonant) = هواء (Pneumothorax)، مكتومية حجرية (Stony dullness) = سائل (Pleural Effusion)!",
    "steps": [
      {
        "stageTitleEn": "1. Stony Dullness & Diagnostic Thoracentesis",
        "patientSay": "من ساعة دور الالتهاب الرئوي الأسبوع اللي فات وأنا نفسي بيضيق والسخونة رجعت تاني وتقل في جنبي اليمين.",
        "systemAsk": "الفحص أظهر Stony dullness وغياب أصوات التنفس بقاعدة الرئة اليمنى، والأشعة أظهرت طمس الزاوية الضلعية الحجابية (Obliterated costophrenic angle). ما الخطوة التشخيصية والعلاجية لو ظهر pH السائل = 7.05؟",
        "clinicalNote": "Parapneumonic effusion with pleural fluid pH < 7.20 or frank pus = Complicated effusion/Empyema -> Needs Chest Tube drainage + IV Antibiotics!",
        "rxTip": "💊 تريكة البذل البلوري: لا تسحب أكثر من 1.5 لتر في المرة الواحدة! ولو طلع صديد أو pH < 7.2 ركّب Chest Tube مع مضاد وريدي يغطي اللاهوائيات (مثل Unictam أو Ceftriaxone + Clindamycin/Flagyl).",
        "options": [
          {
            "text": "سحب عينة بلورية بالسونار (Diagnostic Tap)، وبما أن pH السائل أقل من 7.20 (7.05) يجب تركيب أنبوبة صدرية لتفريغ الصديد مع مضاد حيوي وريدي واسع الطيف",
            "correct": true,
            "feedback": "✅ ممتاز! pH < 7.2 في السائل البلوري هو الرقم الذهبي لتركيب الـ Chest Tube."
          },
          {
            "text": "بذل 4 لترات كاملة دفعة واحدة وصرف المريض بمضاد حيوي أقراص",
            "correct": false,
            "feedback": "❌ سحب أكثر من 1.5 لتر دفعة واحدة يسبب Re-expansion pulmonary edema، والـ Empyema تتطلب أنبوبة وحجزاً."
          },
          {
            "text": "إعطاء لازيكس فقط باعتبار أي ماء على الرئة فشل قلبي",
            "correct": false,
            "feedback": "❌ هذا انصباب التهابي نضحي (Exudate) أحادي الجانب مع حمى وليس ارتشاحاً قلبياً ثنائياً."
          }
        ]
      }
    ],
    "stationNumber": 22,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-resp-effusion_chk_1",
            "textEn": "1. Stony Dullness & Diagnostic Thoracentesis",
            "textAr": "سحب عينة بلورية بالسونار (Diagnostic Tap)، وبما أن pH السائل أقل من 7.20 (7.05) يجب تركيب أنبوبة صدرية لتفريغ الصديد مع مضاد حيوي وريدي واسع الطيف",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-resp-choking",
    "specialty": "resp",
    "complaintTag": "trauma",
    "keywords": "شرقة اختناق جسم غريب بلع اكل مناورة هيمليك choking heimlich airway obstruction",
    "difficultyAr": "إسعافات حرجة",
    "titleAr": "الاختناق الكامل بجسم غريب (Choking & Heimlich)",
    "titleEn": "Severe Foreign Body Airway Obstruction",
    "patientProfile": {
      "name": "أستاذ وائل",
      "age": "41 سنة",
      "chiefComplaint": "يمسك رقبته بيديه أثناء الأكل ولا يستطيع الكلام أو السعال أو التنفس"
    },
    "vitals": {
      "bp": "140/90",
      "hr": "130 bpm",
      "rr": "0 (Silent)",
      "temp": "37.0°C",
      "spo2": "84%"
    },
    "emtiazologyRx": [
      "1️⃣ لو يكح بقوة وصوت مسموع (انسداد جزئي): شجّعه على الاستمرار في الكحة فقط ولا تضرب ظهره!",
      "2️⃣ لو لا يستطيع الكلام ولا الكحة وهو واعٍ (انسداد كامل): قف خلفه وطبق ضغطات البطن لأعلى والداخل (Heimlich Maneuver / Abdominal Thrusts) فوق السرة وتحت عظمة القص حتى يخرج الجسم الغريب! (في الحامل أو السمين جداً: ضغطات على منتصف الصدر Chest Thrusts).",
      "3️⃣ لو فقد الوعي على الأرض: أنزله برفق، اطلب كود أزرق وتجهيز منظار حنجري وملقط Magill forceps، وابدأ CPR (30 ضغطة صدرية، وقبل النفسين افتح الفم وانظر: لو رأيت الجسم الغريب أزله، وإياك والمسح الأعمى بالأصبع Blind finger sweep!)."
    ],
    "redFlags": [
      "إدخال إصبعك بشكل أعمى في حلق المختنق (Blind Finger Sweep) يدفع الجسم الغريب أعمق في الحنجرة ويغلقها تماماً!"
    ],
    "clinicalPearls": "علامة الاختناق العالمية: المريض يمسك حلقه بيديه ولا يخرج أي صوت. لا تضيع ثانية في البحث عن أدوية؛ يدك بمناورة Heimlich هي الدواء!",
    "steps": [
      {
        "stageTitleEn": "1. Immediate Heimlich vs CPR if Unresponsive",
        "patientSay": "أثناء العشاء قام رجل فجأة ممسكاً برقبته ووجهه يزرق ولا يخرج منه أي صوت أو سعال ولكنه ما زال واقفاً واعياً!",
        "systemAsk": "ما هو تصرفك الفوري في هذه اللحظة؟",
        "clinicalNote": "Conscious adult with complete airway obstruction -> Immediate Abdominal Thrusts (Heimlich maneuver).",
        "rxTip": "💊 لو حامل في الشهور الأخيرة أو مريض سمنة مفرطة استبدل ضغطات البطن بضغطات الصدر (Chest thrusts)، ولو أغمي عليه ابدأ CPR فوراً!",
        "options": [
          {
            "text": "الوقوف خلفه فوراً وعمل ضغطات بطنية قوية للداخل ولأعلى فوق السرة (Heimlich Maneuver) حتى يخرج الجسم الغريب أو يفقد الوعي فنبدأ CPR",
            "correct": true,
            "feedback": "✅ إسعاف فوري سليم 100%!"
          },
          {
            "text": "إدخال الإصبع في حلقه بشكل أعمى لمحاولة إخراج اللقمة",
            "correct": false,
            "feedback": "❌ ممنوع تماماً (Blind finger sweep) لأنه يحشر الجسم الغريب داخل الأحبال الصوتية!"
          },
          {
            "text": "إعطاؤه كوب ماء ليشربه ويبلع اللقمة",
            "correct": false,
            "feedback": "❌ اللقمة تسد مجرى الهواء (الحنجرة/القصبة) وليس المريء!"
          }
        ]
      }
    ],
    "stationNumber": 23,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-resp-choking_chk_1",
            "textEn": "1. Immediate Heimlich vs CPR if Unresponsive",
            "textAr": "الوقوف خلفه فوراً وعمل ضغطات بطنية قوية للداخل ولأعلى فوق السرة (Heimlich Maneuver) حتى يخرج الجسم الغريب أو يفقد الوعي فنبدأ CPR",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-resp-anaphylaxis",
    "specialty": "resp",
    "complaintTag": "bleeding",
    "keywords": "صدمة تحسسية حساسية مفرطة حقنة مضاد حيوي ادرينالين عضل تورم الشفايف واللسان anaphylaxis adrenaline epinephrine",
    "difficultyAr": "طوارئ قصوى",
    "titleAr": "الصدمة التحسسية الحادة (Anaphylactic Shock)",
    "titleEn": "Anaphylaxis - IM Adrenaline First Protocol",
    "patientProfile": {
      "name": "منة الله",
      "age": "22 سنة",
      "chiefComplaint": "تورم بالشفاه واللسان وبحة بالصوت وارتكاريا وهبوط ضغط بعد حقنة مضاد حيوي بـ 5 دقائق"
    },
    "vitals": {
      "bp": "78/45",
      "hr": "132 bpm",
      "rr": "28 /min",
      "temp": "37.0°C",
      "spo2": "90%"
    },
    "emtiazologyRx": [
      "1️⃣ الدواء رقم 1 والوحيد المنقذ للحياة في أول ثانية (قبل الأفيل وقبل الكورتيزون!): أمبول Adrenaline 0.5 mg (نصف أمبول من تركيز 1 mg/1ml = 1:1000 بدون تخفيف!) يُحقن في العضلة الأمامية الجانبية للفخذ (IM Anterolateral Thigh)! ويُكرر كل 5 دقائق لو لم يتحسن!",
      "2️⃣ إيقاف المسبب فوراً + رفع الساقين + أكسجين عالي التدفق + 1000 مل محلول ملح 0.9% Normal Saline سريعاً بالوريد لتعويض تسرب السوائل.",
      "3️⃣ الأدوية المساعدة (تُعطى بعد الأدرينالين وليس قبله!): أمبول Avil (Pheniramine) IV ببطء + أمبول Solu-Cortef 200 mg IV لمنع المرحلة المتأخرة (Biphasic reaction) + جلسة Farcolin لو يوجد تزييق بالصدر + ملاحظة 6–12 ساعة!"
    ],
    "redFlags": [
      "الخطأ القاتل الأشهر في الصيدليات والطوارئ: إعطاء Avil + Solu-Cortef أو Dexamethasone فقط دون إعطاء Adrenaline عضل! (الكورتيزون يحتاج 4 ساعات ليعمل بينما المريض يختنق في 4 دقائق!)",
      "حقن أمبول الأدرينالين المركز (1 مجم غير مخفف) في الوريد السريع بدلاً من عضلة الفخذ يسبب رجفاناً بطينياً ونزيفاً مخياً!"
    ],
    "clinicalPearls": "احفظ جرعة وطريقة الأدرينالين في الحساسية المفرطة كاسمك: 0.5 mg IM (نصف سم من أمبول 1mg/1ml) في منتصف الفخذ من الخارج (Vastus lateralis) وليس بالوريد وليس بعضلة الإلية!",
    "steps": [
      {
        "stageTitleEn": "1. First-Second Life-Saving Drug (IM Adrenaline)",
        "patientSay": "أخذت حقنة سيفوتاكس من 5 دقايق وفجأة جسمي كله بطّش أحمر وشفايفي وزوري بيقفلوا ودايخة جداً!",
        "systemAsk": "الضغط 78/45 ويوجد صوت حشرجة بالحنجرة (Stridor). ما هو أول دواء تحقنه وكيف وبأي جرعة؟",
        "clinicalNote": "IM Epinephrine (Adrenaline) 0.5 mg (0.5 mL of 1:1000) into the mid-anterolateral thigh IMMEDIATELY!",
        "rxTip": "💊 امتيازولوجي طوارئ: اسحب نص أمبول أدرينالين (0.5 mg غير مخفف) واحقنه فوراً في عضلة الفخذ من الخارج (IM) مع رفع رجليها وأكسجين ومحلول ملح 1 لتر سريع، وبعدها أعطِ Avil + Solu-Cortef 200mg IV!",
        "options": [
          {
            "text": "حقن Adrenaline 0.5 mg (نصف أمبول 1:1000) في عضلة الفخذ الأمامية الجانبية (IM) فوراً، مع رفع الساقين وأكسجين ومحلول ملح سريع ثم Avil و Solu-Cortef",
            "correct": true,
            "feedback": "✅ أنقذت حياتها! الأدرينالين العضلي في الفخذ هو الدواء الوحيد الذي يفتح الحنجرة ويرفع الضغط في ثوانٍ."
          },
          {
            "text": "إعطاء أمبول أفيل وأمبول ديكساميثازون بالوريد فقط والانتظار",
            "correct": false,
            "feedback": "❌ خطأ قاتل شائع! الأفيل والكورتيزون لا يعالجان هبوط الضغط ولا وذمة الحنجرة الفورية بدون الأدرينالين."
          },
          {
            "text": "حقن أمبول أدرينالين كامل غير مخفف دفعة سريعة في الوريد مباشرة",
            "correct": false,
            "feedback": "❌ خطر مميت يسبب VF! الأدرينالين في الصدمة التحسسية يُعطى IM في عضلة الفخذ (0.5 مجم)."
          }
        ]
      }
    ],
    "stationNumber": 24,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-resp-anaphylaxis_chk_1",
            "textEn": "1. First-Second Life-Saving Drug (IM Adrenaline)",
            "textAr": "حقن Adrenaline 0.5 mg (نصف أمبول 1:1000) في عضلة الفخذ الأمامية الجانبية (IM) فوراً، مع رفع الساقين وأكسجين ومحلول ملح سريع ثم Avil و Solu-Cortef",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-internal-hypoglycemia",
    "specialty": "internal",
    "complaintTag": "neuro",
    "keywords": "نقص السكر هبوط سكر غيبوبة سكر جلوكوز 25 جلوكاجون انسولين اماريل hypoglycemia dextrose",
    "difficultyAr": "طوارئ الباطنة",
    "titleAr": "غيبوبة نقص السكر الحادة (Severe Hypoglycemia)",
    "titleEn": "Acute Hypoglycemia - IV Dextrose & Sulfonylurea Trap",
    "patientProfile": {
      "name": "الحاجة زينب",
      "age": "67 سنة (تتناول أقراص Amaryl)",
      "chiefComplaint": "عرق بارد غزير ورعشة ثم تشوش بالوعي وثقل لسان، والسكر 38 mg/dL"
    },
    "vitals": {
      "bp": "135/82",
      "hr": "114 bpm",
      "rr": "18 /min",
      "temp": "36.5°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ لو المريض فايق وقادر يبلع بأمان: قاعدة 15-15 (نصف كوب عصير محلى أو 3 ملاعق سكر في ماء، وأعد القياس بعد 15 دقيقة).",
      "2️⃣ لو المريض دايخ/غائب عن الوعي (ممنوع تعطيه أي شيء بالفم!): علّق فوراً 100 مل محلول جلوكوز 25% وريدي (أو 150–200 مل جلوكوز 10% D10W، وهو ألطف على الأوردة من الـ 50%)! لو تعذر تركيب كانيولا: أمبول Glucagon 1 mg عضل!",
      "3️⃣ الفخ القاتل بعد الإفاقة: لو الهبوط سببه أقراص السلفونيل يوريا (مثل Amaryl / Diamicron / Daonil) أو إنسولين طويل المفعول أو كبار السن بضعف كلى -> ممنوع تروح البيت بعد ما تفوق! تحجز 24 ساعة على تنقيط جلوكوز 10% ومراقبة السكر لأن الهبوط سيعود حتماً!"
    ],
    "redFlags": [
      "وضع عصير أو ماء بسكر في فم مريض غائب عن الوعي يسبب اختناقاً والتهاباً رئوياً استنشاقياً!",
      "صرف مريض مسن أخذ Amaryl للمنزل بمجرد إفاقته بعد زجاجة الجلوكوز؛ سيعود في غيبوبة أعمق وهو نائم في بيته!"
    ],
    "clinicalPearls": "نقص السكر يقلد أي مرض عصبي في الدنيا (شلل نصفي، تشنجات، هياج، غيبوبة)! وفي مرضى الكحوليات أو سوء التغذية الشديد أعطِ أمبول فيتامين B1 (Thiamine 100mg IV) مع الجلوكوز لمنع اعتلال Wernicke!",
    "steps": [
      {
        "stageTitleEn": "1. Immediate IV Dextrose & Admission Rule",
        "patientSay": "الابنة: ماما بتاخد أقراص أماريل للسكر الصبح ومافطرتش، ودلوقتي عرقانة تلج ومش بترُد علينا، وجهاز السكر قاري 38!",
        "systemAsk": "ما هو التدخل الفوري وقرارك بعد أن تفيق المريضة؟",
        "clinicalNote": "IV Dextrose (e.g. 100ml D25% or 150-200ml D10%) -> Once awake give complex carb meal + ADMIT for 24h observation due to Sulfonylurea (Amaryl)!",
        "rxTip": "💊 إعطاء 100 مل الجلوكوز 25% وريدياً يفيق المريض في دقيقتين كالسحر! وبعدها أكّله ساندويتش نشويات معقدة وعلّق جلوكوز 10% بطيء واحجزه 24 ساعة لأن الـ Amaryl مفعوله ممتد في الدم!",
        "options": [
          {
            "text": "إعطاء جلوكوز وريدي فوراً (100 مل D25% أو 200 مل D10%)، وبعد إفاقتها نعطيها وجبة نشويات ونحجزها للملاحظة 24 ساعة لأن السبب أقراص Amaryl ممتدة المفعول",
            "correct": true,
            "feedback": "✅ معلم! حجز مرضى هبوط السكر الناتج عن Sulfonylureas (Amaryl/Diamicron) يمنع عودة الغيبوبة بالمنزل."
          },
          {
            "text": "صب عصير محلى في فمها وهي غائبة عن الوعي",
            "correct": false,
            "feedback": "❌ خطر اختناق فوري (Aspiration)؛ الغائب عن الوعي لا يُعطى إلا جلوكوز وريدي أو جلوكاجون عضل."
          },
          {
            "text": "إعطاؤها جلوكوز وريدي وصرفها للمنزل بعد 5 دقائق من إفاقتها",
            "correct": false,
            "feedback": "❌ فخ شهير جداً: الجلوكوز الوريدي يُستهلك خلال نصف ساعة بينما قرص الأماريل يظل يفرز الإنسولين لـ 24 ساعة!"
          }
        ]
      }
    ],
    "stationNumber": 25,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-internal-hypoglycemia_chk_1",
            "textEn": "1. Immediate IV Dextrose & Admission Rule",
            "textAr": "إعطاء جلوكوز وريدي فوراً (100 مل D25% أو 200 مل D10%)، وبعد إفاقتها نعطيها وجبة نشويات ونحجزها للملاحظة 24 ساعة لأن السبب أقراص Amaryl ممتدة المفعول",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-internal-hhs",
    "specialty": "internal",
    "complaintTag": "neuro",
    "keywords": "غيبوبة سكر غير كيتونية مسن جفاف شديد سكر فوق 600 hhs hyperosmolar",
    "difficultyAr": "طوارئ الباطنة والرعاية",
    "titleAr": "غيبوبة السكر فرط الأسموزية (HHS - Type 2 DM)",
    "titleEn": "Hyperosmolar Hyperglycemic State Management",
    "patientProfile": {
      "name": "الحاج عبد الله",
      "age": "74 سنة (سكر نوع ثانٍ)",
      "chiefComplaint": "خمول تدريجي وتوهان وجفاف شديد جداً منذ 4 أيام، والسكر 780 mg/dL"
    },
    "vitals": {
      "bp": "88/55",
      "hr": "120 bpm",
      "rr": "20 /min",
      "temp": "37.6°C",
      "spo2": "96%"
    },
    "emtiazologyRx": [
      "1️⃣ الفروق عن الـ DKA: مريض كبير سن نوع ثانٍ + سكر فلكي (> 600 mg/dL) + أسموزية عالية (> 320) + جفاف رهيب (عجز سوائل 8–10 لتر!) + بدون حموضة كيتونية كبيرة (pH > 7.30 و HCO3 > 18 وأسيتون سلبي/ضعيف).",
      "2️⃣ حجر الأساس هو السوائل الوريدية بحرص للقلب: 1 لتر 0.9% Normal Saline في أول ساعة، ثم استكمال تعويض السوائل تدريجياً مع متابعة الصوديوم المصحح والبوتاسيوم!",
      "3️⃣ مضخة Actrapid بمعدل هادئ (0.05–0.1 U/kg/hr بعد بدء السوائل وضبط البوتاسيوم) + جرعة كليكسان وقائية إلزامية (Clexane 40mg SC يومياً) لأن لزوجة الدم العالية تسبب جلطات عالية جداً في الـ HHS!"
    ],
    "redFlags": [
      "نسيان إعطاء مضاد تجلط وقائي (Clexane) لمريض الـ HHS يعرضه لجلطات مخية ورئوية بسبب لزوجة الدم الشديدة!"
    ],
    "clinicalPearls": "احسب الصوديوم المصحح دائماً مع السكر العالي (أضف 1.6 لكل 100 مجم زيادة بالسكر فوق 100) وابحث عن العدوى أو الجلطة التي أدخلت المسن في HHS!",
    "steps": [
      {
        "stageTitleEn": "1. Aggressive Fluid Replacement & Thromboprophylaxis",
        "patientSay": "جدّي عنده 74 سنة ولسانه ناشف زي الخشب وتايه من امبارح، والسكر طلع 780 وغازات الدم pH = 7.36 ومفيش أسيتون في البول.",
        "systemAsk": "ما التشخيص وما أهم عناصر العلاج بالرعاية؟",
        "clinicalNote": "HHS (BG >600, pH >7.3, severe dehydration, hyperosmolarity) -> Priority #1 IV Normal Saline + K+ check + Actrapid infusion + LMWH thromboprophylaxis + Treat infection.",
        "rxTip": "💊 ثلاثي إنقاذ الـ HHS:\n• محاليل ملحية وريدية لتعويض عجز السوائل الهائل + مراجعة البوتاسيوم وتشغيل Actrapid.\n• حقنة Clexane 40mg SC وقائية يومياً (بشرط الكلى تسمح أو Heparin 5000U SC /12h) لمنع الجلطات!",
        "options": [
          {
            "text": "تشخيص HHS؛ البدء فوراً بالإرواء الوريدي بـ 0.9% Normal Saline، فحص وتعويض البوتاسيوم، تشغيل Actrapid وريدي، وإعطاء سيولة وقائية (Clexane/Heparin) مع البحث عن عدوى مرسبة",
            "correct": true,
            "feedback": "✅ ممتاز! انتبهت لعجز السوائل الضخم ولخطر التجلط العالي في الـ HHS."
          },
          {
            "text": "منع السوائل الوريدية والاكتفاء بقرص ميتفورمين بالفم",
            "correct": false,
            "feedback": "❌ المريض يعاني من عجز سوائل يقارب 9 لترات مع صدمة جفاف؛ الميتفورمين ممنوع هنا والسوائل الوريدية حتمية."
          },
          {
            "text": "خفض السكر من 780 إلى 90 في ساعة واحدة بجرعة إنسولين ضخمة",
            "correct": false,
            "feedback": "❌ الانخفاض الخاطف في الأسموزية يسحب الماء داخل خلايا المخ فيسبب وذمة دماغية قاتلة (Cerebral Edema)!"
          }
        ]
      }
    ],
    "stationNumber": 26,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-internal-hhs_chk_1",
            "textEn": "1. Aggressive Fluid Replacement & Thromboprophylaxis",
            "textAr": "تشخيص HHS؛ البدء فوراً بالإرواء الوريدي بـ 0.9% Normal Saline، فحص وتعويض البوتاسيوم، تشغيل Actrapid وريدي، وإعطاء سيولة وقائية (Clexane/Heparin) مع البحث عن عدوى مرسبة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-internal-hyperkalemia",
    "specialty": "internal",
    "complaintTag": "chest",
    "keywords": "ارتفاع البوتاسيوم فشل كلوي غسيل كالسيوم جلوكونات انسولين وجلوكوز hyperkalemia peaked t wave calcium gluconate",
    "difficultyAr": "طوارئ الكلى والقلب",
    "titleAr": "ارتفاع البوتاسيوم الحاد المهدد للقلب (Severe Hyperkalemia)",
    "titleEn": "Hyperkalemic Emergency - Calcium First, Shift, Eliminate",
    "patientProfile": {
      "name": "عم شعبان",
      "age": "60 سنة (مريض غسيل كلوي فاته جلستان)",
      "chiefComplaint": "ضعف شديد بالساقين ودوخة، والبوتاسيوم 7.1 mEq/L"
    },
    "vitals": {
      "bp": "135/80",
      "hr": "54 bpm",
      "rr": "20 /min",
      "temp": "37.0°C",
      "spo2": "96%"
    },
    "emtiazologyRx": [
      "1️⃣ حماية عضلة القلب في أول دقيقة (لو يوجد أي تغير بالـ ECG مثل Tall Peaked T waves أو اتساع QRS — لا يخفض البوتاسيوم لكن يحمي القلب من التوقف!): أمبول Calcium Gluconate 10% (10 مل وريدي ببطء على 5–10 دقائق تحت المونيتور).",
      "2️⃣ إدخال البوتاسيوم للخلايا مؤقتاً (Shift K+ intracellularly): 10 وحدات إنسولين مائي (Actrapid) تُضاف على 100 مل جلوكوز 25% (أو 50 مل D50%) بالوريد على 15-30 دقيقة (وقس السكر بعدها!) + جلسة استنشاق Farcolin بجرعة عالية (10–20 مجم = 2 إلى 4 سم فاركولين!).",
      "3️⃣ طرد البوتاسيوم خارج الجسم نهائياً: غسيل كلوي طارئ (Urgent Hemodialysis - الحل الجذري لمريض الكلى!) أو Lasix IV (لو الكلى تعمل وتدر بولاً) + بودرة ربط البوتاسيوم بالأمعاء (Lokelma أو Kayexalate/Sorbitex)."
    ],
    "redFlags": [
      "البدء بالإنسولين والجلوكوز وتأخير الكالسيوم جلوكونات بينما الـ ECG يُظهر اتساع QRS وموجات T مدببة؛ قد يتوقف القلب (Sine wave -> VF/Asystole) قبل أن يعمل الإنسولين!"
    ],
    "clinicalPearls": "احفظ ثلاثية طوارئ البوتاسيوم بالترتيب: (1) احمِ القلب بـ Calcium Gluconate، (2) شَفّت البوتاسيوم بـ Actrapid + Glucose و Farcolin neb، (3) اطرده بالغسيل الكلوي أو اللازيكس!",
    "steps": [
      {
        "stageTitleEn": "1. Membrane Stabilization First (IV Calcium Gluconate)",
        "patientSay": "أنا بغسل كلى يا دكتور ومغسلتش من يوم الخميس، ورجليا مش شايلاني، ورسم القلب مطلّع Tall Peaked T waves واتساع في QRS!",
        "systemAsk": "البوتاسيوم 7.1 مع تغيرات خطيرة في الـ ECG. ما هي الحقنة رقم 1 التي تُعطى في أول دقيقة قبل أي شيء آخر؟",
        "clinicalNote": "Hyperkalemia with ECG changes -> Give 10% Calcium Gluconate 10 mL IV over 5-10 min FIRST to stabilize cardiac myocytes!",
        "rxTip": "💊 الترتيب الذهبي في الاستقبال:\n1. أمبول Calcium Gluconate 10% وريدي بطيء على 5-10 دقائق لحماية القلب.\n2. بعدها مباشرة: 10 وحدات Actrapid على 100 سم جلوكوز 25% وريدي + جلسة Farcolin 2 سم استنشاق.\n3. استدعاء الكلى لغسيل طارئ فوراً!",
        "options": [
          {
            "text": "إعطاء أمبول Calcium Gluconate 10% (10 مل وريدي ببطء تحت المونيتور) أولاً لحماية عضلة القلب، يتبعه فوراً 10 وحدات Actrapid في جلوكوز 25% وجلسة Farcolin وتحضير غسيل كلوي طارئ",
            "correct": true,
            "feedback": "✅ ترتيب عبقري منقذ للحياة! الكالسيوم يحمي القلب في دقيقتين ريثما يبدأ الإنسولين بتشفير البوتاسيوم."
          },
          {
            "text": "إعطاء بودرة كايكسالات بالفم فقط والانتظار للغد بدون كالسيوم",
            "correct": false,
            "feedback": "❌ بودرة الأمعاء تحتاج ساعات طويلة جداً بينما القلب على وشك التوقف الآن!"
          },
          {
            "text": "تعليق محلول رينجر لاكتات وإعطاء أقراص Aldactone",
            "correct": false,
            "feedback": "❌ الرينجر والألداكتون يرفعان البوتاسيوم أكثر!"
          }
        ]
      }
    ],
    "stationNumber": 27,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-internal-hyperkalemia_chk_1",
            "textEn": "1. Membrane Stabilization First (IV Calcium Gluconate)",
            "textAr": "إعطاء أمبول Calcium Gluconate 10% (10 مل وريدي ببطء تحت المونيتور) أولاً لحماية عضلة القلب، يتبعه فوراً 10 وحدات Actrapid في جلوكوز 25% وجلسة Farcolin وتحضير غسيل كلوي طارئ",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-internal-hyponatremia",
    "specialty": "internal",
    "complaintTag": "neuro",
    "keywords": "نقص الصوديوم الحاد تشنجات محلول ملح ثلاثي 3% hyponatremia hypertonic saline",
    "difficultyAr": "طوارئ الباطنة والرعاية",
    "titleAr": "نقص الصوديوم الحاد المصحوب بتشنجات (Severe Hyponatremia)",
    "titleEn": "Severe Symptomatic Hyponatremia - 3% Saline Rule",
    "patientProfile": {
      "name": "مدام سعاد",
      "age": "65 سنة (بدأت مدر بول Thiazide مؤخراً)",
      "chiefComplaint": "تشوش ذهني حاد وتشنجات عامة، وتحليل الصوديوم Na+ = 112 mEq/L"
    },
    "vitals": {
      "bp": "128/78",
      "hr": "92 bpm",
      "rr": "18 /min",
      "temp": "37.0°C",
      "spo2": "96%"
    },
    "emtiazologyRx": [
      "1️⃣ لو نقص الصوديوم مصحوب بأعراض دماغية خطيرة (تشنجات أو غيبوبة): أعطِ 100–150 مل من محلول الملح مفرط التوتر 3% (3% Hypertonic Saline) بالوريد على مدار 10–20 دقيقة لرفع الصوديوم بمقدار 4–6 mEq/L سريعاً لإيقاف وذمة المخ والتشنجات!",
      "2️⃣ القانون الحديدي لمنع تدمير جذع المخ: إياك أن ترفع الصوديوم أكثر من 8 mEq/L في أول 24 ساعة! (الرفع السريع يسبب تحلل الميالين الجسري القاتل Osmotic Demyelination Syndrome - ODS / Locked-in syndrome)!",
      "3️⃣ لو نقص صوديوم مزمن بدون أعراض عصبية حرجة: لا تعطِ ملح 3%؛ عالج السبب (أوقف الـ Thiazide، قيد الماء في SIADH، أو محلول ملح عادي لو جفاف)."
    ],
    "redFlags": [
      "رفع الصوديوم من 112 إلى 135 في يوم واحد يدخل المريض في شلل رباعي دائم بتحلل جذع المخ (Central Pontine Myelinolysis)!"
    ],
    "clinicalPearls": "قاعدة الـ 4 والـ 8 في نقص الصوديوم الحرج: ارفع 4–6 في أول ساعة لإيقاف التشنج بـ 100 مل 3% Saline، ولا تتجاوز سقف 8 mEq/L طوال الـ 24 ساعة كاملة مع متابعة الصوديوم كل ساعتين بالرعاية!",
    "steps": [
      {
        "stageTitleEn": "1. Hypertonic 3% Saline Bolus & Safe 24h Limit",
        "patientSay": "المريضة دخلت في نوبة تشنجات وتوهان شديد بالاستقبال، والسكر طبيعي، والصوديوم طلع 112 mEq/L!",
        "systemAsk": "كيف توقف وذمة المخ والتشنجات وما الحد الأقصى الآمن لرفع الصوديوم خلال 24 ساعة؟",
        "clinicalNote": "100-150 mL of 3% Hypertonic Saline over 10-20 min to raise Na+ by 4-6 mEq/L; strictly DO NOT exceed 8-10 mEq/L correction in 24 hours!",
        "rxTip": "💊 رعاية مركزة + 100 مل 3% Hypertonic Saline على 15 دقيقة لإيقاف التشنجات + إيقاف دواء الـ Thiazide + قياس Na+ كل ساعتين لضمان عدم تخطي زيادة 8 mEq/L في اليوم!",
        "options": [
          {
            "text": "إعطاء 100-150 مل محلول ملح 3% (Hypertonic Saline) على 15-20 دقيقة لإيقاف التشنجات، مع مراقبة لصيقة بالرعاية ألا تزيد رفعة الصوديوم عن 8 mEq/L خلال 24 ساعة",
            "correct": true,
            "feedback": "✅ دقة علمية ممتازة تحمي المخ من الوذمة ومن تحلل الميالين الأسموزي معاً!"
          },
          {
            "text": "تعليق جلوكوز 5% (D5W) سريعاً بالوريد",
            "correct": false,
            "feedback": "❌ الجلوكوز 5% ماء حر يخفف الصوديوم أكثر ويزيد وذمة المخ والفتق الدماغي!"
          },
          {
            "text": "ضخ 2 لتر محلول ملح 3% لرفع الصوديوم إلى 140 خلال ساعتين",
            "correct": false,
            "feedback": "❌ التصحيح السريع المفرط يدمر جذع المخ (Osmotic Demyelination Syndrome)!"
          }
        ]
      }
    ],
    "stationNumber": 28,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-internal-hyponatremia_chk_1",
            "textEn": "1. Hypertonic 3% Saline Bolus & Safe 24h Limit",
            "textAr": "إعطاء 100-150 مل محلول ملح 3% (Hypertonic Saline) على 15-20 دقيقة لإيقاف التشنجات، مع مراقبة لصيقة بالرعاية ألا تزيد رفعة الصوديوم عن 8 mEq/L خلال 24 ساعة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-internal-thyroid-storm",
    "specialty": "internal",
    "complaintTag": "fever",
    "keywords": "عاصفة الغدة الدرقية تسمم درقي حرارة عالية جدا خفقان انديرال كاربيمازول thyroid storm propranolol",
    "difficultyAr": "طوارئ الغدد والرعاية",
    "titleAr": "عاصفة الغدة الدرقية (Thyroid Storm)",
    "titleEn": "Thyroid Storm - Ordered 4-Drug Sequence",
    "patientProfile": {
      "name": "نهى سامح",
      "age": "32 سنة (مريضة فرط نشاط درقية أوقفت علاجها)",
      "chiefComplaint": "حمى شديدة 40.2°C، هياج وتوهان، وإسهال وخفقان عنيف"
    },
    "vitals": {
      "bp": "150/65",
      "hr": "162 bpm",
      "rr": "28 /min",
      "temp": "40.2°C",
      "spo2": "96%"
    },
    "emtiazologyRx": [
      "1️⃣ حاصرات بيتا (للسيطرة على عاصفة الأدرينالين وتقليل التحول الطرفي لـ T3): Propranolol (Inderal) 60–80 mg كل 4-6 ساعات بالفم/الرايل (أو Esmolol / Propranolol IV بالرعاية بشرط عدم وجود فشل قلبي شديد).",
      "2️⃣ إيقاف تصنيع هرمون جديد (Thionamides): Propylthiouracil (PTU 500-1000mg loading ثم 250mg /4h - يفضل لأنه يوقف تحول T4 لـ T3 أيضاً!) أو Carbimazole 20-30mg كل 6 ساعات.",
      "3️⃣ محلول اليود (Lugol’s Iodine) لإيقاف إفراز الهرمون المخزن: شرط صارم أن يُعطى بعد الـ PTU/Carbimazole بساعة كاملة على الأقل! (لو أعطيته قبله سيُستخدم اليود كوقود لصنع هرمون أكثر!).",
      "4️⃣ كورتيزون وريدي (Solu-Cortef 100 mg IV كل 8 ساعات) + كمادات تبريد و الباراسيتامول (ممنوع الأسبرين لأنه يفك ارتباط T4 ببروتين الدم فيزيد الهرمون الحر!)."
    ],
    "redFlags": [
      "إعطاء الأسبرين لخفض الحرارة في عاصفة الدرقية يرفع نسبة الـ Free T4/T3 فيزيد العاصفة اشتعالاً! استخدم Paracetamol فقط!",
      "إعطاء اليود قبل مضاد الدرقية (PTU/Carbimazole) يغذي الغدة باليود فيفاقم التسمم!"
    ],
    "clinicalPearls": "احفظ الترتيب الزمني المقدس في عاصفة الغدة الدرقية: (Beta-blocker + PTU/Carbimazole + Hydrocortisone + Paracetamol) -> انتظر ساعة كاملة -> ثم أعطِ اليود (Lugol's solution)!",
    "steps": [
      {
        "stageTitleEn": "1. Recognizing Thyroid Storm & Safe Sequence",
        "patientSay": "أختي عندها نشاط غدة وجحوظ بالعين ووقفت العلاج من شهر، ومن امبارح سخنت 40 وقلبها هيطلع من صدرها وبتهذي!",
        "systemAsk": "النبض 162 والحرارة 40.2°C. ما هو البروتوكول الدوائي والترتيب الصحيح في الرعاية المركزة؟",
        "clinicalNote": "Propranolol + PTU (or Methimazole/Carbimazole) + IV Hydrocortisone + Cooling/Paracetamol -> Give Iodine ONLY >=1 hour AFTER PTU! NO Aspirin!",
        "rxTip": "💊 انتبه للفخين القاتلين: (1) خافض الحرارة المسموح هو Perfalgan فقط وممنوع الأسبرين، (2) لا تعطِ Lugol's Iodine إلا بعد مرور ساعة على جرعة الـ PTU/Carbimazole!",
        "options": [
          {
            "text": "حجز بالرعاية وإعطاء Propranolol + PTU (أو Carbimazole) + Solu-Cortef 100mg IV + تبريد وباراسيتامول، ثم إعطاء محلول اليود بعد مضاد الدرقية بساعة على الأقل مع تجنب الأسبرين",
            "correct": true,
            "feedback": "✅ ترتيب دوائي ذهبي ينقذ المريضة من الوفاة القلبية الحرارية!"
          },
          {
            "text": "البدء بمحلول اليود أولاً مع إعطاء أقراص أسبرين بجرعة عالية لخفض الحرارة",
            "correct": false,
            "feedback": "❌ خطأ مزدوج خطير: اليود أولاً يصنع هرموناً إضافياً، والأسبرين يزيح الهرمون من البروتين فيرفع الهرمون الحر!"
          },
          {
            "text": "انتظار نتيجة تحليل TSH غداً قبل البدء بأي دواء",
            "correct": false,
            "feedback": "❌ عاصفة الدرقية تشخيص إكلينيكي طارئ لا يحتمل انتظار المعمل."
          }
        ]
      }
    ],
    "stationNumber": 29,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-internal-thyroid-storm_chk_1",
            "textEn": "1. Recognizing Thyroid Storm & Safe Sequence",
            "textAr": "حجز بالرعاية وإعطاء Propranolol + PTU (أو Carbimazole) + Solu-Cortef 100mg IV + تبريد وباراسيتامول، ثم إعطاء محلول اليود بعد مضاد الدرقية بساعة على الأقل مع تجنب الأسبرين",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-internal-adrenal",
    "specialty": "internal",
    "complaintTag": "bleeding",
    "keywords": "قصور الغدة الكظرية الحاد اديسون وقف الكورتيزون فجأة هبوط ضغط مقاوم سولوكورتيف adrenal crisis addison",
    "difficultyAr": "طوارئ الباطنة",
    "titleAr": "أزمة قصور الكظرية الحاد (Acute Adrenal Crisis)",
    "titleEn": "Addisonian / Adrenal Crisis - Stat IV Hydrocortisone",
    "patientProfile": {
      "name": "مدام إلهام",
      "age": "45 سنة (كانت تأخذ كورتيزون لالتهاب المفاصل وأوقفته فجأة)",
      "chiefComplaint": "قيء مستمر وألم بالبطن وهبوط ضغط شديد لا يستجيب للمحاليل"
    },
    "vitals": {
      "bp": "74/42",
      "hr": "124 bpm",
      "rr": "22 /min",
      "temp": "37.8°C",
      "spo2": "97%"
    },
    "emtiazologyRx": [
      "1️⃣ العلاج المنقذ بالثانية: أمبول Solu-Cortef (Hydrocortisone) 100 mg IV دفعة فورية، ثم 50–100 mg IV كل 6-8 ساعات!",
      "2️⃣ الإنعاش بالسوائل والسكر: 1000 مل محلول ملح 0.9% Normal Saline سريعاً في أول ساعة (مع جلوكوز Dextrose لو يوجد نقص سكر مصاحب!).",
      "3️⃣ لا تعطِ بوتاسيوم نهائياً (لأن مريض قصور الكظرية لديه أصلاً ارتفاع بوتاسيوم ونقص صوديوم ونقص سكر!)."
    ],
    "redFlags": [
      "أشهر سبب لـ Adrenal Crisis في مستشفياتنا ليس مرض أديسون الأولي، بل مريض يأخذ كورتيزون مزمن وأوقفه فجأة أو تعرض لعدوى/جراحة بدون مضاعفة جرعته (Stress dose)!"
    ],
    "clinicalPearls": "أي مريض في صدمة هبوط ضغط غير مفسرة + نقص صوديوم وارتفاع بوتاسيوم ونقص سكر + تاريخ أخذ كورتيزون سابق أو تصبغات جلدية = اسحب عينة كورتيزول سريعة وأعطِ Solu-Cortef 100mg IV فوراً دون انتظار النتيجة!",
    "steps": [
      {
        "stageTitleEn": "1. Immediate IV Hydrocortisone & Saline",
        "patientSay": "أنا كنت ماشية على حبوب كورتيزون للروماتويد بقالي سنة ووقفتها من نفسي من أسبوع، ومن إمبارح برجع ودايخة وضغطي واقع!",
        "systemAsk": "الضغط 74/42، السكر 58 mg/dL، الصوديوم 126 والبوتاسيوم 5.8. ما هو التدخل المنقذ للحياة فوراً؟",
        "clinicalNote": "Acute Adrenal Crisis -> Immediate Solu-Cortef 100mg IV bolus + Rapid 0.9% Saline + Dextrose for hypoglycemia.",
        "rxTip": "💊 احقن Solu-Cortef 100 mg IV stat فوراً + علّق محلول ملح 0.9% مع جلوكوز لتصحيح الضغط ونقص السكر!",
        "options": [
          {
            "text": "إعطاء Solu-Cortef (Hydrocortisone) 100 mg IV فوراً مع إنعاش سريع بمحلول ملح 0.9% وجلوكوز وريدي لتصحيح نقص السكر والضغط",
            "correct": true,
            "feedback": "✅ تشخيص وإنقاذ فوري! الكورتيزون الوريدي ومحلول الملح يرفعان الضغط خلال دقائق."
          },
          {
            "text": "إعطاء محلول رينجر مع إضافة أمبولات بوتاسيوم",
            "correct": false,
            "feedback": "❌ البوتاسيوم مرتفع أصلاً (5.8) بسبب نقص الألدوستيرون؛ إضافة بوتاسيوم ستوقف القلب!"
          },
          {
            "text": "انتظار نتيجة هرمون الكورتيزول و ACTH غداً قبل إعطاء أي علاج",
            "correct": false,
            "feedback": "❌ أزمة الكظرية قاتلة سريعاً إذا تأخر الهيدروكورتيزون الوريدي."
          }
        ]
      }
    ],
    "stationNumber": 30,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-internal-adrenal_chk_1",
            "textEn": "1. Immediate IV Hydrocortisone & Saline",
            "textAr": "إعطاء Solu-Cortef (Hydrocortisone) 100 mg IV فوراً مع إنعاش سريع بمحلول ملح 0.9% وجلوكوز وريدي لتصحيح نقص السكر والضغط",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-internal-aki",
    "specialty": "internal",
    "complaintTag": "neuro",
    "keywords": "فشل كلوي حاد قلة البول ارتفاع الكرياتينين دواعي الغسيل الطارئ aki dialysis aeiou",
    "difficultyAr": "باطنة وكلى",
    "titleAr": "القصور الكلوي الحاد ودواعي الغسيل (AKI & AEIOU)",
    "titleEn": "Acute Kidney Injury Triage & Urgent Dialysis",
    "patientProfile": {
      "name": "الحاج محمود",
      "age": "69 سنة",
      "chiefComplaint": "قلة شديدة في البول منذ يومين بعد إسهال وأخذ مسكنات كثيرة لركبته"
    },
    "vitals": {
      "bp": "96/60",
      "hr": "104 bpm",
      "rr": "20 /min",
      "temp": "37.0°C",
      "spo2": "97%"
    },
    "emtiazologyRx": [
      "1️⃣ قسّم الـ AKI فوراً إلى 3 أسباب وعالجها: قبل كلوي (Prerenal جفاف/هبوط ضغط -> أعطِ محلول ملح بحذر)، بعد كلوي (Postrenal انسداد بروستاتا/حصوات -> افحص المثانة وركّب قسطرة وسونار مسالك!)، أو كلوي داخلي (أوقف كل الأدوية السامة للكلى فوراً!).",
      "2️⃣ أوقف رباعي تدمير الكلى (Nephrotoxic Stop List): المسكنات (NSAIDs فولتارين/كتافلام)، مثبطات ACE/ARBs مؤقتاً، الـ Metformin، والصبغات والأمينوجليكوزيد!",
      "3️⃣ دواعي الغسيل الكلوي الطارئ فوراً (حروف AEIOU): Acidosis شديدة (pH < 7.1 مقاومة)، Electrolytes (بوتاسيوم > 6.5 مقاوم للعلاج)، Intoxication (مثل الميثانول/الليثيوم/الأسبرين)، Overload (ارتشاح رئة لا يستجيب للازيكس)، Uremia (غيبوبة يوريمية أو التهاب تامور يوريمي)!"
    ],
    "redFlags": [
      "إعطاء حقن فولتارين أو كتافلام لمريض كبار سن يعاني من جفاف يضرب الكلى فوراً!",
      "ضخ لترات محاليل لمريض AKI دون فحص الرئة أو التأكد أولاً أنه ليس انسداداً بولياً (Retention)!"
    ],
    "clinicalPearls": "أول فحص سريري لمريض قلة البول (Oliguria/Anuria) هو جس أسفل البطن وعمل سونار للمثانة والكلى لاستبعاد احتباس البول الانسدادي الذي يُحل بقسطرة بولية في دقيقة!",
    "steps": [
      {
        "stageTitleEn": "1. Stop Nephrotoxins, Rule out Obstruction & Check AEIOU",
        "patientSay": "المريض أخد حقن فولتارين كتير مع نزلة معوية، والكرياتينين طلع 4.6 (كان 1.0 الشهر الماضي)، والبوتاسيوم 5.1 والرئة صافية والمثانة فارغة بالسونار.",
        "systemAsk": "المريض جاف وضغطه 96/60 ولا توجد حالياً علامات AEIOU. ما خطتك العلاجية؟",
        "clinicalNote": "Prerenal + NSAID-induced AKI without fluid overload -> Stop NSAIDs/ACEi/Metformin, give cautious IV 0.9% Saline challenge & monitor urine output/K+.",
        "rxTip": "💊 أوقف الفولتارين والميتفورمين وأدوية ACEi فوراً + أعطِ تحدي محاليل محسوب (500 مل Normal Saline) مع متابعة كمية البول بالساعة وإعادة الكرياتينين والبوتاسيوم وغازات الدم!",
        "options": [
          {
            "text": "إيقاف المسكنات (NSAIDs) والأدوية الكلوية فوراً، استبعاد الانسداد بالسونار، تعويض الجفاف بمحلول ملح 0.9% بحذر مع مراقبة كمية البول وعلامات الغسيل الطارئ (AEIOU)",
            "correct": true,
            "feedback": "✅ تدبير منهجي سليم يعيد الكلى لطبيعتها في أغلب الحالات قبل الكلوية!"
          },
          {
            "text": "إعطاء أمبولين لازيكس لمريض يعاني أصلاً من الجفاف وهبوط الضغط لإجبار الكلى على التبول",
            "correct": false,
            "feedback": "❌ خطأ شائع! اللازيكس في مريض الجفاف يزيد نقص تروية الكلى ويفاقم الفشل الكلوي؛ المحاليل أولاً في الجفاف!"
          },
          {
            "text": "عمل أشعة مقطعية بالصبغة الوريدية على الكلى",
            "correct": false,
            "feedback": "❌ الصبغة الوريدية ممنوعة تماماً هنا لأنها ستدمر ما تبقى من وظيفة الكلى."
          }
        ]
      }
    ],
    "stationNumber": 31,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-internal-aki_chk_1",
            "textEn": "1. Stop Nephrotoxins, Rule out Obstruction & Check AEIOU",
            "textAr": "إيقاف المسكنات (NSAIDs) والأدوية الكلوية فوراً، استبعاد الانسداد بالسونار، تعويض الجفاف بمحلول ملح 0.9% بحذر مع مراقبة كمية البول وعلامات الغسيل الطارئ (AEIOU)",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-internal-sepsis",
    "specialty": "internal",
    "complaintTag": "fever",
    "keywords": "تسمم الدم صدمة انتانية سخونة هبوط ضغط ليفوفيد نورأدرينالين مزارع دم septic shock sepsis hour-1 bundle",
    "difficultyAr": "طوارئ ورعاية مركزة",
    "titleAr": "الصدمة الإنتانية وتسمم الدم (Septic Shock - Hour-1 Bundle)",
    "titleEn": "Septic Shock - Surviving Sepsis Hour-1 Bundle",
    "patientProfile": {
      "name": "الحاجة فاطمة",
      "age": "66 سنة",
      "chiefComplaint": "حمى ورعشة وحرقان بول منذ يومين ثم دخلت في خمول وهبوط ضغط حاد"
    },
    "vitals": {
      "bp": "76/44 (MAP 55)",
      "hr": "126 bpm",
      "rr": "28 /min",
      "temp": "39.4°C",
      "spo2": "93%"
    },
    "emtiazologyRx": [
      "1️⃣ حزمة الساعة الأولى لإنقاذ الحياة (Surviving Sepsis Hour-1 Bundle):",
      "• اسحب Serum Lactate + مزرعتين دم (2 Sets Blood Cultures + مزرعة بول) قبل إعطاء المضاد الحيوي بدقائق (بشرط عدم تأخير المضاد!).",
      "• أعطِ مضاد حيوي وريدي واسع الطيف في أول ساعة (مثل Meronem 1g IV /8h أو Tazocin 4.5g IV /6h).",
      "• إنعاش بالسوائل البلورية (Ringer’s Lactate أو Normal Saline) بجرعة 30 مل/كجم لو يوجد هبوط ضغط أو Lactate >= 4.",
      "• لو ظل متوسط الضغط MAP أقل من 65 mmHg: شغّل رافع الضغط رقم 1 عالمياً Levophed (Norepinephrine) بالتنقيط الوريدي لرفع MAP >= 65!"
    ],
    "redFlags": [
      "كل ساعة تأخير في إعطاء المضاد الحيوي الوريدي في الصدمة الإنتانية ترفع نسبة وفاة المريض بـ 7–8%!",
      "استخدام الدوبامين كخط أول لرفع الضغط في Septic Shock بدلاً من النورأدرينالين (Levophed) يرفع اضطرابات القلب والوفيات!"
    ],
    "clinicalPearls": "النورأدرينالين (Levophed) هو رافع الضغط رقم 1 في الـ Septic Shock، ويمكن البدء به مؤقتاً عبر كانيولا طرفية كبيرة قريبة إذا تأخر تركيب قسطرة الوريد المركزي (Central Line) لعدم تأخير رفع الـ MAP >= 65!",
    "steps": [
      {
        "stageTitleEn": "1. Hour-1 Sepsis Bundle Execution",
        "patientSay": "المريضة ساخنة 39.4°C وتائهة وضغطها 76/44 (MAP = 55) نتيجة التهاب كلوي صديدي حاد.",
        "systemAsk": "ما هي خطوات حزمة الساعة الأولى (Hour-1 Bundle) بالترتيب الصحيح؟",
        "clinicalNote": "Measure Lactate -> Obtain Blood/Urine Cultures -> Broad IV Antibiotics within 1h -> 30 mL/kg Crystalloids -> Norepinephrine for MAP >= 65 mmHg.",
        "rxTip": "💊 رتب شغلك في أول ساعة:\n1. اسحب مزارع الدم والبول والـ Lactate.\n2. احقن Meronem 1g IV أو Tazocin 4.5g IV فوراً.\n3. علّق Ringer Lactate 30 ml/kg وشغّل Levophed (Norepinephrine) لضبط MAP >= 65!",
        "options": [
          {
            "text": "سحب Lactate ومزارع الدم والبول فوراً، إعطاء مضاد حيوي وريدي واسع الطيف خلال الساعة الأولى، تعويض السوائل بـ 30 مل/كجم رينجر، وتشغيل Norepinephrine للحفاظ على MAP >= 65",
            "correct": true,
            "feedback": "✅ تطبيق حرفي لبروتوكول Surviving Sepsis العالمي!"
          },
          {
            "text": "إعطاء المضاد الحيوي أولاً ثم سحب المزارع بعده بيوم وتأجيل رافع الضغط",
            "correct": false,
            "feedback": "❌ يجب سحب المزارع قبل أول جرعة مضاد حيوي مباشرة، وتأخير رافع الضغط يدمر الكلى والمخ."
          },
          {
            "text": "إعطاء خافض حرارة فقط وصرفها بمضاد حيوي أقراص",
            "correct": false,
            "feedback": "❌ المريضة في صدمة إنتانية مهددة للحياة (BP 76/44)."
          }
        ]
      }
    ],
    "stationNumber": 32,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-internal-sepsis_chk_1",
            "textEn": "1. Hour-1 Sepsis Bundle Execution",
            "textAr": "سحب Lactate ومزارع الدم والبول فوراً، إعطاء مضاد حيوي وريدي واسع الطيف خلال الساعة الأولى، تعويض السوائل بـ 30 مل/كجم رينجر، وتشغيل Norepinephrine للحفاظ على MAP >= 65",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-internal-gout",
    "specialty": "internal",
    "complaintTag": "pain",
    "keywords": "نقرس حاد تورم اصبع القدم الاكبر كولشيسين زيلوريك فيبوريك gout colchicine allopurinol",
    "difficultyAr": "باطنة ومفاصل",
    "titleAr": "نوبة النقرس الحادة (Acute Gouty Arthritis)",
    "titleEn": "Acute Gout Flare - The Allopurinol Rule",
    "patientProfile": {
      "name": "أستاذ شريف",
      "age": "47 سنة",
      "chiefComplaint": "استيقظ فجأة على ألم رهيب واحمرار وتورم في قاعدة إصبع القدم الأكبر لا يحتمل لمس الملاية"
    },
    "vitals": {
      "bp": "134/84",
      "hr": "88 bpm",
      "rr": "16 /min",
      "temp": "37.4°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ علاج النوبة الحادة (خلال أول 24-36 ساعة): Colchicine بجرعة حديثة آمنة لا تسبب إسهالاً شديداً (قرصان 1 مجم في البداية، ثم قرص واحد 0.5 مجم بعد ساعة واحدة فقط في اليوم الأول، ثم 0.5 مجم مرتين يومياً!) أو مسكن مضاد التهاب قوي مثل Cataflam / Indomethacin / Arcoxia (لو الكلى والمعدة سليمة) أو Solupred 30-40mg لـ 5 أيام لو مريض كلى!",
      "2️⃣ القاعدة الذهبية للزيلوريك/الفيبوريك (Allopurinol / Febuxostat): لو المريض لم يكن يأخذه من قبل -> ممنوع تماماً تبدأه أثناء النوبة الحادة لأنه يحرك حمض اليوريك فيشعل الألم أضعافاً! (ابدأه بعد هدوء النوبة بـ 2 أسبوع). أما لو كان ماشياً عليه أصلاً -> لا توقفه!",
      "3️⃣ لو مفصل كبير ساخن جداً مع حمى رعشية: استبعد دائماً التهاب المفصل الصديدي (Septic Arthritis) بالبذل!"
    ],
    "redFlags": [
      "بدء Zyloric أو Feburic لأول مرة في عز نوبة النقرس الحادة يطيل النوبة ويزيد التهابها بشدة!",
      "الجرعة القديمة للكولشيسين (قرص كل ساعتين حتى يحدث إسهال) ملغاة تماماً ومسممة!"
    ],
    "clinicalPearls": "حمض اليوريك بالدم (Serum Uric Acid) قد يكون طبيعياً أثناء النوبة الحادة في 30% من الحالات بسبب خروجه في البول وتترسبه بالمفصل؛ فلا تستبعد النقرس لمجرد أن الرقم طبيعي وقت الوجع!",
    "steps": [
      {
        "stageTitleEn": "1. Acute Gout Prescription & Urate-Lowering Timing",
        "patientSay": "صحيت الفجر على صباع رجلي الكبير وارم وأحمر زي الطماطم ومش طايق الهوا يلمسه، ودي أول مرة تجيلي!",
        "systemAsk": "لا توجد جروح ولا حمى ووظائف الكلى سليمة. ما الروشتة الصحيحة للنوبة الحادة؟",
        "clinicalNote": "Treat acute flare with low-dose Colchicine or NSAIDs (or Steroids); DO NOT initiate Allopurinol/Febuxostat acutely on first flare!",
        "rxTip": "💊 روشتة نوبة النقرس الحادة:\n• Colchicine 0.5mg (قرصين الآن ثم قرص بعد ساعة في أول يوم، ثم قرص مرتين يومياً) أو NSAID قوي + كمادات ثلج ورفع القدم.\n• لا تبدأ Zyloric / Feburic الآن في عز النوبة!",
        "options": [
          {
            "text": "وصف مضاد التهاب (NSAID) أو Colchicine بالجرعة الحديثة الآمنة مع كمادات باردة، وتأجيل بدء خافضات اليوريك المزمنة (Zyloric/Feburic) لما بعد انتهاء النوبة الحادة",
            "correct": true,
            "feedback": "✅ ممتاز! تجنبت فخ بدء الزيلوريك أثناء النوبة الحادة وتجنبت جرعات الكولشيسين المسممة."
          },
          {
            "text": "البدء الفوري بـ Zyloric 300mg مرتين يومياً بمفرده لعلاج الوجع الحاد",
            "correct": false,
            "feedback": "❌ خطأ شهير جداً! الزيلوريك ليس مسكناً بل سيزيد اشتعال النوبة الحادة إذا بُدئ خلالها."
          },
          {
            "text": "إعطاء قرص كولشيسين كل ساعة لمدة 12 ساعة متواصلة",
            "correct": false,
            "feedback": "❌ جرعة قديمة سامة تسبب قيئاً وإسهالاً دموياً وتسمماً بنخاع العظم."
          }
        ]
      }
    ],
    "stationNumber": 33,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-internal-gout_chk_1",
            "textEn": "1. Acute Gout Prescription & Urate-Lowering Timing",
            "textAr": "وصف مضاد التهاب (NSAID) أو Colchicine بالجرعة الحديثة الآمنة مع كمادات باردة، وتأجيل بدء خافضات اليوريك المزمنة (Zyloric/Feburic) لما بعد انتهاء النوبة الحادة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-gi-hematemesis",
    "specialty": "gi",
    "complaintTag": "bleeding",
    "keywords": "قيء دموي دوالي المريء تليف كبد براز اسود كونترولوك ساندوستاتين منظار hematemesis varices melena",
    "difficultyAr": "طوارئ الجهاز الهضمي والكبد",
    "titleAr": "القيء الدموي الحاد ودوالي المريء (Acute Upper GI Bleeding)",
    "titleEn": "Variceal / Peptic Upper GI Bleeding Resuscitation",
    "patientProfile": {
      "name": "عم حسنين",
      "age": "56 سنة (مريض تليف كبدي مزمن)",
      "chiefComplaint": "تقيأ دماً أحمر غزيراً مرتين مع براز أسود كالقار ودوخة"
    },
    "vitals": {
      "bp": "86/52",
      "hr": "124 bpm",
      "rr": "22 /min",
      "temp": "36.8°C",
      "spo2": "96%"
    },
    "emtiazologyRx": [
      "1️⃣ الإنعاش أولاً (ABC): تركيب 2 كانيولا واسعة (16G رمادي) + سحب CBC, INR, Liver/Kidney functions, وفصيلة وتوافق دم + محلول ملح/رينجر محسوب، ونقل دم كرات حمراء بحذر لهدف هيموجلوبين 7–8 g/dL فقط! (نقل الدم المفرط يرفع ضغط الوريد البابي فيفجر الدوالي مجدداً!).",
      "2️⃣ ثلاثي أدوية نزيف دوالي المريء الفوري قبل المنظار:",
      "• قابض أوعية حشوية: Octreotide (Sandostatin) 50 mcg IV bolus ثم 50 mcg/hr بالتنقيط (أو Terlipressin / Glypressin 2mg IV كل 4 ساعات لو لا يوجد قصور شرايين تاجية).",
      "• مثبط مضخة البروتون: Controloc / Pantoloc 80 mg (2 فيال) IV bolus ثم 8 mg/hr بالتنقيط.",
      "• مضاد حيوي وقائي إلزامي لمريض التليف النازف (يقلل الوفيات والـ SBP!): Ceftriaxone 1 g IV يومياً لمدة 5–7 أيام + تحضير منظار عاجل (Band Ligation) خلال < 12 ساعة!"
    ],
    "redFlags": [
      "نقل دم لمريض دوالي المريء حتى يصل الهيموجلوبين إلى 11 أو 12 يرفع الـ Portal Pressure ويعيد فتح الدوالي بغزارة!",
      "نسيان المضاد الحيوي الوريدي (Ceftriaxone 1g IV) في مريض التليف المصاب بنزيف هضمي!"
    ],
    "clinicalPearls": "أي قيء دموي في مريض كبدي في مصر والوطن العربي يُعامل كـ نزيف دوالي مريء (Variceal Bleeding) من الدقيقة الأولى حتى يدخل المنظار!",
    "steps": [
      {
        "stageTitleEn": "1. Resuscitation & Restrictive Transfusion Target",
        "patientSay": "المريض عنده تليف كبد ورجّع حلة دم أحمر وبرازه أسود وضغطه 86/52 والهيموجلوبين طلع 6.4!",
        "systemAsk": "ما هي خطة الإنعاش والأدوية الثلاثية قبل دخول المنظار العاجل؟",
        "clinicalNote": "2 large-bore IVs, restrictive RBC transfusion (target Hb 7-8 g/dL) + IV Octreotide/Terlipressin + IV PPI (Controloc 80mg) + IV Ceftriaxone 1g + Urgent Endoscopy <12h.",
        "rxTip": "💊 روشتة القيء الدموي لمريض الكبد بالاستقبال:\n• 2 كانيولا عريضة + نقل كرات دم حمراء لهدف Hb = 7–8 فقط!\n• Sandostatin (Octreotide) أو Glypressin + 2 فيال Controloc 80mg IV + فيال Ceftriaxone 1g IV + استدعاء فريق المناظير لربط الدوالي!",
        "options": [
          {
            "text": "تركيب 2 كانيولا عريضة، نقل دم بحذر لهدف Hb 7-8، وإعطاء Octreotide (أو Terlipressin) + Controloc 80mg IV + مضاد حيوي Ceftriaxone 1g IV وتجهيز منظار عاجل",
            "correct": true,
            "feedback": "✅ بروتوكول امتيازولوجي متكامل لإنقاذ مريض نزيف الدوالي!"
          },
          {
            "text": "نقل 6 أكياس دم سريعاً لرفع الهيموجلوبين إلى 13 جم مع عدم إعطاء مضاد حيوي",
            "correct": false,
            "feedback": "❌ رفع الهيموجلوبين فوق 8-9 في مريض الدوالي يرفع ضغط الوريد البابي ويفجر النزيف من جديد!"
          },
          {
            "text": "تركيب أنبوبة رايل بعنف وصرف المريض بقرص كونترولوك",
            "correct": false,
            "feedback": "❌ نزيف الدوالي مع هبوط ضغط طارئة قصوى تحتاج رعاية ومنظاراً خلال ساعات."
          }
        ]
      }
    ],
    "stationNumber": 34,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-gi-hematemesis_chk_1",
            "textEn": "1. Resuscitation & Restrictive Transfusion Target",
            "textAr": "تركيب 2 كانيولا عريضة، نقل دم بحذر لهدف Hb 7-8، وإعطاء Octreotide (أو Terlipressin) + Controloc 80mg IV + مضاد حيوي Ceftriaxone 1g IV وتجهيز منظار عاجل",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-gi-he",
    "specialty": "gi",
    "complaintTag": "neuro",
    "keywords": "غيبوبة كبدية رعشة اليدين امساك لاكتولوز دوفالاك ريفاكسيمين تليف كبد hepatic encephalopathy lactulose rifaximin",
    "difficultyAr": "طوارئ الباطنة والكبد",
    "titleAr": "الغيبوبة الكبدية الحادة (Hepatic Encephalopathy)",
    "titleEn": "Hepatic Encephalopathy - Triggers & Lactulose/Rifaximin",
    "patientProfile": {
      "name": "الحاج بركات",
      "age": "61 سنة (مريض تليف كبدي واستسقاء)",
      "chiefComplaint": "عكس النوم وتوهان ورعشة رفرفة باليدين (Flapping tremor) بعد إمساك 4 أيام"
    },
    "vitals": {
      "bp": "112/70",
      "hr": "92 bpm",
      "rr": "18 /min",
      "temp": "37.5°C",
      "spo2": "97%"
    },
    "emtiazologyRx": [
      "1️⃣ القاعدة رقم 1: الغيبوبة الكبدية دائماً وراءها سبب مُرسّب (Precipitating Factor) فتش عنه وعالجه فوراً: إمساك، نزيف هضمي خفي (افحص البراز لـ Melena!)، عدوى أو التهاب بريتون SBP (اعمل بذل استسقاء تشخيصي!)، نقص بوتاسيوم/جفاف من مدرات البول (أوقف اللازيكس مؤقتاً!)، أو أخذ مهدئات!",
      "2️⃣ طرد الأمونيا من القولون: شراب Lactulose (Duphalac) 30–45 مل كل 6-8 ساعات بالفم أو الرايل لضبط الإخراج 2–3 مرات براز لين يومياً (ولو غيبوبة عميقة Grade 3-4: حقنة شرجية حابسة: 300 سم لاكتولوز + 700 سم ماء دافئ كل 6-8 ساعات!).",
      "3️⃣ مضاد بكتيريا الأمعاء المنتجة للأمونيا: أقراص Rifaximin (Trencedia / Gastreg) 550 mg مرتين يومياً."
    ],
    "redFlags": [
      "إعطاء مهدئ مثل Valium لمريض كبد متهيج يدخله في غيبوبة عميقة وتوقف تنفس!",
      "منع البروتين الغذائي تماماً عن مريض الكبد (خرافة قديمة ضارة تسبب هدم العضلات وزيادة الأمونيا!)"
    ],
    "clinicalPearls": "لا تعالج الغيبوبة الكبدية بالدوفالاك فقط وتنسى عمل بذل استسقاء تشخيصي لاستبعاد الـ SBP وفحص البوتاسيوم والصوديوم والنزيف الخفي!",
    "steps": [
      {
        "stageTitleEn": "1. Hunt for Precipitants & Ammonia-Lowering Regimen",
        "patientSay": "الابن: والدي عنده تليف واستسقاء وبقاله 4 أيام عنده إمساك، والنهاردة مش عارفنا وإيديه بترفرف لما يمدها لقدام!",
        "systemAsk": "لا يوجد ضعف نصفي والسكر طبيعي. ما هي خطة الفحص والعلاج الكاملة؟",
        "clinicalNote": "Identify & treat precipitants (Constipation, SBP, GI bleed, Hypokalemia/Diuretics) + Lactulose (titrate to 2-3 soft stools/day) + Rifaximin 550mg BID.",
        "rxTip": "💊 روشتة الغيبوبة الكبدية بالاستقبال:\n• شراب Duphalac 30ml 3-4 مرات يومياً (أو حقنة شرجية لو غير واعٍ) + أقراص Rifaximin 550mg كل 12 ساعة.\n• افحص الشرج للـ Melena، اسحب K+/Na+/CBC، واسحب عينة من سائل الاستسقاء لاستبعاد SBP!",
        "options": [
          {
            "text": "البحث عن السبب المرسب (فحص البراز للنزيف، سحب أملاح الدم وصورة الدم، وبذل تشخيصي للاستسقاء لاستبعاد SBP) مع إعطاء Lactulose وحقنة شرجية عند اللزوم + Rifaximin 550mg مرتين يومياً",
            "correct": true,
            "feedback": "✅ تدبير شامل يعالج الأمونيا والسبب الخفي في نفس الوقت!"
          },
          {
            "text": "إعطاؤه حقنة فاليوم لتهدئته مع منعه من أكل أي بروتين مدى الحياة",
            "correct": false,
            "feedback": "❌ الفاليوم يدخل مريض الكبد في غيبوبة قاتلة، ومنع البروتين المزمن يزيد هدم العضلات."
          },
          {
            "text": "مضاعفة جرعة اللازيكس والألداكتون أثناء الغيبوبة",
            "correct": false,
            "feedback": "❌ مدرات البول تزيد الجفاف ونقص البوتاسيوم والقلاء الاستقلابي فتزيد دخول الأمونيا للمخ!"
          }
        ]
      }
    ],
    "stationNumber": 35,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-gi-he_chk_1",
            "textEn": "1. Hunt for Precipitants & Ammonia-Lowering Regimen",
            "textAr": "البحث عن السبب المرسب (فحص البراز للنزيف، سحب أملاح الدم وصورة الدم، وبذل تشخيصي للاستسقاء لاستبعاد SBP) مع إعطاء Lactulose وحقنة شرجية عند اللزوم + Rifaximin 550mg مرتين يومياً",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-gi-sbp",
    "specialty": "gi",
    "complaintTag": "fever",
    "keywords": "التهاب البريتون البكتيري التلقائي استسقاء حرارة الم بطن مريض كبد البومين sbp ascitic tap",
    "difficultyAr": "باطنة وكبد",
    "titleAr": "التهاب البريتون البكتيري التلقائي (SBP in Cirrhosis)",
    "titleEn": "Spontaneous Bacterial Peritonitis - PMN >= 250 & Albumin",
    "patientProfile": {
      "name": "عم صبحي",
      "age": "58 سنة (تليف كبد واستسقاء)",
      "chiefComplaint": "سخونة وألم عام خفيف بالبطن وتدهور بوظائف الكلى"
    },
    "vitals": {
      "bp": "104/66",
      "hr": "102 bpm",
      "rr": "20 /min",
      "temp": "38.3°C",
      "spo2": "97%"
    },
    "emtiazologyRx": [
      "1️⃣ القاعدة التشخيصية: أي مريض استسقاء يحضر للطوارئ بحرارة أو ألم بطن أو غيبوبة أو علو كرياتينين -> بذل تشخيصي فوري (Diagnostic Paracentesis)! إذا كانت خلايا الصديد المتعادلة (Ascitic PMN / Neutrophils >= 250 خلية/مم3) فهي SBP مؤكدة!",
      "2️⃣ المضاد الحيوي الفوري: Ceftriaxone 2 g IV مرة يومياً لمدة 5–7 أيام (أو Cefotaxime 2g IV /8h).",
      "3️⃣ إضافة الألبومين البشري المنقذة للكلى والحياة (تمنع المتلازمة الكبدية الكلوية HRS!): Human Albumin 1.5 g/kg في اليوم الأول، ثم 1 g/kg في اليوم الثالث!"
    ],
    "redFlags": [
      "نسيان إعطاء الألبومين الوريدي في اليوم الأول والثالث لمريض الـ SBP يؤدي لدخوله في فشل كلوي كبدي قاتل (Hepatorenal Syndrome)!"
    ],
    "clinicalPearls": "رقم 250 هو الرقم السحري للـ SBP: خلايا النيتروفيل (PMNs) في سائل الاستسقاء >= 250 /mm3 تعني بدء السيفترياكسون + الألبومين فوراً حتى قبل ظهور المزرعة!",
    "steps": [
      {
        "stageTitleEn": "1. Diagnostic Ascitic Tap & Ceftriaxone + Albumin",
        "patientSay": "عندي استسقاء من الكبد ومن إمبارح بطني واجعاني وسخن 38.3°C.",
        "systemAsk": "تم عمل بذل تشخيصي لسائل الاستسقاء فظهرت كرات النيتروفيل PMN = 480 /mm3 والكرياتينين 1.6. ما هو البروتوكول العلاجي الكامل؟",
        "clinicalNote": "Ascitic PMN >= 250/mm3 = SBP -> Start IV Ceftriaxone 2g daily + IV Albumin (1.5 g/kg Day 1, 1 g/kg Day 3) to prevent Hepatorenal Syndrome!",
        "rxTip": "💊 ثنائي علاج الـ SBP الإلزامي:\n• فيالين Ceftriaxone (2g IV يومياً).\n• زجاجات Human Albumin بجرعة 1.5 جم/كجم اليوم الأول و1 جم/كجم اليوم الثالث لحماية الكلى!",
        "options": [
          {
            "text": "تشخيص SBP والبدء فوراً بـ Ceftriaxone 2g IV يومياً مع إعطاء Human Albumin وريدي (اليوم الأول والثالث) لحماية الكلى من المتلازمة الكبدية الكلوية",
            "correct": true,
            "feedback": "✅ ممتاز! إضافة الألبومين تخفض وفيات الـ SBP من 30% إلى أقل من 10%."
          },
          {
            "text": "إجراء استكشاف جراحي للبطن فوراً لكل مريض استسقاء يعاني من ألم",
            "correct": false,
            "feedback": "❌ الـ SBP التهاب أولي يُعالج دوائياً بالوريد وليس جراحياً (طالما لا يوجد انثقاب أمعاء)."
          },
          {
            "text": "الاكتفاء بمطهر معوي بالفم دون مضاد وريدي أو ألبومين",
            "correct": false,
            "feedback": "❌ عدوى البريتون في مريض التليف قاتلة بدون سيفترياكسون وألبومين."
          }
        ]
      }
    ],
    "stationNumber": 36,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-gi-sbp_chk_1",
            "textEn": "1. Diagnostic Ascitic Tap & Ceftriaxone + Albumin",
            "textAr": "تشخيص SBP والبدء فوراً بـ Ceftriaxone 2g IV يومياً مع إعطاء Human Albumin وريدي (اليوم الأول والثالث) لحماية الكلى من المتلازمة الكبدية الكلوية",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-gi-pancreatitis",
    "specialty": "gi",
    "complaintTag": "abdomen",
    "keywords": "التهاب البنكرياس الحاد الم فم المعدة يسمع في الظهر اميليز ليبيز محاليل رينجر pancreatitis lipase",
    "difficultyAr": "طوارئ الباطنة والجراحة",
    "titleAr": "التهاب البنكرياس الحاد (Acute Pancreatitis)",
    "titleEn": "Acute Pancreatitis - Diagnosis (2 of 3) & Ringer's Lactate",
    "patientProfile": {
      "name": "مدام سهام",
      "age": "46 سنة (لديها حصوات بالمرارة)",
      "chiefComplaint": "ألم طاعن شديد في فم المعدة يخترق إلى الظهر مع قيء مستمر"
    },
    "vitals": {
      "bp": "105/68",
      "hr": "114 bpm",
      "rr": "22 /min",
      "temp": "37.7°C",
      "spo2": "96%"
    },
    "emtiazologyRx": [
      "1️⃣ التشخيص بـ 2 من 3 معايير (Revised Atlanta Criteria): (1) ألم شرسوفي نموذجي يمتد للظهر، (2) إنزيم Lipase أو Amylase أعلى من 3 أضعاف الطبيعي (الـ Lipase أدق!)، (3) علامات التهاب البنكرياس بالأشعة (US/CT) — مع عمل ECG دائماً لاستبعاد جلطة القلب السفلية!",
      "2️⃣ حجر الأساس في العلاج هو الإرواء الوريدي بـ Ringer’s Lactate (أفضل من محلول الملح لأنه يقلل الالتهاب SIRS!) بمعدل معتدل محسوب + مسكن ألم قوي وريدي + Zofran للقيء.",
      "3️⃣ خرافات قديمة يجب تجنبها: لا تُعطى مضادات حيوية وقائية روتينياً في التهاب البنكرياس الحاد العقيم! ولا نُجوّع المريض لأيام طويلة؛ يبدأ التغذية الفموية الخفيفة بمجرد تحسن القيء والألم!"
    ],
    "redFlags": [
      "نسيان عمل رسم قلب (ECG) لمريض ألم فم المعدة والقيء؛ جلطة الجدار السفلي للقلب (Inferior STEMI) تقلد التهاب البنكرياس والمعدة تماماً!"
    ],
    "clinicalPearls": "محلول الاختيار الأول في التهاب البنكرياس الحاد هو Ringer's Lactate، واطلب سونار على البطن والمرارة للبحث عن الحصوات المرارية المسببة!",
    "steps": [
      {
        "stageTitleEn": "1. Diagnosis & Moderate Ringer's Resuscitation",
        "patientSay": "فم معدتي مولّع نار وبيخبط في ضهري من ورا وبرجع كل حاجة، وبتحسن شوية لما أقعد وأثني ركبي لصدري!",
        "systemAsk": "رسم القلب سليم، وإنزيم Lipase طلع 1400 (أكثر من 5 أضعاف الطبيعي). ما هي خطة العلاج الصحيحة؟",
        "clinicalNote": "2 of 3 Atlanta criteria met -> Moderate goal-directed Ringer's Lactate IV + IV Analgesia & Antiemetics + Abdominal US for gallstones (NO routine prophylactic antibiotics!).",
        "rxTip": "💊 روشتة التهاب البنكرياس الحاد:\n• محلول Ringer's Lactate وريدي متوازن مع مراقبة البول والهيماتوكريت.\n• تسكين قوي للألم + Zofran 8mg IV للقيء + سونار للمرارة والقنوات المرارية (وممنوع المضادات الحيوية العشوائية بدون عدوى!).",
        "options": [
          {
            "text": "حجز المريضة وبدء إرواء وريدي بمحلول Ringer's Lactate، تسكين الألم ومضاد للقيء، عمل سونار للمرارة، وعدم إعطاء مضاد حيوي روتيني طالما لا توجد عدوى نخرية",
            "correct": true,
            "feedback": "✅ علاج حديث مبني على الدليل العلمي 100%!"
          },
          {
            "text": "البدء الفوري بـ 3 مضادات حيوية وريدية وتصويم المريضة لمدة أسبوعين كاملين",
            "correct": false,
            "feedback": "❌ التوصيات الحديثة تمنع المضادات الوقائية الروتينية وتشجع التغذية الفموية المبكرة بمجرد هدوء القيء والألم."
          },
          {
            "text": "صرفها للمنزل بحقنة زانتاك وبسكوبان فقط",
            "correct": false,
            "feedback": "❌ التهاب البنكرياس الحاد يحتاج حجزاً ومحاليل لمنع الفشل العضوي والصدمة."
          }
        ]
      }
    ],
    "stationNumber": 37,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-gi-pancreatitis_chk_1",
            "textEn": "1. Diagnosis & Moderate Ringer's Resuscitation",
            "textAr": "حجز المريضة وبدء إرواء وريدي بمحلول Ringer's Lactate، تسكين الألم ومضاد للقيء، عمل سونار للمرارة، وعدم إعطاء مضاد حيوي روتيني طالما لا توجد عدوى نخرية",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-gi-gastro",
    "specialty": "gi",
    "complaintTag": "abdomen",
    "keywords": "نزلة معوية كبار قيء اسهال مغص زوفران فيسرالجين محلول رينجر gastroenteritis",
    "difficultyAr": "طوارئ الاستقبال",
    "titleAr": "النزلة المعوية الحادة للكبار (Adult Acute Gastroenteritis)",
    "titleEn": "Adult Gastroenteritis - Hydration & Rational Antibiotics",
    "patientProfile": {
      "name": "وليد هاني",
      "age": "27 سنة",
      "chiefComplaint": "قيء 5 مرات وإسهال مائي بدون دم ولا حرارة عالية بعد أكلة من مطعم"
    },
    "vitals": {
      "bp": "110/70",
      "hr": "98 bpm",
      "rr": "16 /min",
      "temp": "37.3°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ في الاستقبال (لو مش قادر يشرب من القيء): 500–1000 مل محلول Ringer’s Lactate أو Normal Saline + أمبول Zofran (Ondansetron) 4–8 mg IV ببطء للقيء + أمبول Visceralgine للمغص (تجنب البسكوبان في مرضى المياه الزرقاء وتضخم البروستاتا وتسرع القلب!).",
      "2️⃣ روشتة المنزل: أكياس محلول جفاف (ORS) وسوائل دافئة وأكل خفيف (موز، أرز، تفاح، توست) + أقراص Onda 4mg قبل الأكل عند اللزوم + Visceralgine للمغص.",
      "3️⃣ متى فقط تكتب مضاداً حيوياً (مثل Ciprofloxacin 500mg /12h أو Azithromycin أو Flagyl للأميبا)؟ فقط في الدوسنتاريا (إسهال مدمم/مخاط صديدي + حمى عالية > 38.5) أو نقص المناعة؛ أما الإسهال المائي البسيط فهو فيروسي/سموم غذائية لا يحتاج مضاداً حيوياً!"
    ],
    "redFlags": [
      "تشخيص جلطة القلب السفلية أو الزائدة الدودية أو الـ DKA خطأً على أنها 'نزلة معوية' في الاستقبال! افحص البطن وقِس السكر واعمل ECG للمسنين!"
    ],
    "clinicalPearls": "لا تكتب إيموديوم (Loperamide) أبداً لو هناك حرارة عالية أو دم بالبراز لأنه يحبس البكتيريا والسموم داخل القولون!",
    "steps": [
      {
        "stageTitleEn": "1. Hydration, Antiemetic & Avoiding Unnecessary Antibiotics",
        "patientSay": "كلت شاورما من بره إمبارح ومن الفجر رجعت 5 مرات وإسهال مية ومغص، بس مفيش سخونة ولا دم والبطن لينة.",
        "systemAsk": "فحص البطن لين بدون إيلام موضعي والسكر 110. ما هي روشتتك العملية السليمة؟",
        "clinicalNote": "Uncomplicated watery gastroenteritis -> Rehydration (IV/ORS) + Ondansetron + Antispasmodic; NO routine antibiotics!",
        "rxTip": "💊 في الاستقبال: زجاجة Ringer Lactate + أمبول Zofran 4mg IV + أمبول Visceralgine، وللبيت سوائل ومحلول جفاف بدون مضادات حيوية عشوائية!",
        "options": [
          {
            "text": "تعويض السوائل (محلول رينجر وريدي ثم سوائل ومحلول جفاف بالفم) مع مضاد للقيء (Zofran) ومضاد للتقلصات، بدون مضادات حيوية طالما لا توجد حرارة عالية أو دم بالبراز",
            "correct": true,
            "feedback": "✅ ممارسة طبية رشيدة وممتازة!"
          },
          {
            "text": "وصف سيبروفلوكساسين وفلاجيل وستربتوكين وإيموديوم معاً لكل مريض إسهال مائي بسيط",
            "correct": false,
            "feedback": "❌ إفراط دوائي ضار يدمر بكتيريا الأمعاء النافعة ولا يفيد في التسمم الغذائي البسيط أو الفيروسي."
          },
          {
            "text": "إعطاؤه حقنة فولتارين على معدة ملتهبة وفارغة",
            "correct": false,
            "feedback": "❌ الـ NSAIDs تهيج جدار المعدة وتضر الكلى في وجود الجفاف!"
          }
        ]
      }
    ],
    "stationNumber": 38,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-gi-gastro_chk_1",
            "textEn": "1. Hydration, Antiemetic & Avoiding Unnecessary Antibiotics",
            "textAr": "تعويض السوائل (محلول رينجر وريدي ثم سوائل ومحلول جفاف بالفم) مع مضاد للقيء (Zofran) ومضاد للتقلصات، بدون مضادات حيوية طالما لا توجد حرارة عالية أو دم بالبراز",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-gi-epigastric",
    "specialty": "gi",
    "complaintTag": "abdomen",
    "keywords": "الم فم المعدة حموضة حرقان ارتجاع كونترولوك جافيسكون جلطة سفلية gastritis gerd inferior mi",
    "difficultyAr": "طوارئ الاستقبال",
    "titleAr": "ألم فم المعدة الحاد وفخ الجلطة السفلية (Acute Epigastric Pain)",
    "titleEn": "Acute Epigastric Pain - Rule Out Inferior MI First!",
    "patientProfile": {
      "name": "أستاذ عادل",
      "age": "51 سنة (مدخن ومريض سكر)",
      "chiefComplaint": "حرقان وثقل في فم المعدة مع غثيان منذ ساعة"
    },
    "vitals": {
      "bp": "135/85",
      "hr": "92 bpm",
      "rr": "18 /min",
      "temp": "37.0°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ قانون الاستقبال الصارم رقم 1: أي رجل أو سيدة فوق 35-40 سنة (أو مريض سكر/مدخن/ضغط في أي عمر) يشتكي من 'فم المعدة أو حموضة حادة' -> اعمل 12-Lead ECG فوراً قبل أن تلمس أمبول الكونترولوك!",
      "2️⃣ بعد استبعاد القلب (ECG سليم) واستبعاد التهاب البنكرياس والمرارة والقرحة المثقوبة (بطن لينة غير متخشبة): أعطِ Controloc / Pantoloc 40 mg IV + معلقة Gaviscon Advance أو Epicogel + تعديل نمط الأكل وعمل تحليل جرثومة المعدة (H. pylori Stool Ag بعد إيقاف PPI بأسبوعين لاحقاً)."
    ],
    "redFlags": [
      "أشهر قضية خطأ طبي في الطوارئ على الإطلاق: مريض Inferior STEMI يأخذ حقنة حموضة وزانتاك/كونترولوك ويروح يموت في البيت بدون رسم قلب!",
      "بطن صلبة كاللوح الخشبي (Board-like rigidity) في ألم فم المعدة تعني قرحة مثقوبة (Perforated Peptic Ulcer -> أشعة صدر واقف لهواء تحت الحجاب الحاجز وجراحة فوراً)!"
    ],
    "clinicalPearls": "مريض السكر قد تأتيه جلطة القلب على هيئة غثيان وحموضة بفم المعدة بدون ألم صدري كلاسيكي؛ رسم القلب بـ 30 ثانية يحميك ويحمي مريضك!",
    "steps": [
      {
        "stageTitleEn": "1. Mandatory 12-Lead ECG Before GI Cocktail",
        "patientSay": "عندي حرقان جامد في فم معدتي ونفسي غامّة عليا بعد العشا يا دكتور، اكتبلي حقنة للمعدة عشان أروح أنام.",
        "systemAsk": "المريض عمره 51 عاماً، مدخن ومريض سكر. ما هي خطوتك الإلزامية الأولى قبل كتابة أي علاج للمعدة؟",
        "clinicalNote": "Mandatory 12-lead ECG in any adult >35-40y or diabetic/smoker presenting with acute epigastric pain/indigestion to exclude Inferior STEMI!",
        "rxTip": "💊 اعمل ECG الأول دائماً! لو الـ ECG سليم والبطن لينة بدون Peritonitis ولا ألم مرارة/بنكرياس: أعطِ Controloc 40mg IV + Gaviscon، وحذره من المسكنات (NSAIDs) والتدخين.",
        "options": [
          {
            "text": "عمل رسم قلب فوري (12-Lead ECG) لاستبعاد جلطة القلب السفلية (Inferior MI) وفحص البطن لاستبعاد الانثقاب والتهاب البنكرياس قبل إعطاء Controloc و Gaviscon",
            "correct": true,
            "feedback": "✅ طبيب طوارئ يقظ! هذه الخطوة وحدها تنقذ عشرات الأرواح كل شهر في الاستقبال."
          },
          {
            "text": "إعطاؤه أمبول كونترولوك وفولتارين وصرفه فوراً دون عمل رسم قلب",
            "correct": false,
            "feedback": "❌ خطأ فادح: قد يفوتك Inferior MI، كما أن الفولتارين يسبب نزيف وانثقاب قرحة المعدة!"
          },
          {
            "text": "عمل منظار قولون عاجل بالاستقبال",
            "correct": false,
            "feedback": "❌ لا علاقة لمنظار القولون بألم فم المعدة الحاد."
          }
        ]
      }
    ],
    "stationNumber": 39,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-gi-epigastric_chk_1",
            "textEn": "1. Mandatory 12-Lead ECG Before GI Cocktail",
            "textAr": "عمل رسم قلب فوري (12-Lead ECG) لاستبعاد جلطة القلب السفلية (Inferior MI) وفحص البطن لاستبعاد الانثقاب والتهاب البنكرياس قبل إعطاء Controloc و Gaviscon",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-gi-cholecystitis",
    "specialty": "surg",
    "complaintTag": "abdomen",
    "keywords": "التهاب المرارة الحاد حصوات المرارة علامة مورفي الم الجنب اليمين فوق الكتف اليمين cholecystitis murphy sign",
    "difficultyAr": "طوارئ الجراحة",
    "titleAr": "التهاب المرارة الحاد (Acute Calculous Cholecystitis)",
    "titleEn": "Acute Cholecystitis - Murphy Sign, US & Antibiotics",
    "patientProfile": {
      "name": "مدام عبير",
      "age": "43 سنة",
      "chiefComplaint": "ألم مستمر شديد تحت الضلوع اليمنى يسمّع في الكتف الأيمن منذ 10 ساعات مع حرارة"
    },
    "vitals": {
      "bp": "124/78",
      "hr": "102 bpm",
      "rr": "18 /min",
      "temp": "38.2°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ فرّق المغص المراري عن التهاب المرارة الحاد: المغص المراري (Biliary colic) يستمر أقل من 4-6 ساعات بدون حرارة ولا كرات دم بيضاء عالية؛ أما التهاب المرارة الحاد فيستمر > 6 ساعات مع حرارة وإيجابية Murphy’s Sign وسماكة جدار المرارة > 4 مم وسائل حولها بالسونار!",
      "2️⃣ خطة علاج التهاب المرارة الحاد بالمستشفى: صيام (NPO) + محاليل وريدية + تسكين الألم (Perfalgan / Ketolac / Pethidine) + مضاد حيوي وريدي (Ceftriaxone 1–2g IV يومياً + Flagyl 500mg IV /8h) + عرض جراحة لاستئصال المرارة بالمنظار مبكراً (Early Laparoscopic Cholecystectomy خلال 72 ساعة!).",
      "3️⃣ انتبه لثلاثية شاركو (Charcot's Triad: حرارة برعشة + صفراء بالعين + ألم RUQ) -> تعني التهاب القنوات المرارية الصاعد القاتل (Ascending Cholangitis) وتحتاج ERCP طارئ لتصريف الصديد!"
    ],
    "redFlags": [
      "ظهور اصفرار بالعين (Jaundice) مع رعشة وحرارة عالية وهبوط ضغط وتوهان (Reynolds Pentad) = التهاب قنوات مرارية صديدي حرج يحتاج رعاية و ERCP عاجل!"
    ],
    "clinicalPearls": "علامة مورفي (Murphy's Sign): ضع يدك تحت الضلوع اليمنى واطلب من المريض أخذ شهيق عميق؛ إذا توقف نفسه فجأة من الألم فهي إيجابية! والفحص التصويري الأول دائماً هو السونار (Abdominal Ultrasound).",
    "steps": [
      {
        "stageTitleEn": "1. Murphy's Sign, Ultrasound & Inpatient Care",
        "patientSay": "بعد أكلة محشي دسمة مسكني وجع فظيع تحت ضلوعي اليمين ومسمّع في لوح كتفي اليمين بقاله 10 ساعات مرديش يفك وسخنت!",
        "systemAsk": "علامة مورفي إيجابية ولا يوجد اصفرار بالعين. ما هو الفحص الأول وخطة العلاج؟",
        "clinicalNote": "Positive Murphy's sign + Fever + RUQ pain >6h = Acute Cholecystitis -> RUQ Ultrasound + NPO, IV fluids, analgesia, IV Ceftriaxone/Metronidazole & Early Lap Chole.",
        "rxTip": "💊 اطلب سونار بطن + CBC, Bilirubin, ALP, AST/ALT, Lipase، واحجزها NPO مع محاليل ومسكن و Ceftriaxone + Flagyl وريدياً واستدعاء الجراحة!",
        "options": [
          {
            "text": "طلب سونار على البطن ووظائف كبد وصورة دم، وحجز المريضة (NPO + محاليل + تسكين + Ceftriaxone & Flagyl IV) مع عرض الجراحة لاستئصال المرارة بالمنظار",
            "correct": true,
            "feedback": "✅ تشخيص وتدبير جراحي متكامل!"
          },
          {
            "text": "اعتبارها مغصاً بسيطاً وصرفها بحقنة بسكوبان للمنزل رغم الحرارة واستمرار الألم 10 ساعات",
            "correct": false,
            "feedback": "❌ وجود حرارة وألم مستمر أكثر من 6 ساعات وإيجابية Murphy يعني التهاباً حاداً قد يتطور لغرغرينا أو انثقاب بالمرارة."
          },
          {
            "text": "منع المسكنات تماماً وإعطاؤها وجبة دهنية لاختبار المرارة",
            "correct": false,
            "feedback": "❌ الأكل الدهني يعصر المرارة الملتهبة ويفاقم الحالة؛ يجب تصويمها NPO."
          }
        ]
      }
    ],
    "stationNumber": 40,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-gi-cholecystitis_chk_1",
            "textEn": "1. Murphy's Sign, Ultrasound & Inpatient Care",
            "textAr": "طلب سونار على البطن ووظائف كبد وصورة دم، وحجز المريضة (NPO + محاليل + تسكين + Ceftriaxone & Flagyl IV) مع عرض الجراحة لاستئصال المرارة بالمنظار",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-renal-colic",
    "specialty": "surg",
    "complaintTag": "abdomen",
    "keywords": "مغص كلوي حصوة الحالب ألم الجنب يمتد للحالب تامسولين كيتولاك فولتارين renal colic ureteric stone",
    "difficultyAr": "طوارئ المسالك والجراحة",
    "titleAr": "المغص الكلوي الحاد وحصوات الحالب (Acute Renal Colic)",
    "titleEn": "Acute Ureteric Colic & Infected Obstructed Kidney",
    "patientProfile": {
      "name": "أستاذ تامر",
      "age": "34 سنة",
      "chiefComplaint": "ألم حاد متلوي في الخاصرة اليمنى يمتد للخصية والفخذ مع دم مدمم بالبول"
    },
    "vitals": {
      "bp": "140/88",
      "hr": "102 bpm",
      "rr": "20 /min",
      "temp": "37.1°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ التسكين الفوري الأقوى للمغص الكلوي (أقوى من البسكوبان!): NSAIDs مثل Ketolac 30mg IM/IV أو Voltaren 75mg IM (بشرط الكرياتينين طبيعي وغير حامل!) + Perfalgan 1g IV (ولو الألم مقاوم نعطي Opioid). لا تفرط في ضخ المحاليل وقت المغص الحاد لأنها تزيد ضغط حوض الكلية والألم!",
      "2️⃣ الفحص التصويري الأدق لحصوات المسالك: أشعة مقطعية حلزونية بدون صبغة (Non-Contrast CT KUB) أو سونار مسالك + تحليل بول و Creatinine.",
      "3️⃣ روشتة المنزل لطرد حصوة أسفل الحالب (< 5–10 مم بدون عدوى): كبسولة Tamsulosin (Tamsulin 0.4 mg) يومياً بعد العشاء + مسكن Ketofan/Cataflam عند اللزوم + فوار مثل Epimag/Rowatinex وشرب سوائل بعد هدوء النوبة."
    ],
    "redFlags": [
      "حصوة مسالك سادة + حرارة ورعشة وصديد بالبول (Obstructed Infected Kidney / Pyonephrosis) = قنبلة صدمة إنتانية! تحتاج حجزاً فورياً ومضاداً وريدياً وتصريف الكلية بدعامة JJ stent أو Nephrostomy في نفس اليوم!",
      "حصوة سادة في مريض بكلية وحيدة (Solitary Kidney) أو ارتفاع حاد بالكرياتينين = طوارئ مسالك فورية!"
    ],
    "clinicalPearls": "مريض البريتون (الزائدة/انثقاب القرحة) يرقد ثابتاً يخاف أي حركة، بينما مريض المغص الكلوي يتلوى ويتحرك في الغرفة لا يجد وضعاً مريحاً (Writhing in pain)!",
    "steps": [
      {
        "stageTitleEn": "1. Analgesia, Red Flag Exclusion & Expulsive Therapy",
        "patientSay": "جنبي اليمين بيقطّعني يا دكتور والوجع نازل لحد تحت ومش قادر أقعد ثابت في مكاني، ومافيش سخونة ولا رعشة.",
        "systemAsk": "الحرارة 37.1 والكرياتينين 0.9، وأظهرت الأشعة حصوة 5 مم بأسفل الحالب الأيمن بدون صديد شديد. ما خطة العلاج؟",
        "clinicalNote": "NSAIDs (Diclofenac/Ketorolac) first-line analgesia + Non-contrast CT KUB + Medical Expulsive Therapy (Tamsulosin 0.4mg OD) for distal stones 5-10mm if no infection/AKI.",
        "rxTip": "💊 روشتة المغص الكلوي بالاستقبال:\n• أمبول Ketolac 30mg أو Voltaren 75mg IM + Perfalgan 1g IV.\n• للبيت (حصوة < 10 مم بدون حرارة): Tamsulin 0.4mg كبسولة يومياً (توسع أسفل الحالب وتنبهه للدوخة الموضعية أول أيام!) + مسكن ومتابعة مسالك.",
        "options": [
          {
            "text": "تسكين الألم بـ NSAID (مثل Ketolac/Voltaren بعد الاطمئنان للكلى)، استبعاد وجود حرارة أو كلية وحيدة، ووصف Tamsulosin 0.4mg يومياً لمساعدة طرد الحصوة",
            "correct": true,
            "feedback": "✅ روشتة مسالك عملية ومبنية على الدليل العلمي!"
          },
          {
            "text": "تعليق 3 لترات محلول ملح سريعاً وإعطاء لازيكس وقت ذروة المغص",
            "correct": false,
            "feedback": "❌ إجبار الإدرار السريع (Forced diuresis) على حالب مسدود يزيد تمدد الكبسولة الكلوية ويضاعف الألم ولا يسرع النزول!"
          },
          {
            "text": "صرفه للمنزل لو كانت حرارته 39.5°C مع رعشة وصديد بالبول",
            "correct": false,
            "feedback": "❌ وجود حمى مع انسداد حالب هو طوارئ مسالك قصوى تستلزم دعامة أو بذل فوري لمنع الوفاة بـ Urosepsis!"
          }
        ]
      }
    ],
    "stationNumber": 41,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-renal-colic_chk_1",
            "textEn": "1. Analgesia, Red Flag Exclusion & Expulsive Therapy",
            "textAr": "تسكين الألم بـ NSAID (مثل Ketolac/Voltaren بعد الاطمئنان للكلى)، استبعاد وجود حرارة أو كلية وحيدة، ووصف Tamsulosin 0.4mg يومياً لمساعدة طرد الحصوة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-retention",
    "specialty": "surg",
    "complaintTag": "abdomen",
    "keywords": "احتباس البول الحاد تضخم البروستاتا قسطرة بولية تامسولين urinary retention foley catheter bph",
    "difficultyAr": "طوارئ المسالك",
    "titleAr": "احتباس البول الحاد (Acute Urinary Retention)",
    "titleEn": "Acute Urinary Retention - Catheterization & Alpha-Blocker",
    "patientProfile": {
      "name": "الحاج عبد الحميد",
      "age": "71 سنة",
      "chiefComplaint": "ألم شديد بأسفل البطن وعدم القدرة على التبول منذ 12 ساعة بعد أخذ دواء برد"
    },
    "vitals": {
      "bp": "160/95",
      "hr": "98 bpm",
      "rr": "20 /min",
      "temp": "37.0°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ الإجراء الفوري المريح في دقيقة: تركيب قسطرة بولية معقمة (Foley Catheter مقاس 16–18 Fr، أو Coude tip لو بروستاتا ضخمة) مع جل مخدر معقم داخل مجرى البول (Lignocaine Gel) وحساب حجم البول المتجمع!",
      "2️⃣ إيقاف الدواء المسبب فوراً (أدوية البرد المحتوية على Pseudoephedrine / مضادات الهيستامين ومضادات الكولين تحبس البول في مرضى البروستاتا!).",
      "3️⃣ بدء حاصر ألفا فوراً: Tamsulosin (Tamsulin / Omnic 0.4 mg) يومياً لمدة 3-7 أيام قبل محاولة نزع القسطرة (Trial Without Catheter - TWOC)، مع مراقبة إدرار ما بعد الانسداد (Post-obstructive diuresis لو خرج > 200 مل/ساعة لساعات متتالية)!"
    ],
    "redFlags": [
      "ممنوع منعاً باتاً إدخال قسطرة بولية من مجرى البول في مريض حوادث حوض لديه دم عند فتحة البول (Blood at meatus) -> يستلزم قسطرة فوق العانة (Suprapubic catheter) بعد فحص المسالك!"
    ],
    "clinicalPearls": "أدوية البرد والرشح في الشتاء هي المتهم الأول في إدخال المسنين للطوارئ باحتباس بول حاد! لا تنسَ حقن جل الليجنوكايين داخل الإحليل والانتظار دقيقتين لفتح الصمام بسهولة.",
    "steps": [
      {
        "stageTitleEn": "1. Sterile Urethral Catheterization & Alpha-Blocker",
        "patientSay": "بطني من تحت محجّرة وهتنفجر يا دكتور ومش عارف أنزّل نقطة مية من الصبح بعد ما خدت حبايتين برد ورشح!",
        "systemAsk": "بالفحص توجد مثانة ممتلئة ومؤلمة فوق العانة ولا يوجد تاريخ حادث. ما هو تدخلك العلاجي؟",
        "clinicalNote": "Immediate urethral Foley catheterization (with intraurethral lidocaine gel) + stop decongestants + start Tamsulosin 0.4mg OD & check renal function.",
        "rxTip": "💊 ركّب Foley Catheter 16-18Fr بجل مخدر واطمئن على الكرياتينين وكمية البول الخارج، واكتب Tamsulin 0.4mg يومياً وأوقف دواء البرد!",
        "options": [
          {
            "text": "تركيب قسطرة بولية (Foley Catheter) بتعقيم وجل مخدر لتفريغ المثانة، إيقاف دواء البرد، سحب وظائف الكلى، وبدء Tamsulosin 0.4mg يومياً",
            "correct": true,
            "feedback": "✅ إراحة فورية للمريض وخطة متكاملة!"
          },
          {
            "text": "إعطاؤه أمبولين لازيكس بالوريد لفتح البول بدون تركيب قسطرة",
            "correct": false,
            "feedback": "❌ تعذيب وخطر شديد! اللازيكس يملأ المثانة المسدودة أكثر وقد يسبب ارتجاعاً كلوياً حاداً."
          },
          {
            "text": "إدخال قسطرة عنيفة لو كان المريض مصاباً بكسر حوض ونزيف من فتحة البول",
            "correct": false,
            "feedback": "❌ الدم عند صماخ البول بعد الحوادث يمنع القسطرة الإحليلية تماماً لاحتمال تهتك مجرى البول."
          }
        ]
      }
    ],
    "stationNumber": 42,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-retention_chk_1",
            "textEn": "1. Sterile Urethral Catheterization & Alpha-Blocker",
            "textAr": "تركيب قسطرة بولية (Foley Catheter) بتعقيم وجل مخدر لتفريغ المثانة، إيقاف دواء البرد، سحب وظائف الكلى، وبدء Tamsulosin 0.4mg يومياً",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-torsion",
    "specialty": "surg",
    "complaintTag": "abdomen",
    "keywords": "التواء الخصية الحاد الم مفاجئ بالخصية مراهق نافذة 6 ساعات testicular torsion acute scrotum",
    "difficultyAr": "طوارئ جراحة المسالك",
    "titleAr": "التواء الخصية الحاد - نافذة الـ 6 ساعات (Testicular Torsion)",
    "titleEn": "Acute Testicular Torsion - Surgical Emergency",
    "patientProfile": {
      "name": "مازن وائل",
      "age": "15 سنة",
      "chiefComplaint": "ألم مفاجئ عنيف في الخصية اليسرى وأسفل البطن مع قيء منذ ساعتين"
    },
    "vitals": {
      "bp": "120/75",
      "hr": "108 bpm",
      "rr": "20 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ قاعدة نافذة الـ 6 ساعات الذهبية (Time is Testicle!): نسبة إنقاذ الخصية > 90% إذا فُك الالتواء جراحياً خلال 6 ساعات، وتنهار لأقل من 10-20% بعد 24 ساعة!",
      "2️⃣ العلامات السريرية الحاسمة: خصية مرتفعة مستعرضة (High-riding horizontal lie) + غياب المنعكس المشمري (Absent Cremasteric Reflex) + عدم راحة الألم عند رفع الخصية (Negative Prehn sign).",
      "3️⃣ الإجراء: تصويم فوري (NPO) + مسكن وريدي + استدعاء جراحة المسالك فوراً للاستكشاف الجراحي وتثبيت الخصيتين معاً (Bilateral Orchiopexy)! (لو الدوبلر سيتأخر، يدخل العمليات مباشرة بالتشخيص السريري!)."
    ],
    "redFlags": [
      "تضييع ساعتين أو ثلاث ساعات في انتظار دكتور أشعة لعمل دوبلر بينما الاشتباه الإكلينيكي واضح! الجراحة الفورية أولى من الأشعة!",
      "تشخيص مراهق يعاني من ألم بطن سفلي مفاجئ وقيء على أنه 'نزلة معوية' دون فحص كيس الصفن (الخصيتين)!"
    ],
    "clinicalPearls": "في العمليات يقوم الجراح بفك التواء الخصية المصابة وتثبيتها وتثبيت الخصية الأخرى السليمة أيضاً (Bilateral Orchiopexy) لأن العيب التشريحي (Bell-clapper deformity) ثنائي الجانب!",
    "steps": [
      {
        "stageTitleEn": "1. Urgent Surgical Consultation Within 6-Hour Window",
        "patientSay": "صحيت من النوم على وجع رهيب في الخصية الشمال وبطني ورجعت مرتين يا دكتور، بقاله ساعتين!",
        "systemAsk": "الخصية اليسرى مرتفعة ومؤلمة جداً والمنعكس المشمري غائب (Absent Cremasteric Reflex). ما قرارك الفوري؟",
        "clinicalNote": "High clinical suspicion of Testicular Torsion -> NPO, analgesia & IMMEDIATE Urological Surgical Exploration (Bilateral Orchiopexy) within 6 hours! Do NOT delay surgery for imaging.",
        "rxTip": "💊 صوّمه فوراً (NPO) + ركّب كانيولا ومسكن + بلّغ طوارئ المسالك جراحة فورية خلال الساعة الحالية ولا تضيع وقت نافذة الـ 6 ساعات!",
        "options": [
          {
            "text": "تصويم المريض (NPO)، تسكين الألم، واستدعاء جراحة المسالك فوراً للاستكشاف الجراحي وفك الالتواء وتثبيت الخصيتين دون تضييع وقت نافذة الـ 6 ساعات",
            "correct": true,
            "feedback": "✅ أنقذت خصية الشاب ومستقبله الإنجابي!"
          },
          {
            "text": "وصف مضاد حيوي ورافع خصية للمنزل باعتبارها التهاب بربخ وموعد عيادة بعد 3 أيام",
            "correct": false,
            "feedback": "❌ خطأ كارثي ينتهي بموت وضمور الخصية واستئصالها!"
          },
          {
            "text": "تأجيل إبلاغ المسالك 6 ساعات لحين توفر موعد دوبلر في مركز أشعة خارجي",
            "correct": false,
            "feedback": "❌ الأشعة لا يجوز أبداً أن تؤخر التدخل الجراحي في الاشتباه القوي بالالتواء."
          }
        ]
      }
    ],
    "stationNumber": 43,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-torsion_chk_1",
            "textEn": "1. Urgent Surgical Consultation Within 6-Hour Window",
            "textAr": "تصويم المريض (NPO)، تسكين الألم، واستدعاء جراحة المسالك فوراً للاستكشاف الجراحي وفك الالتواء وتثبيت الخصيتين دون تضييع وقت نافذة الـ 6 ساعات",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-obstruction",
    "specialty": "surg",
    "complaintTag": "abdomen",
    "keywords": "انسداد معوي حاد قيء امساك غازات انتفاخ البطن رايل اشعة بطن واقف ونايم intestinal obstruction drip and suck",
    "difficultyAr": "طوارئ الجراحة العامة",
    "titleAr": "الانسداد المعوي الحاد (Acute Intestinal Obstruction)",
    "titleEn": "Bowel Obstruction - Drip & Suck & Strangulation Signs",
    "patientProfile": {
      "name": "عم كمال",
      "age": "58 سنة (أجرى عملية جراحية سابقة بالبطن)",
      "chiefComplaint": "مغص بطني متقطع، قيء مستمر، انتفاخ بالبطن، وتوقف تام عن إخراج البراز والريح منذ يومين"
    },
    "vitals": {
      "bp": "102/65",
      "hr": "108 bpm",
      "rr": "20 /min",
      "temp": "37.4°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ القاعدة الكلاسيكية في الاستقبال (Drip & Suck): صيام تام (NPO) + تركيب أنبوبة معدية أنفية (Ryle / NGT) لتفريغ المعدة ومنع القيء والارتجاع الرئوي + تعليق محاليل وريدية (Ringer's / Saline) مع تعويض البوتاسيوم المفقود بالقيء + قسطرة بولية لحساب الخارج!",
      "2️⃣ الفحوصات: أشعة عادية على البطن واقف ومستلقٍ (Erect & Supine Abdominal X-Ray -> مستويات هواء وسائل Multiple Air-Fluid Levels) + CT البطن والحوض + CBC, K+, Na+, Creatinine, Lactate.",
      "3️⃣ افحص مخارج الفتق دائماً (Hernial Orifices)! وانتبه لعلامات اختناق وغرغرينا الأمعاء (Strangulation: ألم مستمر شديد، حرارة، تخشب بريتوني، ارتفاع Lactate وكرات الدم البيضاء) -> جراحة فورية!"
    ],
    "redFlags": [
      "إعطاء ملينات أو أدوية منشطة لحركة الأمعاء (مثل Primperan بجرعات عالية) لمريض انسداد معوي ميكانيكي كامل قد يفجر الأمعاء!",
      "نسيان فحص المنطقة الإربية والسرة بحثاً عن فتق مختنق صغير هو سبب الانسداد!"
    ],
    "clinicalPearls": "في أي مريض انسداد معوي، يدك يجب أن تفحص فتحات الفتق (Inguinal & Femoral & Umbilical) وأصبعك يفحص الشرج (PR Exam: مستقيم فارغ أو ورم ساد أو دم)!",
    "steps": [
      {
        "stageTitleEn": "1. Drip & Suck Resuscitation & Hernia Check",
        "patientSay": "بطني منفوخة زي الطبل وبترجّع أخضر ومفيش لا حمام ولا ريح بيعدي خالص من يومين يا دكتور، وعامل عملية استكشاف قديمة.",
        "systemAsk": "ما هي خطوات التدبير الأولي في استقبال الجراحة؟",
        "clinicalNote": "NPO + Nasogastric Tube (NGT decompression) + IV Fluids & Electrolyte (K+) replacement + Check hernial orifices + Abdominal X-ray/CT & Surgical consult.",
        "rxTip": "💊 قاعدة Drip & Suck بالاستقبال:\n• صيام NPO + تركيب Ryle مفتوح لكيس جمع + قسطرة بولية.\n• محاليل Ringer/Saline وتعويض البوتاسيوم + فحص الفتق والشرج + طلب أشعة بطن واقف ونائم واستدعاء الجراحة!",
        "options": [
          {
            "text": "تطبيق بروتوكول (NPO + تركيب رايل NGT للتفريغ + محاليل وريدية وتعويض الأملاح)، فحص فتحات الفتق والشرج، وطلب أشعة البطن واستدعاء الجراحة",
            "correct": true,
            "feedback": "✅ تدبير جراحي أولي متكامل يحمي المريض من الصدمة والارتجاع الرئوي!"
          },
          {
            "text": "إعطاؤه شربة زيت خروع وحقن ميتوكلوبراميد لتحريك الأمعاء المسدودة بالقوة",
            "correct": false,
            "feedback": "❌ خطأ خطير قد يؤدي لانثقاب الأمعاء المنتفخة فوق مكان السدة!"
          },
          {
            "text": "صرفه للمنزل بأقراص فحم للمغص والانتفاخ",
            "correct": false,
            "feedback": "❌ التوقف التام عن البراز والريح مع القيء الأخضر يعني انسداداً معوياً حاداً يستلزم حجزاً جراحياً."
          }
        ]
      }
    ],
    "stationNumber": 44,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-obstruction_chk_1",
            "textEn": "1. Drip & Suck Resuscitation & Hernia Check",
            "textAr": "تطبيق بروتوكول (NPO + تركيب رايل NGT للتفريغ + محاليل وريدية وتعويض الأملاح)، فحص فتحات الفتق والشرج، وطلب أشعة البطن واستدعاء الجراحة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-perforated-ulcer",
    "specialty": "surg",
    "complaintTag": "abdomen",
    "keywords": "قرحة معدة مثقوبة تخشب البطن هواء تحت الحجاب الحاجز مسكنات جراحة عاجلة perforated peptic ulcer",
    "difficultyAr": "طوارئ الجراحة القصوى",
    "titleAr": "انثقاب قرحة المعدة والاثني عشر (Perforated Peptic Ulcer)",
    "titleEn": "Perforated Viscous - Board-like Abdomen & Pneumoperitoneum",
    "patientProfile": {
      "name": "عم ربيع",
      "age": "53 سنة (يتناول مسكنات كثيرة لظهره)",
      "chiefComplaint": "ألم بطني صاعق مفاجئ بدأ في فم المعدة وانتشر لكل البطن"
    },
    "vitals": {
      "bp": "92/60",
      "hr": "122 bpm",
      "rr": "26 /min",
      "temp": "37.9°C",
      "spo2": "96%"
    },
    "emtiazologyRx": [
      "1️⃣ الفحص السريري الكاشف: بطن صلبة متخشبة كاللوح الخشبي (Board-like Rigidity) والمريض لا يستطيع الحركة أو أخذ نفس عميق.",
      "2️⃣ الأشعة الحاسمة في دقيقتين: أشعة صدر في وضع الوقوف (Erect Chest X-Ray) تُظهر هلال هواء حر تحت الحجاب الحاجز (Free Air Under Diaphragm - Pneumoperitoneum)!",
      "3️⃣ التجهيز الفوري للعمليات (Graham Patch Repair): NPO + رايل NGT + قسطرة بولية + إنعاش بمحاليل رينجر/ملح + فيالين Controloc 80mg IV + مضاد حيوي وريدي واسع الطيف (Ceftriaxone + Flagyl + مسكن وريدي) ودخول غرفة العمليات!"
    ],
    "redFlags": [
      "طلب أشعة بطن وهو مستلقٍ فقط (Supine) قد يُخفي الهواء الحر؛ اطلب دائماً Erect Chest X-Ray (أو Lateral Decubitus لو لا يستطيع الوقوف)!"
    ],
    "clinicalPearls": "هواء تحت الحجاب الحاجز (Air under diaphragm) في أشعة الصدر الواقف مع بطن خشبية = انثقاب عضو أجوف وجراحة استكشاف فورية!",
    "steps": [
      {
        "stageTitleEn": "1. Erect CXR & Pre-op Resuscitation",
        "patientSay": "أنا باخد مسكنات كتير لظهري، وفجأة من ساعتين حسيت بخنجر اتغرس في بطني كلها ومش قادر أتحرك سنتي!",
        "systemAsk": "بطن المريض متخشبة تماماً كاللوح الخشبي (Board-like rigidity) وضغطه 92/60. ما الأشعة السريعة الحاسمة وخطة الإنقاذ؟",
        "clinicalNote": "Erect Chest X-ray for subdiaphragmatic free air + NPO, NGT, IV resuscitation, IV PPI, IV broad-spectrum antibiotics & Emergent Surgical Repair.",
        "rxTip": "💊 اطلب Erect CXR + ركّب 2 كانيولا ومحاليل + رايل NGT + Controloc 80mg IV + Ceftriaxone 2g + Flagyl 500mg IV وبلغ الجراحة عمليات فورية!",
        "options": [
          {
            "text": "طلب أشعة صدر واقف (Erect CXR) لرؤية الهواء تحت الحجاب الحاجز، مع إنعاش فوري بالمحاليل، تركيب رايل، إعطاء Controloc ومضادات وريدية واسعة، وإدخاله العمليات الجراحية فوراً",
            "correct": true,
            "feedback": "✅ تشخيص جراحي حاسم وتجهيز منقذ للحياة!"
          },
          {
            "text": "طلب منظار معدة علوي ونفخ المعدة بالهواء للتأكد من القرحة",
            "correct": false,
            "feedback": "❌ ممنوع منعاً باتاً! المنظار ممنوع تماماً في القرحة المثقوبة لأنه يضخ هواءً وبكتيريا داخل تجويف البريتون!"
          },
          {
            "text": "إعطاؤه شراب حموضة وصرفه للمنزل",
            "correct": false,
            "feedback": "❌ التهاب البريتون الكيميائي والبكتيري الناتج عن الانثقاب قاتل بدون جراحة."
          }
        ]
      }
    ],
    "stationNumber": 45,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-perforated-ulcer_chk_1",
            "textEn": "1. Erect CXR & Pre-op Resuscitation",
            "textAr": "طلب أشعة صدر واقف (Erect CXR) لرؤية الهواء تحت الحجاب الحاجز، مع إنعاش فوري بالمحاليل، تركيب رايل، إعطاء Controloc ومضادات وريدية واسعة، وإدخاله العمليات الجراحية فوراً",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-burns",
    "specialty": "surg",
    "complaintTag": "trauma",
    "keywords": "حروق الدرجة الثانية والثالثة معادلة باركلاند محلول رينجر اختناق دخان burns parkland formula",
    "difficultyAr": "طوارئ الحروق والتجميل",
    "titleAr": "الحروق الكبرى ومعادلة باركلاند (Major Thermal Burns)",
    "titleEn": "Acute Major Burn - Airway & Parkland Fluid Formula",
    "patientProfile": {
      "name": "ياسر فوزي",
      "age": "30 سنة (الوزن 80 كجم)",
      "chiefComplaint": "حروق من الدرجة الثانية العميقة بالصدر والبطن والذراع الأيمن كاملين (حوالي 25% من الجسم) منذ ساعة"
    },
    "vitals": {
      "bp": "105/68",
      "hr": "116 bpm",
      "rr": "22 /min",
      "temp": "36.5°C",
      "spo2": "97%"
    },
    "emtiazologyRx": [
      "1️⃣ افحص مجرى الهواء أولاً (Inhalation Injury): لو الحرق في مكان مغلق، مع شياط بشعر الأنف أو سواد حول الفم وبلغم كربوني أو بحة صوت -> تنبيب حنجري مبكر فوراً (Early Intubation) قبل أن تتورم الحنجرة وتغلق تماماً!",
      "2️⃣ معادلة باركلاند للسوائل (Parkland Formula - تُحسب للدرجة الثانية والثالثة فقط، ولا تُحسب حروق الدرجة الأولى الحمراء السطحية!): 4 مل × الوزن (كجم) × نسبة الحرق (%TBSA) من محلول Ringer’s Lactate! يُعطى نصف الكمية في أول 8 ساعات محسوبة من وقت حدوث الحرق (وليس وقت وصوله!)، والنصف الثاني في الـ 16 ساعة التالية (الهدف: إدرار بول 0.5 مل/كجم/ساعة).",
      "3️⃣ تبريد الحرق بماء جارٍ فاتر (وليس ثلجاً!) ونزع الخواتم والساعات قبل التورم + تسكين بـ Morphine IV (وليس عضل!) + مصل تيتانوس وتغطية بشاش فازلين معقم (بدون معجون أسنان ولا مضادات حيوية وريدية وقائية!)."
    ],
    "redFlags": [
      "تأخير التنبيب الحنجري في مريض لديه بحة صوت وحروق بالوجه وبلغم أسود؛ بعد ساعتين ستتورم الحنجرة ويستحيل إدخال الأنبوبة!",
      "وضع ثلج مباشر على الحرق أو نسيان خلع الخواتم والأساور التي تحبس الدم عن الأصابع!"
    ],
    "clinicalPearls": "مثال حسبة حالتنا (80 كجم × 25% × 4 مل) = 8,000 مل رينجر لاكتات في 24 ساعة -> يأخذ نصفها (4,000 مل) في أول 8 ساعات من وقت الحرق (وبما أنه تأخر ساعة، يأخذ الـ 4 لترات خلال الـ 7 ساعات المتبقية!).",
    "steps": [
      {
        "stageTitleEn": "1. Airway Check & Exact Parkland Calculation",
        "patientSay": "اتدلقت عليه مية مغلية من ساعة بالظبط، وزنه 80 كجم ونسبة حروق الدرجة الثانية 25% (الجذع الأمامي 18% + ذراع كامل ~7-9%)، وصوته طبيعي بعيداً عن الوجه.",
        "systemAsk": "احسب كمية ونوع المحلول الوريدي وفق معادلة باركلاند، وكيف تُقسم؟",
        "clinicalNote": "Parkland = 4 mL x 80 kg x 25% = 8,000 mL Ringer's Lactate -> Give 4,000 mL over the remaining 7 hours (first 8h from time of burn) + Foley catheter & IV analgesia.",
        "rxTip": "💊 حسبة باركلاند بالورقة والقلم:\n• 4 × 80 × 25 = 8000 مل Ringer's Lactate.\n• أول 4000 مل تخلص خلال الساعات الـ 7 الباقية من أول 8 ساعات، والـ 4000 مل الثانية على 16 ساعة + خلع أي خواتم + Morphine IV + Tetanus toxoid!",
        "options": [
          {
            "text": "8000 مل محلول Ringer's Lactate (يُعطى نصفها 4000 مل خلال الـ 7 ساعات المتبقية من أول 8 ساعات من وقت الحرق، و4000 مل في الـ 16 ساعة التالية) مع قسطرة بولية وتسكين وريدي وتيتانوس",
            "correct": true,
            "feedback": "✅ حسبة باركلاند دقيقة 100% من وقت حدوث الحرق!"
          },
          {
            "text": "إعطاء 8000 مل جلوكوز 5% دفعة واحدة مع مضاد حيوي وريدي ووضع ثلج مباشر",
            "correct": false,
            "feedback": "❌ خطأ ثلاثي: يُستخدم Ringer's Lactate وليس الجلوكوز، ولا يُوضع ثلج، ولا تُعطى مضادات وريدية وقائية روتينياً للحروق!"
          },
          {
            "text": "حقن المسكن في العضل والاكتفاء بشرب العصائر",
            "correct": false,
            "feedback": "❌ في الحروق الكبرى امتصاص العضل مضطرب جداً (يُعطى المسكن IV فقط)، والحرق 25% يتطلب محاليل باركلاند."
          }
        ]
      }
    ],
    "stationNumber": 46,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-burns_chk_1",
            "textEn": "1. Airway Check & Exact Parkland Calculation",
            "textAr": "8000 مل محلول Ringer's Lactate (يُعطى نصفها 4000 مل خلال الـ 7 ساعات المتبقية من أول 8 ساعات من وقت الحرق، و4000 مل في الـ 16 ساعة التالية) مع قسطرة بولية وتسكين وريدي وتيتانوس",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-dog-bite",
    "specialty": "surg",
    "complaintTag": "trauma",
    "keywords": "عضة كلب عقر الكلب مصل السعار تطعيم الكلب تيتانوس اوجمنتين عدم خياطة الجرح dog bite rabies vaccine",
    "difficultyAr": "طوارئ الاستقبال والحوادث",
    "titleAr": "عقر الكلب وبروتوكول السعار (Dog Bite & Rabies PEP)",
    "titleEn": "Animal Bite Management - Wound Care, Augmentin & Rabies",
    "patientProfile": {
      "name": "زياد هيثم",
      "age": "14 سنة",
      "chiefComplaint": "عضة كلب ضال نازفة في اليد اليمنى منذ نصف ساعة"
    },
    "vitals": {
      "bp": "115/75",
      "hr": "96 bpm",
      "rr": "18 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ أهم خطوة موضعية (تقتل فيروس السعار بنسبة كبيرة جداً!): غسيل الجرح فوراً بماء جارٍ غزير وصابون لمدة 15 دقيقة متواصلة ثم بيتادين مائي!",
      "2️⃣ قاعدة خياطة عضة الكلب (خصوصاً باليد!): ممنوع الخياطة الأولية المحكمة لجرح عضة الكلب! يُترك مفتوحاً للتصريف (إلا جروح الوجه المشوهة فتقرب بغرز متباعدة فقط بعد حقن المصل المناعي بداخلها!).",
      "3️⃣ تطعيم ومصل السعار (Category III - أي جرح أدمى الجلد): تطعيم السعار (Rabies Vaccine) في عضلة الكتف Deltoid (ممنوع عضلة الإلية!) في الأيام (0، 3، 7، 14 — و28 لو ناقص المناعة) + المصل المناعي الجاهز (RIG - Rabies Immunoglobulin 20 IU/kg) يُحقن حول وداخل الجرح!",
      "4️⃣ المضاد الحيوي رقم 1 لعضات الحيوانات والإنسان (يغطي Pasteurella): Augmentin 1g كل 12 ساعة لمدة 5–7 أيام + تحديث تطعيم التيتانوس!"
    ],
    "redFlags": [
      "تقفيـل وخياطة عضة كلب في اليد بغرز محكمة يحبس فيروس السعار وبكتيريا Pasteurella فيسبب صديداً مدمراً للأوتار!",
      "حقن تطعيم السعار في عضلة الإلية (Gluteal) يقلل تكوين الأجسام المضادة ويفشل التطعيم؛ يُحقن في الكتف (Deltoid) أو فخذ الرضيع فقط!"
    ],
    "clinicalPearls": "مرض السعار (Rabies) إذا ظهرت أعراضه فنسبة الوفاة 100%؛ أما إذا طُبق الغسيل 15 دقيقة بالماء والصابون + التطعيم والمصل (PEP) فور العضة فنسبة الوقاية تقترب من 100%!",
    "steps": [
      {
        "stageTitleEn": "1. 15-Min Soap Wash, Open Wound, Rabies PEP & Augmentin",
        "patientSay": "كلب شارع عض إيد ابني ونزفت دم من نص ساعة يا دكتور، خيّطهاله بسرعة والنبي!",
        "systemAsk": "ما هو البروتوكول الكامل الصحيح للتعامل مع عضة الكلب الدامية في اليد؟",
        "clinicalNote": "15-min soap & running water irrigation + Leave hand bite OPEN (no primary suturing) + Rabies Vaccine (Days 0,3,7,14 in Deltoid) + RIG infiltrated in wound + Augmentin + Tetanus.",
        "rxTip": "💊 بروتوكول عقر الكلب الكامل بالاستقبال:\n• اغسل بالماء والصابون 15 دقيقة ولا تخيط جرح اليد!\n• حوّله لمركز المصل واللقاح لأخذ Rabies Vaccine (بالكتف أيام 0-3-7-14) + مصل RIG موضعياً بالجرح + تيتانوس + اكتب Augmentin لمدة 5-7 أيام!",
        "options": [
          {
            "text": "غسيل الجرح بالماء الجاري والصابون 15 دقيقة، عدم خياطة جرح اليد، إعطاء تطعيم السعار بالكتف (أيام 0،3،7،14) مع حقن مصل السعار (RIG) بالجرح، ووصف Augmentin ومصل التيتانوس",
            "correct": true,
            "feedback": "✅ بروتوكول عقر الكلب القياسي الكامل بدون ولا غلطة!"
          },
          {
            "text": "خياطة جرح اليد بغرز تجميلية محكمة وإعطاء تطعيم السعار في عضلة المقعدة",
            "correct": false,
            "feedback": "❌ خطأ مزدوج كارثي: خياطة عضة اليد تسبب خراريج عميقة، والحقن في المقعدة يفشل تطعيم السعار!"
          },
          {
            "text": "انتظار 10 أيام بدون تطعيم إذا كان كلب شارع هارباً غير تحت الملاحظة",
            "correct": false,
            "feedback": "❌ الكلب الضال الهارب يُبدأ معه التطعيم والمصل فوراً في اليوم صفر دون تأخير ساعة واحدة!"
          }
        ]
      }
    ],
    "stationNumber": 47,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-dog-bite_chk_1",
            "textEn": "1. 15-Min Soap Wash, Open Wound, Rabies PEP & Augmentin",
            "textAr": "غسيل الجرح بالماء الجاري والصابون 15 دقيقة، عدم خياطة جرح اليد، إعطاء تطعيم السعار بالكتف (أيام 0،3،7،14) مع حقن مصل السعار (RIG) بالجرح، ووصف Augmentin ومصل التيتانوس",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-tetanus",
    "specialty": "surg",
    "complaintTag": "trauma",
    "keywords": "مسمار مصدي جرح ملوث تيتانوس توكسويد اميونوجلوبولين tetanus wound prophylaxis",
    "difficultyAr": "طوارئ الحوادث",
    "titleAr": "الجروح الملوثة وجدول التيتانوس (Dirty Wound & Tetanus)",
    "titleEn": "Puncture Wound & Tetanus Toxoid vs TIG Rules",
    "patientProfile": {
      "name": "محسن سيد",
      "age": "36 سنة (عامل بناء)",
      "chiefComplaint": "دخل مسمار صدئ ملوث بالتراب في باطن قدمه منذ ساعة ولا يتذكر تطعيماته منذ الطفولة"
    },
    "vitals": {
      "bp": "125/80",
      "hr": "84 bpm",
      "rr": "16 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ تنظيف الجرح جيداً بمحلول ملح وإزالة أي شوائب أو أنسجة ميتة وعدم خياطة الجروح الوخزية العميقة.",
      "2️⃣ جدول التيتانوس الذهبي (احفظه صم لشيفت الجراحة!):",
      "• جرح نظيف بسيط: يحتاج جرعة منشطة (Tetanus Toxoid / Td) فقط لو مر > 10 سنوات على آخر جرعة (أو غير مطعم)، ولا يحتاج مصل TIG أبداً!",
      "• جرح ملوث/وخزي/مسمار/تراب/حرق: إذا كان مطعماً بالكامل (3 جرعات فأكثر) نعطي Toxoid فقط لو مر > 5 سنوات (بدون TIG). أما إذا كان غير معروف التطعيم أو أخذ أقل من 3 جرعات -> نُعطي الاثنين معاً في ذراعين مختلفين: حقنة التطعيم (Tetanus Toxoid) + المصل الجاهز (TIG - Tetanus Immunoglobulin 250 IU IM)!"
    ],
    "redFlags": [
      "الاعتماد على اختبار حساسية مصل الخيل القديم بدلاً من معرفة متى نعطي التوكسويد ومتى نضيف الـ Human TIG!",
      "خياطة جرح المسمار الوخزي تخلق بيئة لاهوائية مثالية لنمو بكتيريا التيتانوس و Pseudomonas!"
    ],
    "clinicalPearls": "مسمار اخترق الكوتشي المطاطي لباطن القدم: البكتيريا المشهورة التي تسكن نعل الأحذية وتصيب عظم القدم هي Pseudomonas aeruginosa!",
    "steps": [
      {
        "stageTitleEn": "1. Dirty Puncture Wound & Unknown Immunization Status",
        "patientSay": "دست على مسمار مصدي في الموقع من ساعة يا دكتور ومش فاكر إني خدت تطعيمات من وأنا طفل خالص.",
        "systemAsk": "جرح وخزي ملوث + تاريخ تطعيم غير معروف. ماذا يجب أن يأخذ المريض للوقاية من التيتانوس؟",
        "clinicalNote": "Dirty/puncture wound + Unknown or <3 prior doses -> Give BOTH Tetanus Toxoid vaccine (Td/Tdap) AND Tetanus Immunoglobulin (TIG 250 IU IM) at separate sites + clean wound!",
        "rxTip": "💊 جرح ملوث + مش عارف تطعيماته = يأخذ الاثنين معاً (Toxoid في ذراع + TIG 250 IU في الذراع الآخر) مع غسيل الجرح جيداً وترك الوخز مفتوحاً!",
        "options": [
          {
            "text": "غسيل وتنظيف الجرح جيداً دون خياطته، وإعطاؤه تطعيم التيتانوس (Toxoid) بالإضافة إلى المصل المناعي الجاهز (TIG 250 IU IM) في موضعين منفصلين",
            "correct": true,
            "feedback": "✅ تطبيق سليم 100% لجدول الوقاية من التيتانوس!"
          },
          {
            "text": "لا يحتاج أي مصل أو تطعيم طالما المسمار خرج من القدم",
            "correct": false,
            "feedback": "❌ أبواغ التيتانوس اللاهوائية دخلت بالفعل في عمق الأنسجة وقد تسبب الكزاز القاتل!"
          },
          {
            "text": "خياطة فتحة المسمار بغرزة محكمة لمنع خروج الدم",
            "correct": false,
            "feedback": "❌ إغلاق الجرح الوخزي الملوث يحبس البكتيريا اللاهوائية بالداخل."
          }
        ]
      }
    ],
    "stationNumber": 48,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-tetanus_chk_1",
            "textEn": "1. Dirty Puncture Wound & Unknown Immunization Status",
            "textAr": "غسيل وتنظيف الجرح جيداً دون خياطته، وإعطاؤه تطعيم التيتانوس (Toxoid) بالإضافة إلى المصل المناعي الجاهز (TIG 250 IU IM) في موضعين منفصلين",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-compartment",
    "specialty": "surg",
    "complaintTag": "trauma",
    "keywords": "متلازمة الحيز العضلي جبس ضيق الم شديد بالساق بعد كسر فك الجبس compartment syndrome fasciotomy",
    "difficultyAr": "طوارئ العظام القصوى",
    "titleAr": "متلازمة الحيز العضلي الحاد (Acute Compartment Syndrome)",
    "titleEn": "Acute Compartment Syndrome - Split Cast & Fasciotomy",
    "patientProfile": {
      "name": "مصطفى أشرف",
      "age": "24 سنة",
      "chiefComplaint": "صراخ وألم جنوني لا يستجيب للمورفين في ساقه المجبسة بعد كسر القصبة بـ 6 ساعات"
    },
    "vitals": {
      "bp": "135/85",
      "hr": "115 bpm",
      "rr": "22 /min",
      "temp": "37.2°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ العلامة الأبكر والأهم على الإطلاق: ألم لا يتناسب مع الإصابة (Pain out of proportion) وألم رهيب عند ثني أو فرد أصابع القدم سلبياً (Pain on Passive Stretch)! (لا تنتظر اختفاء النبض Pulselessness لأنه علامة موت الطرف المتأخرة!).",
      "2️⃣ الإجراء الفوري بالثانية: شق وفك الجبس والقطن بالكامل حتى يظهر الجلد (Split cast & padding completely down to skin) + وضع الساق في مستوى القلب (لا ترفعها عالياً فوق القلب لأن الرفع يقلل التروية الشريانية أكثر!).",
      "3️⃣ استدعاء جراحة العظام فوراً لعمل شق اللفافة الجراحي العاجل (Emergency Fasciotomy) قبل مرور 6 ساعات لتجنب بتر الساق!"
    ],
    "redFlags": [
      "قولك 'النبض شغال في وش الرجل يبقى الجبس كويس واديله مسكن تاني'! النبض يظل محسوساً في الـ Compartment Syndrome حتى تموت العضلات تماماً!"
    ],
    "clinicalPearls": "في الـ Compartment Syndrome: اقطع الجبس والقطن حتى ترى الجلد بعينك، وضع الساق في مستوى السرير (Heart level) وليس مرفوعة على مخدات عالية، وادخل العمليات فوراً!",
    "steps": [
      {
        "stageTitleEn": "1. Pain on Passive Stretch & Immediate Cast Splitting",
        "patientSay": "ساقي هتنفجر جوة الجبس يا دكتور ومش مستحمل تحركلي صوابع رجلي ملي واحد رغم إني خدت حقنة مسكن قوية!",
        "systemAsk": "نبض القدم ما زال محسوساً ولكن الساق مشدودة والألم جنوني مع فرد الأصابع (Passive stretch). ما تصرفك الفوري؟",
        "clinicalNote": "Acute Compartment Syndrome -> Immediately split cast AND padding down to skin, keep limb at heart level (not elevated), and call Orthopedics for emergent Fasciotomy!",
        "rxTip": "💊 قص الجبس والقطن لحد الجلد فوراً + خلّي الرجل في مستوى القلب (لا ترفعها!) + استدعِ العظام لـ Emergency Fasciotomy فوراً!",
        "options": [
          {
            "text": "شق الجبس والقطن بالكامل حتى الجلد فوراً، وضع الساق بمستوى القلب (عدم رفعها)، واستدعاء جراحة العظام لعمل شق اللفافة الجراحي الطارئ (Fasciotomy)",
            "correct": true,
            "feedback": "✅ أنقذت ساق الشاب من نخر العضلات والبتر!"
          },
          {
            "text": "الاطمئنان طالما النبض موجود ورفع الساق على 3 وسائد وإعطاء مورفين إضافي",
            "correct": false,
            "feedback": "❌ خطأ كارثي! رفع الساق يقلل ضغط التروية، وانتظار غياب النبض يعني موت العضلات غير الرجعي."
          },
          {
            "text": "وضع كمادات ثلج فوق الجبس وصرفه للمنزل",
            "correct": false,
            "feedback": "❌ هذه طوارئ عظام جراحية بالثانية."
          }
        ]
      }
    ],
    "stationNumber": 49,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-compartment_chk_1",
            "textEn": "1. Pain on Passive Stretch & Immediate Cast Splitting",
            "textAr": "شق الجبس والقطن بالكامل حتى الجلد فوراً، وضع الساق بمستوى القلب (عدم رفعها)، واستدعاء جراحة العظام لعمل شق اللفافة الجراحي الطارئ (Fasciotomy)",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-shoulder",
    "specialty": "surg",
    "complaintTag": "trauma",
    "keywords": "خلع الكتف الامامي العصب الابطي اشعة قبل وبعد الرد shoulder dislocation axillary nerve",
    "difficultyAr": "طوارئ العظام",
    "titleAr": "خلع مفصل الكتف الأمامي (Anterior Shoulder Dislocation)",
    "titleEn": "Shoulder Dislocation - Neurovascular & X-Ray Rule",
    "patientProfile": {
      "name": "كابتن حازم",
      "age": "22 سنة",
      "chiefComplaint": "سقط على ذراعه المفرود في الملعب فحدث ألم شديد وتشوه بمفصل الكتف (Epaulette sign)"
    },
    "vitals": {
      "bp": "126/80",
      "hr": "96 bpm",
      "rr": "18 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ الفحص الإلزامي وتوثيقه قبل لمس الكتف (حماية طبية وقانونية!): افحص العصب الإبطي (Axillary Nerve) عبر الإحساس على جلد عضلة الدالية الجانبية (Regimental Badge Area) + النبض الكعبري (Radial Pulse)!",
      "2️⃣ أشعة عادية قبل الرد (للتأكد من الخلع واستبعاد كسر عنق العضد الجراحي الذي قد ينفصل بالشد!) + رد الكتف تحت تسكين وإرخاء عضلي مناسب + إعادة فحص العصب والنبض وأشعة تأكيدية بعد الرد + حامل ذراع (Sling)!"
    ],
    "redFlags": [
      "شد الكتف المخلوع بعنف بدون عمل أشعة أولاً (قد يكون معه كسر غير مزاح بعنق العضد فتفصله تماماً وتقطع الضفيرة العصبية!)، أو نسيان توثيق إحساس الـ Axillary nerve قبل وبعد الرد!"
    ],
    "clinicalPearls": "العصب الأشهر إصابة في خلع الكتف الأمامي هو العصب الإبطي (Axillary Nerve - افحص الإحساس أعلى الذراع من الخارج Regimental badge)!",
    "steps": [
      {
        "stageTitleEn": "1. Axillary Nerve Check & Pre/Post-Reduction X-Rays",
        "patientSay": "كتفي اتخلع وأنا بلعب كورة وماسك دراعي اليمين بإيدي التانية مش قادر أحركه!",
        "systemAsk": "يظهر تسطح الكتف (Loss of deltoid contour). ما التسلسل القياسي السليم في الاستقبال؟",
        "clinicalNote": "Check & document Axillary nerve sensation (regimental badge) + distal pulses -> Pre-reduction X-ray -> Gentle reduction under analgesia/sedation -> Re-check neurovascular & Post-reduction X-ray.",
        "rxTip": "💊 افحص ووثّق إحساس جلد الـ Deltoid (Axillary nerve) والنبض الأول -> اشعة عادية -> رد الكتف مع نائب العظام بعد تسكين جيد -> أعد فحص العصب والنبض واشعة بعد الرد!",
        "options": [
          {
            "text": "فحص وتوثيق إحساس العصب الإبطي (Regimental badge) والنبض الطرفي، عمل أشعة قبل الرد لاستبعاد الكسور، ثم الرد بتسكين مناسب وإعادة فحص العصب والأشعة بعد الرد",
            "correct": true,
            "feedback": "✅ خطوات عظام قياسية تحمي المريض وتحميك قانونياً!"
          },
          {
            "text": "شد الذراع بقوة مفاجئة فوراً بدون أشعة ولا فحص أعصاب",
            "correct": false,
            "feedback": "❌ قد يوجد كسر مصاحب بعنق العضد فينفصل تماماً أو يتأذى العصب الإبطي."
          },
          {
            "text": "تجبير الكتف على وضع الخلع لمدة شهر دون رده",
            "correct": false,
            "feedback": "❌ خلع الكتف الحاد يجب رده عاجلاً لتجنب تيبس المفصل وتلف العصب والأوعية."
          }
        ]
      }
    ],
    "stationNumber": 50,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-shoulder_chk_1",
            "textEn": "1. Axillary Nerve Check & Pre/Post-Reduction X-Rays",
            "textAr": "فحص وتوثيق إحساس العصب الإبطي (Regimental badge) والنبض الطرفي، عمل أشعة قبل الرد لاستبعاد الكسور، ثم الرد بتسكين مناسب وإعادة فحص العصب والأشعة بعد الرد",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-lgib",
    "specialty": "surg",
    "complaintTag": "bleeding",
    "keywords": "نزيف شرجي دم احمر مع البراز شرخ شرجي بواسير متجلطة دافلون ملين anal fissure hemorrhoids",
    "difficultyAr": "عيادة وطوارئ الجراحة",
    "titleAr": "نزيف وألم الشرج الحاد (Thrombosed Pile vs Anal Fissure)",
    "titleEn": "Acute Anorectal Pain & Bleeding Triage",
    "patientProfile": {
      "name": "أستاذة مروة",
      "age": "31 سنة",
      "chiefComplaint": "ألم شرجي كالزجاج المكسور أثناء وبعد التبرز بساعات مع قطرات دم أحمر على المناديل بعد إمساك"
    },
    "vitals": {
      "bp": "118/75",
      "hr": "82 bpm",
      "rr": "16 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ التفريق السريع: دم أحمر بدون ألم مع التبرز = بواسير داخلية؛ ألم رهيب كالزجاج يستمر ساعات بعد التبرز مع خط دم أحمر = شرخ شرجي حاد (Acute Anal Fissure - غالباً بالخط الخلفي الساعة 6)؛ ألم نابض مستمر مع حرارة وتورم محمر حول الشرج = خراج شرجي (Perianal Abscess -> يحتاج فتح وتصريف جراحي وليس مضاداً فقط!).",
      "2️⃣ روشتة الشرخ الشرجي الحاد (هدفها فك تشنج العضلة العاصرة وتليين البراز!): مرهم GTN 0.2% أو Diltiazem 2% موضعي (يرخي العضلة فيلتئم الشرخ!) + دهان مخدر موضعي قبل الحمام بـ 10 دقائق (Lignocaine gel/Proctoglyvenol) + ملين لطيف (Duphalac 15ml مرتين) + مغاطس ماء دافئ (Sitz bath) وألياف ومياه كثيرة!"
    ],
    "redFlags": [
      "إدخال إصبعك لعمل فحص شرجي عنيف (PR Exam) لمريض شرخ شرجي حاد بدون تخدير يسبب ألماً لا يُحتمل؛ افحص بالنظر برفق أولاً!",
      "نزيف شرجي أو أنيميا نقص حديد في شخص فوق 45-50 سنة: لا تقل 'مجرد بواسير' قبل عمل منظار قولون لاستبعاد أورام القولون!"
    ],
    "clinicalPearls": "لو حضر مريض بـ خراج حول الشرج (Perianal Abscess): القاعدة الجراحية تقول (Where there is pus, let it out!) يحتاج فتحاً جراحياً وتصريفاً عاجلاً قبل أن يتحول لناسور معقد أو غرغرينا Fournier!",
    "steps": [
      {
        "stageTitleEn": "1. Gentle Inspection & Acute Anal Fissure Regimen",
        "patientSay": "بحس بسكاكين وإزاز وقت الحمام والوجع بيفضل شغال ساعتين تلاتة بعده مع نقطتين دم أحمر فاتح، وبخاف أدخل الحمام!",
        "systemAsk": "بالفحص الظاهري اللطيف يوجد شرخ سطحي بالخط الخلفي ولا يوجد خراج. ما هي خطة العلاج؟",
        "clinicalNote": "Avoid painful forceful PR exam in acute fissure! Prescribe Warm Sitz baths + Stool softener (Lactulose) + Topical sphincter relaxant (GTN 0.2% / Diltiazem) + Lidocaine gel.",
        "rxTip": "💊 روشتة الشرخ الحاد المريحة جداً:\n• مغطس ماء دافئ 15 دقيقة 3 مرات + شراب Duphalac لتليين الإخراج + مرهم Diltiazem 2% أو GTN 0.2% موضعي + مخدر موضعي قبل التبرز.",
        "options": [
          {
            "text": "تجنب الفحص الإصبعى العنيف المؤلم، ووصف مغاطس ماء دافئ، ملين للبراز (Lactulose)، ومرهم مرخٍ للعضلة العاصرة (Diltiazem/GTN) مع مخدر موضعي وألياف",
            "correct": true,
            "feedback": "✅ روشتة شافية تجنّب المريضة الجراحة في أكثر من 85% من الشروخ الحادة!"
          },
          {
            "text": "إدخال منظار شرجي صلب بدون مخدر وإعطاؤها أقراص حديد مسببة للإمساك",
            "correct": false,
            "feedback": "❌ مؤلم جداً والحديد الفموي يزيد الإمساك فيفاقم الشرخ."
          },
          {
            "text": "وصف كورس مضاد حيوي قوي لمدة أسبوعين للشرخ البسيط",
            "correct": false,
            "feedback": "❌ الشرخ الشرجي الحاد جرح إقفاري بتشنج العضلة وليس عدوى بكتيرية (إلا لو وُجد خراج)."
          }
        ]
      }
    ],
    "stationNumber": 51,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-lgib_chk_1",
            "textEn": "1. Gentle Inspection & Acute Anal Fissure Regimen",
            "textAr": "تجنب الفحص الإصبعى العنيف المؤلم، ووصف مغاطس ماء دافئ، ملين للبراز (Lactulose)، ومرهم مرخٍ للعضلة العاصرة (Diltiazem/GTN) مع مخدر موضعي وألياف",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-hernia",
    "specialty": "surg",
    "complaintTag": "abdomen",
    "keywords": "فتق مختنق فتق اربي سري لا يرتد احمرار والم شديد جراحة عاجلة strangulated hernia",
    "difficultyAr": "طوارئ الجراحة العامة",
    "titleAr": "الفتق المختنق الحاد (Strangulated Hernia)",
    "titleEn": "Strangulated Hernia - Never Push Necrotic Bowel Back!",
    "patientProfile": {
      "name": "عم جابر",
      "age": "63 سنة",
      "chiefComplaint": "فتق إربي قديم خرج منذ 8 ساعات وأصبح متحجراً ومؤلماً جداً والجلد فوقه أحمر داكن مع قيء"
    },
    "vitals": {
      "bp": "105/68",
      "hr": "116 bpm",
      "rr": "22 /min",
      "temp": "38.2°C",
      "spo2": "97%"
    },
    "emtiazologyRx": [
      "1️⃣ قانون الجراحة الحديدي: إذا ظهرت أي علامة اختناق بالفتق (ألم مستمر شديد، إيلام حاد باللمس، احمرار/سخونة الجلد فوقه، حرارة، أو انسداد معوي > 6 ساعات) -> ممنوع منعاً باتاً محاولة رده باليد (NO Taxis!)؛ لأنك ستدفع أمعاء ميتة متغرغرنة إلى داخل البطن فيموت المريض بالتهاب البريتون!",
      "2️⃣ التجهيز الفوري للعمليات: NPO + رايل NGT + محاليل رينجر/ملح + مضاد حيوي وريدي (Ceftriaxone + Flagyl) + دخول العمليات فوراً!"
    ],
    "redFlags": [
      "الضغط القوي لرد فتق مختنق متغير اللون (Reduction en masse of necrotic bowel) هو خطأ قاتل في استقبال الجراحة!"
    ],
    "clinicalPearls": "الفتق المنحشر البسيط الحديث جداً بدون أي علامات اختناق (Incarcerated < 4h بدون احمرار ولا حرارة ولا بريتون) يمكن لنائب الجراحة فقط تجربة رده برفق بعد تسكين؛ أما المختنق (Strangulated) فمكانه غرفة العمليات فوراً!",
    "steps": [
      {
        "stageTitleEn": "1. Contraindication to Manual Reduction & Urgent Surgery",
        "patientSay": "الفتق نزل من الصبح ومرديش يدخل تاني زي كل مرة، ودلوقتي لونه محمرّ ومولع نار وبرجّع!",
        "systemAsk": "الفتق مشدود جداً ومؤلم باللمس والجلد محمر والحرارة 38.2°C. ما هو التصرف الصحيح؟",
        "clinicalNote": "Signs of strangulation (erythema, fever, severe tenderness, vomiting) = ABSOLUTE contraindication to manual reduction (Taxis)! Urgent surgical exploration!",
        "rxTip": "💊 إياك تحاول تزقه بإيدك لجوه! صوّمه NPO + ركّب كانيولا ومحاليل ورايل + Ceftriaxone & Flagyl IV واستدعِ الجراحة عمليات فورية!",
        "options": [
          {
            "text": "الامتناع التام عن محاولة رد الفتق باليد (No Taxis)، تصويم المريض وتركيب رايل ومحاليل ومضادات وريدية، وإدخاله غرفة العمليات الجراحية فوراً",
            "correct": true,
            "feedback": "✅ قرار جراحي سليم يحمي المريض من دفع أمعاء متغرغرنة داخل البطن!"
          },
          {
            "text": "الضغط بكلتا اليدين بقوة لإدخال الفتق داخل البطن في الاستقبال",
            "correct": false,
            "feedback": "❌ كارثة جراحية! الأمعاء المختنقة قد تنفجر أو تدخل ميتة للتجويف البريتوني."
          },
          {
            "text": "إعطاؤه كمادات دافئة ومسكن والعودة للعيادة بعد أسبوع",
            "correct": false,
            "feedback": "❌ الفتق المختنق غرغرينا معوية تتطور للانثقاب خلال ساعات."
          }
        ]
      }
    ],
    "stationNumber": 52,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-hernia_chk_1",
            "textEn": "1. Contraindication to Manual Reduction & Urgent Surgery",
            "textAr": "الامتناع التام عن محاولة رد الفتق باليد (No Taxis)، تصويم المريض وتركيب رايل ومحاليل ومضادات وريدية، وإدخاله غرفة العمليات الجراحية فوراً",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-head-trauma",
    "specialty": "neuro",
    "complaintTag": "trauma",
    "keywords": "اصابة الرأس خبطة دماغ نزيف فوق الام الجافية فترة صحو اشعة مقطعية مخ head trauma epidural hematoma lucid interval",
    "difficultyAr": "طوارئ المخ والأعصاب والحوادث",
    "titleAr": "إصابة الرأس وفترة الصحو الخادعة (Head Trauma & EDH)",
    "titleEn": "Acute Head Injury - Lucid Interval & Urgent Brain CT",
    "patientProfile": {
      "name": "سيف الدين",
      "age": "20 سنة",
      "chiefComplaint": "ارتطمت جانب رأسه بحادث، أغمي عليه دقيقة ثم أفاق وتحدث ساعتين، والآن بدأ يصدع بشدة ويتقيأ ويدخل في خمول!"
    },
    "vitals": {
      "bp": "165/95",
      "hr": "54 bpm",
      "rr": "12 /min",
      "temp": "37.0°C",
      "spo2": "96%"
    },
    "emtiazologyRx": [
      "1️⃣ السيناريو الكلاسيكي لنزيف فوق الأم الجافية (Epidural Hematoma - تمزق الشريان السحائي الأوسط MMA بكسر العظم الصدغي): فقدان وعي قصير -> فترة إفاقة خادعة يتحدث فيها طبيعياً (Lucid Interval) -> تدهور سريع بالوعي واتساع حدقة العين بنفس جهة النزيف!",
      "2️⃣ انتبه لثلاثية كوشينغ لارتفاع ضغط المخ الخطير (Cushing’s Triad): ارتفاع ضغط الدم + بطء ضربات القلب (Bradycardia 54!) + اضطراب التنفس!",
      "3️⃣ التدخل الفوري: تأمين مجرى الهواء والرقبة (C-spine collar + Intubation if GCS <= 8) + رفع رأس السرير 30 درجة + إعطاء Mannitol 20% (0.5–1 g/kg IV سريع) أو 3% Hypertonic Saline كجسر مؤقت لتقليل ضغط المخ + أشعة مقطعية بدون صبغة فوراً واستدعاء جراحة المخ والأعصاب لتفريغ النزيف!"
    ],
    "redFlags": [
      "الانخداع بـ 'فترة الصحو Lucid Interval' وصرف مصاب خبطة رأس فقد الوعي أو تقيأ مرتين دون عمل CT Brain وملاحظة!",
      "تركيب أنبوبة رايل من الأنف (Nasogastric) في مريض اشتباه كسر قاع الجمجمة (علامة عيني الراكون أو دم/سائل من الأنف والأذن) قد يجعل الأنبوبة تدخل المخ! تُركب من الفم (Orogastric) فقط!"
    ],
    "clinicalPearls": "عدسة محدبة الوجهين (Biconvex / Lens-shaped) في الـ CT = نزيف شرياني فوق الجافية (Epidural)؛ هلالي الشكل (Crescent / Banana-shaped) = نزيف وريدي تحت الجافية (Subdural)!",
    "steps": [
      {
        "stageTitleEn": "1. Lucid Interval, Cushing Triad & Emergent Neurosurgery",
        "patientSay": "المصاب اتخبط في جنب راسه وفقد الوعي ثواني وبعدين فاق واتكلم معانا ساعتين، وفجأة صدّع ورجّع ودلوقتي مدروخ وحدقة عينه اليمين وسعت!",
        "systemAsk": "الضغط 165/95 والنبض 54 (Cushing reflex) ومقياس الوعي GCS = 8. ما خطة الإنقاذ الفورية؟",
        "clinicalNote": "Epidural Hematoma with uncal herniation & GCS <=8 -> Secure airway (Intubate with C-spine protection), elevate head 30°, give IV Mannitol / 3% Saline, emergent Non-Contrast Brain CT & Immediate Neurosurgical evacuation!",
        "rxTip": "💊 GCS = 8 يعني (Eight = Intubate!) أمّن الرقبة وأنبوبة حنجرية + ارفع الرأس 30 درجة + علّق Mannitol 20% سريع لتخفيف الفتق الدماغي + CT Brain وجراحة مخ وأعصاب فورية!",
        "options": [
          {
            "text": "تأمين مجرى الهواء بالتنبيب مع حماية الفقرات العنقية (GCS 8)، رفع الرأس 30 درجة، إعطاء Mannitol 20% (أو ملح 3%) وريدياً، وعمل CT مخ عاجل مع استدعاء جراحة المخ والأعصاب فوراً",
            "correct": true,
            "feedback": "✅ إنقاذ مثالي لحالة فتق دماغي وشيك بنزيف فوق الأم الجافية!"
          },
          {
            "text": "عمل بذل قطني (Lumbar Puncture) في الاستقبال لمعرفة سبب الخمول",
            "correct": false,
            "feedback": "❌ قاتل فوراً! البذل القطني في وجود ارتفاع ضغط مخ ونزيف يسبب فتق جذع المخ وتوقف القلب بالحال!"
          },
          {
            "text": "تركيب أنبوبة أنفية معدية وإعطاؤه محاليل جلوكوز 5% مخففة",
            "correct": false,
            "feedback": "❌ الجلوكوز 5% يزيد وذمة المخ، والأنبوبة الأنفية ممنوعة في كسور الجمجمة."
          }
        ]
      }
    ],
    "stationNumber": 53,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-head-trauma_chk_1",
            "textEn": "1. Lucid Interval, Cushing Triad & Emergent Neurosurgery",
            "textAr": "تأمين مجرى الهواء بالتنبيب مع حماية الفقرات العنقية (GCS 8)، رفع الرأس 30 درجة، إعطاء Mannitol 20% (أو ملح 3%) وريدياً، وعمل CT مخ عاجل مع استدعاء جراحة المخ والأعصاب فوراً",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-diabetic-foot",
    "specialty": "surg",
    "complaintTag": "fever",
    "keywords": "قدم سكري التهاب خلوي غرغرينا رطبة صديد طقطقة غاز تحت الجلد diabetic foot necrotizing",
    "difficultyAr": "طوارئ الجراحة والباطنة",
    "titleAr": "عدوى القدم السكري المهددة للطرف (Diabetic Foot Emergency)",
    "titleEn": "Severe Diabetic Foot Infection / Wet Gangrene",
    "patientProfile": {
      "name": "الحاج مرزوق",
      "age": "62 سنة (مريض سكر غير منتظم)",
      "chiefComplaint": "تورم واحمرار وصديد رائحته كريهة بالقدم مع سواد بإصبع وسخونة 38.9°C"
    },
    "vitals": {
      "bp": "100/65",
      "hr": "114 bpm",
      "rr": "22 /min",
      "temp": "38.9°C",
      "spo2": "97%"
    },
    "emtiazologyRx": [
      "1️⃣ افحص ثلاث علامات تحدد مصير الساق: (1) النبض الشرياني ودوبلكس الشرايين، (2) وجود طقطقة هواء تحت الجلد (Crepitus / Gas gangrene على أشعة القدم العادية!)، (3) السكر والـ Ketones والـ Sepsis!",
      "2️⃣ الغرغرينا الرطبة أو الخراج العميق (Wet Gangrene / Deep Abscess): طوارئ جراحية! لا يكفي المضاد الحيوي وحده أبداً؛ يجب حجز المريض، ضبط السكر بالإنسولين، إعطاء مضادات وريدية واسعة تغطي الموجب والسالب واللاهوائيات (مثل Tazocin أو Meronem + Vancomycin، أو Ceftriaxone + Flagyl + Clindamycin)، وتنظيف جراحي فوري (Urgent Surgical Debridement & Drainage)!"
    ],
    "redFlags": [
      "صرف مريض قدم سكري لديه صديد عميق أو سواد رطب أو طقطقة غاز بمضاد حيوي أقراص وغيار بالبيت ينتهي ببتر فوق الركبة أو وفاة بتسمم الدم!"
    ],
    "clinicalPearls": "اطلب دائماً أشعة سينية عادية على القدم (Foot X-Ray) في طوارئ القدم السكري: تُظهر فقاعات الغاز في الأنسجة (Gas in soft tissue = جراحة فورية!) وتُظهر تآكل العظم (Osteomyelitis) أو جسم غريب مكسور بالقدم!",
    "steps": [
      {
        "stageTitleEn": "1. X-Ray for Soft-Tissue Gas, Broad IV Antibiotics & Surgical Debridement",
        "patientSay": "رجلي وارمة ومطلعة صديد ريحته وحشة أوي وصباعي الصغير اسودّ وسخنت النهاردة، والسكر 360!",
        "systemAsk": "بالفحص يوجد خراج بباطن القدم وغرغرينا رطبة بالإصبع. ما خطة الطوارئ الصحيحة؟",
        "clinicalNote": "Limb/life-threatening wet diabetic foot -> Foot X-ray (check gas/osteomyelitis), blood cultures, IV insulin/fluids, broad-spectrum IV antibiotics (covering G+, G-, anaerobes) & Urgent Surgical Debridement!",
        "rxTip": "💊 حجز جراحة فوري + أشعة قدم (للبحث عن Gas) + ضبط السكر بـ Actrapid ومحاليل + مضاد وريدي ثلاثي التغطية (مثل Tazocin أو Ceftriaxone + Flagyl + Vancomycin/Linezolid) + تنظيف وتصريف جراحي عاجل!",
        "options": [
          {
            "text": "حجز المريض فوراً، عمل أشعة على القدم (للبحث عن غاز بالأنسجة)، ضبط السكر والمحاليل، بدء مضادات حيوية وريدية واسعة الطيف، واستدعاء الجراحة للتنظيف والتصريف الجراحي العاجل",
            "correct": true,
            "feedback": "✅ تدخل حاسم ينقذ ساق وحياة المريض!"
          },
          {
            "text": "كتابة مرهم مضاد حيوي وكبسولات أموكسيسيلين للمنزل",
            "correct": false,
            "feedback": "❌ الغرغرينا الرطبة والصديد المحبوس ينتشران في ساعات بدون فتح وتنظيف جراحي!"
          },
          {
            "text": "نقع القدم السكرية في ماء ساخن جداً لتعقيمها",
            "correct": false,
            "feedback": "❌ مريض السكر فاقد الإحساس الطرفي (Neuropathy)؛ الماء الساخن يسبب حروقاً كارثية تضاعف البتر!"
          }
        ]
      }
    ],
    "stationNumber": 54,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-diabetic-foot_chk_1",
            "textEn": "1. X-Ray for Soft-Tissue Gas, Broad IV Antibiotics & Surgical Debridement",
            "textAr": "حجز المريض فوراً، عمل أشعة على القدم (للبحث عن غاز بالأنسجة)، ضبط السكر والمحاليل، بدء مضادات حيوية وريدية واسعة الطيف، واستدعاء الجراحة للتنظيف والتصريف الجراحي العاجل",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-battery",
    "specialty": "peds",
    "complaintTag": "peds_ob",
    "keywords": "بلع بطارية ساعة عملة معدنية طفل مريء ريالة منظار طارئ عسل button battery coin ingestion",
    "difficultyAr": "طوارئ الأطفال القصوى",
    "titleAr": "ابتلاع بطارية القرص في الأطفال (Button Battery Emergency)",
    "titleEn": "Esophageal Button Battery vs Coin Ingestion",
    "patientProfile": {
      "name": "الطفلة ليلى",
      "age": "3 سنوات",
      "chiefComplaint": "ابتلعت بطارية لعبة دائرية منذ ساعة وترفض البلع مع سيلان لعاب"
    },
    "vitals": {
      "bp": "95/60",
      "hr": "120 bpm",
      "rr": "24 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ أشعة عادية فوراً من الرقبة للبطن (Neck, Chest & Abdomen X-Ray AP + Lateral): كيف تفرق البطارية القاتلة عن العملة المعدنية العادية؟ البطارية تظهر لها حلقة مزدوجة (Double-ring / Halo sign) في الأمامي وحافة مدرجة في الجانبي!",
      "2️⃣ بطارية عالقة في المريء = أخطر طوارئ مناظير في الطب! تفرغ تياراً كهربائياً يحرق ويثقب المريء والأورطي خلال ساعتين فقط! تحتاج استخراجاً بالمنظار فوراً (< 2 ساعتين حتى لو الطفل أكل!).",
      "3️⃣ تريكة التوصيات الحديثة المذهلة (لو الطفل عمره > سنة واحدة وبلع البطارية منذ أقل من 12 ساعة وقادر يبلع ريثما يجهز المنظار): إعطاؤه 10 مل عسل نحل كل 10 دقائق (بحد أقصى 6 جرعات) يغلف البطارية ويقلل حرق المريء لحين دخول غرفة المنظار (ممنوع العسل تحت عمر سنة لخطر Botulism!)."
    ],
    "redFlags": [
      "قولك للأهل 'استنوا يومين تنزل في الحمام' بينما البطارية واقفة في المريء! البطارية في المريء تثقب جدار المريء للشريان الأورطي وتقتل الطفل بنزيف صاعق!"
    ],
    "clinicalPearls": "علامة الهالة المزدوجة (Double Halo Sign) في أشعة الصدر = Button Battery وليست عملة معدنية! استخراج فوري بالمنظار في أقل من ساعتين!",
    "steps": [
      {
        "stageTitleEn": "1. Double-Halo Sign & Immediate 2-Hour Endoscopic Removal",
        "patientSay": "بنتي عندها 3 سنين بلعت حجارة ساعة مدورة من ساعة ومش قادرة تبلع ريقها، والأشعة بيّنت جسم مدور بحلقتين جوة بعض (Double ring) واقف في المريء!",
        "systemAsk": "ما هو قرارك الفوري؟",
        "clinicalNote": "Button battery lodged in esophagus = Extreme emergency! Endoscopic removal within 2 hours (can give Honey 10ml q10min in child >1 yr while mobilizing endoscopy team).",
        "rxTip": "💊 طوارئ قصوى: استدعاء مناظير الجهاز الهضمي/الأنف والأذن لاستخراج البطارية بالمنظار فوراً (< ساعتين)! وبما أن عمرها > سنة يمكن إعطاء ملعقة عسل نحل لمعادلة القلوية الحارقة ريثما تدخل العمليات.",
        "options": [
          {
            "text": "استدعاء فريق المناظير فوراً لاستخراج البطارية العالقة بالمريء بشكل طارئ خلال أقل من ساعتين لمنع ثقب المريء والأورطي",
            "correct": true,
            "feedback": "✅ أنقذت حياة الطفلة! البطارية بالمريء تحرق الأنسجة كهربائياً وقلوياً في ساعتين."
          },
          {
            "text": "صرف الطفلة للمنزل وإطعامها قطناً أو خبزاً ومتابعة البراز بعد أسبوع",
            "correct": false,
            "feedback": "❌ خطأ قاتل! هذا مقبول أحياناً للعملة المعدنية التي وصلت للمعدة، أما البطارية في المريء فهي قاتلة خلال ساعات!"
          },
          {
            "text": "إعطاؤها دواء مقيئاً لإجبارها على التقيؤ",
            "correct": false,
            "feedback": "❌ ممنوع تماماً إحداث القيء في الأجسام الغريبة الكاوية أو البطاريات."
          }
        ]
      }
    ],
    "stationNumber": 55,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-battery_chk_1",
            "textEn": "1. Double-Halo Sign & Immediate 2-Hour Endoscopic Removal",
            "textAr": "استدعاء فريق المناظير فوراً لاستخراج البطارية العالقة بالمريء بشكل طارئ خلال أقل من ساعتين لمنع ثقب المريء والأورطي",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-febrile-seizure",
    "specialty": "peds",
    "complaintTag": "peds_ob",
    "keywords": "تشنجات حرارية اطفال سخونة دوريسف سيتال ديازيبام ميدازولام febrile convulsion",
    "difficultyAr": "طوارئ الأطفال",
    "titleAr": "التشنجات الحرارية في الأطفال (Febrile Convulsions)",
    "titleEn": "Simple vs Complex Febrile Seizure Management",
    "patientProfile": {
      "name": "الطفل آدم",
      "age": "18 شهراً (الوزن 11 كجم)",
      "chiefComplaint": "حرارة 39.3°C وتشنج عام بالجسم استمر دقيقتين وتوقف، والآن فاق ويبكي مع احتقان بالحلق"
    },
    "vitals": {
      "bp": "92/58",
      "hr": "130 bpm",
      "rr": "28 /min",
      "temp": "39.3°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ لو وصل الطفل وهو ما زال يتشنج واستمرت النوبة > 5 دقائق: ضعه على جنبه (Recovery position) + أكسجين + قِس السكر الفوري (RBS) + أوقف التشنج بـ Midazolam (Dormicum 0.1–0.2 mg/kg وريدي أو عضل/أنفي) أو Diazepam شرجي (0.5 mg/kg) أو وريدي بطيء (0.2 mg/kg).",
      "2️⃣ لو النوبة توقفت (أقل من 15 دقيقة، عامة للجسم كله، لم تتكرر خلال 24 ساعة، وعمر الطفل 6 شهور إلى 5 سنوات، وفحصه العصبي ورقبته سليمان تماماً بدون علامات سحايا) = Simple Febrile Seizure!",
      "3️⃣ علاج الـ Simple Febrile Seizure: خافض حرارة (Paracetamol 15 mg/kg أو Ibuprofen 10 mg/kg) + علاج سبب السخونة (التهاب أذن/لوز/نزلة) + طمأنة الأبوين وتثقيفهم بالإسعاف الأولي (وممنوع وصف أدوية صرع مستمرة مثل الديباكين للتشنج الحراري البسيط!)."
    ],
    "redFlags": [
      "تشنج في جهة واحدة من الجسم (Focal) أو استمر > 15 دقيقة أو تكرر في نفس اليوم = Complex Febrile Seizure، أو وجود تيبس بالرقبة/بقع نزفية/خمول مستمر = استبعد التهاب السحايا (Meningitis) فوراً!"
    ],
    "clinicalPearls": "التشنج الحراري البسيط (Simple Febrile Seizure) حميد جداً ولا يسبب تلفاً بالمخ ولا يحتاج رسم مخ (EEG) ولا أشعة مقطعية ولا أدوية صرع مزمنة!",
    "steps": [
      {
        "stageTitleEn": "1. Simple Febrile Seizure vs Meningitis Exclusion",
        "patientSay": "الأم مفزوعة: ابني سخن فجأة وشدّ جسمه كله دقيقتين وعينيه غربت وبعدين فكّ ودلوقتي بيعيط وصحصح أهو!",
        "systemAsk": "السكر 105، الطفل متيقظ تماماً بدون أي تيبس بالرقبة ولا بقع جلدية، ويوجد التهاب فيروسي بالحلق. ما خطتك؟",
        "clinicalNote": "Simple Febrile Seizure (<15m, generalized, once in 24h, normal neuro exam, no meningeal signs) -> Antipyretic, treat fever source, observe & reassure parents (No anticonvulsant maintenance!).",
        "rxTip": "💊 أعطِ خافض حرارة بجرعة الوزن (Cetal / Paracetamol 15 mg/kg) + افحص الأذن والحلق والرقبة بدقة لاستبعاد التهاب السحايا + طمّن الأم وعلمها وضعه على جنبه لو تكررت بدون وضع ملاعق بالفم!",
        "options": [
          {
            "text": "التأكد من سلامة الفحص العصبي واستبعاد علامات التهاب السحايا، إعطاء خافض حرارة بجرعة الوزن وعلاج سبب الحمى، وطمأنة وتثقيف الأم دون وصف أدوية صرع مزمنة",
            "correct": true,
            "feedback": "✅ تشخيص مطمئن ودقيق وفق إرشادات طب الأطفال العالمية!"
          },
          {
            "text": "حقنه بديازيبام وريدي الآن رغم توقف التشنج وإفاقته، وبدء شراب ديباكين لمدة سنتين",
            "correct": false,
            "feedback": "❌ لا يُعطى الديازيبام لطفل توقف تشنجه وأفاق، ولا يُوصف الديباكين للتشنج الحراري البسيط!"
          },
          {
            "text": "غمر الطفل في حوض ماء مثلج أو كحول طبي لخفض الحرارة",
            "correct": false,
            "feedback": "❌ الماء المثلج يسبب انقباض أوعية ورعشة ترفع حرارة المركز الداخلي، والكحول يُمتص ويسمم الطفل!"
          }
        ]
      }
    ],
    "stationNumber": 56,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-febrile-seizure_chk_1",
            "textEn": "1. Simple Febrile Seizure vs Meningitis Exclusion",
            "textAr": "التأكد من سلامة الفحص العصبي واستبعاد علامات التهاب السحايا، إعطاء خافض حرارة بجرعة الوزن وعلاج سبب الحمى، وطمأنة وتثقيف الأم دون وصف أدوية صرع مزمنة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-croup",
    "specialty": "peds",
    "complaintTag": "peds_ob",
    "keywords": "خناق الاطفال كحة نباحية صوت ديك رومي سترودور ديكساميثازون جلسة ادرينالين croup stridor barking cough",
    "difficultyAr": "طوارئ الأطفال",
    "titleAr": "الخناق الحنجري الحاد في الأطفال (Viral Croup)",
    "titleEn": "Acute Laryngotracheobronchitis - Dexamethasone & Nebulized Adrenaline",
    "patientProfile": {
      "name": "الطفل ياسين",
      "age": "سنتان (الوزن 12 كجم)",
      "chiefComplaint": "كحة نباحية كصوت الفقمة (Barking cough) وبحة صوت مع شهيق مسموع بالليل (Stridor at rest)"
    },
    "vitals": {
      "bp": "95/60",
      "hr": "134 bpm",
      "rr": "34 /min",
      "temp": "38.0°C",
      "spo2": "95%"
    },
    "emtiazologyRx": [
      "1️⃣ القاعدة الأولى في الطفل المصاب بـ Stridor: لا تبكِّ الطفل ولا تدخل خافض لسان في حلقه بالقوة! دع الأم تحمله بهدوء لأن البكاء يضيق الحنجرة أكثر!",
      "2️⃣ الدواء الأساسي لكل درجات الـ Croup (البسيط والمتوسط والشديد): جرعة واحدة من Dexamethasone (0.15 إلى 0.6 mg/kg بالفم شراب أو عضل/وريدي — حد أقصى 10-16 مجم)!",
      "3️⃣ لو يوجد صوت Stridor وقت الراحة (Moderate-to-Severe Croup): أضف فوراً جلسة استنشاق Adrenaline (مثلاً 3–5 مل من أمبولات الأدرينالين العادي 1:1000 غير مخفف توضع في جهاز النبولايزر بالأكسجين!) + ملاحظة الطفل في الطوارئ 3–4 ساعات بعد جلسة الأدرينالين للتأكد من عدم عودة التورم (Rebound stridor)!"
    ],
    "redFlags": [
      "صرف طفل أخذ جلسة أدرينالين استنشاق للمنزل فوراً؛ مفعول الأدرينالين يزول بعد ساعتين وقد يعود ضيق الحنجرة بالبيت قبل أن يشتغل الديكساميثازون! يجب ملاحظته 3-4 ساعات!",
      "طفل يجلس مائلاً للأمام بلعاب يسيل (Drooling) وحرارة عالية جداً بدون كحة نباحية = اشتبه التهاب لسان المزمار القاتل (Acute Epiglottitis) -> إياك تفتح فمه بخافض لسان؛ استدعِ تخدير وأنف وأذن فوراً!"
    ],
    "clinicalPearls": "كحة نباحية ليلاً بعد رشح بسيط = Croup (علاجه ديكساميثازون + جلسة أدرينالين لو Stridor وقت الراحة). أما سيلان اللعاب ورفض البلع وحرارة سامة بدون كحة = Epiglottitis!",
    "steps": [
      {
        "stageTitleEn": "1. Calm Child + Dexamethasone + Nebulized Adrenaline",
        "patientSay": "الأم: ياسين صحى نص الليل بيكح كحة صوتها غريب زي النباح وبنهج وصدره بيزيّق من زوره وهو قاعد في حضني!",
        "systemAsk": "يوجد Inspiratory stridor وقت الراحة وسحب خفيف بالضلوع ولا يوجد سيلان لعاب. ما العلاج الصحيح وقرار المتابعة؟",
        "clinicalNote": "Moderate Croup (stridor at rest) -> Keep child calm on mother's lap + Dexamethasone (0.15-0.6 mg/kg) + Nebulized Epinephrine (1:1000) + Observe 3-4 hours before discharge!",
        "rxTip": "💊 روشتة الـ Croup بالاستقبال:\n• خلّيه هادئ في حضن مامته + جرعة Dexamethasone (0.6 mg/kg أو شراب ديكسازون/فينادون مكافئ) + جلسة استنشاق Adrenaline (3-5 أمبولات 1mg/1ml في النبولايزر) + ملاحظة 3-4 ساعات في الاستقبال!",
        "options": [
          {
            "text": "تهدئة الطفل بحضن والدته دون فحص عنيف للحلق، إعطاء جرعة Dexamethasone + جلسة استنشاق Adrenaline، وملاحظته في الطوارئ 3-4 ساعات قبل الخروج",
            "correct": true,
            "feedback": "✅ بروتوكول طوارئ أطفال مثالي يمنع الـ Rebound stridor!"
          },
          {
            "text": "إعطاؤه جلسة فاركولين فقط وصرفه للمنزل فوراً",
            "correct": false,
            "feedback": "❌ الفاركولين يوسع الشعب السفلية ولا يعالج وذمة تحت الأحبال الصوتية (Subglottic edema) في الـ Croup؛ العلاج هو الأدرينالين والديكساميثازون!"
          },
          {
            "text": "إدخال خافض لسان بالقوة وتثبيت الطفل عنوة لفحص الحنجرة",
            "correct": false,
            "feedback": "❌ صراخ الطفل يحول الانسداد الجزئي بالحنجرة إلى انسداد كامل!"
          }
        ]
      }
    ],
    "stationNumber": 57,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-croup_chk_1",
            "textEn": "1. Calm Child + Dexamethasone + Nebulized Adrenaline",
            "textAr": "تهدئة الطفل بحضن والدته دون فحص عنيف للحلق، إعطاء جرعة Dexamethasone + جلسة استنشاق Adrenaline، وملاحظته في الطوارئ 3-4 ساعات قبل الخروج",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-bronchiolitis",
    "specialty": "peds",
    "complaintTag": "peds_ob",
    "keywords": "التهاب القصيبات الهوائية رضيع نهجان تشفيط الانف محلول ملح rsv bronchiolitis",
    "difficultyAr": "طوارئ الأطفال",
    "titleAr": "التهاب القصيبات الهوائية في الرضع (Acute Bronchiolitis)",
    "titleEn": "Infant RSV Bronchiolitis - Supportive Care Rules",
    "patientProfile": {
      "name": "الرضيعة جنى",
      "age": "5 أشهر",
      "chiefComplaint": "رشح أنف ليومين تبعه سرعة تنفس وتزييق بالصدر وصعوبة في إكمال الرضعة (أول مرة في حياتها)"
    },
    "vitals": {
      "bp": "85/50",
      "hr": "142 bpm",
      "rr": "54 /min",
      "temp": "37.8°C",
      "spo2": "94%"
    },
    "emtiazologyRx": [
      "1️⃣ القاعدة الذهبية لالتهاب القصيبات الفيروسي (أول تزييق لرضيع < سنة بعد رشح): العلاج داعم فقط (Supportive Care is King)! أهم إجراء يريح الرضيع فوراً لأن الرضيع يتنفس من أنفه هو: نقط محلول ملح للأنف وتشفيط المخاط برفق قبل كل رضعة ونوم!",
      "2️⃣ رضعات صغيرة متكررة (أو محاليل/رايل لو التنفس > 60-70 ويشرق) + أكسجين مرطب لو هبط SpO2 تحت 90–92%.",
      "3️⃣ ممنوعات الإرشادات العالمية (AAP Guidelines) في الـ Bronchiolitis غير المعقد: لا كورتيزون، لا مضادات حيوية روتينية، ولا جلسات فاركولين متكررة!"
    ],
    "redFlags": [
      "علامات حجز الرضيع فوراً بالمستشفى: عمر أقل من شهرين أو مولود مبكراً (Preterm)، تشبع أكسجين < 90-92%، معدل تنفس > 60-70 مع رفض الرضاعة، أو نوبات توقف نفس (Apnea)!"
    ],
    "clinicalPearls": "الرضيع في أول شهور حياته يتنفس إلزامياً من أنفه (Obligate nasal breather)؛ انسداد أنفه بالمخاط وحده يسبب نهجاناً ورفض الرضاعة، وتشفيط الأنف بمحلول الملح يغير حالته 180 درجة!",
    "steps": [
      {
        "stageTitleEn": "1. Supportive Care vs Unnecessary Drugs",
        "patientSay": "بنتي 5 شهور بدأ معاها رشح ومن إمبارح صدرها بيزيّق لأول مرة وبتسيب الرضعة عشان تاخد نفسها، والأكسجين 94% ومفيش زرقة.",
        "systemAsk": "الرضيعة متيقظة و SpO2 = 94%. ما هو التدبير الطبي الصحيح وفق التوصيات الحديثة؟",
        "clinicalNote": "Viral Bronchiolitis -> Nasal saline drops & gentle suctioning + frequent small feeds + educate on red flags (NO routine antibiotics, steroids, or bronchodilators).",
        "rxTip": "💊 روشتة الـ Bronchiolitis الرشيدة:\n• نقط أنف بمحلول الملح (Otrivin Baby Saline) مع شفاط أنف قبل كل رضعة + تقسيم الرضعات بكميات صغيرة متكررة + متابعة لصيقة وشرح علامات الخطر للأم (بدون كورتيزون ولا مضاد حيوي!).",
        "options": [
          {
            "text": "نقط محلول ملح وتشفيط الأنف برفق قبل الرضاعة، تقسيم الرضعات بكميات صغيرة متكررة، وعدم وصف مضادات حيوية أو كورتيزون مع توعية الأم بعلامات الحجز الفوري",
            "correct": true,
            "feedback": "✅ التزام رائع بإرشادات الأكاديمية الأمريكية لطب الأطفال (AAP)!"
          },
          {
            "text": "كتابة حقن سيفترياكسون وكورتيزون ومذيب بلغم للرضيعة ذات الـ 5 أشهر",
            "correct": false,
            "feedback": "❌ خطأ شائع وضار! المرض فيروسي (RSV)، ومذيبات البلغم ممنوعة تماماً تحت عمر سنتين لأنها تغرق الرضيع بالإفرازات!"
          },
          {
            "text": "إيقاف الرضاعة لمدة 24 ساعة",
            "correct": false,
            "feedback": "❌ يؤدي لجفاف ونقص سكر؛ الصحيح رضعات صغيرة متكررة أو محاليل عند العجز عن الرضاعة."
          }
        ]
      }
    ],
    "stationNumber": 58,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-bronchiolitis_chk_1",
            "textEn": "1. Supportive Care vs Unnecessary Drugs",
            "textAr": "نقط محلول ملح وتشفيط الأنف برفق قبل الرضاعة، تقسيم الرضعات بكميات صغيرة متكررة، وعدم وصف مضادات حيوية أو كورتيزون مع توعية الأم بعلامات الحجز الفوري",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-asthma",
    "specialty": "peds",
    "complaintTag": "peds_ob",
    "keywords": "حساسية صدر اطفال ربو اطفال فاركولين بريدسول سبيسر pediatric asthma exacerbation",
    "difficultyAr": "طوارئ الأطفال",
    "titleAr": "نوبة حساسية الصدر في الأطفال (Pediatric Asthma Attack)",
    "titleEn": "Pediatric Acute Asthma - SABA + Prednisolone",
    "patientProfile": {
      "name": "الطفل مروان",
      "age": "6 سنوات (الوزن 20 كجم)",
      "chiefComplaint": "نوبة كحة وتزييق متكررة بالصدر ونهجان مع سحب بين الضلوع"
    },
    "vitals": {
      "bp": "100/65",
      "hr": "126 bpm",
      "rr": "36 /min",
      "temp": "37.1°C",
      "spo2": "92%"
    },
    "emtiazologyRx": [
      "1️⃣ الأكسجين لو SpO2 أقل من 94% + جلسات استنشاق في الطوارئ (كل 20 دقيقة لـ 3 جلسات): Farcolin 0.5 ml (2.5 mg تحت 20 كجم، أو 1 ml = 5 mg فوق 20 كجم) + Atrovent أطفال (250 mcg) + محلول ملح إلى 3-4 سم.",
      "2️⃣ الكورتيزون الفموي المبكر: شراب Prednisolone (مثل Predsol Forte 15mg/5ml أو Xilone Forte) بجرعة 1–2 mg/kg يومياً لمدة 3–5 أيام (لوزن 20 كجم = 20 إلى 30 مجم مرة صباحاً بدون سحب تدريجي لأنه كورس قصير!).",
      "3️⃣ لا تنسَ تعليم الأهل استخدام البخاخ عبر الأنبوب المزود بصمام (MDI + Spacer) قبل الخروج!"
    ],
    "redFlags": [
      "وصف لبوس أمينوفيلين (Minophylline suppositories) للأطفال في حساسية الصدر خطأ قديم خطير جداً يسبب تشنجات وقيئاً واضطراب نبض قاتلاً!"
    ],
    "clinicalPearls": "كورس الكورتيزون الفموي لـ 3–5 أيام في نوبة حساسية الصدر الحادة لا يحتاج سحباً تدريجياً (No tapering needed for < 7 days)!",
    "steps": [
      {
        "stageTitleEn": "1. Nebulized SABA+SAMA & Oral Prednisolone",
        "patientSay": "مروان عنده حساسية صدر معروفة والنهاردة نهج وصدره بيزيّق والأكسجين 92%.",
        "systemAsk": "وزنه 20 كجم. ما هي خطة الطوارئ الصحيحة؟",
        "clinicalNote": "Supplemental O2 + Salbutamol & Ipratropium nebulizers q20m x3 + Oral Prednisolone 1-2 mg/kg (max 40mg) for 3-5 days.",
        "rxTip": "💊 أكسجين لرفع SpO2 >= 94% + 3 جلسات (Farcolin + Atrovent أطفال 250mcg) كل 20 دقيقة + شراب Predsol Forte بجرعة 1-2 مجم/كجم صباحاً لـ 3-5 أيام (وممنوع لبوس الأمينوفيلين!).",
        "options": [
          {
            "text": "توصيل أكسجين، عمل جلسات استنشاق (Farcolin + Atrovent) كل 20 دقيقة، وإعطاء شراب Prednisolone بجرعة 1-2 مجم/كجم مع تقييم الاستجابة",
            "correct": true,
            "feedback": "✅ بروتوكول أطفال آمن وفعال 100%!"
          },
          {
            "text": "إعطاؤه لبوس أمينوفيلين شرجي وحقنة مضاد حيوي فقط",
            "correct": false,
            "feedback": "❌ لبوس الأمينوفيلين سام جداً للأطفال بمدى أمان ضيق للغاية ومنهي عنه."
          },
          {
            "text": "إعطاؤه شراب مهدئ للكحة يحتوي على كودايين",
            "correct": false,
            "feedback": "❌ مثبطات السعال المركزية ممنوعة في الأطفال وفي نوبات الربو."
          }
        ]
      }
    ],
    "stationNumber": 59,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-asthma_chk_1",
            "textEn": "1. Nebulized SABA+SAMA & Oral Prednisolone",
            "textAr": "توصيل أكسجين، عمل جلسات استنشاق (Farcolin + Atrovent) كل 20 دقيقة، وإعطاء شراب Prednisolone بجرعة 1-2 مجم/كجم مع تقييم الاستجابة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-meningitis",
    "specialty": "peds",
    "complaintTag": "fever",
    "keywords": "التهاب السحايا حمى شوكية تيبس الرقبة بقع نزفية بذل قطني سيفترياكسون meningitis petechiae",
    "difficultyAr": "طوارئ الأطفال والأعصاب",
    "titleAr": "التهاب السحايا البكتيري والحمى الشوكية (Bacterial Meningitis)",
    "titleEn": "Acute Bacterial Meningitis - Don't Delay Antibiotics!",
    "patientProfile": {
      "name": "الطفل مازن",
      "age": "4 سنوات (الوزن 16 كجم)",
      "chiefComplaint": "حمى شديدة 39.8°C، قيء نافوري، خمول، تيبس بالرقبة، وظهور بقع أرجوانية لا تختفي بالضغط بالكوب (Non-blanching purpura)"
    },
    "vitals": {
      "bp": "88/52",
      "hr": "140 bpm",
      "rr": "30 /min",
      "temp": "39.8°C",
      "spo2": "96%"
    },
    "emtiazologyRx": [
      "1️⃣ القاعدة الذهبية: لا تؤخر المضاد الحيوي الوريدي ثانية واحدة بسبب انتظار البذل القطني (LP) أو الأشعة المقطعية! اسحب مزرعة دم فوراً وأعطِ المضاد الحيوي الوريدي بجرعة السحايا المضاعفة (Meningitic Dose) في أول نصف ساعة!",
      "2️⃣ جرعة السحايا في الأطفال (> شهر): Ceftriaxone 100 mg/kg/day IV مقسمة كل 12 ساعة (أو 80-100 مجم/كجم) + Vancomycin 15 mg/kg/dose كل 6 ساعات + Dexamethasone 0.15 mg/kg IV قبل أو مع أول جرعة مضاد حيوي لحماية عصب السمع من الصمم!",
      "3️⃣ لا تنسَ الوقاية الكيميائية للمخالطين بالمنزل في المكورات السحائية (Meningococcemia): جرعة واحدة Ciprofloxacin للكبار أو Rifampicin لمدة يومين / حقنة Ceftriaxone!"
    ],
    "redFlags": [
      "طفح جلدي نزفي لا يبهت بالضغط بكوب زجاجي (Non-blanching petechiae/purpura) مع حمى = تسمم دم بالمكورات السحائية (Meningococcemia) يقتل في ساعات إن تأخر الـ Ceftriaxone الوريدي!",
      "عمل بذل قطني (LP) لمريض في صدمة أو غيبوبة عميقة أو تشنج بؤري قبل استقراره واستبعاد ارتفاع ضغط المخ"
    ],
    "clinicalPearls": "جرعة الـ Ceftriaxone العادية 50 مجم/كجم، أما جرعة اختراق أغشية المخ (Meningitic dose) فهي 100 مجم/كجم/يوم (حد أقصى 4 جرام يومياً)!",
    "steps": [
      {
        "stageTitleEn": "1. Immediate Meningitic-Dose Antibiotics + Dexamethasone",
        "patientSay": "الولد سخن نار وبيرجع ورقبته مخشبة، ولقينا نقط حمرا غامقة على رجليه مش بتختفي لما بندوس عليها بكوباية إزاز!",
        "systemAsk": "الطفل في بداية صدمة إنتانية بالحمى الشوكية (Meningococcal Sepsis). ما أول إجراء دوائي منقذ؟",
        "clinicalNote": "Meningococcal meningitis/sepsis -> Blood culture + IMMEDIATE IV Ceftriaxone (100 mg/kg/day) + Vancomycin + IV Dexamethasone + Fluid resuscitation (Defer LP if unstable!).",
        "rxTip": "💊 إياك تنتظر البذل في طفل غير مستقر أو لديه طفح نزفي! اسحب مزرعة دم، أعطِ محاليل + Dexamethasone 0.15mg/kg IV + Ceftriaxone بجرعة السحايا (100 mg/kg/day IV) + عزل رذاذي ووقاية للمخالطين!",
        "options": [
          {
            "text": "تأمين ABC وسحب مزرعة دم، والبدء الفوري بـ Ceftriaxone بجرعة السحايا (100 مجم/كجم/يوم) + Vancomycin + Dexamethasone وريدي وإنعاش السوائل دون انتظار البذل القطني",
            "correct": true,
            "feedback": "✅ أنقذت حياته وسمعه! البدء الفوري بالمضاد الوريدي أهم عامل بقاء في الحمى الشوكية."
          },
          {
            "text": "تأجيل المضاد الحيوي 4 ساعات لحين عمل أشعة وبذل قطني وظهور تحليل السائل النخاعي",
            "correct": false,
            "feedback": "❌ خطأ قاتل! المكورات السحائية تسبب صدمة ونزيف الكظرية (Waterhouse-Friderichsen) خلال ساعات قليلة."
          },
          {
            "text": "تشخيصها حساسية جلدية وإعطاء شراب مضاد هيستامين وخافض حرارة فقط",
            "correct": false,
            "feedback": "❌ الطفح الذي لا يختفي بالضغط (Non-blanching purpura) مع الحمى هو طوارئ قصوى."
          }
        ]
      }
    ],
    "stationNumber": 60,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-meningitis_chk_1",
            "textEn": "1. Immediate Meningitic-Dose Antibiotics + Dexamethasone",
            "textAr": "تأمين ABC وسحب مزرعة دم، والبدء الفوري بـ Ceftriaxone بجرعة السحايا (100 مجم/كجم/يوم) + Vancomycin + Dexamethasone وريدي وإنعاش السوائل دون انتظار البذل القطني",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-intussusception",
    "specialty": "peds",
    "complaintTag": "peds_ob",
    "keywords": "انغلاف معوي رضيع صراخ متقطع ضم الركبتين براز جيلي احمر سونار علامة الهدف intussusception",
    "difficultyAr": "طوارئ جراحة الأطفال",
    "titleAr": "الانغلاف المعوي في الرضع (Pediatric Intussusception)",
    "titleEn": "Intussusception - Target Sign & Pneumatic Reduction",
    "patientProfile": {
      "name": "الرضيع بلال",
      "age": "8 أشهر",
      "chiefComplaint": "نوبات صراخ مفاجئ كل 15 دقيقة يضم فيها ركبتيه لصدره ويبهت لونه، ثم هدأ وخرج براز مخاطي أحمر كالمربى (Red currant jelly)"
    },
    "vitals": {
      "bp": "88/54",
      "hr": "136 bpm",
      "rr": "30 /min",
      "temp": "37.6°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ الفحص التشخيصي الذهبي السريع (دقة تقارب 99% بدون إشعاع!): سونار على البطن (Abdominal Ultrasound) يُظهر علامة الهدف أو الدونات (Target / Doughnut Sign)!",
      "2️⃣ التجهيز: NPO + رايل NGT + محاليل وريدية (Ringer/Saline) لإصلاح الجفاف واستدعاء جراحة الأطفال والأشعة فوراً!",
      "3️⃣ العلاج الأول (طالما لا يوجد انثقاب أمعاء ولا التهاب بريتون): رد الانغلاف غير الجراحي بحقنة الهواء أو المحلول تحت السونار/الأشعة (Pneumatic / Hydrostatic Enema Reduction)!"
    ],
    "redFlags": [
      "تشخيص رضيع يصرخ على نوبات متقطعة ويضم رجليه ويتقيأ على أنه 'مغص رضّع عادي أو دوسنتاريا أميبية' وصرفه بفلاجيل!"
    ],
    "clinicalPearls": "الأميبا نادرة جداً في الرضيع تحت عمر سنة الذي يرضع طبيعياً؛ أي رضيع (6–24 شهراً) يأتيك بنوبات صراخ متقطعة وبراز مدمم كمربى الفراولة = Intussusception حتى يثبت السونار العكس!",
    "steps": [
      {
        "stageTitleEn": "1. Ultrasound Target Sign & Enema Reduction",
        "patientSay": "الأم: الولد كل ربع ساعة يصرخ فجأة ويتني ركبه على بطنه ووشه يصفرّ، ودلوقتي عمل في الحفاضة مخاط أحمر زي الجيلي!",
        "systemAsk": "ما هو التشخيص الأول والفحص السريع وخطة العلاج؟",
        "clinicalNote": "Classic Intussusception -> Confirm with Abdominal US (Target/Doughnut sign), NPO + IV resuscitation, and Air/Saline Enema Reduction (if no perforation).",
        "rxTip": "💊 اطلب سونار بطن عاجل (Target sign) + صوّم الطفل NPO وعلّق محاليل واستدعِ جراحة الأطفال لرد الانغلاف بالحقنة الهوائية/المائية قبل أن تتغرغرن الأمعاء!",
        "options": [
          {
            "text": "الاشتباه الفوري بالانغلاف المعوي (Intussusception)، طلب سونار عاجل على البطن (Target sign)، تصويم الرضيع وتعليق محاليل واستدعاء جراحة الأطفال للرد غير الجراحي (Air/Hydrostatic enema)",
            "correct": true,
            "feedback": "✅ تشخيص عبقري ينقذ أمعاء الرضيع بدون فتح جراحي إذا تم مبكراً!"
          },
          {
            "text": "كتابة شراب فلاجيل وأنتينال باعتبارها دوسنتاريا أميبية وصرفه للمنزل",
            "correct": false,
            "feedback": "❌ خطأ شهير وقاتل في شيفت الأطفال ينتهي بغرغرينا واستئصال الأمعاء!"
          },
          {
            "text": "إعطاء نقط مسكن ومغص والانتظار للغد",
            "correct": false,
            "feedback": "❌ كل ساعة تأخير تقلل نجاح الرد بالهواء وتزيد خطر انثقاب الأمعاء."
          }
        ]
      }
    ],
    "stationNumber": 61,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-intussusception_chk_1",
            "textEn": "1. Ultrasound Target Sign & Enema Reduction",
            "textAr": "الاشتباه الفوري بالانغلاف المعوي (Intussusception)، طلب سونار عاجل على البطن (Target sign)، تصويم الرضيع وتعليق محاليل واستدعاء جراحة الأطفال للرد غير الجراحي (Air/Hydrostatic enema)",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-pyloric",
    "specialty": "peds",
    "complaintTag": "peds_ob",
    "keywords": "تضيق البواب الضخامي قيء نافوري ابيض رضيع شهر قلاء استقلابي pyloric stenosis projectile vomiting",
    "difficultyAr": "طوارئ الأطفال والجراحة",
    "titleAr": "تضيق البواب الضخامي بالرضع (Hypertrophic Pyloric Stenosis)",
    "titleEn": "Pyloric Stenosis - Medical Resuscitation Before Surgery!",
    "patientProfile": {
      "name": "الرضيع حمزة",
      "age": "4 أسابيع",
      "chiefComplaint": "قيء حليب نافوري غير صفراوي بعد كل رضعة مباشرة، ثم يجوع ويبكي يريد الرضاعة مرة أخرى (Hungry vomiter)"
    },
    "vitals": {
      "bp": "80/48",
      "hr": "145 bpm",
      "rr": "32 /min",
      "temp": "36.8°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ الاضطراب الكيميائي المميز لفقدان حامض المعدة (HCl): قلاء استقلابي ناقص الكلوريد والبوتاسيوم (Hypochloremic, Hypokalemic Metabolic Alkalosis) + كتلة بحجم الزيتونة بأعلى البطن والسونار يُظهر تضخم عضلة البواب!",
      "2️⃣ القاعدة الذهبية للامتحانات والطوارئ: تضيق البواب طارئة باطنية للإرواء وليست طارئة جراحية بالثانية! يُمنع دخوله التخدير والعمليات (Ramstedt Pyloromyotomy) قبل تصحيح الجفاف والكلوريد والبوتاسيوم والقلاء بـ Dextrose + Normal Saline + KCl (بمجرد تبول الرضيع)؛ لأن القلاء يسبب توقف تنفس بعد التخدير!"
    ],
    "redFlags": [
      "إدخال الرضيع غرفة العمليات فوراً قبل تصحيح القلاء ونقص البوتاسيوم والكلوريد يعرضه لتوقف التنفس بعد البنج (Post-op apnea)! ولو القيء كان أخضر (Bilious) فكّر في التواء الأمعاء Malrotation/Volvulus وليس البواب!"
    ],
    "clinicalPearls": "رضيع عمره 3–6 أسابيع + قيء نافوري أبيض (بدون مرارة خضراء) + جوعان بعد القيء = Pyloric Stenosis! صحّح الأملاح والـ pH والمحاليل أولاً، ثم العملية غداً بأمان!",
    "steps": [
      {
        "stageTitleEn": "1. Correct Metabolic Alkalosis & Electrolytes BEFORE Pyloromyotomy",
        "patientSay": "الأم: حمزة عنده شهر وبيرجع اللبن نافورة لبعيد بعد كل رضعة ومفيهوش صفار أخضر، وأول ما يرجع يعيط عايز يرضع تاني!",
        "systemAsk": "السونار أكد تضيق البواب، وغازات الدم أظهرت pH = 7.52 و K+ = 3.0 و Cl- = 86. ما هو الترتيب العلاجي الصحيح؟",
        "clinicalNote": "Pyloric stenosis is a MEDICAL emergency first -> NPO + IV Normal Saline/Dextrose + KCl (once urinating) to correct hypochloremic hypokalemic metabolic alkalosis BEFORE Pyloromyotomy!",
        "rxTip": "💊 لا تدخله العمليات فوراً بـ pH 7.52 وبوتاسيوم 3! صوّمه NPO وصحح الجفاف والكلوريد والبوتاسيوم بمحلول ملح وجلوكوز أولاً حتى ينضبط البيكربونات والبوتاسيوم، ثم تُجرى عملية Pyloromyotomy بأمان!",
        "options": [
          {
            "text": "تصويم الرضيع (NPO) وتصحيح الجفاف والقلاء الاستقلابي ونقص الكلوريد والبوتاسيوم بالمحاليل الوريدية أولاً قبل إدخاله جراحة شق عضلة البواب (Pyloromyotomy)",
            "correct": true,
            "feedback": "✅ قاعدة ذهبية! تصحيح القلاء والأملاح قبل التخدير يمنع توقف التنفس بعد العملية."
          },
          {
            "text": "إدخاله غرفة العمليات الجراحية خلال 10 دقائق دون إعطاء محاليل أو تصحيح البوتاسيوم",
            "correct": false,
            "feedback": "❌ التخدير في وجود قلاء استقلابي ونقص بوتاسيوم وجفاف شديد خطير جداً على التنفس والقلب."
          },
          {
            "text": "تغيير نوع اللبن الصناعي فقط وصرفه للمنزل",
            "correct": false,
            "feedback": "❌ انسداد البواب العضلي ميكانيكي يزداد سوءاً ويؤدي لجفاف قاتل بدون علاج."
          }
        ]
      }
    ],
    "stationNumber": 62,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-pyloric_chk_1",
            "textEn": "1. Correct Metabolic Alkalosis & Electrolytes BEFORE Pyloromyotomy",
            "textAr": "تصويم الرضيع (NPO) وتصحيح الجفاف والقلاء الاستقلابي ونقص الكلوريد والبوتاسيوم بالمحاليل الوريدية أولاً قبل إدخاله جراحة شق عضلة البواب (Pyloromyotomy)",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-jaundice",
    "specialty": "peds",
    "complaintTag": "peds_ob",
    "keywords": "صفراء حديثي الولادة اول 24 ساعة تكسير دم حضانة علاج ضوئي neonatal jaundice phototherapy",
    "difficultyAr": "طوارئ حديثي الولادة",
    "titleAr": "الصفراء الوليدية في اليوم الأول (Pathological Day-1 Jaundice)",
    "titleEn": "Neonatal Jaundice in First 24 Hours - Urgent Workup",
    "patientProfile": {
      "name": "مولود سارة",
      "age": "16 ساعة من الولادة (الأم فصيلة O سالب)",
      "chiefComplaint": "اصفرار واضح بوجه وصدر المولود ظهر بعد 16 ساعة فقط من الولادة"
    },
    "vitals": {
      "bp": "68/42",
      "hr": "148 bpm",
      "rr": "44 /min",
      "temp": "36.9°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ قانون طب الأطفال الصارم: أي صفراء تظهر في أول 24 ساعة من عمر المولود هي صفراء مرضية تكسيرية أو إنتانية خطيرة (Pathological Jaundice) بنسبة 100% وليست فسيولوجية أبداً!",
      "2️⃣ التحاليل الفورية: Bilirubin (Total & Direct) + فصيلة دم المولود والأم (ABO & Rh) + اختبار كومبس المباشر (Direct Coombs Test) + CBC & Reticulocytes.",
      "3️⃣ العلاج الفوري بالحضانة لمنع تلف المخ الدائم (Kernicterus): علاج ضوئي مكثف فوري (Intensive Phototherapy) مع تغطية العينين والمنطقة التناسلية واستمرار الرضاعة/المحاليل، وتحضير تغيير دم (Exchange Transfusion) أو IVIG لو الأرقام فوق منحنى الخطورة!"
    ],
    "redFlags": [
      "الجملة الكارثية للأهل: 'حطوه تحت لمبة نيون في البيت وادوله جلوكوز ومية سكر'! النيون المنزلي عديم الفائدة تماماً ويؤخر العلاج الضوئي الحقيقي حتى يصاب المولود بشلل دماغي وصمم (Kernicterus)!"
    ],
    "clinicalPearls": "الصفراء الفسيولوجية لا تظهر أبداً في أول 24 ساعة، ولا يكون فيها البيليروبين المباشر مرتفعاً (> 2 مجم أو > 20%). صفراء اليوم الأول = حضانة وعلاج ضوئي مكثف فوراً!",
    "steps": [
      {
        "stageTitleEn": "1. Day-1 Jaundice = Pathological Emergency",
        "patientSay": "الأب: الولد لسه مولود الصبح من 16 ساعة ولقينا جسمه وعينيه اصفروا، جدته بتقول نحطه تحت لمبة نيون في الصالة!",
        "systemAsk": "الأم فصيلتها O Rh-negative. ما هو تصرفك الفوري؟",
        "clinicalNote": "Any jaundice in the first 24 hours of life is PATHOLOGICAL (Rh/ABO hemolysis, G6PD, sepsis) -> Urgent Total/Direct Bilirubin, Coombs, CBC & Intensive Phototherapy (+/- IVIG / Exchange transfusion)!",
        "rxTip": "💊 حجز فوري بالحضانة لبدء Intensive Phototherapy الحقيقي + سحب Total/Direct Bilirubin, Blood group, Direct Coombs, CBC & Retics، وحذّر الأهل تماماً من لمبة النيون والماء بسكر!",
        "options": [
          {
            "text": "اعتبارها صفراء مرضية طارئة (لظهورها بأول 24 ساعة)، سحب البيليروبين الكلي والمباشر واختبار Coombs والفصيلة وصورة الدم، والبدء الفوري بالعلاج الضوئي المكثف بالحضانة",
            "correct": true,
            "feedback": "✅ حميت مخ المولود من اليرقان النووي (Kernicterus)!"
          },
          {
            "text": "طمأنة الأب بأنها صفراء فسيولوجية طبيعية ونصحه بلمبة نيون بالمنزل وماء بسكر",
            "correct": false,
            "feedback": "❌ خطأ فادح يسبب إعاقات عصبية مدى الحياة؛ لا توجد صفراء فسيولوجية في أول 24 ساعة، ولمبة النيون خرافة ضارة!"
          },
          {
            "text": "إيقاف الرضاعة الطبيعية نهائياً وإعطاؤه أعشاباً",
            "correct": false,
            "feedback": "❌ الجفاف وقلة الرضاعة يرفعان البيليروبين أكثر."
          }
        ]
      }
    ],
    "stationNumber": 63,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-jaundice_chk_1",
            "textEn": "1. Day-1 Jaundice = Pathological Emergency",
            "textAr": "اعتبارها صفراء مرضية طارئة (لظهورها بأول 24 ساعة)، سحب البيليروبين الكلي والمباشر واختبار Coombs والفصيلة وصورة الدم، والبدء الفوري بالعلاج الضوئي المكثف بالحضانة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-neonatal-sepsis",
    "specialty": "peds",
    "complaintTag": "fever",
    "keywords": "تسمم الدم حديثي الولادة رفض الرضاعة خمول حرارة رضيع اقل من شهر امبيسيلين جنتاميسين neonatal sepsis",
    "difficultyAr": "طوارئ حديثي الولادة",
    "titleAr": "حمى أو خمول حديث الولادة (Neonatal Sepsis < 28 Days)",
    "titleEn": "Febrile / Lethargic Neonate - Full Septic Workup",
    "patientProfile": {
      "name": "الرضيعة مريم",
      "age": "12 يوماً",
      "chiefComplaint": "ضعف ورفض الرضاعة منذ الصبح مع خمول وحرارة 38.4°C"
    },
    "vitals": {
      "bp": "65/40",
      "hr": "165 bpm",
      "rr": "52 /min",
      "temp": "38.4°C",
      "spo2": "95%"
    },
    "emtiazologyRx": [
      "1️⃣ قانون الذهب في طب الأطفال: أي مولود عمره أقل من 28 يوماً (شهر) حرارته >= 38.0°C (أو حرارته منخفضة < 36°C أو يرفض الرضاعة وخامل) = Neonatal Sepsis حتى يثبت العكس!",
      "2️⃣ ممنوع يُصرف للبيت بخافض حرارة! يدخل الحضانة فوراً لعمل فحص إنتان كامل (Full Septic Workup: مزرعة دم + بول بالقسطرة + بذل قطني LP للسائل النخاعي + CBC/CRP + سكر دم فوري).",
      "3️⃣ المضاد الحيوي التجريبي الوريدي الفوري بالحضانة (لتغطية GBS و E. coli و Listeria): Ampicillin + Gentamicin (أو Ampicillin + Cefotaxime لو اشتباه سحايا — وممنوع Ceftriaxone في أول شهر من العمر!)."
    ],
    "redFlags": [
      "إعطاء Ceftriaxone لحديث الولادة (أقل من 28 يوماً) ممنوع لأنه يزيح البيليروبين فيسبب Kernicterus ويترسب مع الكالسيوم في الرئة والكلى! استخدم Cefotaxime بدلاً منه!",
      "إعطاء نقط سيتال لمولود عمره 12 يوماً حرارته 38.4 وصرفه للمنزل!"
    ],
    "clinicalPearls": "احفظ الممنوع الدوائي الأشهر في أول شهر من العمر: لا Ceftriaxone في الـ Neonate (< 28 يوماً)؛ البديل الآمن هو Ampicillin + Cefotaxime أو Gentamicin!",
    "steps": [
      {
        "stageTitleEn": "1. Mandatory Admission, Septic Workup & No Ceftriaxone Rule",
        "patientSay": "بنتي عمرها 12 يوم ومش راضية ترضع من الصبح ودافية حرارتها 38.4، ادّيها نقط خافض حرارة ونروّح؟",
        "systemAsk": "ما هو القرار القياسي الصحيح لمولود عمره 12 يوماً لديه حمى ورفض رضاعة؟",
        "clinicalNote": "Neonate (<28 days) with fever >=38°C or poor feeding -> Mandatory NICU admission, blood glucose check, Full Septic Workup (Blood/Urine/CSF) & IV Ampicillin + Cefotaxime/Gentamicin (Avoid Ceftriaxone!).",
        "rxTip": "💊 حجز حضانة إلزامي + قياس سكر الدم + سحب مزارع كاملة + بدء IV Ampicillin + Cefotaxime (أو Gentamicin) فوراً — وتجنب Ceftriaxone في حديث الولادة!",
        "options": [
          {
            "text": "حجز فوري بالحضانة، قياس السكر، عمل Full Septic Workup (دم وبول وسائل نخاعي)، والبدء بمضاد وريدي (Ampicillin + Cefotaxime أو Gentamicin) مع تجنب Ceftriaxone",
            "correct": true,
            "feedback": "✅ ممتاز! انتبهت لقانون حجز المولود المحموم ولتجنب السيفترياكسون في أول 28 يوماً."
          },
          {
            "text": "وصف نقط سيتال وشراب مضاد حيوي وصرف المولودة للمنزل",
            "correct": false,
            "feedback": "❌ من أخطر الأخطاء القاتلة في طب الأطفال؛ مناعة حديث الولادة لا تحجم العدوى وقد يتدهور في ساعات."
          },
          {
            "text": "حقن Ceftriaxone ومحلول كالسيوم معاً بالوريد للمولودة",
            "correct": false,
            "feedback": "❌ تفاعل قاتل في حديثي الولادة (ترسب أملاح الكالسيوم والسيفترياكسون في الرئة والكلى + Kernicterus)!"
          }
        ]
      }
    ],
    "stationNumber": 64,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-neonatal-sepsis_chk_1",
            "textEn": "1. Mandatory Admission, Septic Workup & No Ceftriaxone Rule",
            "textAr": "حجز فوري بالحضانة، قياس السكر، عمل Full Septic Workup (دم وبول وسائل نخاعي)، والبدء بمضاد وريدي (Ampicillin + Cefotaxime أو Gentamicin) مع تجنب Ceftriaxone",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-dka",
    "specialty": "peds",
    "complaintTag": "peds_ob",
    "keywords": "غيبوبة سكر اطفال وذمة المخ صداع بطء نبض مانيتول pediatric dka cerebral edema",
    "difficultyAr": "طوارئ ورعاية الأطفال",
    "titleAr": "غيبوبة السكر الكيتونية بالأطفال ووذمة المخ (Pediatric DKA)",
    "titleEn": "Pediatric DKA - Avoiding & Treating Cerebral Edema",
    "patientProfile": {
      "name": "الطفلة حبيبة",
      "age": "9 سنوات (الوزن 30 كجم)",
      "chiefComplaint": "تم تشخيصها بـ DKA وبدأت محاليل وإنسولين، وبعد 4 ساعات اشتكت من صداع شديد وقيء وبطء بالنبض وارتفاع ضغط!"
    },
    "vitals": {
      "bp": "138/90",
      "hr": "58 bpm",
      "rr": "16 /min",
      "temp": "37.0°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ الفروق الحرجة بين DKA الأطفال والكبار: في الأطفال ممنوع تماماً إعطاء Bolus إنسولين بالوريد في البداية! وتُعطى المحاليل محسوبة ببطء على مدار 48 ساعة (أول ساعة فقط 10–20 مل/كجم محلول ملح 0.9%) لأن الإرواء السريع وخفض السكر الخاطف يسببان القاتل الأول في DKA الأطفال: وذمة المخ (Cerebral Edema)!",
      "2️⃣ علامات وذمة المخ أثناء علاج DKA الطفل: صداع شديد مفاجئ، خمول/هياج، قيء، وبطء مفاجئ بضربات القلب مع ارتفاع الضغط (Cushing reflex)!",
      "3️⃣ الإنقاذ الفوري بالثانية قبل الأشعة المقطعية: ارفع رأس السرير 30 درجة + اخفض سرعة المحاليل للثلث + احقن فوراً Mannitol 0.5–1 g/kg IV على 10-15 دقيقة (أو 3% Hypertonic Saline 3–5 ml/kg)!"
    ],
    "redFlags": [
      "تجاهل شكوى 'صداع ونزول نبض الطفل لـ 58' أثناء علاج الـ DKA انتظاراً لعمل أشعة مقطعية أولاً -> يؤدي لفتق جذع المخ والوفاة؛ أعطِ Mannitol أو 3% Saline فوراً بجانب السرير ثم اعمل الأشعة!"
    ],
    "clinicalPearls": "في DKA الأطفال: لا Insulin Bolus أبداً، ولا بيكربونات صوديوم (لأن البيكربونات تضاعف خطر وذمة المخ في الأطفال)!",
    "steps": [
      {
        "stageTitleEn": "1. Immediate Bedside Treatment of DKA Cerebral Edema",
        "patientSay": "الممرضة: البنت اللي على بروتوكول الـ DKA ماسكة راسها بتعيط من صداع فظيع ودروخت، ونبضها نزل من 120 لـ 58 وضغطها علي!",
        "systemAsk": "هذه علامات وذمة دماغية حادة (Cerebral Edema). ما هو تدخلك الفوري بالثانية؟",
        "clinicalNote": "Cerebral edema in Pediatric DKA -> Clinical diagnosis! Elevate head 30°, reduce IV fluid rate, and give Mannitol (0.5-1 g/kg IV) OR 3% Hypertonic Saline IMMEDIATELY before CT!",
        "rxTip": "💊 إياك تستنى الـ CT! ارفع رأس السرير 30 درجة، قلّل المحاليل، واحقن Mannitol 20% (0.5–1 جم/كجم وريدي على 15 دقيقة) أو 3% Hypertonic Saline فوراً!",
        "options": [
          {
            "text": "رفع رأس السرير 30 درجة، تقليل معدل المحاليل الوريدية، وإعطاء Mannitol (0.5-1 g/kg IV) أو محلول ملح 3% فوراً بجانب السرير قبل نقلها للأشعة المقطعية",
            "correct": true,
            "feedback": "✅ تصرف رعاية مركزة منقذ للحياة! العلاج يسبق الأشعة في وذمة المخ."
          },
          {
            "text": "زيادة سرعة محلول الملح وإعطاؤها أمبول بيكربونات صوديوم",
            "correct": false,
            "feedback": "❌ قاتل! السوائل السريعة والبيكربونات يفاقمان وذمة المخ والفتق الدماغي."
          },
          {
            "text": "إعطاؤها مسكن للصداع والانتظار ساعتين لمراقبة النبض",
            "correct": false,
            "feedback": "❌ بطء النبض (58) مع ارتفاع الضغط هو Cushing triad الذي يسبق توقف التنفس بدقائق!"
          }
        ]
      }
    ],
    "stationNumber": 65,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-dka_chk_1",
            "textEn": "1. Immediate Bedside Treatment of DKA Cerebral Edema",
            "textAr": "رفع رأس السرير 30 درجة، تقليل معدل المحاليل الوريدية، وإعطاء Mannitol (0.5-1 g/kg IV) أو محلول ملح 3% فوراً بجانب السرير قبل نقلها للأشعة المقطعية",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-tonsillitis",
    "specialty": "peds",
    "complaintTag": "fever",
    "keywords": "التهاب اللوز الصديدي حمى روماتيزمية بنسلين اموكسيسيلين خراج حول اللوزة tonsillitis strep throat",
    "difficultyAr": "عيادة وطوارئ الأطفال",
    "titleAr": "التهاب اللوزتين الصديدي والوقاية الروماتيزمية (Strep Tonsillitis)",
    "titleEn": "Bacterial Tonsillitis (Centor) vs Quinsy",
    "patientProfile": {
      "name": "الطفلة ميار",
      "age": "8 سنوات (الوزن 25 كجم)",
      "chiefComplaint": "حرارة 39°C وألم شديد بالحلق مع بقع صديدية بيضاء على اللوزتين وتضخم مؤلم بغدد الرقبة وبدون كحة ولا رشح"
    },
    "vitals": {
      "bp": "102/65",
      "hr": "110 bpm",
      "rr": "20 /min",
      "temp": "39.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ معايير Centor لالتهاب اللوز البكتيري (Group A Strep): حرارة >38 + صديد باللوزتين + تضخم مؤلم بالعقد العنقية الأمامية + غياب الكحة والرشح!",
      "2️⃣ العلاج القياسي لحماية صمامات القلب من الحمى الروماتيزمية (Rheumatic Fever): شراب Amoxicillin (50 mg/kg/day مرة أو مقسمة مرتين لمدة 10 أيام كاملة!) أو حقنة واحدة عضل Benzathine Penicillin G (600,000 وحدة لو الوزن < 27 كجم، أو 1,200,000 وحدة لو >= 27 كجم) — لو حساسية بنسلين: Azithromycin لمدة 5 أيام.",
      "3️⃣ انتبه لعلامات الخراج حول اللوزة (Peritonsillar Abscess / Quinsy): عدم القدرة على فتح الفم (Trismus) + صوت البطاطس الساخنة + انحراف اللهاة (Uvula deviation) وسيلان اللعاب -> يحتاج تصريفاً جراحياً لدى الأنف والأذن ومضاداً وريدياً!"
    ],
    "redFlags": [
      "إيقاف الأموكسيسيلين بعد 3 أيام لمجرد أن الحرارة نزلت يعرض الطفل للحمى الروماتيزمية؛ الكورس 10 أيام كاملة (أو حقنة بنسلين طويل المفعول واحدة)!",
      "مراهق لديه التهاب حلق مع تضخم عام بكل الغدد الليمفاوية والطحال (Infectious Mononucleosis - EBV): إعطاء Amoxicillin يسبب طفحاً جلدياً عنيفاً بالجسم كله!"
    ],
    "clinicalPearls": "وجود كحة وبحة صوت ورشح وعطس مع ألم الحلق يعني غالباً عدوى فيروسية لا تحتاج مضاداً حيوياً!",
    "steps": [
      {
        "stageTitleEn": "1. Centor Score & 10-Day Amoxicillin / Benzathine Penicillin",
        "patientSay": "ميار سخنة 39 وزورها واجعها ومفيش لا كحة ولا رشح، ولوزها عليها نقط بيضا واللهاة في النص عادي وبتفتح بؤها كويس.",
        "systemAsk": "الوزن 25 كجم ولا توجد علامات خراج ولا حساسية بنسلين. ما هي الروشتة القياسية للوقاية من الحمى الروماتيزمية؟",
        "clinicalNote": "High Centor score (4/4) without Quinsy -> Oral Amoxicillin for full 10 days (or single IM Benzathine Penicillin G 600,000 U for <27kg) + Paracetamol/Ibuprofen.",
        "rxTip": "💊 روشتة اللوز الصديدية:\n• شراب Amoxicillin لمدة 10 أيام كاملة (أو حقنة Benzathine Penicillin 600,000 IU عضل عميق لوزن <27 كجم) + خافض حرارة ومشروبات دافئة.",
        "options": [
          {
            "text": "وصف Amoxicillin بالفم لمدة 10 أيام كاملة (أو حقنة واحدة Benzathine Penicillin 600,000 وحدة عضل) مع خافض حرارة وسوائل للوقاية من الحمى الروماتيزمية",
            "correct": true,
            "feedback": "✅ روشتة قياسية تحمي القلب من الحمى الروماتيزمية!"
          },
          {
            "text": "وصف مضاد حيوي لمدة يومين فقط وإيقافه فور نزول الحرارة",
            "correct": false,
            "feedback": "❌ إيقاف المضاد مبكراً يترك بكتيريا الـ Streptococcus بالحلق فيسبب الحمى الروماتيزمية!"
          },
          {
            "text": "وصف سيبروفلوكساسين لطفلة عمرها 8 سنوات كخط أول للوز",
            "correct": false,
            "feedback": "❌ الفلوروكينولونات لا تغطي الـ Strep جيداً وتُتجنب روتينياً في غضاريف الأطفال."
          }
        ]
      }
    ],
    "stationNumber": 66,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-tonsillitis_chk_1",
            "textEn": "1. Centor Score & 10-Day Amoxicillin / Benzathine Penicillin",
            "textAr": "وصف Amoxicillin بالفم لمدة 10 أيام كاملة (أو حقنة واحدة Benzathine Penicillin 600,000 وحدة عضل) مع خافض حرارة وسوائل للوقاية من الحمى الروماتيزمية",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-aom",
    "specialty": "peds",
    "complaintTag": "peds_ob",
    "keywords": "التهاب الاذن الوسطى الحاد اطفال شد الاذن سخونة اموكسيسيلين جرعة عالية otitis media",
    "difficultyAr": "عيادة وطوارئ الأطفال",
    "titleAr": "التهاب الأذن الوسطى الحاد (Pediatric Acute Otitis Media)",
    "titleEn": "Acute Otitis Media - High-Dose Amoxicillin & Mastoiditis Check",
    "patientProfile": {
      "name": "الطفل زين",
      "age": "14 شهراً (الوزن 10 كجم)",
      "chiefComplaint": "بكاء مستمر وشد في أذنه اليمنى وحرارة 38.9°C بعد دور برد"
    },
    "vitals": {
      "bp": "90/55",
      "hr": "128 bpm",
      "rr": "26 /min",
      "temp": "38.9°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ التسكين الفوري للألم (أهم خطوة تريح الطفل في الليل!): Ibuprofen 10 mg/kg أو Paracetamol 15 mg/kg.",
      "2️⃣ المضاد الحيوي الأول (لأن عمره < سنتين مع انتفاخ واحمرار طبلة الأذن بمنظار الأذن): Amoxicillin بجرعة عالية (80–90 mg/kg/day مقسمة كل 12 ساعة لمدة 10 أيام للتغلب على الـ Pneumococcus المقاوم — أو Augmentin ES لو أخذ أموكسيسيلين آخر 30 يوماً أو معه التهاب ملتحمة صديدي بالعين!).",
      "3️⃣ افحص دائماً خلف صيوان الأذن! احمرار وتورم مؤلم خلف الأذن يدفع الصيوان للأمام والخارج = التهاب الخشاء الحاد (Acute Mastoiditis) -> طوارئ حجز ومضاد وريدي وأنف وأذن!"
    ],
    "redFlags": [
      "بروز صيوان الأذن للأمام مع تورم أحمر مؤلم بالعظمة خلف الأذن = Acute Mastoiditis (قد يمتد لخراج بالمخ وتجلط الجيب الوريدي إن لم يُحجز فوراً)!",
      "استخدام نقط أذن مخدرة أو ستيرويدية في وجود ثقب بطبلة الأذن دون إشراف متخصص (استخدم فقط نقط سيبروفلوكساسين الأذنية الآمنة عند الثقب الصديدي)."
    ],
    "clinicalPearls": "متلازمة (التهاب الأذن الوسطى + التهاب ملتحمة العين الصديدي معاً = Conjunctivitis-Otitis Syndrome) سببها غالباً بكتيريا H. influenzae مفرزة للبيتا لاكتاماز، لذا نبدأ فيها بـ Augmentin مباشرة بدلاً من الأموكسيسيلين المفرد!",
    "steps": [
      {
        "stageTitleEn": "1. High-Dose Amoxicillin & Mastoiditis Check",
        "patientSay": "زين عنده سنة وشهرين وبيعيط طول الليل وبيشد ودنه اليمين وسخن 38.9، ومفيش ورم ورا ودنه.",
        "systemAsk": "منظار الأذن أظهر انتفاخاً شديداً واحمراراً بطبلة الأذن اليمنى بدون ثقب، ولم يأخذ مضادات مؤخراً. ما الروشتة؟",
        "clinicalNote": "Child <2 years with bulging AOM -> Analgesia (Ibuprofen/Paracetamol) + High-dose Amoxicillin (80-90 mg/kg/day divided BID) for 10 days.",
        "rxTip": "💊 لوزن 10 كجم: جرعة الأموكسيسيلين العالية = 800–900 مجم يومياً (أي 450 مجم كل 12 ساعة) + بروفين/سيتال للألم والحرارة، مع التأكد من سلامة العظمة خلف الأذن!",
        "options": [
          {
            "text": "إعطاء مسكن وخافض حرارة (Ibuprofen/Paracetamol) مع وصف Amoxicillin بجرعة عالية (80-90 مجم/كجم/يوم مقسمة كل 12 ساعة) والتأكد من عدم وجود تورم بالخشاء خلف الأذن",
            "correct": true,
            "feedback": "✅ جرعة أموكسيسيلين دقيقة وتسكين فعال!"
          },
          {
            "text": "إعطاؤه أموكسيسيلين بجرعة ضعيفة جداً (20 مجم/كجم/يوم) بدون مسكن للألم",
            "correct": false,
            "feedback": "❌ الجرعة الضعيفة تفشل ضد المكورات الرئوية في الأذن الوسطى، وألم الأذن شديد يستلزم مسكناً."
          },
          {
            "text": "وضع زيت طعام ساخن داخل أذن الطفل",
            "correct": false,
            "feedback": "❌ عادة شعبية خطيرة تسبب حروقاً والتهاباً فطرياً وبكتيرياً بالقناة السمعية!"
          }
        ]
      }
    ],
    "stationNumber": 67,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-aom_chk_1",
            "textEn": "1. High-Dose Amoxicillin & Mastoiditis Check",
            "textAr": "إعطاء مسكن وخافض حرارة (Ibuprofen/Paracetamol) مع وصف Amoxicillin بجرعة عالية (80-90 مجم/كجم/يوم مقسمة كل 12 ساعة) والتأكد من عدم وجود تورم بالخشاء خلف الأذن",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-abd-pain",
    "specialty": "peds",
    "complaintTag": "peds_ob",
    "keywords": "الم بطن الاطفال التهاب الغدد الليمفاوية المساريقية الزائدة في الاطفال سونار بطن mesenteric adenitis",
    "difficultyAr": "طوارئ الأطفال والجراحة",
    "titleAr": "ألم البطن في الأطفال: زائدة أم غدد مساريقية؟ (Pediatric RLQ Pain)",
    "titleEn": "Pediatric Appendicitis vs Mesenteric Lymphadenitis",
    "patientProfile": {
      "name": "الطفل إياد",
      "age": "7 سنوات",
      "chiefComplaint": "ألم بالجانب الأيمن السفلي للبطن مع حرارة 38.3°C بعد دور احتقان بالحلق"
    },
    "vitals": {
      "bp": "100/62",
      "hr": "108 bpm",
      "rr": "20 /min",
      "temp": "38.3°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ الفحوصات الأساسية لأي طفل يعاني من ألم بالربع السفلي الأيمن (RIF): تحليل بول (لاستبعاد UTI)، CBC & CRP، وسونار على البطن (Abdominal Ultrasound - الفحص التصويري الأول في الأطفال لتجنب إشعاع الـ CT!).",
      "2️⃣ لو السونار أظهر زائدة طبيعية مع تضخم عقد ليمفاوية مساريقية فقط بعد دور برد (Mesenteric Adenitis): علاج تحفظي (سوائل + باراسيتامول + متابعة سريرية بدون جراحة ولا مضاد حيوي روتيني إذا كانت فيروسية)؛ أما لو زائدة ملتهبة (> 6 مم غير قابلة للانضغاط) -> جراحة أطفال!",
      "3️⃣ تذكر دائماً في الأولاد فحص الخصيتين (التواء الخصية يسبب ألم بطن!)، وفي الأطفال سماع قاعدة الرئة اليمنى (التهاب الفص السفلي الأيمن للرئة يسبب ألم بطن يقلد الزائدة!)."
    ],
    "redFlags": [
      "نسيان فحص كيس الصفن (الخصيتين) وسماع الصدر في طفل يشتكي من ألم البطن الحاد!"
    ],
    "clinicalPearls": "ثلاثة أعضاء خارج البطن تقلد ألم البطن الجراحي في الأطفال: (1) التواء الخصية، (2) التهاب الفص السفلي للرئة (Basal Pneumonia)، (3) غيبوبة السكر الكيتونية (DKA - قِس السكر والبول دائماً!).",
    "steps": [
      {
        "stageTitleEn": "1. Ultrasound First & Extra-Abdominal Mimics Check",
        "patientSay": "إياد بطنه بتوجعه من الجنب اليمين تحت من الصبح بعد دور احتقان في زوره.",
        "systemAsk": "ما هي خطوات الفحص الشامل والفحص التصويري الأول المفضل في الأطفال؟",
        "clinicalNote": "Check abdomen, scrotum (exclude torsion), chest bases (exclude pneumonia), urine/glucose (exclude UTI/DKA) & order Abdominal Ultrasound as first-line imaging!",
        "rxTip": "💊 افحص البطن + الخصيتين + صدر الطفل بالسماعة + تحليل بول وسكر عشوائي + سونار بطن (لتفريق التهاب الزائدة الحاد عن الـ Mesenteric Adenitis بدون تعريضه لإشعاع الـ CT)!",
        "options": [
          {
            "text": "فحص البطن والخصيتين وسماع قاعدة الرئتين، عمل تحليل بول وسكر وصورة دم، وطلب سونار البطن (Ultrasound) كفحص تصويري أول لتفريق الزائدة عن التهاب الغدد المساريقية",
            "correct": true,
            "feedback": "✅ مقاربة شاملة تمنع أي خطأ تشخيصي في ألم بطن الأطفال!"
          },
          {
            "text": "طلب أشعة مقطعية بالصبغة مباشرة لكل طفل يعاني من مغص دون سونار أو فحص سريري",
            "correct": false,
            "feedback": "❌ نبدأ دائماً بالسونار في الأطفال لتجنب الجرعة الإشعاعية العالية للأشعة المقطعية."
          },
          {
            "text": "إعطاؤه ملين قوي وحقن مسكنة وصرفه دون تحليل بول أو سونار",
            "correct": false,
            "feedback": "❌ الملين خطير إذا كانت زائدة ملتهبة."
          }
        ]
      }
    ],
    "stationNumber": 68,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-abd-pain_chk_1",
            "textEn": "1. Ultrasound First & Extra-Abdominal Mimics Check",
            "textAr": "فحص البطن والخصيتين وسماع قاعدة الرئتين، عمل تحليل بول وسكر وصورة دم، وطلب سونار البطن (Ultrasound) كفحص تصويري أول لتفريق الزائدة عن التهاب الغدد المساريقية",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-itp",
    "specialty": "peds",
    "complaintTag": "bleeding",
    "keywords": "نقص الصفائح المناعي اطفال كدمات فرفرية هينوخ شونلاين نزيف انف itp hsp purpura",
    "difficultyAr": "باطنة وطوارئ الأطفال",
    "titleAr": "الكدمات ونقص الصفائح المناعي بالأطفال (Pediatric ITP)",
    "titleEn": "Immune Thrombocytopenia (ITP) vs HSP / Leukemia",
    "patientProfile": {
      "name": "الطفلة هنا",
      "age": "5 سنوات",
      "chiefComplaint": "ظهور مفاجئ لنقط حمراء صغيرة وكدمات بالجلد مع نزيف بسيط باللثة بعد دور برد بأسبوعين، وحالتها العامة ممتازة وتلعب"
    },
    "vitals": {
      "bp": "96/60",
      "hr": "95 bpm",
      "rr": "20 /min",
      "temp": "36.9°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ فرّق بلمحة عين وتحليل CBC واحد: طفل بصحة جيدة نشيط بدون حرارة ولا شحوب أنيميا ولا تضخم كبد/طحال/غدد ولا آلام عظام، وصورة الدم تُظهر نقص صفائح معزول فقط (Isolated Thrombocytopenia مثلاً Platelets 12,000 مع Hb و WBC طبيعيين تماماً!) = ITP حادة!",
      "2️⃣ لو البقع النزفية بارزة محسوسة متركزة على الإليتين والساقين مع مغص بطني وتورم مفاصل والصفائح طبيعية تماماً = التهاب أوعية هينوخ شونلاين (HSP / IgA Vasculitis -> راقب البول والضغط للكلى!).",
      "3️⃣ علاج الـ ITP في الطوارئ: لو نزيف جلدي فقط بدون نزيف مخاطي نشط: متابعة ومنع الإيبوبروفين والأسبرين والحقن العضلي واللعب العنيف؛ أما لو يوجد نزيف مخاطي نشط (أنف/فم/بول): حجز وإعطاء كورتيزون (Prednisolone 2-4 mg/kg/day لـ 4-7 أيام) أو IVIG (0.8–1 g/kg) — ولا ننقل صفائح إلا في النزيف المهدد للحياة لأن الأجسام المضادة تكسرها فوراً!"
    ],
    "redFlags": [
      "وجود شحوب أنيميا (Low Hb) أو اضطراب كرات بيضاء أو آلام عظام توقظ الطفل ليلاً أو تضخم كبد وطحال وغدد مع نقص الصفائح = استبعد اللوكيميا الحادة (ALL) فوراً قبل إعطاء أي كورتيزون!"
    ],
    "clinicalPearls": "تحذير ذهبي: إياك تعطي كورتيزون لطفل نقص صفائح قبل مراجعة فلم الدم وصورة الدم الكاملة والتأكد من عدم وجود علامات لوكيميا (لأن الكورتيزون يخفي تشخيص اللوكيميا في نخاع العظم ويضره علاجياً)!",
    "steps": [
      {
        "stageTitleEn": "1. Isolated Thrombocytopenia, Leukemia Exclusion & Bleeding Care",
        "patientSay": "بنتي بتلعب وفايقة بس صحينا لقينا نقط حمرا وكدمات في جسمها ولثتها جابت نقطة دم، وصورة الدم طالعة الهيموجلوبين 12.5 والأبيض طبيعي والصفائح 9 آلاف!",
        "systemAsk": "الفحص لا يُظهر أي تضخم بالكبد أو الطحال أو الغدد وفلم الدم سليم ما عدا نقص الصفائح المعزول مع نزيف لثوي. ما خطتك؟",
        "clinicalNote": "Acute ITP with mucosal bleeding -> Avoid NSAIDs/Aspirin/IM injections, admit & treat with short-course Corticosteroids or IVIG (only after confirming isolated thrombocytopenia without leukemia red flags!).",
        "rxTip": "💊 ممنوع بروفين أو أسبرين أو أي حقنة عضل! ولوجود نزيف مخاطي باللثة مع صفائح 9,000 نحجزها لإعطاء IVIG أو كورتيزون بعد التأكد التام من فلم الدم السليم.",
        "options": [
          {
            "text": "تشخيص ITP حادة (نقص صفائح معزول بعد استبعاد علامات اللوكيميا وفحص فلم الدم)، منع البروفين والأسبرين والحقن العضلي، وحجزها للعلاج بـ IVIG أو كورتيزون لوجود نزيف مخاطي",
            "correct": true,
            "feedback": "✅ تشخيص وتدبير أمراض دم أطفال احترافي 100%!"
          },
          {
            "text": "إعطاؤها حقنة فولتارين عضل ونقل كيس صفائح روتينياً وصرفها للمنزل",
            "correct": false,
            "feedback": "❌ الحقن العضلي في صفائح 9 آلاف يسبب ورم دموي عضلي ضخم، والـ NSAIDs تزيد النزيف!"
          },
          {
            "text": "إعطاء كورتيزون لو كان مع نقص الصفائح أنيميا حادة وتضخم طحال وكرات أولية (Blasts) قبل استشارة أورام الأطفال",
            "correct": false,
            "feedback": "❌ في حال اشتباه اللوكيميا يُحرم إعطاء الكورتيزون قبل فحص نخاع العظم!"
          }
        ]
      }
    ],
    "stationNumber": 69,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-itp_chk_1",
            "textEn": "1. Isolated Thrombocytopenia, Leukemia Exclusion & Bleeding Care",
            "textAr": "تشخيص ITP حادة (نقص صفائح معزول بعد استبعاد علامات اللوكيميا وفحص فلم الدم)، منع البروفين والأسبرين والحقن العضلي، وحجزها للعلاج بـ IVIG أو كورتيزون لوجود نزيف مخاطي",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-peds-anaphylaxis",
    "specialty": "peds",
    "complaintTag": "peds_ob",
    "keywords": "حساسية طعام مفرطة اطفال سوداني لبن ادرينالين عضل وزن الطفل pediatric anaphylaxis",
    "difficultyAr": "طوارئ الأطفال القصوى",
    "titleAr": "الصدمة التحسسية بالأطفال وحسبة الأدرينالين (Pediatric Anaphylaxis)",
    "titleEn": "Pediatric Food/Drug Anaphylaxis - 0.01 mg/kg IM Adrenaline",
    "patientProfile": {
      "name": "الطفل زيد",
      "age": "4 سنوات (الوزن 15 كجم)",
      "chiefComplaint": "أكل زبدة فول سوداني فظهر تورم بالوجه وارتكاريا وكحة وتزييق وقيء وخمول خلال دقائق"
    },
    "vitals": {
      "bp": "72/40",
      "hr": "148 bpm",
      "rr": "36 /min",
      "temp": "37.0°C",
      "spo2": "90%"
    },
    "emtiazologyRx": [
      "1️⃣ حسبة الأدرينالين العضلي للأطفال (احفظها كاسمك!): 0.01 mg/kg (أي 0.01 مل/كجم من أمبول الأدرينالين المركز 1mg/1ml = 1:1000) في عضلة الفخذ الأمامية الجانبية (IM Anterolateral thigh) بحد أقصى 0.3 mg للطفل الصغير (لوزن 15 كجم = 0.15 مل = 15 شرطة بسرنجة الإنسولين المئوية في عضلة الفخذ فوراً!).",
      "2️⃣ أكسجين + استلقاء مع رفع الساقين + دفعة محلول ملح 20 مل/كجم بالوريد سريعاً لهبوط الضغط + جلسة Farcolin للتزييق + مضاد هيستامين وكورتيزون وريدي بعد الأدرينالين!"
    ],
    "redFlags": [
      "اجتماع عرضين بعد أكلة مسببة للحساسية (مثل ارتكاريا جلدية + قيء مستمر أو كحة وتزييق) = Anaphylaxis كاملة تستلزم Adrenaline IM فوراً حتى قبل أن يهبط الضغط!"
    ],
    "clinicalPearls": "حيلة سريعة في شيفت الأطفال لحساب الأدرينالين 1:1000 بالعضل: قسّم وزن الطفل على 100 لتحصل على المليلترات (وزن 15 كجم -> 0.15 مل؛ وزن 20 كجم -> 0.2 مل؛ وزن 30 كجم فأكثر -> 0.3 مل) في عضلة الفخذ!",
    "steps": [
      {
        "stageTitleEn": "1. Exact Weight-Based IM Adrenaline in Child",
        "patientSay": "الأم: الولد أكل فول سوداني وفجأة وشه ورم ورجع وصدره بيزيّق ودايخ، وزنه 15 كيلو!",
        "systemAsk": "الضغط 72/40 و SpO2 = 90%. ما هي الجرعة الدقيقة وطريقة إعطاء الدواء الأول فوراً؟",
        "clinicalNote": "IM Adrenaline (1:1000) 0.01 mg/kg (= 0.15 mg = 0.15 mL for 15kg) in anterolateral thigh FIRST + O2 + 20 mL/kg 0.9% NS IV bolus!",
        "rxTip": "💊 وزن 15 كجم -> اسحب 0.15 مل أدرينالين (1:1000) واحقنها في عضلة الفخذ من الخارج فوراً + أكسجين + 300 مل (20 مل/كجم) محلول ملح وريدي سريع + جلسة فاركولين وهيدروكورتيزون!",
        "options": [
          {
            "text": "حقن Adrenaline عضل في الفخذ بجرعة 0.01 مجم/كجم (0.15 مل من أمبول 1:1000) فوراً، مع أكسجين ودفعة محلول ملح 20 مل/كجم وريدياً وجلسة فاركولين",
            "correct": true,
            "feedback": "✅ حسبة أدرينالين أطفال دقيقة 100% أنقذت حياته!"
          },
          {
            "text": "إعطاؤه شراب فينادون فقط وملاحظته بالمنزل",
            "correct": false,
            "feedback": "❌ الطفل في صدمة تحسسية كاملة (جلد + تنفس + جهاز هضمي + هبوط ضغط) وسيموت بدون الأدرينالين العضلي."
          },
          {
            "text": "حقن أمبول أدرينالين كامل 1 مجم في الوريد مباشرة للطفل",
            "correct": false,
            "feedback": "❌ جرعة الكبار الوريدية المركزة قاتلة لقلب طفل وزنه 15 كجم!"
          }
        ]
      }
    ],
    "stationNumber": 70,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-peds-anaphylaxis_chk_1",
            "textEn": "1. Exact Weight-Based IM Adrenaline in Child",
            "textAr": "حقن Adrenaline عضل في الفخذ بجرعة 0.01 مجم/كجم (0.15 مل من أمبول 1:1000) فوراً، مع أكسجين ودفعة محلول ملح 20 مل/كجم وريدياً وجلسة فاركولين",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-obgyn-ectopic",
    "specialty": "obgyn",
    "complaintTag": "peds_ob",
    "keywords": "حمل خارج الرحم منفجر تاخر الدورة الم اسفل البطن الكتف هبوط ضغط ectopic pregnancy",
    "difficultyAr": "طوارئ النساء والتوليد",
    "titleAr": "انفجار الحمل خارج الرحم (Ruptured Ectopic Pregnancy)",
    "titleEn": "Ruptured Ectopic Pregnancy - Hemorrhagic Shock",
    "patientProfile": {
      "name": "مدام رضوى",
      "age": "27 سنة",
      "chiefComplaint": "تأخر الدورة 6 أسابيع، ألم حاد مفاجئ بأسفل البطن يسمّع في الكتف مع دوخة شديدة ونقط دم بنية"
    },
    "vitals": {
      "bp": "80/50",
      "hr": "128 bpm",
      "rr": "24 /min",
      "temp": "36.7°C",
      "spo2": "97%"
    },
    "emtiazologyRx": [
      "1️⃣ قانون الطوارئ الذهبي: أي سيدة في سن الإنجاب تحضر بألم بطن حاد أو إغماء أو هبوط ضغط مع تأخر دورة (أو حتى بدون تأخر واضح!) = انفجار حمل خارج الرحم حتى يثبت العكس!",
      "2️⃣ الإنعاش الفوري: 2 كانيولا عريضة (16G) + سحب CBC وفصيلة وتوافق 4 أكياس دم واختبار حمل سريع (β-hCG) + محاليل بلورية دافئة ونقل دم (O سالب طارئ لو صدمة شديدة!) + سونار سريع (FAST / Pelvic US يُظهر سائلاً دموياً حراً بالبطن ورحماً فارغاً!).",
      "3️⃣ العلاج المنقذ الوحيد للمنفجر غير المستقر: دخول غرفة العمليات فوراً (Urgent Laparotomy / Laparoscopy)! (إياك أن تفكر في حقنة Methotrexate في مريضة غير مستقرة أو منفجرة!)."
    ],
    "redFlags": [
      "إعطاء عقار Methotrexate لمريضة حمل خارج الرحم تعاني من هبوط ضغط أو نزيف داخلي نشط؛ الميثوتريكسات فقط للحالات المستقرة تماماً غير المنفجرة بشروط صارمة!",
      "تجاهل ألم رأس الكتف (Shoulder-tip pain) الناتج عن تهيج الحجاب الحاجز بالدم المتجمع داخل البطن!"
    ],
    "clinicalPearls": "ألم الكتف مع ألم أسفل البطن في شابة = علامة Kehr لنزيف داخلي يلمس الحجاب الحاجز (انفجار حمل خارج الرحم أو تمزق طحال)!",
    "steps": [
      {
        "stageTitleEn": "1. Immediate Resuscitation & Urgent Surgery",
        "patientSay": "الدورة متأخرة أسبوعين وفجأة بطني من تحت قطّعتني وكتفي بيوجعني والدنيا بتلف بيا!",
        "systemAsk": "الضغط 80/50، النبض 128، اختبار الحمل إيجابي، والسونار السريع أظهر رحماً فارغاً وتجمعاً دموياً كبيراً بالحوض. ما قرارك؟",
        "clinicalNote": "Ruptured Ectopic Pregnancy with hemodynamic instability -> 2 large-bore IVs, blood transfusion, Rh status check & IMMEDIATE Surgical Exploration (NO Methotrexate!).",
        "rxTip": "💊 ركّب 2 كانيولا رمادي + محاليل وحجز ونقل دم + صيام NPO وبلغ عمليات النساء والتوليد استكشاف فوري + لا تنسَ حقنة Anti-D لو فصيلتها Rh سالب!",
        "options": [
          {
            "text": "إنعاش فوري عبر 2 كانيولا عريضة وحجز ونقل دم، وإدخالها غرفة العمليات فوراً لإيقاف النزيف الداخلي (مع إعطاء Anti-D إذا كانت Rh سالب)",
            "correct": true,
            "feedback": "✅ إنقاذ حياة فوري! الجراحة العاجلة هي الحل الوحيد للحمل خارج الرحم المنفجر."
          },
          {
            "text": "إعطاؤها حقنة Methotrexate عضل وصرفها للمتابعة بالعيادة",
            "correct": false,
            "feedback": "❌ قاتل! المريضة تنزف داخلياً في حالة صدمة (BP 80/50) والميثوتريكسات ممنوع تماماً هنا."
          },
          {
            "text": "إعطاؤها مثبت حمل ومسكن والراحة بالمنزل",
            "correct": false,
            "feedback": "❌ الرحم فارغ والحمل منفجر في الأنبوب."
          }
        ]
      }
    ],
    "stationNumber": 71,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-obgyn-ectopic_chk_1",
            "textEn": "1. Immediate Resuscitation & Urgent Surgery",
            "textAr": "إنعاش فوري عبر 2 كانيولا عريضة وحجز ونقل دم، وإدخالها غرفة العمليات فوراً لإيقاف النزيف الداخلي (مع إعطاء Anti-D إذا كانت Rh سالب)",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-obgyn-pph",
    "specialty": "obgyn",
    "complaintTag": "peds_ob",
    "keywords": "نزيف ما بعد الولادة ارتخاء الرحم سينتوسينون اوكسيتوسين كابرون ميزوبروستول postpartum hemorrhage pph",
    "difficultyAr": "طوارئ التوليد القصوى",
    "titleAr": "نزيف ما بعد الولادة الحاد (Postpartum Hemorrhage - PPH)",
    "titleEn": "Primary PPH - Uterine Massage, Oxytocin & Tranexamic Acid",
    "patientProfile": {
      "name": "مدام شيماء",
      "age": "31 سنة (ولدت طبيعياً منذ 20 دقيقة)",
      "chiefComplaint": "نزيف مهبلي غزير مستمر (> 700 مل) والرحم طري مرتخٍ فوق السرة"
    },
    "vitals": {
      "bp": "88/54",
      "hr": "126 bpm",
      "rr": "22 /min",
      "temp": "36.8°C",
      "spo2": "97%"
    },
    "emtiazologyRx": [
      "1️⃣ السبب رقم 1 (80% من الحالات) من الـ 4Ts هو ارتخاء الرحم (Tone = Uterine Atony؛ ثم Trauma تهتك، Tissue بقايا مشيمة، Thrombin سيولة)!",
      "2️⃣ الخطوات الفورية بالترتيب: نداء المساعدة + تدليك الرحم باليدين (Bimanual Uterine Massage) + تفريغ المثانة بقسطرة بولية (المثانة الممتلئة تمنع انقباض الرحم!) + 2 كانيولا عريضة ومحاليل ودم.",
      "3️⃣ حزمة الأدوية القابضة للرحم والموقفة للنزيف:",
      "• الخط الأول: Oxytocin (Syntocinon) 10 وحدات عضل أو 20–40 وحدة في 500-1000 مل محلول ملح بالتنقيط الوريدي السريع (إياك تحقن الأوكسيتوسين مركزاً IV Bolus سريع فيسبب هبوط ضغط قاتل!).",
      "• إضافة إلزامية مبكرة (خلال أول 3 ساعات - دراسة WOMAN): أمبولان Kapron (Tranexamic Acid 1 g IV على 10 دقائق)!",
      "• الخطوط الإضافية: Methergin 0.2mg IM (ممنوع تماماً لو مريضة ضغط/تسمم حمل!) + Misoprostol (Misotac) 800 mcg تحت اللسان أو شرجياً!"
    ],
    "redFlags": [
      "إعطاء حقنة Methergin (Ergometrine) لسيدة تعاني من ارتفاع ضغط الدم أو تسمم الحمل يسبب أزمة ضغط ونزيفاً بالمخ!",
      "نسيان تفريغ المثانة بقسطرة بولية ومراجعة عنق الرحم والمهبل للتهتكات وبقايا المشيمة!"
    ],
    "clinicalPearls": "تذكر ثلاثية الـ PPH الدوائية الآمنة لكل الحالات: Syntocinon بالتنقيط + Kapron 1g IV + Misotac 800mcg مع تدليك الرحم وتفريغ المثانة!",
    "steps": [
      {
        "stageTitleEn": "1. Uterine Massage, Bladder Emptying, Oxytocin & Tranexamic Acid",
        "patientSay": "الممرضة تصرخ في كشك الولادة: السيدة اللي ولدت من تلت ساعة بتنزف دم غزير والرحم طري خالص تحت إيدي وضغطها 88/54!",
        "systemAsk": "المريضة لديها تاريخ ضغط حمل مرتفع سابقاً. ما هي حزمة الإجراءات والأدوية الصحيحة؟",
        "clinicalNote": "Call for help, fundal massage, empty bladder, 2 large IVs + IV Oxytocin infusion + IV Tranexamic acid 1g + Misoprostol (AVOID Ergometrine/Methergin in hypertension!).",
        "rxTip": "💊 دلّك الرحم وركّب قسطرة بولية فوراً + علّق 20-40 وحدة Syntocinon على 500 مل ملح + احقن Kapron 1g IV + أعطِ 4 أقراص Misotac (800mcg)، وتجنب الـ Methergin لوجود تاريخ ضغط!",
        "options": [
          {
            "text": "تدليك الرحم وتفريغ المثانة بقسطرة، تعليق محاليل وحجز دم، وإعطاء Oxytocin بالتنقيط الوريدي + Kapron 1g IV + Misoprostol مع تجنب الـ Methergin لتاريخ الضغط",
            "correct": true,
            "feedback": "✅ قيادة طوارئ توليد احترافية 100%!"
          },
          {
            "text": "إعطاء أمبولين Methergin بالوريد السريع دون تدليك الرحم أو تركيب قسطرة",
            "correct": false,
            "feedback": "❌ الميثيرجين الوريدي السريع خطير جداً وممنوع تماماً في مريضات ضغط الحمل!"
          },
          {
            "text": "الانتظار ساعة ومراقبة الفوط الصحية فقط",
            "correct": false,
            "feedback": "❌ نزيف ما بعد الولادة يصفي دم الأم في دقائق إن لم يُتدخل فوراً."
          }
        ]
      }
    ],
    "stationNumber": 72,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-obgyn-pph_chk_1",
            "textEn": "1. Uterine Massage, Bladder Emptying, Oxytocin & Tranexamic Acid",
            "textAr": "تدليك الرحم وتفريغ المثانة بقسطرة، تعليق محاليل وحجز دم، وإعطاء Oxytocin بالتنقيط الوريدي + Kapron 1g IV + Misoprostol مع تجنب الـ Methergin لتاريخ الضغط",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-obgyn-aph",
    "specialty": "obgyn",
    "complaintTag": "peds_ob",
    "keywords": "نزيف الحمل الاخير مشيمة متقدمة انفصال المشيمة ممنوع الفحص المهبلي placenta previa abruption",
    "difficultyAr": "طوارئ التوليد",
    "titleAr": "نزيف الثلث الأخير من الحمل (Placenta Previa vs Abruption)",
    "titleEn": "Antepartum Hemorrhage - NO Vaginal Exam Before US!",
    "patientProfile": {
      "name": "مدام دينا",
      "age": "33 سنة (حامل بالأسبوع 32، قيصريتان سابقتان)",
      "chiefComplaint": "نزيف مهبلي أحمر فاتح مفاجئ بدون أي ألم بالبطن والرحم لين تماماً"
    },
    "vitals": {
      "bp": "110/70",
      "hr": "96 bpm",
      "rr": "18 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ القانون المقدس رقم 1 في التوليد: أي حامل بعد الأسبوع 20–24 تنزف دماً مهبلياً -> ممنوع منعاً باتاً عمل فحص مهبلي إصبعي (NO Digital PV Exam!) قبل عمل سونار يحدد مكان المشيمة؛ لأن إصبعك سيخرق المشيمة المتقدمة فيحدث نزيف صاعق يقتل الأم والجنين!",
      "2️⃣ التفريق السريع: نزيف أحمر فاتح بدون ألم ورحم لين = مشيمة متقدمة (Placenta Previa)؛ نزيف غامق مع ألم بطني مستمر ورحم متحجر كالخشب (Woody hard uterus) وضائقة جنينية = انفصال مشيمة باكر (Abruptio Placentae)!",
      "3️⃣ التدبير: 2 كانيولا عريضة + CBC, Coagulation/Fibrinogen, فصيلة وتوافق دم + سونار لتحديد مكان المشيمة + CTG لنبض الجنين + حقن رئة الجنين (Dexamethasone 6mg IM /12h x4 doses لو < 34 أسبوعاً ومستقرة) + Anti-D لو Rh سالب!"
    ],
    "redFlags": [
      "إدخال الأصبع للفحص المهبلي (PV) لمعرفة اتساع عنق الرحم في سيدة حامل تنزف قبل رؤية السونار = جريمة توليد قاتلة!"
    ],
    "clinicalPearls": "قيصريات سابقة + مشيمة متقدمة أمامية = استبعد دائماً المشيمة الملتصقة (Placenta Accreta) بالسونار والدوبلر قبل الولادة لتجهيز بنك الدم!",
    "steps": [
      {
        "stageTitleEn": "1. Absolute Contraindication to PV Exam Before Ultrasound",
        "patientSay": "أنا حامل في التامن وعاملة قيصريتين قبل كدة، وصحيت لقيت دم أحمر فاتح نازل عليا من غير أي مغص ولا وجع خالص!",
        "systemAsk": "ما هو أول تحذير صارم وخطة التعامل في الاستقبال؟",
        "clinicalNote": "Painless bright red bleeding in 3rd trimester = Placenta Previa until proven otherwise -> STRICTLY NO digital vaginal (PV) exam! Stabilize, crossmatch blood, CTG & Ultrasound.",
        "rxTip": "💊 إياك ثم إياك تفحصها PV! ركّب 2 كانيولا واحجز دم واعمل سونار بطني لتحديد المشيمة وتخطيط CTG للجنين، وأعطِ حقن اكتمال الرئة Dexamethasone لو مستقرة!",
        "options": [
          {
            "text": "منع الفحص المهبلي الإصبعي تماماً (No PV Exam!)، تركيب 2 كانيولا وحجز دم، عمل سونار لتأكيد المشيمة المتقدمة وتخطيط نبض الجنين (CTG)، وإعطاء Dexamethasone لرئة الجنين إذا كانت مستقرة",
            "correct": true,
            "feedback": "✅ التزام صارم بأهم قاعدة سلامة في طوارئ التوليد!"
          },
          {
            "text": "عمل فحص مهبلي إصبعي فوراً لمعرفة كم سنتيمتراً فتح عنق الرحم",
            "correct": false,
            "feedback": "❌ خطأ قاتل يفجر نزيفاً هائلاً من المشيمة المتقدمة فوق عنق الرحم!"
          },
          {
            "text": "إعطاؤها طلقاً صناعياً (Syntocinon) للولادة الطبيعية السريعة",
            "correct": false,
            "feedback": "❌ المشيمة المتقدمة الكاملة تسد مخرج الولادة وتُولد قيصرياً فقط!"
          }
        ]
      }
    ],
    "stationNumber": 73,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-obgyn-aph_chk_1",
            "textEn": "1. Absolute Contraindication to PV Exam Before Ultrasound",
            "textAr": "منع الفحص المهبلي الإصبعي تماماً (No PV Exam!)، تركيب 2 كانيولا وحجز دم، عمل سونار لتأكيد المشيمة المتقدمة وتخطيط نبض الجنين (CTG)، وإعطاء Dexamethasone لرئة الجنين إذا كانت مستقرة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-obgyn-hyperemesis",
    "specialty": "obgyn",
    "complaintTag": "peds_ob",
    "keywords": "قيء الحمل المستعصي اسيتون في البول ثيامين فيتامين ب1 وب6 زوفران hyperemesis gravidarum",
    "difficultyAr": "طوارئ النساء والتوليد",
    "titleAr": "القيء المستعصي مع الحمل (Hyperemesis Gravidarum)",
    "titleEn": "Hyperemesis Gravidarum - Thiamine Before Dextrose!",
    "patientProfile": {
      "name": "مدام يارا",
      "age": "24 سنة (حامل بالأسبوع 9)",
      "chiefComplaint": "قيء متواصل لا يبقي ماءً ولا طعاماً منذ أسبوع مع هبوط وزن ودوخة وأسيتون بالبول +3"
    },
    "vitals": {
      "bp": "94/60",
      "hr": "112 bpm",
      "rr": "18 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ القاعدة الذهبية التي تنقذ مخ الحامل: ابدأ بمحلول ملح 0.9% أو رينجر (مع تعويض البوتاسيوم KCl)، وإياك أن تعطي محاليل الجلوكوز (Dextrose) قبل إعطاء فيتامين B1 (Thiamine 100 mg IV)؛ لأن الجلوكوز يستهلك مخزون الثيامين المستنزف بالقيء فيدخل الحامل في اعتلال دماغي Wernicke’s Encephalopathy!",
      "2️⃣ مضادات القيء الآمنة بالتدرج: Pyridoxine B6 + Doxylamine (Navidoxine / Vomibreak) -> Cortigen B6 / Meclizine -> Metoclopramide (Primperan) أو Promethazine -> Ondansetron (Zofran 4mg IV عند فشل السابق).",
      "3️⃣ اطلب سونار حمل دائماً لاستبعاد الحمل العنقودي (Vesicular Mole) أو حمل التوائم، وافحص البوتاسيوم والغدة الدرقية!"
    ],
    "redFlags": [
      "تعليق زجاجات جلوكوز 5% أو 10% لحامل تتقيأ منذ أسابيع بدون إعطاء فيتامين B1 (Thiamine) يسبب شلل حركة العين وترنحاً وتوهاناً دائماً (Wernicke)!"
    ],
    "clinicalPearls": "سونار الحوض أساسي في القيء المستعصي المبكر لأن الحمل العنقودي (Molar pregnancy) يرفع الـ β-hCG بشدة فيسبب قيئاً عنيفاً!",
    "steps": [
      {
        "stageTitleEn": "1. Saline + Potassium + Thiamine BEFORE Dextrose",
        "patientSay": "مش قادرة أحط نقطة مية في بؤي من أسبوع وبقيت جلد على عضم ودايخة، وتحليل البول طلع أسيتون +3!",
        "systemAsk": "ما هو بروتوكول المحاليل والفيتامين ومضاد القيء الصحيح؟",
        "clinicalNote": "IV Normal Saline/Ringer + K+ replacement + IV Thiamine (Vitamin B1) BEFORE any Dextrose fluids + safe antiemetics & Pelvic US (rule out molar/twins).",
        "rxTip": "💊 علّق Normal Saline (مش جلوكوز في البداية!) + أمبول فيتامين B1 (Thiamine) و B6 + تعويض البوتاسيوم + مضاد قيء آمن + سونار حمل لاستبعاد الحمل العنقودي!",
        "options": [
          {
            "text": "إعطاء محلول ملح 0.9% مع تعويض البوتاسيوم وإعطاء فيتامين B1 (Thiamine) قبل أي محلول جلوكوز، مع مضادات قيء آمنة للحمل وعمل سونار لاستبعاد الحمل العنقودي",
            "correct": true,
            "feedback": "✅ ممتاز! إعطاء الثيامين قبل الجلوكوز يحمي الحامل من متلازمة Wernicke العصبية."
          },
          {
            "text": "تعليق 3 زجاجات جلوكوز 10% فوراً بدون أي فيتامينات",
            "correct": false,
            "feedback": "❌ الجلوكوز بدون ثيامين في مريضة مستنزفة بالقيء يسبب اعتلال Wernicke الدماغي الحاد!"
          },
          {
            "text": "رفض إعطاء أي محاليل أو مضادات قيء بحجة أن كل الأدوية تشوه الجنين",
            "correct": false,
            "feedback": "❌ الجفاف الشديد الكيتوني ونقص البوتاسيوم أخطر بكثير؛ وتوجد مضادات قيء آمنة معتمدة للحمل."
          }
        ]
      }
    ],
    "stationNumber": 74,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-obgyn-hyperemesis_chk_1",
            "textEn": "1. Saline + Potassium + Thiamine BEFORE Dextrose",
            "textAr": "إعطاء محلول ملح 0.9% مع تعويض البوتاسيوم وإعطاء فيتامين B1 (Thiamine) قبل أي محلول جلوكوز، مع مضادات قيء آمنة للحمل وعمل سونار لاستبعاد الحمل العنقودي",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-obgyn-abortion",
    "specialty": "obgyn",
    "complaintTag": "peds_ob",
    "keywords": "اجهاض منذر نزيف اول الحمل حقنة ار اتش انتي دي rhogam threatened abortion",
    "difficultyAr": "طوارئ النساء والتوليد",
    "titleAr": "نزيف أول الحمل وحقنة الـ Rh (Threatened Abortion & Anti-D)",
    "titleEn": "First-Trimester Bleeding & Rh Immunoglobulin Rule",
    "patientProfile": {
      "name": "مدام هدير",
      "age": "25 سنة (حامل بالأسبوع 10، فصيلة دمها A سالب وزوجها موجب)",
      "chiefComplaint": "مغص خفيف ونزول دم مهبلي بسيط، وعنق الرحم مغلق ونبض الجنين سليم بالسونار"
    },
    "vitals": {
      "bp": "116/74",
      "hr": "84 bpm",
      "rr": "16 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ التشخيص (نزيف خفيف + عنق رحم مغلق + جنين حي بنبض داخل الرحم بالسونار) = إجهاض منذر (Threatened Miscarriage).",
      "2️⃣ مراجعة فصيلة الدم والـ Rh دائماً في أي نزيف حمل أو إجهاض أو حمل خارج الرحم: لو الأم Rh-Negative والزوج Rh-Positive، تُعطى حقنة Anti-D Immunoglobulin (Rhogam) خلال 72 ساعة من النزيف لمنع تكوين أجسام مضادة تدمر الأجنة القادمة (خصوصاً في الإجهاض المكتمل/الجراحي والحمل خارج الرحم ونزيف بعد الأسبوع 12)!",
      "3️⃣ دعم البروجسترون عند اللزوم (مثل أقراص Duphaston أو لبوس Prontogest في حالة إجهاضات سابقة مع نزيف مبكر) + راحة وتجنب المجهود ومتابعة السونار."
    ],
    "redFlags": [
      "نسيان سؤال أي سيدة تنزف في الحمل أو تجهض عن فصيلة دمها وعامل الـ Rh؛ نسيان حقنة الـ Anti-D يدمر حملها المستقبلي!"
    ],
    "clinicalPearls": "عنق الرحم مغلق ونبض الجنين موجود = إجهاض منذر (Threatened)؛ عنق الرحم مفتوح = إجهاض حتمي (Inevitable)!",
    "steps": [
      {
        "stageTitleEn": "1. Ultrasound Viability & Rh Status Check",
        "patientSay": "نزل عليا دم بسيط وأنا في الشهر التالت بس السونار بيقول الجنين نبضه شغال وعنق الرحم مقفول، وفصيلتي A سالب وجوزي موجب!",
        "systemAsk": "ما التشخيص وما أهم إجراء وقائي يجب مراجعته؟",
        "clinicalNote": "Threatened Abortion -> Confirm closed cervix & fetal heartbeat, verify Maternal Rh-negative status for Anti-D prophylaxis protocol, supportive care/progesterone.",
        "rxTip": "💊 إجهاض منذر: طمأنة + راحة ودعم البروجسترون عند الداعي + لا تنسَ أبداً بروتوكول حقنة الـ Anti-D للأم السالبة خلال 72 ساعة في حالات النزيف والإجهاض!",
        "options": [
          {
            "text": "تشخيص إجهاض منذر (لوجود نبض الجنين وإغلاق عنق الرحم)، طمأنة السيدة وتطبيق بروتوكول حقنة Anti-D لأنها Rh سالب مع دعم الحمل والمتابعة",
            "correct": true,
            "feedback": "✅ ممتاز! التحقق من الـ Rh في كل نزيف حمل يمنع مآسي تكسير دم الأجنة مستقبلاً."
          },
          {
            "text": "إجراء عملية كحت وتفريغ للرحم فوراً رغم وجود نبض الجنين",
            "correct": false,
            "feedback": "❌ الجنين حي وعنق الرحم مغلق! الكحت ممنوع تماماً هنا."
          },
          {
            "text": "إعطاؤها أقراص ميزوتاك لإيقاف الدم",
            "correct": false,
            "feedback": "❌ الميزوتاك يسبب انقباض الرحم وإسقاط الجنين الحي!"
          }
        ]
      }
    ],
    "stationNumber": 75,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-obgyn-abortion_chk_1",
            "textEn": "1. Ultrasound Viability & Rh Status Check",
            "textAr": "تشخيص إجهاض منذر (لوجود نبض الجنين وإغلاق عنق الرحم)، طمأنة السيدة وتطبيق بروتوكول حقنة Anti-D لأنها Rh سالب مع دعم الحمل والمتابعة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-obgyn-uti",
    "specialty": "obgyn",
    "complaintTag": "peds_ob",
    "keywords": "التهاب مجرى البول في الحامل صديد بول مضاد حيوي آمن للحمل فوسفوميسين اوجمنتين uti pregnancy",
    "difficultyAr": "عيادة وطوارئ الحوامل",
    "titleAr": "عدوى المسالك البولية في الحامل (UTI in Pregnancy)",
    "titleEn": "Safe vs Teratogenic Antibiotics for UTI in Pregnancy",
    "patientProfile": {
      "name": "مدام نورهان",
      "age": "26 سنة (حامل بالأسبوع 16)",
      "chiefComplaint": "حرقان شديد بالبول وتكرار التبول بدون حرارة أو ألم بالخاصرة"
    },
    "vitals": {
      "bp": "112/70",
      "hr": "82 bpm",
      "rr": "16 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ اطلب دائماً تحليل ومزرعة بول (Urine Analysis & Culture) في الحامل (حتى البكتيريا بدون أعراض Asymptomatic Bacteriuria تُعالج في الحمل لأنها تتحول لالتهاب كلوي حاد وولادة مبكرة بنسبة 30%!).",
      "2️⃣ المضادات الحيوية الآمنة للحامل في التهاب المثانة البسيط: Fosfomycin (فوار Monuril 3g كيس واحد مساءً على مثانة فارغة!)، أو Augmentin 1g كل 12 ساعة لـ 5-7 أيام، أو Cephalexin / Cefuroxime، أو Nitrofurantoin (Uvamin Retard - آمن بالثاني لكن ممنوع في آخر الحمل عند الولادة لخطر أنيميا الفول بالمولود!).",
      "3️⃣ المضادات المحرمة تماماً في الحمل: Ciprofloxacin/Levofloxacin (تلف غضاريف الجنين)، Doxycycline (تلون الأسنان والعظام)، و Sutrim/Trimethoprim في أول 3 شهور (ضد الفوليك أسيد)!"
    ],
    "redFlags": [
      "وصف Ciprofloxacin أو Tavanic لسيدة حامل يعاني من حرقان بول هو خطأ دوائي شائع وممنوع!",
      "وجود حرارة ورعشة وألم بالجنب في الحامل = التهاب حوض الكلية الحاد (Acute Pyelonephritis in Pregnancy) -> حجز إلزامي بالمستشفى ومضاد وريدي (Ceftriaxone IV) ولا تعالج بالبيت أبداً!"
    ],
    "clinicalPearls": "كيس فوار Monuril 3g أو كورس Augmentin/Cephalosporin بعد سحب مزرعة البول هو الخيار الآمن والأسهل لالتهاب المثانة السفلي في الحامل!",
    "steps": [
      {
        "stageTitleEn": "1. Urine Culture & Safe Antibiotic Selection in Pregnancy",
        "patientSay": "عندي حرقان شديد في البول وأنا حامل في الشهر الرابع ومفيش سخونة ولا وجع في جنبي، جوزي جابلي سيبروفلوكساسين من الصيدلية آخده؟",
        "systemAsk": "تحليل البول أظهر صديداً ونيتريت إيجابياً. بماذا تنصحها وما الروشتة الآمنة؟",
        "clinicalNote": "Lower UTI in pregnancy -> Send urine culture, AVOID Fluoroquinolones (Cipro), prescribe safe agent (Fosfomycin 3g single sachet, Amoxicillin-clavulanate, or Cephalosporin) + follow-up culture.",
        "rxTip": "💊 امنعها فوراً من أخذ Ciprofloxacin! اسحب مزرعة بول واكتب مضاداً آمناً للحمل مثل Monuril 3g فوار (أو Augmentin 1g /12h أو Zinnat) مع شرب مياه كثيرة!",
        "options": [
          {
            "text": "منع تناول Ciprofloxacin تماماً في الحمل، سحب مزرعة بول، ووصف مضاد حيوي آمن للحامل (مثل Fosfomycin Monuril أو Augmentin أو سيفالوسبورين) مع إعادة تحليل البول بعد العلاج",
            "correct": true,
            "feedback": "✅ روشتة آمنة تحمي الجنين وتمنع تطور العدوى لالتهاب كلوي وولادة مبكرة!"
          },
          {
            "text": "الموافقة على تناول أقراص سيبروفلوكساسين مع دوكسيسايكلين",
            "correct": false,
            "feedback": "❌ كلا الدوائين ممنوعان تماماً أثناء الحمل لتأثيرهما الضار على غضاريف وعظام الجنين!"
          },
          {
            "text": "عدم علاج بكتيريا البول في الحمل والاكتفاء بشرب الشعير",
            "correct": false,
            "feedback": "❌ ترك صديد وبكتيريا البول بدون علاج في الحمل يؤدي لـ Pyelonephritis وولادة مبكرة."
          }
        ]
      }
    ],
    "stationNumber": 76,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-obgyn-uti_chk_1",
            "textEn": "1. Urine Culture & Safe Antibiotic Selection in Pregnancy",
            "textAr": "منع تناول Ciprofloxacin تماماً في الحمل، سحب مزرعة بول، ووصف مضاد حيوي آمن للحامل (مثل Fosfomycin Monuril أو Augmentin أو سيفالوسبورين) مع إعادة تحليل البول بعد العلاج",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-neuro-status",
    "specialty": "neuro",
    "complaintTag": "neuro",
    "keywords": "حالة الصرع المستمرة تشنجات اكثر من 5 دقائق دورميكم ديازيبام كيبرا ايبانيوتين status epilepticus",
    "difficultyAr": "طوارئ المخ والأعصاب",
    "titleAr": "حالة الصرع المستمرة (Convulsive Status Epilepticus)",
    "titleEn": "Status Epilepticus (> 5 mins) - Stepwise Drug Protocol",
    "patientProfile": {
      "name": "أدهم طارق",
      "age": "24 سنة (مريض صرع نسي دواءه)",
      "chiefComplaint": "يتشنج تشنجاً عاماً مستمراً منذ 10 دقائق متواصلة دون إفاقة!"
    },
    "vitals": {
      "bp": "155/95",
      "hr": "132 bpm",
      "rr": "22 /min",
      "temp": "37.8°C",
      "spo2": "89%"
    },
    "emtiazologyRx": [
      "1️⃣ أول دقيقة (0–5 دقائق): ضعه على جنبه (حماية مجرى الهواء وتشفيط الإفرازات) + أكسجين عالي التدفق + قِس السكر الفوري (RBS - لو < 60 أعطِ Thiamine + Dextrose فوراً!).",
      "2️⃣ الخط الدوائي الأول (5–10 دقائق - Benzodiazepines): أمبول Midazolam (Dormicum 10 mg عضل IM فوراً لو لم تركب كانيولا بعد!) أو Lorazepam 4mg IV أو Diazepam (Neuril / Valium 10 mg IV ببطء على دقيقتين — إياك تحقن الفاليوم عضل فامتصاصه سيئ، أما الدورميكم عضل فممتاز!). تُكرر مرة واحدة بعد 5 دقائق لو استمر التشنج.",
      "3️⃣ الخط الدوائي الثاني (10–20 دقيقة لو لم يتوقف التشنج): فيال Keppra (Levetiracetam 60 mg/kg IV بحد أقصى 4500 مجم على 15 دقيقة - آمن جداً للضغط والقلب!) أو Epanutin (Phenytoin 20 mg/kg IV يُخفف في محلول ملح فقط بسرعة لا تزيد عن 50 مجم/دقيقة تحت المونيتور — ممنوع تخفيفه في جلوكوز لأنه يترسب كالكريستال!) أو Depakine IV.",
      "4️⃣ الخط الثالث (> 30 دقيقة Refractory): تنبيب حنجري بالرعاية المركزة على Propofol أو Midazolam infusion!"
    ],
    "redFlags": [
      "تخفيف حقن الـ Epanutin (Phenytoin) في محلول جلوكوز 5% يحولها لراسب أبيض قاتل بالوريد؛ يُخفف في Normal Saline فقط وببطء تحت المونيتور!",
      "محاولة فتح فك المريض المتشنج بملعقة حديد تكسر أسنانه وتسد مجرى هوائه!"
    ],
    "clinicalPearls": "أي نوبة تشنج مستمرة تخطت 5 دقائق = Status Epilepticus! لو لم تستطع تركيب كانيولا بسبب التشنج العنيف، احقن Dormicum (Midazolam) 10mg عضل (IM) فوراً؛ مفعوله سريع كالوريد!",
    "steps": [
      {
        "stageTitleEn": "1. ABC, Glucose, Benzodiazepine & Second-Line Keppra/Phenytoin",
        "patientSay": "الشاب بيتشنج بقاله 10 دقايق متواصلة في العربية ولحد دلوقتي مفكّش، والسكر العشوائي طلع 125!",
        "systemAsk": "ما هو البروتوكول الدوائي التدريجي الصحيح لإيقاف حالة الصرع المستمرة؟",
        "clinicalNote": "Lateral position + O2 -> 1st line: IV Diazepam/Lorazepam or IM Midazolam -> 2nd line if refractory: IV Levetiracetam (Keppra) or IV Phenytoin (in Normal Saline ONLY under ECG monitor!).",
        "rxTip": "💊 روشتة الـ Status بالترتيب:\n1. على جنبه + أكسجين + Midazolam 10mg IM (أو Neuril 10mg IV بطيء).\n2. لو مكمل بعد 5 دقائق: جرعة ثانية بنزوديازيبين + شغّل الخط الثاني فوراً: Keppra IV (أو Epanutin 20mg/kg في محلول ملح فقط ببطء مع مونيتور!).",
        "options": [
          {
            "text": "وضعه على جانبه مع أكسجين، إعطاء البنزوديازيبين فوراً (Midazolam IM أو Lorazepam/Diazepam IV)، وإذا استمر نبدأ الخط الثاني (Keppra IV أو Epanutin مخففاً في محلول ملح فقط تحت المونيتور)",
            "correct": true,
            "feedback": "✅ بروتوكول طوارئ أعصاب عالمي متكامل!"
          },
          {
            "text": "تخفيف أمبولات Epanutin في جلوكوز 5% وحقنها دفعة سريعة في دقيقة واحدة كخط أول",
            "correct": false,
            "feedback": "❌ خطأ مزدوج قاتل: الإيبانيوتين يترسب في الجلوكوز، وحقنه السريع يسبب هبوط ضغط وتوقف قلب (Arrhythmia)!"
          },
          {
            "text": "إدخال أداة معدنية بين أسنانه وتقييد أطرافه بقوة دون أدوية",
            "correct": false,
            "feedback": "❌ يكسر الفك والأسنان ويسبب خلع الكتف وتحلل العضلات واستمرار تلف المخ."
          }
        ]
      }
    ],
    "stationNumber": 77,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-neuro-status_chk_1",
            "textEn": "1. ABC, Glucose, Benzodiazepine & Second-Line Keppra/Phenytoin",
            "textAr": "وضعه على جانبه مع أكسجين، إعطاء البنزوديازيبين فوراً (Midazolam IM أو Lorazepam/Diazepam IV)، وإذا استمر نبدأ الخط الثاني (Keppra IV أو Epanutin مخففاً في محلول ملح فقط تحت المونيتور)",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-neuro-sah",
    "specialty": "neuro",
    "complaintTag": "neuro",
    "keywords": "نزيف تحت العنكبوتية صداع الرعد اسوأ صداع في حياتي نيموديبين تمدد شرياني subarachnoid hemorrhage thunderclap",
    "difficultyAr": "طوارئ المخ والأعصاب",
    "titleAr": "نزيف تحت العنكبوتية - صداع الرعد (Subarachnoid Hemorrhage)",
    "titleEn": "Thunderclap Headache - CT, Xanthochromia & Nimodipine",
    "patientProfile": {
      "name": "مدام نجلاء",
      "age": "44 سنة",
      "chiefComplaint": "صداع انفجاري مفاجئ في مؤخرة الرأس وصل لأقصى شدته في ثانية واحدة ('أسوأ صداع في حياتي كلها!') مع قيء وتيبس خفيف بالرقبة"
    },
    "vitals": {
      "bp": "175/100",
      "hr": "88 bpm",
      "rr": "18 /min",
      "temp": "37.2°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ الكلمة المفتاحية: 'أسوأ صداع في حياتي ضرب في رأسي فجأة كالرعد خلال ثوانٍ' (Thunderclap Headache) = نزيف تحت العنكبوتية (انفجار أنيوريزم شرياني بالمخ SAH) حتى يثبت العكس!",
      "2️⃣ الفحص الأول: أشعة مقطعية على المخ بدون صبغة فوراً (Non-Contrast CT Brain - حساسيته > 98% في أول 6 ساعات)! طب لو الـ CT طلع طبيعياً ومرت ساعات والاشتباه عالٍ؟ لا تصرف المريضة! يجب عمل بذل قطني (LP) للبحث عن اصفرار السائل النخاعي (Xanthochromia) أو عمل CT Angiography!",
      "3️⃣ الدواء الذهبي لمنع تشنج شرايين المخ والجلطات الثانوية (Delayed Cerebral Ischemia): أقراص Nimodipine (Nimotop) 60 mg بالفم أو الرايل كل 4 ساعات لمدة 21 يوماً + استدعاء قسطرة/جراحة المخ لقفل الأنيوريزم (Coiling/Clipping)!"
    ],
    "redFlags": [
      "تشخيص 'صداع الرعد المفاجئ لأول مرة' على أنه صداع نصفي عادي وصرف المريض بمسكن؛ سيعود بعد يومين بانفجار ثانٍ قاتل للأنيوريزم!"
    ],
    "clinicalPearls": "دواء الـ Nimodipine هو حاصر كالسيوم خاص بشرايين المخ يُعطى فموياً (60 مجم كل 4 ساعات) لكل مرضى الـ SAH لتحسين النجاة العصبية!",
    "steps": [
      {
        "stageTitleEn": "1. Thunderclap Recognition, CT/LP & Nimodipine",
        "patientSay": "حسيت كأن حد ضربني بشاكوش في قفايا في ثانية واحدة يا دكتور، عمري ما جالي صداع بالشكل ده ورجعت ورقبتي شادة!",
        "systemAsk": "ما هو التشخيص الأول، مسار الفحوصات، والدواء الوقائي الخاص بهذه الحالة؟",
        "clinicalNote": "Thunderclap headache = SAH! Immediate Non-Contrast Brain CT (if negative >6h -> LP for Xanthochromia + CTA) + Oral Nimodipine 60mg q4h + Neurosurgical coiling/clipping.",
        "rxTip": "💊 اطلب Non-Contrast CT Brain فوراً (ولو سلبي بعد 6 ساعات اعمل LP و CTA) + ضبط الضغط دون هبوط عنيف + بدء أقراص Nimotop (Nimodipine 60mg كل 4 ساعات) واستدعاء جراحة المخ!",
        "options": [
          {
            "text": "الاشتباه في نزيف تحت العنكبوتية (SAH)، طلب CT مخ بدون صبغة فوراً (يتبعه LP/CTA إذا لزم)، وإعطاء Nimodipine 60mg كل 4 ساعات مع استدعاء جراحة/قسطرة المخ",
            "correct": true,
            "feedback": "✅ تشخيص منقذ للحياة يمنع الانفجار الثاني القاتل والتشنج الشرياني!"
          },
          {
            "text": "إعطاؤها حقنة فولتارين وأسبرين وصرفها للمنزل باعتباره صداع توتر",
            "correct": false,
            "feedback": "❌ الأسبرين والـ NSAIDs يزيدان النزيف الدماغي، وصرف مريض SAH خطأ مميت!"
          },
          {
            "text": "إعطاؤها مذيب جلطة وريدي",
            "correct": false,
            "feedback": "❌ الحالة نزيف داخل الجمجمة وليست جلطة؛ المذيب قاتل بالحال."
          }
        ]
      }
    ],
    "stationNumber": 78,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-neuro-sah_chk_1",
            "textEn": "1. Thunderclap Recognition, CT/LP & Nimodipine",
            "textAr": "الاشتباه في نزيف تحت العنكبوتية (SAH)، طلب CT مخ بدون صبغة فوراً (يتبعه LP/CTA إذا لزم)، وإعطاء Nimodipine 60mg كل 4 ساعات مع استدعاء جراحة/قسطرة المخ",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-neuro-bells",
    "specialty": "neuro",
    "complaintTag": "neuro",
    "keywords": "العصب السابع التهاب العصب الوجهي اعوجاج الفم عدم غلق العين كورتيزون قطرة مرطبة bells palsy",
    "difficultyAr": "طوارئ وعيادة الأعصاب",
    "titleAr": "شلل العصب السابع مقابل الجلطة (Bell's Palsy vs Stroke)",
    "titleEn": "LMN Facial Nerve Palsy vs Central Stroke - Eye Care & Steroids",
    "patientProfile": {
      "name": "أستاذ رامي",
      "age": "33 سنة",
      "chiefComplaint": "استيقظ وجد فمه معوجاً لليسار، ولا يستطيع غلق عينه اليمنى ولا رفع حاجبه الأيمن، مع قوة كاملة بالذراعين والساقين"
    },
    "vitals": {
      "bp": "124/78",
      "hr": "80 bpm",
      "rr": "16 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ الفحص السريري الفاصل في 5 ثوانٍ (الجبهة والعين!): اطلب منه رفع حاجبيه وتجعيد جبهته وغلق عينيه بقوة: إذا شُلّ النصف العلوي والسفلي معاً (لا يستطيع تجعيد الجبهة ولا غلق العين بنفس الجهة) مع سلامة الأطراف والأعصاب الأخرى = إصابة طرفية بالعصب السابع (LMN / Bell's Palsy)! أما إذا كانت الجبهة سليمة والفم فقط معوجاً (Forehead sparing) = إصابة مركزية بالمخ (Stroke -> CT مخ فوراً!)!",
      "2️⃣ افحص الأذن الخارجية والطبلة دائماً: لو وجدت حويصلات مؤلمة بالأذن مع العصب السابع = متلازمة رامزي هانت (Ramsay Hunt Syndrome - الهربس العصبي -> يحتاج Acyclovir/Valacyclovir بجرعة عالية مع الكورتيزون!).",
      "3️⃣ روشتة Bell’s Palsy (أفضل نتيجة خلال أول 72 ساعة!): أقراص Prednisolone (مثل Solupred 20mg: 3 أقراص = 60 mg صباحاً لمدة 5 أيام ثم سحب تدريجي لـ 5 أيام) + الأهم لحماية القرنية من العمى والجفاف: قطرة دموع صناعية نهاراً + مرهم مرطب وتغطية العين بلاصق طبي أثناء النوم!"
    ],
    "redFlags": [
      "نسيان وصف مرهم وتغطية العين ليلاً لمريض العصب السابع يؤدي لقرحة قرنية وفقدان البصر!",
      "وجود الجبهة سليمة ترفع الحاجب مع اعوجاج الفم أو وجود تنميل/ضعف باليد أو ثقل لسان = جلطة دماغية (Stroke) وليست عصب سابع بسيط!"
    ],
    "clinicalPearls": "تذكر القاعدة: شلل الجبهة والعين والفم معاً في جهة واحدة بدون أي أعراض عصبية أخرى = Bell's Palsy؛ سلامة الجبهة = Stroke!",
    "steps": [
      {
        "stageTitleEn": "1. Forehead Test, Early Prednisolone & Corneal Protection",
        "patientSay": "صحيت الصبح بغسل وشي المية دخلت في عيني اليمين ومش بتقفل، وبؤي معووج للناحية التانية ومش عارف أرفع حواجبي اليمين، بس إيدي ورجلي وكلامي زي الفل!",
        "systemAsk": "تأكدت من شلل النصف العلوي والسفلي للوجه الأيمن (LMN) وسلامة باقي الفحص العصبي والأذن. ما هي الروشتة الكاملة خلال أول 72 ساعة؟",
        "clinicalNote": "Bell's Palsy (<72h onset) -> Oral Prednisolone (60mg/day x5d then taper) + Mandatory Eye Protection (artificial tears by day + lubricating ointment & eye taping at night).",
        "rxTip": "💊 روشتة العصب السابع الكاملة:\n• أقراص Solupred 20mg (3 أقراص = 60 مجم صباحاً بعد الفطار لمدة 5 أيام ثم تُسحب على 5 أيام، مع ضبط السكر لمرضى السكري).\n• قطرة مرطبة (Tears Naturale / Systane) كل ساعتين نهاراً + مرهم عين (Duratears) مع قفل الجفن ببلاستر طبي ورقـي وقت النوم لحماية القرنية!",
        "options": [
          {
            "text": "تأكيد شلل العصب السابع الطرفي (تأثر الجبهة والعين مع سلامة الأطراف)، والبدء المبكر بـ Prednisolone 60mg يومياً مع قطرات مرطبة نهاراً ومرهم وتغطية العين ليلاً لحماية القرنية",
            "correct": true,
            "feedback": "✅ تشخيص دقيق وروشتة كاملة تحمي العصب والقرنية!"
          },
          {
            "text": "تشخيصها جلطة مخية وإعطاؤه مذيب جلطة رغم تأثر الجبهة وعدم وجود أي علامات مركزية",
            "correct": false,
            "feedback": "❌ غياب تجعيد الجبهة وعدم غلق العين يدل على إصابة طرفية بالعصب السابع وليس القشرة المخية."
          },
          {
            "text": "وصف فيتامين ب فقط دون كورتيزون ودون قطرات لحماية العين المفتوحة",
            "correct": false,
            "feedback": "❌ إهمال الكورتيزون المبكر يقلل فرص التعافي الكامل، وإهمال ترطيب العين يسبب تقرح القرنية!"
          }
        ]
      }
    ],
    "stationNumber": 79,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-neuro-bells_chk_1",
            "textEn": "1. Forehead Test, Early Prednisolone & Corneal Protection",
            "textAr": "تأكيد شلل العصب السابع الطرفي (تأثر الجبهة والعين مع سلامة الأطراف)، والبدء المبكر بـ Prednisolone 60mg يومياً مع قطرات مرطبة نهاراً ومرهم وتغطية العين ليلاً لحماية القرنية",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-neuro-migraine",
    "specialty": "neuro",
    "complaintTag": "neuro",
    "keywords": "صداع نصفي حاد شقيقة زغللة قيء حساسية للضوء سوماتريبتان بريمبران كيتولاك migraine",
    "difficultyAr": "طوارئ الأعصاب",
    "titleAr": "نوبة الصداع النصفي الحادة بالطوارئ (Status Migrainosus)",
    "titleEn": "Acute Migraine Attack - Migraine Cocktail & SNOOP Flags",
    "patientProfile": {
      "name": "آنسة ريم",
      "age": "26 سنة (لديها تاريخ صداع نصفي معروف)",
      "chiefComplaint": "صداع نابض بنصف الرأس الأيسر مع غثيان وعدم تحمل الضوء والصوت منذ 8 ساعات مثل نوباتها السابقة"
    },
    "vitals": {
      "bp": "116/74",
      "hr": "84 bpm",
      "rr": "16 /min",
      "temp": "36.9°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ استبعد علامات خطر الصداع الثانوي أولاً (SNOOP Red Flags): حمى/تيبس رقبة، بداية رعدية مفاجئة بـ ثانية، ضعف أعصاب/حول/وذمة عصب بصري، بداية لأول مرة فوق سن 50، أو تغير جذري عن نوباتها المعتادة!",
      "2️⃣ كوكتيل علاج الصداع النصفي السحري في الطوارئ (بدون مخدرات Opioids!): 500-1000 مل محلول ملح وريدي + أمبول Metoclopramide (Primperan 10mg IV ببطء - يعالج الصداع نفسه ويعالج القيء!) + أمبول Ketorolac (Ketolac 30mg IV) أو Sumatriptan (Imigran 6mg SC / 50-100mg PO بشرط عدم وجود ضغط غير منضبط أو أمراض شرايين!).",
      "3️⃣ إضافة تمنع عودة الصداع في اليوم التالي (Prevents headache recurrence!): أمبول Dexamethasone 8–10 mg IV مرة واحدة قبل الخروج!"
    ],
    "redFlags": [
      "استخدام المورفين أو الترامادول أو البيثيدين لعلاج الصداع النصفي يسبب صداعاً ارتدادياً مزمناً وإدماناً ويزيد القيء!",
      "إعطاء أدوية الـ Triptans (مثل Imigran) لمريض لديه تاريخ جلطة قلبية أو مخية أو ضغط مرتفع غير متحكم فيه!"
    ],
    "clinicalPearls": "الجلوس في ركن هادئ مظلم + محلول ملح + Ketolac IV + Primperan IV + Dexamethasone 8mg IV يفك أصعب نوبة صداع نصفي في 30 دقيقة!",
    "steps": [
      {
        "stageTitleEn": "1. Rule Out Red Flags & Give Non-Opioid Migraine Cocktail",
        "patientSay": "نوبة الصداع النصفي بتاعتي مسكت نص راسي الشمال بتنبض ومش طايقة النور وبرجع، زي النوبات اللي بتجيلي بس المرة دي تقيلة.",
        "systemAsk": "الفحص العصبي والحرارة والضغط طبيعية تماماً. ما هي الخلطة العلاجية الأفضل في الاستقبال؟",
        "clinicalNote": "IV Fluids + IV Ketorolac (NSAID) + IV Metoclopramide (or Sumatriptan) + IV Dexamethasone 8-10mg to prevent 24h recurrence (Avoid Opioids!).",
        "rxTip": "💊 كوكتيل الشقيقة بالاستقبال:\n• محلول Normal Saline 500ml + Ketolac 30mg IV + Primperan 10mg IV ببطء + Dexamethasone 8mg IV لمنع ارتداد النوبة غداً!",
        "options": [
          {
            "text": "بعد التأكد من غياب علامات الخطورة العصبية: إعطاء محلول ملح وريدي + Ketolac 30mg IV + Metoclopramide 10mg IV (أو Sumatriptan) مع جرعة Dexamethasone لمنع عودة النوبة وتجنب الأفيونات",
            "correct": true,
            "feedback": "✅ بروتوكول طوارئ فعال جداً بدون أي مخدرات أفيونية!"
          },
          {
            "text": "إعطاؤها حقنة بيثيدين أو مورفين كخط أول للصداع النصفي المعتاد",
            "correct": false,
            "feedback": "❌ الأفيونات تزيد الغثيان وتسبب Medication-overuse headache ومرفوضة كخط أول."
          },
          {
            "text": "عمل بذل قطني روتيني لكل نوبة شقيقة متكررة نموذجية بدون علامات خطر",
            "correct": false,
            "feedback": "❌ لا داعي للبذل طالما النوبة مطابقة لنوباتها السابقة وبدون حرارة أو بداية رعدية."
          }
        ]
      }
    ],
    "stationNumber": 80,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-neuro-migraine_chk_1",
            "textEn": "1. Rule Out Red Flags & Give Non-Opioid Migraine Cocktail",
            "textAr": "بعد التأكد من غياب علامات الخطورة العصبية: إعطاء محلول ملح وريدي + Ketolac 30mg IV + Metoclopramide 10mg IV (أو Sumatriptan) مع جرعة Dexamethasone لمنع عودة النوبة وتجنب الأفيونات",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-neuro-vertigo",
    "specialty": "neuro",
    "complaintTag": "neuro",
    "keywords": "دوار حاد دوخة الاذن الوسطى الدنيا بتلف مناورة ايبلي بيتاسيرك جلطة المخيخ vertigo bppv cerebellar stroke",
    "difficultyAr": "طوارئ الأعصاب والأنف والأذن",
    "titleAr": "الدوار الحاد: أذن داخلية أم جلطة بالمخيخ؟ (Vertigo Triage)",
    "titleEn": "Acute Vertigo - BPPV (Epley) vs Posterior Stroke (HINTS)",
    "patientProfile": {
      "name": "مدام هالة",
      "age": "45 سنة",
      "chiefComplaint": "نوبات دوار شديدة (الغرفة تدور) تستمر 30 ثانية فقط كلما تقلبت على جنبها الأيمن في السرير وتختفي عند الثبات، بدون صمم ولا صداع ولا ترنح"
    },
    "vitals": {
      "bp": "124/78",
      "hr": "78 bpm",
      "rr": "16 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ فرّق نوعي الدوار فوراً: نوبات قصيرة (< دقيقة) تحفزها فقط حركة الرأس والتقلب بالسرير = دوار الوضعة الحميد بالأذن الداخلية (BPPV -> يُشخص باختبار Dix-Hallpike ويُعالج شافياً في دقيقتين بمناورة تحريك الحصيات Epley Maneuver بدون كثرة مهدئات الدهليز التي تؤخر تعافي المخ!).",
      "2️⃣ أما دوار مستمر لساعات مع عدم القدرة على الوقوف أو المشي بمفرده (Severe Truncal Ataxia)، أو رأرأة عين رأسية/متغيرة الاتجاه، أو ازدواج رؤية/ثقل لسان/زغطة في مريض ضغط وسكر (HINTS exam خطير) = جلطة بالمخيخ أو جذع المخ (Posterior Circulation Stroke -> MRI مخ وعناية فوراً!).",
      "3️⃣ لتهدئة القيء والدوار الطرفي الشديد الحاد (مثل التهاب العصب الدهليزي Vestibular Neuritis) لـ 48 ساعة فقط: Cinnarizine / Dramamine أو Zofran للقيء ثم إيقاف المثبطات ليعوض المخ!"
    ],
    "redFlags": [
      "أي مريض دوخة في الطوارئ أوقفه على قدميه وامشِ بجانبه خطوتين! إذا كان عاجزاً تماماً عن الوقوف أو يترنح كالسكران مع دوار مستمر = جلطة بالمخيخ حتى يثبت الرنين المغناطيسي العكس (حتى لو الـ CT العادي طلع طبيعياً لأن الـ CT ضعيف في الحفرة الخلفية للمخيخ)!"
    ],
    "clinicalPearls": "مريض الـ BPPV لا يحتاج كورس Betaserc أو Stugeron لشهور؛ مناورة Epley البسيطة على سرير الكشف تعيد كريستالات الكالسيوم لمكانها فيخرج المريض ماشياً معافى في 5 دقائق!",
    "steps": [
      {
        "stageTitleEn": "1. Dix-Hallpike & Epley Maneuver vs Cerebellar Red Flags",
        "patientSay": "كل ما أتقلب في السرير لناحية اليمين أحس إن الأوضة بتلف بيا نص دقيقة بالظبط وبعدين تقف، وبمشي طبيعي ومافيش زغللة ولا تنميل.",
        "systemAsk": "اختبار المشي والأعصاب القحفية سليم تماماً، واختبار Dix-Hallpike أثار الدوار والرأرأة الثابتة المؤقتة. ما العلاج الأمثل؟",
        "clinicalNote": "Classic BPPV (<1 min positional episodes, normal gait & neuro exam, positive Dix-Hallpike) -> Canalith Repositioning (Epley Maneuver) is curative!",
        "rxTip": "💊 طبّق مناورة Epley لإعادة حصيات القناة الهلالية الخلفية في دقيقتين بالاستقبال بدلاً من تخدير المريضة بمثبطات الدهليز لأسابيع!",
        "options": [
          {
            "text": "تشخيص دوار الوضعة الحميد (BPPV) بعد التأكد من سلامة المشي والأعصاب المركزية، وعمل مناورة إيبلي (Epley Maneuver) الشافية بجانب السرير",
            "correct": true,
            "feedback": "✅ تشخيص وعلاج فوري شافٍ بدون أدوية غير ضرورية!"
          },
          {
            "text": "وصف حقن ستوجيرون مدى الحياة ومنعها من تحريك رقبتها نهائياً",
            "correct": false,
            "feedback": "❌ الاستخدام الطويل لمثبطات الدهليز يسبب خمولاً وشللاً رعاشاً دوائياً في الكبار ولا يعالج كريستالات الـ BPPV."
          },
          {
            "text": "عدم فحص المشي أو حركة العين إطلاقاً في أي مريض دوخة",
            "correct": false,
            "feedback": "❌ إهمال اختبار المشي وحركة العين (HINTS) يضيع تشخيص جلطات المخيخ القاتلة."
          }
        ]
      }
    ],
    "stationNumber": 81,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-neuro-vertigo_chk_1",
            "textEn": "1. Dix-Hallpike & Epley Maneuver vs Cerebellar Red Flags",
            "textAr": "تشخيص دوار الوضعة الحميد (BPPV) بعد التأكد من سلامة المشي والأعصاب المركزية، وعمل مناورة إيبلي (Epley Maneuver) الشافية بجانب السرير",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-neuro-myasthenia",
    "specialty": "neuro",
    "complaintTag": "chest",
    "keywords": "وهن عضلي وبيل سقوط الجفن شرقة ضعف تنفس مستينون امينوجليكوزيد myasthenia gravis crisis",
    "difficultyAr": "طوارئ الأعصاب والرعاية",
    "titleAr": "أزمة الوهن العضلي الوبيل التنفسية (Myasthenic Crisis)",
    "titleEn": "Myasthenic Crisis - FVC Monitoring, Intubation & IVIG",
    "patientProfile": {
      "name": "أستاذة مي",
      "age": "30 سنة (مريضة وهن عضلي وبيل أخذت مضاد حيوي Ciprofloxacin لعدوى)",
      "chiefComplaint": "زيادة سقوط الجفنين، شرقة وصوت أنفي وبلع ضعيف، ونهجان سطحي، ولا تستطيع العد لـ 20 في نفس واحد!"
    },
    "vitals": {
      "bp": "125/80",
      "hr": "106 bpm",
      "rr": "28 /min (Shallow)",
      "temp": "37.6°C",
      "spo2": "94%"
    },
    "emtiazologyRx": [
      "1️⃣ الفخ المخادع في شلل عضلات التنفس العصبي (Myasthenia & Guillain-Barré): تشبع الأكسجين (SpO2) يظل 94–97% حتى آخر لحظة ثم يتوقف النفس فجأة! المعيار الحقيقي هو قياس السعة الحيوية القسرية (FVC < 15–20 ml/kg) أو اختبار العد في نفس واحد (< 15-20) أو وجود شرقة وعدم قدرة على رفع الرأس عن الوسادة!",
      "2️⃣ التدخل الفوري بالرعاية: تنبيب حنجري مبكر لحماية مجرى الهواء (Elective Intubation) + إيقاف الدواء المسبب فوراً (ممنوعات مريض المياثينيا: Ciprofloxacin/Fluoroquinolones، Aminoglycosides جنتاميسين، Magnesium Sulfate، وحاصرات بيتا!) + علاج مناعي سريع: فصل بلازما (Plasmapheresis) أو IVIG!",
      "3️⃣ أوقف المستينون (Pyridostigmine) مؤقتاً بعد وضع المريض على جهاز التنفس الصناعي لأن المستينون يزيد إفرازات الشعب الهوائية بشدة!"
    ],
    "redFlags": [
      "الاطمئنان بأن SpO2 = 94% وإرسال مريضة مياثينيا تشرق في ريقها للقسم العادي بدلاً من الرعاية؛ ستختنق وتتوقف عضلة الحجاب الحاجز فجأة!"
    ],
    "clinicalPearls": "اختبار العد بنفس واحد بجانب السرير (Single-Breath Count Test): خذ شهيقاً عميقاً وعد بصوت مسموع 1، 2، 3... الطبيعي يصل لـ 30–50؛ لو توقف تحت 15–20 فالسعة الحيوية منهارة ويحتاج رعاية مركزة فوراً!",
    "steps": [
      {
        "stageTitleEn": "1. Stop Triggering Drug, Airway Protection & IVIG/PLEX",
        "patientSay": "عندي مياثينيا جرافـيس وأخدت سيبروفلوكساسين امبارح، والنهاردة مش قادرة أبلع ريقي وصوتي خنف ومش قادرة أعد لحد 12 في نفس واحد!",
        "systemAsk": "الأكسجين ما زال 94% ولكن النفس ضحل ويوجد ضعف بلع (Bulbar weakness). ما قرارك الفوري؟",
        "clinicalNote": "Impending Myasthenic Crisis (bulbar weakness, single-breath count <15 / FVC <15-20 ml/kg) -> Stop Ciprofloxacin immediately, admit to ICU for airway protection/intubation, and start Plasmapheresis or IVIG!",
        "rxTip": "💊 أوقف السيبروفلوكساسين فوراً! أدخلها رعاية مركزة (ICU) لتأمين مجرى الهواء بالتنبيب قبل أن ينهار الحجاب الحاجز، وابدأ جلسات فصل البلازما (PLEX) أو IVIG!",
        "options": [
          {
            "text": "إيقاف السيبروفلوكساسين فوراً، حجز بالرعاية المركزة لقياس FVC وتأمين مجرى الهواء بالتنبيب المبكر، وبدء فصل البلازما (Plasmapheresis) أو IVIG",
            "correct": true,
            "feedback": "✅ يقظة سريرية أنقذتها من توقف التنفس المفاجئ!"
          },
          {
            "text": "صرفها للمنزل طالما جهاز قياس الأكسجين (SpO2) يقرأ 94%",
            "correct": false,
            "feedback": "❌ هبوط الـ SpO2 علامة احتضار متأخرة جداً في فشل العضلات التنفسية العصبي!"
          },
          {
            "text": "إعطاؤها أمبول سلفات المغنيسيوم بالوريد لتوسيع الشعب",
            "correct": false,
            "feedback": "❌ سلفات المغنيسيوم تغلق قنوات الكالسيوم بالوصلة العصبية العضلية فتشل مريض المياثينيا تماماً!"
          }
        ]
      }
    ],
    "stationNumber": 82,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-neuro-myasthenia_chk_1",
            "textEn": "1. Stop Triggering Drug, Airway Protection & IVIG/PLEX",
            "textAr": "إيقاف السيبروفلوكساسين فوراً، حجز بالرعاية المركزة لقياس FVC وتأمين مجرى الهواء بالتنبيب المبكر، وبدء فصل البلازما (Plasmapheresis) أو IVIG",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-neuro-gbs",
    "specialty": "neuro",
    "complaintTag": "neuro",
    "keywords": "متلازمة غيلان باريه شلل رخو صاعد من الرجلين اختفاء المنعكسات فصل بلازما guillain barre syndrome",
    "difficultyAr": "طوارئ الأعصاب والرعاية",
    "titleAr": "الشلل الصاعد الحاد - غيلان باريه (Guillain-Barré Syndrome)",
    "titleEn": "Acute Ascending Flaccid Paralysis - FVC & IVIG (No Steroids!)",
    "patientProfile": {
      "name": "كابتن طارق",
      "age": "35 سنة",
      "chiefComplaint": "تنميل وضعف بدأ بالقدمين منذ 3 أيام وصعد للساقين والفخذين بعد نزلة معوية قبل أسبوعين"
    },
    "vitals": {
      "bp": "135/85",
      "hr": "98 bpm",
      "rr": "20 /min",
      "temp": "37.0°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ الثلاثية التشخيصية السريرية: ضعف عضلي متماثل صاعد من الأسفل للأعلى (Symmetric Ascending Weakness) + اختفاء المنعكسات الوترية (Areflexia) + تاريخ عدوى تنفسية أو إسهال (Campylobacter) قبل 1-3 أسابيع! (البذل القطني يُظهر ارتفاع البروتين مع خلايا طبيعية Albuminocytologic dissociation).",
      "2️⃣ أهم مراقبة في الرعاية (أهم من أي شيء!): مراقبة سعة التنفس (FVC كل 4-6 ساعات) ومونيتور القلب والضغط (بسبب اضطراب الجهاز اللاإرادي القاتل Autonomic Instability) + كليكسان وقائي لجلطات الساق!",
      "3️⃣ العلاج الفعال الوحيد: IVIG (0.4 g/kg/day لمدة 5 أيام) أو فصل البلازما (Plasmapheresis)! (تنبيه امتحانات شهير جداً: الكورتيزون عديم الفائدة تماماً وممنوع في متلازمة غيلان باريه!)."
    ],
    "redFlags": [
      "إعطاء الكورتيزون (Solu-Medrol / Prednisolone) لعلاج Guillain-Barré Syndrome خطأ علمي شهير جداً؛ العلاج هو IVIG أو Plasmapheresis فقط!"
    ],
    "clinicalPearls": "أي مريض شاب يشتكي من 'رجليا الاتنين تقلوا ومش قادر أطلع السلم والتقل طالع لفوق' مع غياب منعكس الركبة = GBS؛ احجزه فوراً لمراقبة عضلات التنفس!",
    "steps": [
      {
        "stageTitleEn": "1. Hospitalization, FVC/Autonomic Monitoring & IVIG (No Steroids)",
        "patientSay": "من 3 أيام صوابع رجلي نملت وبعدين السمانة والفخاد تقلوا خالص ومش قادر أقوم من الكرسي، وكان عندي إسهال من أسبوعين.",
        "systemAsk": "الفحص أظهر ضعفاً متماثلاً بالساقين وغياباً تاماً لمنعكس الركبة والكاحل (Areflexia). ما خطة التدبير؟",
        "clinicalNote": "Guillain-Barré Syndrome -> Admit for serial FVC & cardiac autonomic monitoring, DVT prophylaxis, and start IVIG or Plasmapheresis (Corticosteroids are NOT effective!).",
        "rxTip": "💊 حجز مستشفى إلزامي + متابعة FVC ومونيتور القلب والضغط + Clexane 40mg SC وقائي للـ DVT + بدء IVIG أو جلسات فصل بلازما (وبدون كورتيزون!).",
        "options": [
          {
            "text": "تشخيص متلازمة Guillain-Barré، حجز فوري لمراقبة السعة الحيوية للتنفس (FVC) ومونيتور القلب، إعطاء سيولة وقائية، والبدء بـ IVIG أو فصل البلازما (دون إعطاء كورتيزون)",
            "correct": true,
            "feedback": "✅ ممتاز! انتبهت لمراقبة التنفس والقلب ولعدم جدوى الكورتيزون في GBS."
          },
          {
            "text": "وصف أقراص كورتيزون وفيتامين ب للمنزل ومتابعة بالعيادة بعد أسبوع",
            "correct": false,
            "feedback": "❌ الكورتيزون لا يعمل في GBS، وصرف المريض للمنزل قد ينتهي بشلل الحجاب الحاجز وتوقف التنفس ليلاً!"
          },
          {
            "text": "تشخيصها قلق نفسي لأن تحاليل الدم العادية طبيعية",
            "correct": false,
            "feedback": "❌ غياب المنعكسات الوترية (Areflexia) علامة عضوية قاطعة لا يمكن تمثيلها نفسياً."
          }
        ]
      }
    ],
    "stationNumber": 83,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-neuro-gbs_chk_1",
            "textEn": "1. Hospitalization, FVC/Autonomic Monitoring & IVIG (No Steroids)",
            "textAr": "تشخيص متلازمة Guillain-Barré، حجز فوري لمراقبة السعة الحيوية للتنفس (FVC) ومونيتور القلب، إعطاء سيولة وقائية، والبدء بـ IVIG أو فصل البلازما (دون إعطاء كورتيزون)",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-tox-organophosphate",
    "specialty": "tox",
    "complaintTag": "trauma",
    "keywords": "تسمم مبيد حشري فوسفور عضوي ملاثيون ضيق حدقة العين افرازات صدر اتروبين مضاعفة الجرعة organophosphate atropine",
    "difficultyAr": "طوارئ السموم القصوى",
    "titleAr": "التسمم بالمبيدات الفوسفورية العضوية (Organophosphate Poisoning)",
    "titleEn": "Cholinergic Toxidrome - Skin Wash, Atropine Doubling & Pralidoxime",
    "patientProfile": {
      "name": "عم فرج",
      "age": "42 سنة (مزارع كان يرش أرضه بالمبيد)",
      "chiefComplaint": "عرق وإفرازات رهيبة من الفم والصدر، قيء وإسهال، حدقة عين كرأس الدبوس (Pinpoint pupils)، وبطء نبض واختناق"
    },
    "vitals": {
      "bp": "95/60",
      "hr": "44 bpm",
      "rr": "30 /min (Bubbling)",
      "temp": "36.6°C",
      "spo2": "85%"
    },
    "emtiazologyRx": [
      "1️⃣ أول خطوة لحمايتك وحماية المريض (أهم من الغسيل المعدي لو رش جلدي!): البس قفازات واخلع كل ملابس المريض الملوثة بالمبيد واغسل جلده وشعره بالماء والصابون جيداً حتى لا يستمر امتصاص السم عبر الجلد!",
      "2️⃣ تأمين مجرى الهواء وتشفيط الإفرازات والأكسجين + الترياق المنقذ للحياة فوراً: Atropine 1–3 mg IV (1 إلى 3 أمبولات وريدي)، وكل 5 دقائق افحص الصدر بالسماعة: لو ما زالت الرئة مليئة بالخراخر والإفرازات (Bronchorrhea) -> ضاعف الجرعة (2 -> 4 -> 8 -> 16 مجم!) حتى تجف إفرازات الرئة تماماً ويرتفع النبض > 80!",
      "3️⃣ علامة الكفاية من الأتروبين (Atropinization Target): جفاف الرئة بالسماعة وارتفاع النبض والضغط هو المعيار، وليس اتساع حدقة العين فقط! + أضف Pralidoxime (Toxogonin / PAM 1–2g IV على 30 دقيقة) لإعادة تنشيط الإنزيم وعلاج شلل العضلات!"
    ],
    "redFlags": [
      "إيقاف الأتروبين لمجرد أن حدقة العين اتسعت أو ظهرت سخونة وجه بينما الرئة ما زالت تغرق بالإفرازات (Killer 'B's: Bronchorrhea, Bronchospasm, Bradycardia)!",
      "استخدام عقار Succinylcholine أثناء التنبيب الحنجري لمريض الفوسفور العضوي يسبب شللاً طويلاً جداً لأن إنزيم الكولين إستراز متوقف!"
    ],
    "clinicalPearls": "جملة طوارئ السموم الشهيرة: في التسمم بالفوسفور العضوي لا تعد أمبولات الأتروبين بالقطارة؛ ضاعف الجرعة كل 5 دقائق حتى تسمع الصدر جافاً نظيفاً بالسماعة (Dry Lungs = Life Saved)!",
    "steps": [
      {
        "stageTitleEn": "1. Decontamination, Doubling IV Atropine to Dry Lungs & Pralidoxime",
        "patientSay": "كان بيرش مبيد حشري في الغيط ومنغير جوانتي وهدومه غرقانة، ودلوقتي بيخرّ رغاوي من بؤه وصدره بيغلي وحدقة عينه نقطة ونبضه 44!",
        "systemAsk": "ما هو البروتوكول المتكامل ومعيار ضبط جرعة الأتروبين؟",
        "clinicalNote": "PPE + Remove contaminated clothes & wash skin with soap/water + Suction/O2 + Doubling IV Atropine every 5 min until bronchial secretions DRY & HR >80 + IV Pralidoxime (Oxime).",
        "rxTip": "💊 البس جوانتي واخلع هدومه واغسل جلده بالماء والصابون فوراً + أكسجين وتشفيط + ابدأ بـ 2-3 أمبولات Atropine IV وضاعف كل 5 دقائق لحد ما الرئة تنشف تماماً بالسماعة + Toxogonin / Pralidoxime IV!",
        "options": [
          {
            "text": "خلع الملابس الملوثة وغسيل الجلد بالماء والصابون، تشفيط وأكسجين، وإعطاء Atropine وريدي بمضاعفة الجرعة كل 5 دقائق حتى جفاف إفرازات الصدر وارتفاع النبض، مع إضافة Pralidoxime",
            "correct": true,
            "feedback": "✅ إنقاذ سموم احترافي! جفاف الرئة هو المعيار الذهبي للأتروبين."
          },
          {
            "text": "ترك ملابسه المبللة بالمبيد وإعطاؤه أمبول أتروبين واحد فقط طوال اليوم",
            "correct": false,
            "feedback": "❌ استمرار الملابس الملوثة يواصل تسميمه عبر الجلد، وأمبول واحد لا يكفي إطلاقاً لتجفيف غرق الرئة."
          },
          {
            "text": "إعطاؤه أمبول Prostigmine بالوريد",
            "correct": false,
            "feedback": "❌ البروستجمين يزيد الأسيتيل كولين فيقتله بالحال!"
          }
        ]
      }
    ],
    "stationNumber": 84,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-tox-organophosphate_chk_1",
            "textEn": "1. Decontamination, Doubling IV Atropine to Dry Lungs & Pralidoxime",
            "textAr": "خلع الملابس الملوثة وغسيل الجلد بالماء والصابون، تشفيط وأكسجين، وإعطاء Atropine وريدي بمضاعفة الجرعة كل 5 دقائق حتى جفاف إفرازات الصدر وارتفاع النبض، مع إضافة Pralidoxime",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-tox-paracetamol",
    "specialty": "tox",
    "complaintTag": "trauma",
    "keywords": "تسمم باراسيتامول سيتال بنادول انتحار اسيتيل سيستايين فلوموسيل كبد paracetamol overdose nac",
    "difficultyAr": "طوارئ السموم والكبد",
    "titleAr": "التسمم بجرعة زائدة من الباراسيتامول (Paracetamol Overdose)",
    "titleEn": "Acetaminophen Toxicity - 4h Level & N-Acetylcysteine (NAC)",
    "patientProfile": {
      "name": "آنسة سلمى",
      "age": "19 سنة (الوزن 55 كجم)",
      "chiefComplaint": "ابتلعت شريطين كاملين (20 قرص × 500 مجم = 10 جرام باراسيتامول) منذ ساعتين بعد خلاف أسري، وهي حالياً واعية تماماً بدون أعراض"
    },
    "vitals": {
      "bp": "116/74",
      "hr": "88 bpm",
      "rr": "16 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ الفخ الأخطر في تسمم الباراسيتامول (> 150 mg/kg أو > 7.5–10 جرام): في أول 24 ساعة يكون المريض صاحياً وطبيعياً تماماً ووظائف الكبد طبيعية، ثم ينفجر الفشل الكبدي الصاعق القاتل في اليوم الثالث!",
      "2️⃣ لو حضر خلال أول 1–2 ساعة من البلع وهو واعٍ: أعطِ فحماً نشطاً بالفم (Activated Charcoal 1 g/kg = 50g يمتص الأقراص بالمعدة!).",
      "3️⃣ اسحب مستوى الباراسيتامول بالدم عند مرور 4 ساعات بالضبط من وقت البلع (4-hour Serum Paracetamol Level -> وقعه على منحنى Rumack-Matthew) + AST/ALT, INR, Creatinine.",
      "4️⃣ الترياق الشافي 100% إذا أُعطي في أول 8 ساعات: N-Acetylcysteine (NAC / أمبولات الهيدوناسيل أو أكياس Fluimucil بجرعة التسمم: 140 mg/kg تحميل فموي ثم 70 mg/kg كل 4 ساعات لـ 17 جرعة، أو البروتوكول الوريدي القياسي 300 mg/kg على 20-21 ساعة)!"
    ],
    "redFlags": [
      "صرف فتاة بلعت 20 قرص بنادول للمنزل لأن 'تحليل إنزيمات الكبد طلع سليم بعد ساعتين'! إنزيمات الكبد لا ترتفع إلا بعد 24–36 ساعة حين يكون الكبد قد تدمر بالفعل!"
    ],
    "clinicalPearls": "منحنى Rumack-Matthew يبدأ عند الساعة الرابعة من البلع (وليس الساعة الأولى لأن الامتصاص لم يكتمل)؛ ولو وصل المريض متأخراً (> 8 ساعات) بجرعة سامة ابدأ الترياق NAC فوراً دون انتظار التحليل!",
    "steps": [
      {
        "stageTitleEn": "1. Activated Charcoal, 4-Hour Level & N-Acetylcysteine (NAC)",
        "patientSay": "بلعت 20 حباية بنادول 500 مجم من ساعتين بالظبط وندمانة يا دكتور، بس مش حاسة بأي وجع خالص، أروّح؟",
        "systemAsk": "الجرعة المبلوعة 10 جرام (> 180 مجم/كجم لوزن 55 كجم = جرعة سامة للكبد). ما هو التصرف الطبي الصحيح؟",
        "clinicalNote": "Toxic dose (>150 mg/kg) -> Activated charcoal if within 1-2h, draw Serum Paracetamol level at 4 hours post-ingestion (Rumack-Matthew nomogram) + LFTs/INR, and initiate N-Acetylcysteine (NAC)!",
        "rxTip": "💊 ممنوع تروّح! أعطِ فحماً نشطاً (لأنها خلال ساعتين) + احجزها لسحب مستوى الدواء عند تمام 4 ساعات من البلع ووظائف الكبد والـ INR + ابدأ ترياق N-Acetylcysteine (NAC) لحماية الكبد 100%!",
        "options": [
          {
            "text": "عدم الانخداع بغياب الأعراض حالياً، إعطاء فحم نشط، حجز المريضة لسحب مستوى الباراسيتامول عند 4 ساعات من البلع وإنزيمات الكبد والسيولة، وبدء الترياق N-Acetylcysteine (NAC)",
            "correct": true,
            "feedback": "✅ أنقذت كبدها من الفشل الصاعق! الـ NAC خلال أول 8 ساعات يمنع تلف الكبد بالكامل تقريباً."
          },
          {
            "text": "عمل تحليل إنزيمات كبد الآن وإذا ظهر طبيعياً نصرفها للمنزل مطمئنين",
            "correct": false,
            "feedback": "❌ فخ قاتل! المرحلة الأولى (أول 24 ساعة) تكون صامتة بإنزيمات طبيعية قبل بدء نخر خلايا الكبد."
          },
          {
            "text": "إعطاؤها أمبولات أتروبين كعلاج لتسمم الباراسيتامول",
            "correct": false,
            "feedback": "❌ الترياق النوعي للباراسيتامول هو N-Acetylcysteine (NAC) وليس الأتروبين."
          }
        ]
      }
    ],
    "stationNumber": 85,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-tox-paracetamol_chk_1",
            "textEn": "1. Activated Charcoal, 4-Hour Level & N-Acetylcysteine (NAC)",
            "textAr": "عدم الانخداع بغياب الأعراض حالياً، إعطاء فحم نشط، حجز المريضة لسحب مستوى الباراسيتامول عند 4 ساعات من البلع وإنزيمات الكبد والسيولة، وبدء الترياق N-Acetylcysteine (NAC)",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-tox-opioid",
    "specialty": "tox",
    "complaintTag": "neuro",
    "keywords": "تسمم افيونات ترامادول هيروين مورفين غيبوبة بطء تنفس حدقة دبوسية نالوكسون ناركان opioid overdose naloxone",
    "difficultyAr": "طوارئ السموم والرعاية",
    "titleAr": "جرعة الأفيونات الزائدة وتثبيط التنفس (Opioid Overdose)",
    "titleEn": "Opioid Toxidrome Triad - Bag-Valve-Mask & Naloxone",
    "patientProfile": {
      "name": "شاب مجهول",
      "age": "26 سنة",
      "chiefComplaint": "وُجد غائباً عن الوعي بزرقة خفيفة، معدل تنفسه 6 أنفاس/دقيقة فقط، وحدقتا عينيه ضيقتان كرأس الدبوس (Pinpoint pupils)"
    },
    "vitals": {
      "bp": "98/62",
      "hr": "58 bpm",
      "rr": "6 /min",
      "temp": "36.2°C",
      "spo2": "81%"
    },
    "emtiazologyRx": [
      "1️⃣ الثلاثية الكلاسيكية للتسمم الأفيوني (هيروين/مورفين/فنتانيل/ترامادول): غيبوبة + ضيق حدقة شديد (Pinpoint Miosis) + بطء تنفس قاتل (RR < 12 — هنا 6 أنفاس فقط!) — مع ملاحظة أن الترامادول يسبب أيضاً تشنجات ونقص سكر!",
      "2️⃣ الأولوية الأولى بالثانية (قبل فتح الأمبول): افتح مجرى الهواء وانفخ له بالأمبو باج والأكسجين (Bag-Valve-Mask Ventilation) وقِس السكر الفوري!",
      "3️⃣ الترياق الفوري السحري: أمبول Naloxone (Narcan) يبدأ بجرعة متدرجة 0.4 mg IV (أو 0.04–0.4 مجم وتُكرر حتى 2-10 مجم حتى يعود التنفس طبيعياً > 12)! وانتبه: عمر النالوكسون في الدم قصير (30–90 دقيقة) أقصر من الأفيونات؛ فلو مشي المريض بعد ما فاق هيرجع يموت بتوقف نفس في الشارع -> احجزه للملاحظة أو شغّل تنقيط نالوكسون!"
    ],
    "redFlags": [
      "ترك مريض التسمم الأفيوني ينصرف فور إفاقته بحقنة النالوكسون؛ سيعود للتخدر وتوقف التنفس بعد ساعة عند انتهاء مفعول الترياق (Re-sedation)!"
    ],
    "clinicalPearls": "مريض الترامادول بالذات يجمع بين تثبيط الأفيونات وبين التشنجات ونقص السكر؛ قِس السكر دائماً وعالج التشنج بالبنزوديازيبين!",
    "steps": [
      {
        "stageTitleEn": "1. Bag-Mask Ventilation, IV Naloxone & Re-sedation Watch",
        "patientSay": "شاب مغمى عليه ونفسه 6 مرات في الدقيقة ووشه مزرق وحدقة عينه قد راس الدبوس والسكر 95!",
        "systemAsk": "ما هو التدخل الفوري وقرارك بعد أن يستعيد تنفسه؟",
        "clinicalNote": "Opioid overdose triad -> Immediate Bag-Valve-Mask ventilation with O2 + Titrated IV Naloxone (0.4 mg IV) + Mandatory observation for recurrent respiratory depression!",
        "rxTip": "💊 هَوّي بالأمبو باج والأكسجين أولاً لرفع الأكسجين + احقن Naloxone 0.4mg IV تدريجياً حتى ينتظم التنفس + احجزه للملاحظة لعدة ساعات لأن مفعول النالوكسون ينتهي أسرع من المخدر!",
        "options": [
          {
            "text": "دعم التنفس بالأمبو باج والأكسجين فوراً، إعطاء الترياق Naloxone وريدياً لاستعادة التنفس، وحجز المريض للملاحظة خوفاً من عودة هبوط التنفس بعد انتهاء مفعول النالوكسون",
            "correct": true,
            "feedback": "✅ إنقاذ حياة مثالي ومنع الانتكاس القاتل!"
          },
          {
            "text": "إعطاؤه ترياق الفلومازينيل (Anexate) روتينياً دون دعم التنفس",
            "correct": false,
            "feedback": "❌ الفلومازينيل خاص بالبنزوديازيبين وقد يثير تشنجات خطيرة في التسمم المختلط، بينما الترياق هنا هو Naloxone مع التهوية!"
          },
          {
            "text": "السماح له بالخروج فوراً بمجرد فتح عينيه بعد حقنة النالوكسون",
            "correct": false,
            "feedback": "❌ نصف عمر النالوكسون ساعة واحدة فقط؛ سيعود للغيبوبة وتوقف التنفس بمفرده بعد خروجه."
          }
        ]
      }
    ],
    "stationNumber": 86,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-tox-opioid_chk_1",
            "textEn": "1. Bag-Mask Ventilation, IV Naloxone & Re-sedation Watch",
            "textAr": "دعم التنفس بالأمبو باج والأكسجين فوراً، إعطاء الترياق Naloxone وريدياً لاستعادة التنفس، وحجز المريض للملاحظة خوفاً من عودة هبوط التنفس بعد انتهاء مفعول النالوكسون",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-tox-co",
    "specialty": "tox",
    "complaintTag": "neuro",
    "keywords": "تسمم اول اكسيد الكربون سخان الغاز الحمام صداع اسرة كاملة اكسجين 100% carbon monoxide",
    "difficultyAr": "طوارئ السموم والشتاء",
    "titleAr": "تسمم سخان الغاز - أول أكسيد الكربون (CO Poisoning)",
    "titleEn": "Carbon Monoxide Poisoning - The Normal SpO2 Trap!",
    "patientProfile": {
      "name": "أسرة أستاذ هاني",
      "age": "زوجان (30 و 28 سنة)",
      "chiefComplaint": "أُخرجا من الحمام في الشتاء بصداع شديد ودوخة وقيء وتشوش بعد تشغيل سخان الغاز بدون مدخنة"
    },
    "vitals": {
      "bp": "115/75",
      "hr": "112 bpm",
      "rr": "22 /min",
      "temp": "37.0°C",
      "spo2": "99% (Falsely Normal!)"
    },
    "emtiazologyRx": [
      "1️⃣ الفخ القاتل رقم 1 الذي يخدع الأطباء الجدد: جهاز قياس الأكسجين بالإصبع (Standard Pulse Oximeter) يقرأ 99% طبيعياً تماماً في تسمم أول أكسيد الكربون لأنه لا يفرق بين الأوكسي هيموجلوبين والـ Carboxyhemoglobin السام!",
      "2️⃣ التشخيص: قياس نسبة COHb في جهاز غازات الدم المزود بـ Co-oximetry (+ عمل ECG و Troponin لأن القلب والمخ أول عضوين يتأذيان بنقص الأكسجين الخلوي + اختبار حمل للسيدة لأن الجنين حساس جداً للـ CO!).",
      "3️⃣ الترياق الفوري: أكسجين نقي 100% بأعلى تدفق عبر ماسك بالخزان محكم الغلق (Non-Rebreather Mask 15 L/min — يقلل نصف عمر الـ CO من 5 ساعات إلى 60-90 دقيقة!)، وتحويل لغرفة الأكسجين عالي الضغط (Hyperbaric Oxygen) في حالات الإغماء/العلامات العصبية/نقص تروية القلب/الحمل أو COHb > 25%!"
    ],
    "redFlags": [
      "قولك للمريض بعد خروجه دايخاً من حمام به سخان غاز: 'أكسجين صباعك 99% إنت سليم خد مسكن وروّح' — كارثة مميتة في ليالي الشتاء!"
    ],
    "clinicalPearls": "صداع + دوخة + غثيان في أكثر من فرد بالبيت في الشتاء أو بعد الحمام/الدفاية = القاتل الصامت (Carbon Monoxide Poisoning)! ابدأ 100% O2 فوراً دون انتظار التحليل!",
    "steps": [
      {
        "stageTitleEn": "1. Ignore False Pulse Oximetry & Give 100% Non-Rebreather Oxygen",
        "patientSay": "مراتي دخلت تاخد دُش والسخان شغال وداخت جوة ولما دخلت ألحقها صدعت ودخت أنا كمان، بس الممرضة بتقول جهاز الصباع قاري الأكسجين 99%!",
        "systemAsk": "ما تفسيرك لقراءة 99% وما هو العلاج الفوري؟",
        "clinicalNote": "Standard pulse oximetry is FALSELY NORMAL in CO poisoning! Start 100% high-flow Oxygen via Non-Rebreather Mask immediately, measure Carboxyhemoglobin (COHb), check ECG & pregnancy status (Hyperbaric O2 if severe/pregnant).",
        "rxTip": "💊 إياك تصدق البلس أوكسيميتر في سخان الغاز! ركّب ماسك أكسجين بالخزان (Non-rebreather 100% O2 15L/min) فوراً للاثنين + اسحب COHb بغازات الدم واعمل ECG واختبار حمل للزوجة!",
        "options": [
          {
            "text": "عدم الاعتماد على قراءة Pulse oximeter الخادعة، البدء الفوري بأكسجين 100% عبر Non-rebreather mask، سحب مستوى COHb وعمل ECG واختبار حمل للزوجة وتقييم الحاجة للأكسجين عالي الضغط",
            "correct": true,
            "feedback": "✅ يقظة علمية تنقذ حياة الأسرة من القاتل الصامت!"
          },
          {
            "text": "صرف الزوجين بمسكن للصداع طالما قراءة الأكسجين بالإصبع 99%",
            "correct": false,
            "feedback": "❌ جهاز الإصبع يقرأ الـ Carboxyhemoglobin كأنه أكسجين طبيعي بينما المخ والقلب يختنقان!"
          },
          {
            "text": "جعلهم يتنفسون داخل كيس ورقي لرفع ثاني أكسيد الكربون",
            "correct": false,
            "feedback": "❌ خطأ قاتل يزيد الاختناق بنقص الأكسجين."
          }
        ]
      }
    ],
    "stationNumber": 87,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-tox-co_chk_1",
            "textEn": "1. Ignore False Pulse Oximetry & Give 100% Non-Rebreather Oxygen",
            "textAr": "عدم الاعتماد على قراءة Pulse oximeter الخادعة، البدء الفوري بأكسجين 100% عبر Non-rebreather mask، سحب مستوى COHb وعمل ECG واختبار حمل للزوجة وتقييم الحاجة للأكسجين عالي الضغط",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-tox-corrosive",
    "specialty": "tox",
    "complaintTag": "trauma",
    "keywords": "شرب بطاس كلور مية نار مادة كاوية ممنوع غسيل المعدة منظار corrosive ingestion",
    "difficultyAr": "طوارئ السموم والأطفال",
    "titleAr": "ابتلاع المواد الكاوية - البطاس والكلور (Corrosive Ingestion)",
    "titleEn": "Caustic Alkali/Acid Ingestion - The 4 Absolute 'NOs'!",
    "patientProfile": {
      "name": "الطفل يحيى",
      "age": "4 سنوات",
      "chiefComplaint": "شرب بالخطأ من زجاجة بها مادة تنظيف الأفران (بطاس قلوي كاوٍ) منذ نصف ساعة، مع حروق بالشفاه وسيلان لعاب وألم بالبلع"
    },
    "vitals": {
      "bp": "98/62",
      "hr": "126 bpm",
      "rr": "26 /min",
      "temp": "37.2°C",
      "spo2": "97%"
    },
    "emtiazologyRx": [
      "1️⃣ الممنوعات الأربعة الصارمة في ابتلاع المواد الكاوية (بطاس/فلاش/مية نار):",
      "• ❌ ممنوع إحداث القيء (يحرق المريء والحنجرة مرة ثانية في طريق رجوعه!).",
      "• ❌ ممنوع الغسيل المعدي أو إدخال أنبوبة رايل عمياء (Blind NGT يخرق المريء المحروق الهش!).",
      "• ❌ ممنوع إعطاء حمض لمعادلة قلوي أو العكس (خل أو ليمون أو بيكربونات -> تفاعل طارد للحرارة يطبخ المريء!).",
      "• ❌ ممنوع الفحم النشط (لا يمتص الكاويات ويحجب الرؤية بالمنظار!).",
      "2️⃣ العلاج الصحيح: تأمين مجرى الهواء أولاً (راقب أي Stridor أو بحة صوت!) + صيام تام (NPO) + محاليل وريدية + مسكن للألم + Controloc IV + أشعة صدر وبطن لاستبعاد الانثقاب + منظار هضمي علوي تشخيصي خلال 12–24 ساعة لتقييم درجة الحرق!"
    ],
    "redFlags": [
      "محاولة التمريض أو الأهل عمل غسيل معدي أو شرب مياه بملح أو ليمون للتقيؤ بعد شرب البطاس تؤدي لثقب المريء واختناق الحنجرة!"
    ],
    "clinicalPearls": "المواد القلوية (البطاس/مسلك البالوعات) أخطر على المريء لأنها تسبب نخراً إسالة عميقاً يخترق الجدار (Liquefactive necrosis)! المنظار يُعمل في نافذة 12–24 ساعة (ويُتجنب بين اليوم 5 إلى 15 لأن الجدار يكون في أضعف حالاته للانثقاب).",
    "steps": [
      {
        "stageTitleEn": "1. Airway First & Avoiding the 4 Deadly Mistakes",
        "patientSay": "الأم بتصوت: الولد شرب بق بطاس كان في إزازة مية وشفايفه محروقة وبيريل، أغسله معدته بخرطوم ولا أشربه خل يعادله؟!",
        "systemAsk": "ما هو التدبير الآمن الصحيح تماماً في الطوارئ؟",
        "clinicalNote": "Secure airway + NPO + IV fluids + IV PPI & analgesia + CXR + Upper GI Endoscopy within 12-24h (STRICTLY NO emesis, NO gastric lavage/blind NGT, NO neutralization, NO charcoal!).",
        "rxTip": "💊 امنع القيء وغسيل المعدة والرايل والخل والفحم تماماً! أمّن مجرى الهواء + صيام NPO + محاليل و Controloc IV ومسكن + أشعة صدر وترتيب منظار علوي خلال 12-24 ساعة!",
        "options": [
          {
            "text": "تقييم وتأمين مجرى الهواء، منع القيء ومنع الغسيل المعدي/الرايل ومنع المعادلة أو الفحم تماماً، مع تصويم الطفل وإعطاء محاليل و Controloc ومسكن وريدي وترتيب منظار خلال 12-24 ساعة",
            "correct": true,
            "feedback": "✅ حفظت المريء ومجرى الهواء من الكوارث العلاجية الخاطئة!"
          },
          {
            "text": "تركيب خرطوم رايل وعمل غسيل معدي فوري وإعطاؤه عصير ليمون لمعادلة البطاس",
            "correct": false,
            "feedback": "❌ كارثة مزدوجة: الخرطوم يثقب المريء المحترق، وتفاعل الحمض مع القلوي يولد حرارة تحرق الأنسجة أكثر!"
          },
          {
            "text": "إعطاؤه شراب مقيئ وفحماً نشطاً",
            "correct": false,
            "feedback": "❌ التقيؤ يعيد مرور المادة الكاوية على المريء والحنجرة، والفحم لا يمتص الكاويات."
          }
        ]
      }
    ],
    "stationNumber": 88,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-tox-corrosive_chk_1",
            "textEn": "1. Airway First & Avoiding the 4 Deadly Mistakes",
            "textAr": "تقييم وتأمين مجرى الهواء، منع القيء ومنع الغسيل المعدي/الرايل ومنع المعادلة أو الفحم تماماً، مع تصويم الطفل وإعطاء محاليل و Controloc ومسكن وريدي وترتيب منظار خلال 12-24 ساعة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-tox-tca",
    "specialty": "tox",
    "complaintTag": "chest",
    "keywords": "تسمم مضادات الاكتئاب تريبتيزول اتساع QRS بيكربونات الصوديوم tca overdose amitriptyline sodium bicarbonate",
    "difficultyAr": "طوارئ السموم والقلب",
    "titleAr": "تسمم مضادات الاكتئاب ثلاثية الحلقات (TCA - Tryptizol Toxicity)",
    "titleEn": "TCA Overdose - QRS > 100ms & IV Sodium Bicarbonate",
    "patientProfile": {
      "name": "شاب 25 سنة",
      "age": "25 سنة",
      "chiefComplaint": "ابتلع شريطين من أقراص Tryptizol (Amitriptyline) منذ ساعتين، فحضر بهذيان، جفاف جلد واحتباس بول واتساع حدقة وتشنج، ورسم القلب أظهر اتساع QRS = 140 ms!"
    },
    "vitals": {
      "bp": "85/50",
      "hr": "134 bpm",
      "rr": "20 /min",
      "temp": "38.2°C",
      "spo2": "96%"
    },
    "emtiazologyRx": [
      "1️⃣ السبب الأول للوفاة في تسمم الـ TCAs (مثل Tryptizol / Anafranil): قفل قنوات الصوديوم السريعة في القلب مما يسبب اتساع مركب QRS (> 100 ms) وموجة R عالية في aVR ثم بطين متسارع (VT/VF) وهبوط ضغط وتشنجات!",
      "2️⃣ الترياق الفوري المنقذ للقلب في ثوانٍ (بمجرد رؤية QRS > 100 ms أو اضطراب بطيني أو هبوط ضغط): أمبولات بيكربونات الصوديوم (Sodium Bicarbonate 8.4% بجرعة 1–2 mEq/kg = 1 إلى 2 أمبول 50 مل IV Bolus دفعة وريدية سريعة وتُكرر حتى يضيق الـ QRS تحت 100 ms وتصل pH الدم إلى 7.45–7.55)!",
      "3️⃣ للتشنجات: استخدم Benzodiazepines فقط (Midazolam/Diazepam — وممنوع الـ Phenytoin لأنه يزيد سمية القلب في الـ TCA!)."
    ],
    "redFlags": [
      "إعطاء الفينيتوين (Epanutin) لتشنجات تسمم التريبتيزول أو إعطاء Physostigmine يسبب توقف القلب الانقباضي (Asystole)!"
    ],
    "clinicalPearls": "اتساع QRS > 100 ms في مريض تسمم دوائي = احقن Sodium Bicarbonate IV Bolus فوراً وعينك على المونيتور حتى يعود الـ QRS ضيقاً!",
    "steps": [
      {
        "stageTitleEn": "1. Immediate IV Sodium Bicarbonate for Wide QRS",
        "patientSay": "بلع علبة تريبتيزول ودلوقتي دايخ وضغطه 85/50 ونبضه 134، ورسم القلب مطلّع QRS عريض جداً 140 مللي ثانية!",
        "systemAsk": "ما هو الدواء الترياقي رقم 1 بالوريد فوراً لحماية القلب من الدخول في VT/VF؟",
        "clinicalNote": "TCA cardiotoxicity (QRS > 100 ms, hypotension, or ventricular arrhythmia) -> Immediate IV Sodium Bicarbonate bolus (1-2 mEq/kg) targeting narrow QRS & serum pH 7.45-7.55 + Benzodiazepines for seizures.",
        "rxTip": "💊 احقن فوراً 1–2 أمبول Sodium Bicarbonate 8.4% (50-100 مل) IV Bolus وراقب المونيتور ستجد الـ QRS يضيق أمام عينك! + محاليل وبنزوديازيبين لو تشنج (وممنوع Epanutin!).",
        "options": [
          {
            "text": "إعطاء دفعات وريدية فورية من بيكربونات الصوديوم (Sodium Bicarbonate 1-2 mEq/kg IV bolus) لتضييق الـ QRS وحماية القلب، مع محاليل ومراقبة بالرعاية",
            "correct": true,
            "feedback": "✅ إنقاذ قلبي فوري! صوديوم وقلوية البيكربونات يتغلبان على قفل قنوات الصوديوم القلبية."
          },
          {
            "text": "إعطاؤه أمبول Epanutin أو Cordarone يطيّل فترة الـ QT والـ QRS أكثر",
            "correct": false,
            "feedback": "❌ الفينيتوين وأدوية الفئة IA/IC تزيد قفل قنوات الصوديوم وتوقف القلب في تسمم الـ TCA!"
          },
          {
            "text": "انتظار نتيجة تحليل البول للغد دون تدخل رغم أن QRS = 140 ms",
            "correct": false,
            "feedback": "❌ QRS > 140 ms ينذر بتشنجات ورجفان بطيني وشيك في أي لحظة."
          }
        ]
      }
    ],
    "stationNumber": 89,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-tox-tca_chk_1",
            "textEn": "1. Immediate IV Sodium Bicarbonate for Wide QRS",
            "textAr": "إعطاء دفعات وريدية فورية من بيكربونات الصوديوم (Sodium Bicarbonate 1-2 mEq/kg IV bolus) لتضييق الـ QRS وحماية القلب، مع محاليل ومراقبة بالرعاية",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-tox-envenomation",
    "specialty": "tox",
    "complaintTag": "trauma",
    "keywords": "لدغة عقرب عضة ثعبان مصل العقرب برازوسين عدم تشريط الجرح scorpion sting snake bite",
    "difficultyAr": "طوارئ السموم والحوادث",
    "titleAr": "لدغة العقرب وعضة الثعبان بالطوارئ (Scorpion & Snake Bite)",
    "titleEn": "Envenomation First Aid - No Incision/Tourniquet & Antivenom",
    "patientProfile": {
      "name": "طفل 10 سنوات",
      "age": "10 سنوات",
      "chiefComplaint": "لدغة عقرب بالقدم منذ ساعة، حضر بألم موضعي شديد ثم عرق غزير وقيء وتسرع نبض وارتفاع ضغط وخراخر بالصدر"
    },
    "vitals": {
      "bp": "155/100",
      "hr": "142 bpm",
      "rr": "30 /min",
      "temp": "37.4°C",
      "spo2": "91%"
    },
    "emtiazologyRx": [
      "1️⃣ إسعافات اللدغات والعضات الصحيحة (تخلص من خرافات الأفلام!): طمأنة وتثبيت الطرف المصاب بدون حركة في مستوى القلب أو تحته قليلاً + غسيل لطيف ومصل التيتانوس — وممنوع تماماً: تشريط الجرح بمشرط، أو مص السم بالفم، أو ربط عصابة شريانية ضيقة (Tourniquet يسبب غرغرينا وبتر!)، أو وضع ثلج مباشر!",
      "2️⃣ في لدغة العقرب البسيطة (ألم موضعي فقط بدون أي أعراض عامة): مسكن ومخدر موضعي (Lignocaine حول اللدغة بدون أدرينالين لو بالأصابع!) وملاحظة 6 ساعات.",
      "3️⃣ في لدغة العقرب المصحوبة بعاصفة أدرينالينية/أعراض عامة (عرق، قيء، ارتفاع ضغط، التهاب عضلة القلب وارتشاح رئة كما في حالتنا): حجز بالرعاية + مصل العقرب المضاد وريدياً (Scorpion Antivenom) + دواء Prazosin الفموي (حاصر ألفا-1 هو الترياق الفسيولوجي السحري لعاصفة سم العقرب وارتشاح الرئة!) أو Dobutamine/NTG برعاية الأطفال!"
    ],
    "redFlags": [
      "تشريط مكان عضة الثعبان بالمشرط (في مريض لديه أصلاً سيولة دم ونزيف DIC من سم الحية) يسبب نزيفاً لا يتوقف، وربط التورنيكيه يسبب بتر الساق!"
    ],
    "clinicalPearls": "في عضات الثعابين اسحب دائماً تحاليل التجلط (INR, PTT, Platelets, Fibrinogen / اختبار تجلط الدم 20WBCT) ومراقبة هبوط الجفون (سم الكوبرا العصبي) وأعطِ المصل فقط عند ظهور علامات تسمم جهازي أو موضعي متفاقم!",
    "steps": [
      {
        "stageTitleEn": "1. No Tourniquet/Incision + Systemic Scorpion Envenomation Care",
        "patientSay": "عقرب قرص ابني في الصعيد وأهله رابطين رجله بحبل جامد وعايزين يشقوا الجرح بالموس، والولد عرقان وضغطه عالي وصدره بيكركر!",
        "systemAsk": "توجد أعراض تسمم جهازي وعاصفة أوتونومية وبداية ارتشاح رئوي. ما التصرف السليم؟",
        "clinicalNote": "Remove tight tourniquet, NO incision/suction -> Admit to ICU, give O2, administer Scorpion Antivenom + Prazosin (alpha-1 blocker) / supportive pulmonary edema care & Tetanus prophylaxis.",
        "rxTip": "💊 فك الرباط الضيق ومنع التشريط فوراً + أكسجين ورعاية مركزة + إعطاء مصل العقرب الوريدي + حاصر ألفا Prazosin لتهدئة العاصفة السمبثاوية وارتشاح الرئة + تيتانوس!",
        "options": [
          {
            "text": "منع تشريط الجرح وفك العصابة الضيقة وتثبيت الطرف، توصيل أكسجين وحجز بالرعاية المركزة لإعطاء مصل العقرب المضاد وعلاج العاصفة الأوتونومية/ارتشاح الرئة (Prazosin/دعم قلبي) وتيتانوس",
            "correct": true,
            "feedback": "✅ تدبير سموم حديث ينقذ حياة الطفل وساقه معاً!"
          },
          {
            "text": "تشريط مكان اللدغة بمشرط ومص الدم وشد الرباط الضاغط أكثر",
            "correct": false,
            "feedback": "❌ ممارسات شعبية مدمرة تسبب غرغرينا وعدوى ونزيفاً ولا تخرج السم الذي امتص بالفعل!"
          },
          {
            "text": "إعطاؤه مسكناً وصرفه للمنزل رغم وجود عرق غزير وخراخر بالرئة",
            "correct": false,
            "feedback": "❌ سم العقرب في الأطفال قد يسبب التهاب عضلة قلب حاد وارتشاح رئة قاتل خلال ساعات."
          }
        ]
      }
    ],
    "stationNumber": 90,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-tox-envenomation_chk_1",
            "textEn": "1. No Tourniquet/Incision + Systemic Scorpion Envenomation Care",
            "textAr": "منع تشريط الجرح وفك العصابة الضيقة وتثبيت الطرف، توصيل أكسجين وحجز بالرعاية المركزة لإعطاء مصل العقرب المضاد وعلاج العاصفة الأوتونومية/ارتشاح الرئة (Prazosin/دعم قلبي) وتيتانوس",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-ent-epistaxis",
    "specialty": "ent",
    "complaintTag": "bleeding",
    "keywords": "نزيف الانف رعاف ضفيرة كيسلباخ ميل الرأس للامام افرين كابرون حشو انفي epistaxis",
    "difficultyAr": "طوارئ الأنف والأذن",
    "titleAr": "نزيف الأنف الحاد - الرعاف (Acute Epistaxis)",
    "titleEn": "Epistaxis First Aid - Lean Forward, Pinch Soft Nose & Packing",
    "patientProfile": {
      "name": "الحاج منصور",
      "age": "60 سنة",
      "chiefComplaint": "نزيف دم مستمر من فتحة الأنف اليمنى منذ 20 دقيقة ويرجع رأسه للخلف فيبتلع الدم ويتقيأه"
    },
    "vitals": {
      "bp": "160/95",
      "hr": "92 bpm",
      "rr": "18 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ صحح الوضع الخاطئ في أول ثانية: أجلس المريض وميّل رأسه للأمام (Lean FORWARD وليس للخلف حتى لا يبلع الدم أو يشرق به!)، واضغط بقوة متواصلة بالسبابة والإبهام على الجزء الغضروفي الطري السفلي للأنف (Pinch soft ala nasi - مكان ضفيرة Kiesselbach، وليس عظمة الأنف من أعلى!) لمدة 10–15 دقيقة متواصلة دون رفع يدك للاطمئنان كل دقيقة!",
      "2️⃣ تريكة الاستقبال السحرية لو استمر النزيف: ضع فتيلة قطن/شاش مبللة بنقط قابضة للأوعية (Otrivin / Afrin Oxymetazoline) + أمبول Kapron (Tranexamic Acid 500mg موضعي على الفتيلة!) واضغط 10 دقائق!",
      "3️⃣ لو لم يتوقف: كي موضعي بنترات الفضة لو النقطة ظاهرة، أو حشو أنفي أمامي (Merocel / شاش فازلين مع مضاد حيوي لمنع متلازمة الصدمة السمية TSS) واستدعاء الأنف والأذن (خصوصاً لو النزيف خلفي ينزل بالحلق من الجهتين أو المريض يأخذ ماريفان!)."
    ],
    "redFlags": [
      "إرجاع الرأس للخلف والضغط على عظمة الأنف العلوية الصلبة خطأان شعبيان شهيران لا يوقفان النزيف ويجعلان المريض يبتلع لتراً من الدم ويتقيأه!"
    ],
    "clinicalPearls": "أكثر من 90% من حالات الرعاف تأتي من الجزء الأمامي للحاجز الأنفي (Little's area / Kiesselbach's plexus) وتتوقف بالضغط الصحيح على الغضروف الطري لـ 15 دقيقة مع فتيلة أوتريفين وكابرون موضعي!",
    "steps": [
      {
        "stageTitleEn": "1. Lean Forward, Pinch Soft Nose 15 Mins & Topical Vasoconstrictor/TXA",
        "patientSay": "مناخيري بتجيب دم بقالها تلت ساعة وأنا رافع راسي لفوق وماسك عضمة مناخيري من فوق عند عيني ومبتقفش!",
        "systemAsk": "الضغط 160/95 والمريض مستقر. ما هي الخطوات العملية الصحيحة لإيقاف النزيف في الطوارئ؟",
        "clinicalNote": "Sit upright leaning FORWARD, pinch the SOFT cartilaginous part of the nose continuously for 10-15 min + topical Oxymetazoline (Otrivin) / Tranexamic acid (Kapron) soaked pledget -> cautery or anterior Merocel pack if persistent.",
        "rxTip": "💊 خلّيه يميل لقدام ويبصق الدم من بؤه + اضغط على الجزء الطري السفلي للأنف 15 دقيقة متواصلة + فتيلة مبللة بـ Otrivin + أمبول Kapron موضعي (ولو ركبت حشو أنفي Merocel اكتب مضاد حيوي للوقاية من العدوى!).",
        "options": [
          {
            "text": "إجلاس المريض مائلاً للأمام، الضغط المستمر على الجزء الغضروفي الطري السفلي للأنف لـ 15 دقيقة، واستخدام فتيلة مبللة بـ Otrivin و Kapron موضعي (أو حشو Merocel عند اللزوم)",
            "correct": true,
            "feedback": "✅ إسعاف أنف وأذن عملي وفعال 100%!"
          },
          {
            "text": "جعله ينام على ظهره ويرجع رأسه للخلف مع وضع ثلج على جبهته فقط",
            "correct": false,
            "feedback": "❌ يسيل الدم في البلعوم والمجرى الهوائي والمعدة فيسبب قيئاً دموياً وشرقة!"
          },
          {
            "text": "تفريغ كبسولة إيبيلات تحت اللسان لخفض الضغط من 160/95 إلى 90/60 فوراً",
            "correct": false,
            "feedback": "❌ ارتفاع الضغط هنا غالباً تفاعلي من الخوف، والـ Epilat تحت اللسان ممنوع تماماً."
          }
        ]
      }
    ],
    "stationNumber": 91,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-ent-epistaxis_chk_1",
            "textEn": "1. Lean Forward, Pinch Soft Nose 15 Mins & Topical Vasoconstrictor/TXA",
            "textAr": "إجلاس المريض مائلاً للأمام، الضغط المستمر على الجزء الغضروفي الطري السفلي للأنف لـ 15 دقيقة، واستخدام فتيلة مبللة بـ Otrivin و Kapron موضعي (أو حشو Merocel عند اللزوم)",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-ent-glaucoma",
    "specialty": "ent",
    "complaintTag": "neuro",
    "keywords": "جلوكوما حادة مياه زرقاء عين حمراء متحجرة صداع وقيء حدقة متوسطة ثابتة دياموكس مانيتول acute glaucoma",
    "difficultyAr": "طوارئ الرمد القصوى",
    "titleAr": "المياه الزرقاء الحادة - الجلوكوما مغلقة الزاوية (Acute Glaucoma)",
    "titleEn": "Acute Angle-Closure Glaucoma - Sight-Saving Emergency!",
    "patientProfile": {
      "name": "الحاجة كريمة",
      "age": "62 سنة",
      "chiefComplaint": "ألم شديد بعينها اليمنى ونصف رأسها مع احمرار العين وزغللة وهالات ملونة حول الإضاءة وقيء مرتين بعد جلوسها في غرفة مظلمة"
    },
    "vitals": {
      "bp": "155/90",
      "hr": "88 bpm",
      "rr": "18 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ الفخ الكارثي في الطوارئ: المريضة تأتي بصداع وقيء فتشخصها 'نزلة معوية أو شقيقة أو ضغط' ولا تنظر لعينها الحمراء فتفقد بصرها للأبد خلال ساعات!",
      "2️⃣ الثلاثية الكاشفة بفحص العين: عين حمراء مؤلمة جداً متحجرة كالبليـة باللمس الخفيف، قرنية غائمة (Steamy cornea)، وحدقة متوسطة الاتساع ثابتة لا تستجيب للضوء (Mid-dilated fixed oval pupil)!",
      "3️⃣ بروتوكول إنقاذ العصب البصري فوراً مع استدعاء الرمد بالثانية: أمبول/أقراص Acetazolamide (Diamox 500 mg IV أو فموياً — لو مفيش حساسية سلفا!) + قطرات خفض ضغط العين (Timolol 0.5% + Brimonidine، ثم Pilocarpine 2% لقفل الحدقة بعد نزول الضغط قليلاً) + محلول Mannitol 20% IV لو الضغط فلكي، ثم ليزر القزحية (Laser Peripheral Iridotomy) للعينين!"
    ],
    "redFlags": [
      "وضع قطرة موسعة لحدقة العين (مثل Atropine أو Tropicamide/Mydriacyl) لفحص قاع عين حمراء مؤلمة بحدقة متوسطة ثابتة يدمر البصر نهائياً!"
    ],
    "clinicalPearls": "أي مسن يأتي بصداع أحادي وقيء -> ارفع جفنه وانظر لعينه وحدقته! عين حمراء + حدقة متوسطة لا تنقبض بالضوء = Acute Angle-Closure Glaucoma!",
    "steps": [
      {
        "stageTitleEn": "1. Recognize Red Eye + Fixed Mid-Dilated Pupil & Lower IOP Immediately",
        "patientSay": "عيني اليمين ونص راسي هينفجروا من الوجع بعد ما قعدت في الضلمة وشايفة ضباب وهالات حوالين اللمبة ورجعت مرتين!",
        "systemAsk": "العين اليمنى شديدة الاحمرار، القرنية مغبرة، والحدقة متوسطة الاتساع ثابتة للضوء. ما خطتك الفورية؟",
        "clinicalNote": "Acute Angle-Closure Glaucoma -> Ophthalmologic emergency! Give Acetazolamide (Diamox 500mg IV/PO) + Topical Timolol/Pilocarpine (+/- IV Mannitol) & Urgent Ophthalmology call for Laser Iridotomy (NEVER dilate the pupil!).",
        "rxTip": "💊 إياك تحط قطرة توسيع (Mydriacyl/Atropine)! استدعِ نائب الرمد فوراً وابدأ بـ Diamox 500mg + قطرات خفض ضغط العين (Timolol) + Mannitol IV عند اللزوم لحماية العصب البصري من العمى!",
        "options": [
          {
            "text": "تشخيص جلوكوما حادة مغلقة الزاوية، استدعاء طوارئ الرمد فوراً، والبدء العاجل بـ Acetazolamide (Diamox 500mg) وقطرات خفض ضغط العين (Timolol/Pilocarpine) مع منع أي قطرات موسعة للحدقة",
            "correct": true,
            "feedback": "✅ أنقذت عين المريضة من العمى الدائم!"
          },
          {
            "text": "وضع قطرة أتروبين موسعة للحدقة لفحص الشبكية بهدوء",
            "correct": false,
            "feedback": "❌ توسيع الحدقة يغلق زاوية تصريف سائل العين بالكامل ويقضي على العصب البصري!"
          },
          {
            "text": "وصف قطرة مضاد حيوي فقط باعتبارها التهاب ملتحمة بسيط (رمد صديدي)",
            "correct": false,
            "feedback": "❌ التهاب الملتحمة لا يسبب ألماً رهيباً ولا قيئاً ولا عتامة بالقرنية ولا ثباتاً بحدقة العين!"
          }
        ]
      }
    ],
    "stationNumber": 92,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-ent-glaucoma_chk_1",
            "textEn": "1. Recognize Red Eye + Fixed Mid-Dilated Pupil & Lower IOP Immediately",
            "textAr": "تشخيص جلوكوما حادة مغلقة الزاوية، استدعاء طوارئ الرمد فوراً، والبدء العاجل بـ Acetazolamide (Diamox 500mg) وقطرات خفض ضغط العين (Timolol/Pilocarpine) مع منع أي قطرات موسعة للحدقة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-ent-chemical-eye",
    "specialty": "ent",
    "complaintTag": "trauma",
    "keywords": "حرق كيميائي بالعين جير بطاس كلور في العين غسيل فوري بمحلول الملح ocular chemical burn",
    "difficultyAr": "طوارئ الرمد القصوى",
    "titleAr": "الحرق الكيميائي للعين (Ocular Chemical Splash)",
    "titleEn": "Alkali/Acid Eye Splash - Irrigate BEFORE Anything Else!",
    "patientProfile": {
      "name": "عامل 29 سنة",
      "age": "29 سنة",
      "chiefComplaint": "طرطشت مادة كاوية قلوية (جير/منظف أفران) داخل عينه اليسرى منذ 5 دقائق ويصرخ من الألم وتقفل جفناه بشدة"
    },
    "vitals": {
      "bp": "135/85",
      "hr": "104 bpm",
      "rr": "20 /min",
      "temp": "37.0°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ القانون الوحيد في طب العيون الذي يسبق فحص قوة الإبصار ويسبق أخذ التاريخ المرضي: في الحرق الكيميائي للعين -> اغسل فوراً في التو واللحظة (Irrigate FIRST, Examine LATER)!",
      "2️⃣ طريقة الغسيل الصحيحة في الاستقبال: نقطة مخدر سطحي للعين (Benoxinate drops) لفتح تشنج الجفن + اغسل العين بلترات غزيرة مستمرة (2–3 لتر) من محلول Ringer’s Lactate أو Normal Saline (أو حتى ماء الصنبور لو في موقع الحادث) لمدة لا تقل عن 30 دقيقة مع قلب الجفن العلوي والسفلي لإزالة أي حبيبات جير عالقة بالملتحمة!",
      "3️⃣ متى توقف الغسيل؟ قِس درجة حموضة دموع العين بورقة عباد الشمس (Litmus / Urine pH strip) بعد التوقف بـ 5 دقائق حتى تعود متعادلة (pH = 7.0 إلى 7.4) ثم سلمه لأخصائي الرمد!"
    ],
    "redFlags": [
      "تأخير غسيل العين 10 دقائق لقراءة لوحة العلامات أو كتابة التذكرة أو انتظار نزول طبيب الرمد يعني ذوبان القرنية والعمى الكامل (القلويات تخترق القرنية في دقائق)!"
    ],
    "clinicalPearls": "حروق العين القلوية (الجير والأسمنت والبطاس والأمونيا) أخطر بمراحل من الأحماض لأن القلويات تذيب الدهون وتخترق داخل العين؛ اغسل 30 دقيقة متواصلة مع قلب الجفون حتى تتعادل الـ pH!",
    "steps": [
      {
        "stageTitleEn": "1. Immediate Copious Irrigation for 30 Minutes Before Exam",
        "patientSay": "طرطش بطاس وجير في عيني الشمال في الورشة من 5 دقايق وعيني بتولع ومش قادر أفتحها!",
        "systemAsk": "ما هو أول إجراء بالثانية قبل قياس النظر أو انتظار طبيب الرمد؟",
        "clinicalNote": "TRUE Ocular Emergency -> Instill topical anesthetic drop & IMMEDIATELY irrigate copiously with Normal Saline/Ringer's Lactate for >=30 mins (everting eyelids to remove particles) until conjunctival pH is 7.0-7.4!",
        "rxTip": "💊 حط نقطة Benox مخدرة عشان يقدر يفتح جفنه، ووصّل جهاز وريد بمحلول رينجر أو ملح واغسل العين بغزارة 30 دقيقة مع قلب الجفون وتنظيف أي ذرات جير لحد ما pH العين تبقى 7.0–7.4، واستدعِ الرمد!",
        "options": [
          {
            "text": "وضع نقطة مخدر سطحي والبدء الفوري في الثانية الأولى بغسيل العين المستمر الغزير بمحلول رينجر/ملح لمدة 30 دقيقة على الأقل مع قلب الجفنين وإزالة أي رواسب حتى تتعادل الـ pH (7.0-7.4) ثم فحص الرمد",
            "correct": true,
            "feedback": "✅ التصرف الوحيد الذي ينقذ القرنية من الذوبان والعمى!"
          },
          {
            "text": "تغطية العين بشاش وإرساله لقسم الرمد بالدور الرابع أولاً ليفحص نظره قبل الغسيل",
            "correct": false,
            "feedback": "❌ كل دقيقة تمر والمادة القلوية داخل العين تعني دماراً غير رجعي للقرنية والقزحية!"
          },
          {
            "text": "وضع قطرة حمضية داخل العين لمعادلة القلوي",
            "correct": false,
            "feedback": "❌ التفاعل الكيميائي الطارد للحرارة على سطح القرنية يحرق العين تماماً!"
          }
        ]
      }
    ],
    "stationNumber": 93,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-ent-chemical-eye_chk_1",
            "textEn": "1. Immediate Copious Irrigation for 30 Minutes Before Exam",
            "textAr": "وضع نقطة مخدر سطحي والبدء الفوري في الثانية الأولى بغسيل العين المستمر الغزير بمحلول رينجر/ملح لمدة 30 دقيقة على الأقل مع قلب الجفنين وإزالة أي رواسب حتى تتعادل الـ pH (7.0-7.4) ثم فحص الرمد",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-epididymitis",
    "specialty": "surg",
    "complaintTag": "fever",
    "keywords": "التهاب البربخ والخصية الم تدريجي حرقان بول حرارة دوبلر خصية epididymo-orchitis",
    "difficultyAr": "مسالك وجراحة",
    "titleAr": "التهاب البربخ والخصية الحاد (Acute Epididymo-Orchitis)",
    "titleEn": "Acute Epididymitis (After Excluding Torsion!)",
    "patientProfile": {
      "name": "أستاذ سامح",
      "age": "42 سنة",
      "chiefComplaint": "ألم وتورم تدريجي بالخصية اليمنى منذ 3 أيام مصحوب بحرقان في البول وحرارة 38.4°C"
    },
    "vitals": {
      "bp": "125/80",
      "hr": "94 bpm",
      "rr": "18 /min",
      "temp": "38.4°C",
      "spo2": "99%"
    },
    "emtiazologyRx": [
      "1️⃣ القاعدة الأولى دائماً في أي ألم بالخصية: استبعد التواء الخصية (Testicular Torsion) أولاً! (في التهاب البربخ يبدأ الألم تدريجياً مع حرارة وصديد بول والمنعكس المشمري سليم، والدوبلر الملون يُظهر زيادة تدفق الدم بالالتهاب Hyperemia عكس الالتواء الذي ينقطع فيه الدم!).",
      "2️⃣ روشتة العلاج (حسب العمر والسبب): لو بسبب بكتيريا المسالك المعوية (> 35 سنة): Levofloxacin 500 mg يومياً لمدة 10 أيام (أو Ciprofloxacin 500mg /12h)؛ أما لو شاب مع احتمال عدوى منقولة (Chlamydia/Gonorrhea): Ceftriaxone 500mg IM جرعة واحدة + Doxycycline 100mg مرتين لـ 10 أيام!",
      "3️⃣ راحة ورفع كيس الصفن (Scrotal elevation) وكمادات ومضاد التهاب لتخفيف التورم والألم."
    ],
    "redFlags": [
      "شاب صغير حضر بألم مفاجئ عنيف منذ ساعتين بدون حرقان بول -> تعامله كالتواء خصية جراحي حتى يثبت العكس ولا تصرفه بمضاد حيوي!"
    ],
    "clinicalPearls": "دوبلر الخصية الملون يحسم الفرق: انعدام التروية الدموية (Absent blood flow) = التواء جراحي فوري؛ زيادة التروية الدموية (Increased flow) مع صديد بالبول = التهاب بربخ يعالج بالمضادات!",
    "steps": [
      {
        "stageTitleEn": "1. Confirm Blood Flow on Doppler & Targeted Antibiotics",
        "patientSay": "الوجع في الخصية اليمين بيزيد بالتدريج بقاله 3 أيام مع حرقان شديد في البول وسخونة 38.4، والدوبلر بيّن زيادة ضخ الدم في البربخ والخصية.",
        "systemAsk": "تحليل البول أظهر صديداً غزيراً وتم استبعاد الالتواء بالدوبلر. ما خطة العلاج؟",
        "clinicalNote": "Confirmed Acute Epididymo-orchitis (enteric uropathogens) -> Fluoroquinolone (Levofloxacin 500mg OD x10d) + Analgesia/NSAID + Scrotal support/elevation.",
        "rxTip": "💊 بعد الاطمئنان لوجود الدم بالدوبلر: اكتب Tavanic (Levofloxacin 500mg يومياً لـ 10 أيام) + مسكن مضاد التهاب + رافع خصية وراحة مع سحب مزرعة بول!",
        "options": [
          {
            "text": "بعد تأكيد زيادة التروية واستبعاد الالتواء بالدوبلر وسحب مزرعة بول: وصف مضاد حيوي مناسب (مثل Levofloxacin لـ 10 أيام) مع مسكن ومضاد التهاب ورفع كيس الصفن",
            "correct": true,
            "feedback": "✅ تشخيص وعلاج مسالك سليم 100%!"
          },
          {
            "text": "إدخاله العمليات لاستئصال الخصية الملتهبة",
            "correct": false,
            "feedback": "❌ التهاب البربخ والخصية غير المختنق يُعالج دوائياً بالمضادات الحيوية بنجاح تام."
          },
          {
            "text": "وصف مرهم جلدي موضعي فقط دون مضاد حيوي جهازي",
            "correct": false,
            "feedback": "❌ العدوى البكتيرية العميقة بالبربخ تحتاج مضاداً جهازيّاً لمدة 10 أيام لمنع تكوّن خراج الخصية."
          }
        ]
      }
    ],
    "stationNumber": 94,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-epididymitis_chk_1",
            "textEn": "1. Confirm Blood Flow on Doppler & Targeted Antibiotics",
            "textAr": "بعد تأكيد زيادة التروية واستبعاد الالتواء بالدوبلر وسحب مزرعة بول: وصف مضاد حيوي مناسب (مثل Levofloxacin لـ 10 أيام) مع مسكن ومضاد التهاب ورفع كيس الصفن",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-internal-hypokalemia",
    "specialty": "internal",
    "complaintTag": "chest",
    "keywords": "نقص البوتاسيوم الحاد ضعف العضلات موجة U تعويض البوتاسيوم والمغنيسيوم hypokalemia kcl magnesium",
    "difficultyAr": "طوارئ الباطنة والرعاية",
    "titleAr": "نقص البوتاسيوم الشديد وقواعد تعويضه (Severe Hypokalemia)",
    "titleEn": "Severe Hypokalemia - Never IV Push & Check Magnesium!",
    "patientProfile": {
      "name": "مدام صباح",
      "age": "50 سنة",
      "chiefComplaint": "إسهال وقيء شديد ومدرات بول، حضرت بضعف عضلي شديد بالأطراف الأربعة وخفقان، والبوتاسيوم K+ = 2.2 mEq/L"
    },
    "vitals": {
      "bp": "110/70",
      "hr": "104 bpm (PVCs)",
      "rr": "18 /min",
      "temp": "37.0°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ القوانين الأربعة المقدسة لإعطاء البوتاسيوم الوريدي (KCl) بأمان في المستشفى:",
      "• ❌ ممنوع منعاً باتاً حقن أمبول البوتاسيوم مباشرة بالوريد (NEVER IV Push KCl -> يوقف القلب في ثانية!).",
      "• ❌ لا تذوّب البوتاسيوم في محلول جلوكوز (Dextrose)! ذوّبه في Normal Saline فقط (لأن الجلوكوز يفرز إنسولين فيُدخل البوتاسيوم للخلايا ويهبط رقم البوتاسيوم بالدم أكثر في البداية!).",
      "• ✅ أقصى سرعة آمنة في الوريد الطرفي = 10 mEq/ساعة (بتركيز لا يزيد عن 40 mEq في لتر الملح؛ وفي الوريد المركزي بالرعاية بالمونيتور حتى 20 mEq/ساعة) + أضف شراب بوتاسيوم فموي (Potassium syrup) لو تقدر تبلع!",
      "• ✅ التريكة الذهبية: افحص وعوّض المغنيسيوم (Magnesium Sulfate 2g IV)! لأن نقص البوتاسيوم لن ينصلح أبداً مهما أعطيت بوتاسيوم طالما المغنيسيوم منخفض!"
    ],
    "redFlags": [
      "حقن البوتاسيوم بدون تخفيف أو بسرعة عالية، أو إذابته في جلوكوز 5%، أو نسيان إصلاح نقص المغنيسيوم المصاحب!"
    ],
    "clinicalPearls": "علامات نقص البوتاسيوم في الـ ECG: تسطح أو انقلاب موجة T، هبوط ST، وظهور موجة U بارزة (Prominent U wave) وإطالة QU مما يمهد لـ Torsades de Pointes!",
    "steps": [
      {
        "stageTitleEn": "1. Safe Diluted KCl in Saline + Magnesium Correction",
        "patientSay": "المريضة مش قادرة ترفع إيديها ولا رجليها، والبوتاسيوم 2.2 وفيه ضربات بطينية هاجرة وموجة U على المونيتور!",
        "systemAsk": "ما هي الطريقة الآمنة والفعالة لتعويض البوتاسيوم؟",
        "clinicalNote": "Severe Hypokalemia (K+ <2.5 / arrhythmias) -> Cardiac monitor, check & replace IV Magnesium! Infuse KCl diluted in 0.9% Normal Saline (NOT Dextrose!) at 10-20 mEq/hr (NEVER IV push!) + oral K+ if tolerated.",
        "rxTip": "💊 رعاية ومونيتور + ذوّب KCl في Normal Saline (ممنوع جلوكوز وممنوع حقن مباشر أبدًا!) بمعدل 10 mEq/hr طرفي (أو 20 بمركزي) + أعطِ أمبول Magnesium Sulfate 2g IV لأن المغنيسيوم يحبس البوتاسيوم ويمنع الـ Torsades!",
        "options": [
          {
            "text": "توصيل مونيتور، فحص وتعويض المغنيسيوم وريدياً، وإعطاء KCl مخففاً بالتنقيط البطيء المحسوب داخل محلول ملح عادي (وليس جلوكوز، وبدون أي حقن وريدي مباشر) مع إضافة تعويض فموي إن أمكن",
            "correct": true,
            "feedback": "✅ إتقان تام لقوانين سلامة البوتاسيوم وتفاعل المغنيسيوم!"
          },
          {
            "text": "سحب أمبولين بوتاسيوم وحقنهما في الكانيولا مباشرة لرفع الرقم سريعاً",
            "correct": false,
            "feedback": "❌ قاتل فوري! حقن البوتاسيوم المباشر هو المحلول المستخدم لإيقاف القلب؛ يُحرم حقنه غير مخفف."
          },
          {
            "text": "إذابة البوتاسيوم في لتر جلوكوز 10% بدون مراجعة المغنيسيوم",
            "correct": false,
            "feedback": "❌ الجلوكوز يحفز إفراز الإنسولين الداخلي فيخفض بوتاسيوم الدم مبدئياً ويزيد اضطراب القلب!"
          }
        ]
      }
    ],
    "stationNumber": 95,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-internal-hypokalemia_chk_1",
            "textEn": "1. Safe Diluted KCl in Saline + Magnesium Correction",
            "textAr": "توصيل مونيتور، فحص وتعويض المغنيسيوم وريدياً، وإعطاء KCl مخففاً بالتنقيط البطيء المحسوب داخل محلول ملح عادي (وليس جلوكوز، وبدون أي حقن وريدي مباشر) مع إضافة تعويض فموي إن أمكن",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-internal-hypercalcemia",
    "specialty": "internal",
    "complaintTag": "neuro",
    "keywords": "ارتفاع الكالسيوم الحاد اورام جفاف شديد توهان محلول ملح كالسيتونين زوميتا hypercalcemia",
    "difficultyAr": "طوارئ الباطنة والأورام",
    "titleAr": "أزمة ارتفاع الكالسيوم الحادة (Hypercalcemic Crisis)",
    "titleEn": "Severe Hypercalcemia - Aggressive Normal Saline First!",
    "patientProfile": {
      "name": "الحاج عزت",
      "age": "64 سنة (مريض ورم بالرئة)",
      "chiefComplaint": "عطش وتبول شديد تبعه إمساك وقيء وجفاف شديد وتوهان ذهني، والكالسيوم المصحح 14.8 mg/dL"
    },
    "vitals": {
      "bp": "96/60",
      "hr": "112 bpm",
      "rr": "18 /min",
      "temp": "37.0°C",
      "spo2": "97%"
    },
    "emtiazologyRx": [
      "1️⃣ الخطوة رقم 1 والأهم قبل أي دواء خافض للكالسيوم: مريض ارتفاع الكالسيوم الحاد يعاني دائماً من جفاف شديد جداً (لأن الكالسيوم العالي يسبب بوالاً كاذباً كلوي المنشأ Nephrogenic DI)! ابدأ فوراً بـ 0.9% Normal Saline غزير (200–300 مل/ساعة لضبط إدرار البول 100–150 مل/ساعة مع مراعاة حالة القلب)!",
      "2️⃣ خفض الكالسيوم السريع والممتد معاً: Calcitonin (يعمل سريعاً خلال 4 ساعات لمدة 48 ساعة) + Bisphosphonate وريدي مثل Zoledronic acid (Zometa 4 mg IV على 15 دقيقة — يبدأ خلال يومين ويحافظ على الكالسيوم منخفضاً لأسابيع!).",
      "3️⃣ تنبيه مهم: لا تعطِ Lasix لمريض ارتفاع الكالسيوم وهو جاف في البداية لأنه يزيد الجفاف ويرفع الكالسيوم! اللازيكس يُعطى فقط لو حدث ارتشاح سوائل بعد الإرواء الكامل!"
    ],
    "redFlags": [
      "البدء بأمبول لازيكس لمريض ارتفاع كالسيوم جاف قبل تعويضه بلترات محلول الملح يفاقم الجفاف والفشل الكلوي ويزيد الكالسيوم!"
    ],
    "clinicalPearls": "أعراض ارتفاع الكالسيوم (Stones حصوات، Bones آلام عظام، Groans إمساك وألم بطن، Psychiatric overtones توهان وغيبوبة) + قصر فترة QT على رسم القلب (Short QT interval)!",
    "steps": [
      {
        "stageTitleEn": "1. Aggressive IV Normal Saline + Calcitonin & Zoledronic Acid",
        "patientSay": "والدي عنده ورم في الرئة ومن يومين تاه خالص وناشف من الجفاف، والكالسيوم طالع 14.8 مجم!",
        "systemAsk": "ما هو الترتيب العلاجي الصحيح لأزمة ارتفاع الكالسيوم؟",
        "clinicalNote": "Severe Hypercalcemia (>14 mg/dL) -> Step 1: Aggressive IV 0.9% Normal Saline hydration (200-300 mL/hr) + Calcitonin (rapid onset) + IV Zoledronic acid / Pamidronate (sustained effect). Avoid upfront Furosemide while dehydrated!",
        "rxTip": "💊 ابدأ بـ Normal Saline 0.9% وريدي غزير لتعويض الجفاف وطرد الكالسيوم بالبول + Calcitonin لخفض سريع + Zometa (Zoledronic acid 4mg IV) لمفعول ممتد (ولا تعطِ لازيكس قبل الإرواء!).",
        "options": [
          {
            "text": "البدء الفوري بالإرواء الوريدي بـ 0.9% Normal Saline لتعويض الجفاف الشديد، مع إعطاء Calcitonin و Bisphosphonate وريدي (Zoledronic acid) وتجنب اللازيكس قبل إتمام الإرواء",
            "correct": true,
            "feedback": "✅ بروتوكول طوارئ باطنة وأورام قياسي 100%!"
          },
          {
            "text": "منع المحاليل وإعطاء 4 أمبولات لازيكس فوراً للمريض الجاف",
            "correct": false,
            "feedback": "❌ اللازيكس في مريض جاف يقلل الترشيح الكبيبي فيزيد امتصاص الكالسيوم ويرفعه أكثر!"
          },
          {
            "text": "تعليق محلول رينجر المحتوي على الكالسيوم وإعطاء فيتامين د",
            "correct": false,
            "feedback": "❌ يُستخدم محلول الملح الصافي 0.9% Normal Saline الخالي من الكالسيوم."
          }
        ]
      }
    ],
    "stationNumber": 96,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-internal-hypercalcemia_chk_1",
            "textEn": "1. Aggressive IV Normal Saline + Calcitonin & Zoledronic Acid",
            "textAr": "البدء الفوري بالإرواء الوريدي بـ 0.9% Normal Saline لتعويض الجفاف الشديد، مع إعطاء Calcitonin و Bisphosphonate وريدي (Zoledronic acid) وتجنب اللازيكس قبل إتمام الإرواء",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-internal-hypocalcemia",
    "specialty": "internal",
    "complaintTag": "neuro",
    "keywords": "نقص الكالسيوم الحاد تنميل حول الفم تشنج كف اليد بعد عملية الغدة الدرقية كالسيوم جلوكونات hypocalcemia tetany",
    "difficultyAr": "طوارئ الجراحة والغدد",
    "titleAr": "نقص الكالسيوم الحاد وتكزز اليدين (Acute Hypocalcemic Tetany)",
    "titleEn": "Post-Thyroidectomy Hypocalcemia - IV Calcium Gluconate",
    "patientProfile": {
      "name": "مدام شيماء",
      "age": "38 سنة (أجرت استئصالاً كلياً للغدة الدرقية منذ 24 ساعة)",
      "chiefComplaint": "تنميل حول الفم وأطراف الأصابع تبعه تشنج مؤلم بانقباض كف اليدين (Carpopedal spasm) وإطالة QT بالـ ECG"
    },
    "vitals": {
      "bp": "120/78",
      "hr": "92 bpm",
      "rr": "20 /min",
      "temp": "37.0°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ العلامات السريرية الكلاسيكية لنقص الكالسيوم المتأين: تنميل حول الفم + تشنج كف اليد مع نفخ جهاز الضغط (Trousseau’s Sign) + نفضة زاوية الفم عند النقر على العصب الوجهي (Chvostek’s Sign) + إطالة فترة QT على رسم القلب (Prolonged QT)! (وانتبه أيضاً لورم دموي بالرقبة بعد عملية الدرقية يضغط القصبة!).",
      "2️⃣ العلاج الوريدي الفوري للتكزز الحاد أو إطالة QT: 1–2 أمبول Calcium Gluconate 10% (10–20 مل) تُخفف على 50–100 مل جلوكوز 5% أو محلول ملح وتُعطى وريدياً ببطء على مدار 10–20 دقيقة تحت المونيتور، يتبعها تنقيط مستمر + كالسيوم وفيتامين د النشط (Calcitriol / One-Alpha) بالفم + فحص المغنيسيوم!"
    ],
    "redFlags": [
      "حقن الكالسيوم الوريدي بسرعة خاطفة يسبب توقف القلب الانقباضي؛ يُعطى دائماً ببطء على 10–20 دقيقة!",
      "خلط الكالسيوم مع بيكربونات الصوديوم في نفس الكانيولا يرسب طباشير (كربونات الكالسيوم) داخل الوريد!"
    ],
    "clinicalPearls": "فرّق التكزز الحقيقي بعد استئصال الغدة الدرقية (إصابة الغدد الجار درقية Parathyroids) عن التكزز الناتج عن فرط التنفس النفسي (Hyperventilation -> قلاء تنفسي يقلل الكالسيوم المتأين مؤقتاً بـ كالسيوم كلي طبيعي ويُعالج بالتهدئة)!",
    "steps": [
      {
        "stageTitleEn": "1. Slow IV Calcium Gluconate + Active Vitamin D",
        "patientSay": "عاملة عملية استئصال الغدة الدرقية امبارح، ومن ساعة شفايفي منملة وإيديا الاتنين قفلوا في تشنج مؤلم، والكالسيوم المتأين واطي جداً وفترة QT طويلة!",
        "systemAsk": "جرح الرقبة سليم غير متورم ومجرى الهواء مفتوح. ما هو العلاج الفوري؟",
        "clinicalNote": "Symptomatic acute hypocalcemia with prolonged QT -> 1-2 ampoules of 10% Calcium Gluconate diluted in 50-100mL D5W/NS infused SLOWLY over 10-20 mins under ECG monitor + Check Mg++ + Oral Calcium & Calcitriol (One-Alpha).",
        "rxTip": "💊 خفف 1–2 أمبول Calcium Gluconate 10% في 100 سم محلول وأعطها بالتنقيط البطيء على 15 دقيقة تحت المونيتور + راجع المغنيسيوم وابدأ أقراص كالسيوم مع فيتامين د النشط (One-Alpha / Calcitriol)!",
        "options": [
          {
            "text": "إعطاء 1-2 أمبول Calcium Gluconate 10% مخففاً بالتنقيط الوريدي البطيء على 15 دقيقة تحت المونيتور، مع فحص المغنيسيوم وبدء الكالسيوم والـ Calcitriol الفموي",
            "correct": true,
            "feedback": "✅ علاج فوري آمن يفك التكزز ويحمي القلب من اضطراب الـ Prolonged QT!"
          },
          {
            "text": "حقن الكالسيوم كلورايد المركز دفعة سريعة في كانيولا يد صغيرة بدون مونيتور",
            "correct": false,
            "feedback": "❌ الكالسيوم كلورايد المركز يحرق الأوردة الطرفية وينخر الجلد، والحقن السريع يوقف القلب! يُفضل Calcium Gluconate مخففاً ببطء."
          },
          {
            "text": "الاكتفاء بفيتامين د العادي غير النشط بدون كالسيوم وريدي",
            "correct": false,
            "feedback": "❌ فيتامين د غير النشط يحتاج هرمون الـ PTH لتحويله في الكلى، وهنا الـ PTH ناقص بعد الجراحة فلابد من الكالسيوم الوريدي والـ Calcitriol النشط!"
          }
        ]
      }
    ],
    "stationNumber": 97,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-internal-hypocalcemia_chk_1",
            "textEn": "1. Slow IV Calcium Gluconate + Active Vitamin D",
            "textAr": "إعطاء 1-2 أمبول Calcium Gluconate 10% مخففاً بالتنقيط الوريدي البطيء على 15 دقيقة تحت المونيتور، مع فحص المغنيسيوم وبدء الكالسيوم والـ Calcitriol الفموي",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-surg-necfasc",
    "specialty": "surg",
    "complaintTag": "fever",
    "keywords": "التهاب اللفافة الناخر بكتيريا اكلة اللحوم الم يفوق شكل الجلد فقاعات نزفية كلينداميسين جراحة فورية necrotizing fasciitis",
    "difficultyAr": "طوارئ الجراحة القصوى",
    "titleAr": "التهاب اللفافة الناخر مقابل الخلوي (Necrotizing Fasciitis)",
    "titleEn": "Flesh-Eating Infection - Pain Out of Proportion & Urgent Surgery",
    "patientProfile": {
      "name": "عم شاكر",
      "age": "55 سنة (مريض سكري)",
      "chiefComplaint": "ألم جنوني لا يُحتمل بالفخذ والعجان مع احمرار باهت يتمدد بسرعة بالساعة، وظهور فقاعات داكنة وحمى وهبوط ضغط!"
    },
    "vitals": {
      "bp": "86/52",
      "hr": "128 bpm",
      "rr": "26 /min",
      "temp": "39.1°C",
      "spo2": "95%"
    },
    "emtiazologyRx": [
      "1️⃣ العلامة المبكرة رقم 1 التي تفرق Necrotizing Fasciitis القاتل عن الـ Cellulitis العادي: ألم رهيب يفوق بمراحل شكل الاحمرار السطحي البسيط (Pain out of proportion to skin findings) ثم يتحول لخدر وفقاعات نزفية زرقيـة وطقطقة غاز وصدمة سريعة!",
      "2️⃣ المضادات الحيوية وحدها نسبة الوفاة معها تقارب 100%! الحل المنقذ الوحيد هو الاستئصال والتنظيف الجراحي العاجل في غرفة العمليات فوراً (Emergent Radical Surgical Debridement)!",
      "3️⃣ بالتوازي مع دخول العمليات: إنعاش محاليل + ثلاثي المضادات الحيوية الوريدية: Meronem (أو Tazocin) + Vancomycin (أو Linezolid لـ MRSA) + Clindamycin 600–900 mg IV /8h (الكلينداميسين إجباري هنا لأنه يوقف تصنيع السموم البكتيرية الفاتكة Antitoxin effect!)."
    ],
    "redFlags": [
      "رسم دائرة بقلم حول احمرار يتمدد بسرعة في مريض يصرخ من ألم غير عادي مع هبوط ضغط والقول 'نمشيه على مضاد حيوي ونشوفه بكرة' = وفاة المريض قبل الصباح!"
    ],
    "clinicalPearls": "سر إضافة Clindamycin في التهاب اللفافة الناخر (وغرغرينا Fournier بالعجان): البكتيريا السبحية في الكثافة العالية لا تستجيب للبنسلين وحده (Eagle effect)، بينما الكلينداميسين يغلق مصنع البروتين البكتيري ويوقف إفراز السموم فوراً!",
    "steps": [
      {
        "stageTitleEn": "1. Emergent Surgical Debridement + Broad IV Antibiotics + Clindamycin",
        "patientSay": "المريض بيصرخ من فخده ومنطقة العجان رغم إن الاحمرار لسه شكله بسيط بس بدأ يظهر فقاقيع غامقة وضغطه نزل 86/52!",
        "systemAsk": "هذه علامات التهاب اللفافة الناخر / غرغرينا فورنييه (Necrotizing Fasciitis). ما هي خطة الإنقاذ الفورية؟",
        "clinicalNote": "Necrotizing Fasciitis is a SURGICAL EMERGENCY! Immediate resuscitation + IV Carbapenem/Pip-Tazo + Vancomycin + IV Clindamycin (blocks toxin production) & IMMEDIATE Operating Room debridement!",
        "rxTip": "💊 لا تنتظر الأشعة لتأخير العمليات! إنعاش سوائل + سحب مزارع + بدء Meronem + Vancomycin + Clindamycin IV فوراً + إدخاله غرفة العمليات للتنظيف الجراحي العاجل في هذه الساعة!",
        "options": [
          {
            "text": "استدعاء الجراحة لإدخاله غرفة العمليات فوراً للتنظيف الجراحي الواسع (Debridement) مع إنعاش السوائل والبدء الفوري بـ Meronem + Vancomycin + Clindamycin (لوقف السموم البكتيرية)",
            "correct": true,
            "feedback": "✅ تشخيص وإنقاذ جراحي فوري لأخطر عدوى أنسجة رخوة في الطب!"
          },
          {
            "text": "إعطاؤه حقنة سيفوتاكس ورسم حدود الاحمرار للمتابعة غداً بالقسم العادي",
            "correct": false,
            "feedback": "❌ العدوى تزحف بسرعة سنتيمترات في الساعة على اللفافة العميقة وتقتل المريض بدون جراحة فورية!"
          },
          {
            "text": "وضع كمادات دافئة ومرهم إكتيول لتسوية التورم",
            "correct": false,
            "feedback": "❌ خطأ قاتل في عدوى ناخرة عميقة مصحوبة بصدمة إنتانية."
          }
        ]
      }
    ],
    "stationNumber": 98,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-surg-necfasc_chk_1",
            "textEn": "1. Emergent Surgical Debridement + Broad IV Antibiotics + Clindamycin",
            "textAr": "استدعاء الجراحة لإدخاله غرفة العمليات فوراً للتنظيف الجراحي الواسع (Debridement) مع إنعاش السوائل والبدء الفوري بـ Meronem + Vancomycin + Clindamycin (لوقف السموم البكتيرية)",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-internal-sjs",
    "specialty": "internal",
    "complaintTag": "fever",
    "keywords": "ستيفنز جونسون حساسية دوائية تقشر الجلد تقرحات الفم والعين لاموتريجين الوبيورينول رعاية الحروق stevens johnson sjs",
    "difficultyAr": "طوارئ الجلدية والرعاية",
    "titleAr": "متلازمة ستيفنز جونسون الدوائية (Stevens-Johnson / TEN)",
    "titleEn": "SJS / Toxic Epidermal Necrolysis - Stop Drug & Burn ICU",
    "patientProfile": {
      "name": "آنسة نسمة",
      "age": "24 سنة",
      "chiefComplaint": "حمى وتقرحات مؤلمة جداً بالفم والشفاه واحمرار بالعينين وفقاعات وتسلخ بالجلد عند لمسه (Positive Nikolsky sign) بعد أسبوعين من بدء دواء صرع (Lamotrigine / Tegretol)"
    },
    "vitals": {
      "bp": "104/66",
      "hr": "112 bpm",
      "rr": "20 /min",
      "temp": "38.8°C",
      "spo2": "98%"
    },
    "emtiazologyRx": [
      "1️⃣ العلامة الفارقة عن الحساسية العادية (الارتكاريا): الارتكاريا تسبب حكة بدون قرح فموية ولا تقشر جلد؛ أما SJS/TEN فيبدأ بحمى + ألم بالجلد + تآكل مؤلم بالأغشية المخاطية (الفم والشفاه والعين والمنطقة التناسلية) + انفصال البشرة عند فرك الجلد كالحرق (Nikolsky Sign)!",
      "2️⃣ الخطوة رقم 1 والأهم للنجاة: الإيقاف الفوري والنهائي للدواء المسبب (أشهر الأدوية: Allopurinol زيلوريك، أدوية الصرع Tegretol/Lamotrigine/Epanutin، مركبات السلفا Sutrim، وبعض المسكنات والمضادات)!",
      "3️⃣ حجز فوري بوحدة الحروق أو الرعاية المركزة (تعامل معاملة الحروق الكبرى: محاليل باركلاند/تعويض سوائل، عزل وتدفئة، تغذية، وعرض رمد فوري يومي بقطرات ومراهم لمنع التصاق الجفون والعمى الدائم!)."
    ],
    "redFlags": [
      "تشخيص قرح الفم والعين والطفح المؤلم بعد دواء زيلوريك أو تجريتول على أنه 'جدري مائي أو حساسية بسيطة' وترك المريض يستمر على الدواء القاتل!"
    ],
    "clinicalPearls": "إصابة غشاءين مخاطيين أو أكثر (فم متقرح + عين ملتهبة + جلد مؤلم يتسلخ) بعد دواء جديد = SJS/TEN -> أوقف الدواء في التو واللحظة وحوّل لوحدة رعاية الحروق واستدعِ الرمد!",
    "steps": [
      {
        "stageTitleEn": "1. Immediate Culprit Drug Cessation, Burn/ICU Care & Ophthalmology",
        "patientSay": "بدأت دواء صرع جديد من أسبوعين، ومن إمبارح سخنت وبؤي وشفايفي كلهم قرح بدم وعيني حمرة وجلدي بيوجعني وبيقشّر لما ألمسه!",
        "systemAsk": "علامة نيكولسكي إيجابية مع إصابة شديدة بالأغشية المخاطية. ما هي خطة الطوارئ؟",
        "clinicalNote": "Stevens-Johnson Syndrome (SJS/TEN) -> IMMEDIATELY discontinue culprit drug, admit to Burn Unit / ICU for fluid-electrolyte & sterile wound care, and urgent Ophthalmology consultation to prevent corneal blindness!",
        "rxTip": "💊 أوقف الدواء المسبب فوراً وإلى الأبد! حجز في رعاية الحروق/ICU لتعويض السوائل والأملاح وعناية الجلد المعقمة + استشارة رمد عاجلة لحماية القرنية من الالتصاق والعمى!",
        "options": [
          {
            "text": "الإيقاف الفوري للدواء المسبب، حجز المريضة في وحدة رعاية الحروق/العناية المركزة لتعويض السوائل والعناية بالجلد المتسلخ، وطلب عرض رمد عاجل لحماية العينين",
            "correct": true,
            "feedback": "✅ تشخيص مبكر حاسم ينقذ حياتها وبصرها!"
          },
          {
            "text": "الاستمرار على دواء الصرع وإعطاؤها دهان كلاميل وشراب حساسية بالمنزل",
            "correct": false,
            "feedback": "❌ الاستمرار على الدواء يحول الـ SJS إلى تقشر كامل لبشرة الجسم (TEN) بنسبة وفيات تتجاوز 30-40%!"
          },
          {
            "text": "إعطاؤها مضاد حيوي سلفا (Sutrim) كوقاية",
            "correct": false,
            "feedback": "❌ مركبات السلفا من أشهر مسببات ومفاقمات الـ SJS/TEN!"
          }
        ]
      }
    ],
    "stationNumber": 99,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-internal-sjs_chk_1",
            "textEn": "1. Immediate Culprit Drug Cessation, Burn/ICU Care & Ophthalmology",
            "textAr": "الإيقاف الفوري للدواء المسبب، حجز المريضة في وحدة رعاية الحروق/العناية المركزة لتعويض السوائل والعناية بالجلد المتسلخ، وطلب عرض رمد عاجل لحماية العينين",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  },
  {
    "id": "case-cardio-arrest",
    "specialty": "cardio",
    "complaintTag": "chest",
    "keywords": "توقف القلب المفاجئ انعاش قلبي رئوي صدمة كهربائية رجفان بطيني ادرينالين كوردارون cardiac arrest cpr acls vf",
    "difficultyAr": "طوارئ الإنعاش القلبي ACLS",
    "titleAr": "توقف القلب المفاجئ وخوارزمية الـ ACLS (Cardiac Arrest)",
    "titleEn": "Adult Cardiac Arrest - VF/pVT vs Asystole/PEA Mastery",
    "patientProfile": {
      "name": "مريض 58 سنة بالطوارئ",
      "age": "58 سنة",
      "chiefComplaint": "سقط فاقد الوعي فجأة بدون نبض بالسباتي ولا تنفس طبيعي!"
    },
    "vitals": {
      "bp": "0/0 (Pulseless)",
      "hr": "VF on Monitor",
      "rr": "0 (Agonal)",
      "temp": "36.8°C",
      "spo2": "---"
    },
    "emtiazologyRx": [
      "1️⃣ أهم شيئين يرفعان النجاة فعلياً في الـ CPR: ضغطات صدرية عالية الجودة بدون انقطاع (بعمق 5–6 سم، وبمعدل 100–120 ضغطة/دقيقة مع السماح بارتداد الصدر الكامل وتبديل المنعش كل دقيقتين) + الصدمة الكهربائية الفورية للإيقاعات القابلة للصدم!",
      "2️⃣ فرّق مساري شاشة المونيتور فوراً:",
      "• مسار يأخذ صدمة كهربائية (Shockable = VF & Pulseless VT): صدمة فورية (200 J Biphasic غير متزامنة Defibrillation) -> أكمل CPR دقيقتين فوراً دون فحص النبض! -> لو مستمر بعد الصدمة الثانية: أعطِ Adrenaline 1 mg IV كل 3–5 دقائق -> لو مستمر بعد الصدمة الثالثة: أعطِ Cordarone (Amiodarone 300 mg IV bolus، والجرعة الثانية 150 mg)!",
      "• مسار ممنوع فيه الصدمة الكهربائية (Non-Shockable = Asystole الخط المستقيم & PEA نشاط كهربائي بدون نبض): إياك تصدم! CPR متواصل + Adrenaline 1 mg IV في أسرع وقت ممكن كل 3–5 دقائق + ابحث وعالج الأسباب العشرة القابلة للعكس (5Hs & 5Ts)!"
    ],
    "redFlags": [
      "إعطاء صدمة كهربائية لخط مستقيم (Asystole) كما في المسلسلات خطأ فادح يوقف الـ CPR ويحرق عضلة القلب؛ الـ Asystole علاجه CPR + Adrenaline 1mg IV مبكراً + علاج الـ 5Hs/5Ts!",
      "التوقف الطويل عن الضغطات الصدرية لفحص النبض بعد الصدمة مباشرة؛ بعد الصدمة ارجع على صدر المريض فوراً لمدة دقيقتين!"
    ],
    "clinicalPearls": "الأسباب الـ 10 القابلة للعكس أثناء الـ CPR (5Hs & 5Ts): Hypovolemia, Hypoxia, H+ acidosis, Hypo/Hyperkalemia, Hypothermia | Tension pneumothorax, Tamponade, Toxins, Thrombosis pulmonary (PE), Thrombosis coronary (MI)!",
    "steps": [
      {
        "stageTitleEn": "1. Shockable VF Algorithm (Immediate Defibrillation + CPR + Drugs)",
        "patientSay": "مريض ألم الصدر وقع فجأة ومفيش نبض في الرقبة (Carotid pulse غائب خلال 10 ثوانٍ)، والمونيتور أظهر رجفاناً بطينياً (Ventricular Fibrillation - VF)!",
        "systemAsk": "جهاز الصدمات بجانبك مشحون وجاهز. ما هو التسلسل الدقيق وفق بروتوكول ACLS؟",
        "clinicalNote": "VF / Pulseless VT -> Immediate unsynchronized Defibrillation (200J Biphasic) -> Immediately resume high-quality CPR for 2 mins -> Epinephrine 1mg IV q3-5m after 2nd shock -> Amiodarone 300mg IV bolus after 3rd shock!",
        "rxTip": "💊 في الـ VF: ادي الصدمة الأولى فوراً (200J Biphasic) وانزل على صدره CPR دقيقتين فوراً من غير ما تضيع ثانية تدور على النبض! بعد الصدمة الثانية ادي Adrenaline 1mg IV كل 3-5 دقايق، وبعد الصدمة الثالثة ادي Cordarone 300mg IV دفعة واحدة!",
        "options": [
          {
            "text": "إعطاء صدمة كهربائية غير متزامنة فوراً (Defibrillation 200J) والعودة المباشرة لضغطات الصدر عالية الجودة لمدة دقيقتين، ثم إعطاء Adrenaline 1mg IV كل 3-5 دقائق بعد الصدمة الثانية و Amiodarone 300mg IV بعد الصدمة الثالثة",
            "correct": true,
            "feedback": "✅ إتقان كامل لخوارزمية الإنعاش القلبي المتقدم ACLS!"
          },
          {
            "text": "إعطاء أمبول كوردارون وأتروبين أولاً وتأجيل الصدمة الكهربائية 6 دقائق",
            "correct": false,
            "feedback": "❌ في الـ VF المشهد، كل دقيقة تأخير للصدمة تقلل النجاة 10%، والأتروبين ملغى تماماً من بروتوكول توقف القلب!"
          },
          {
            "text": "إعطاء صدمات كهربائية متكررة لو تحول المونيتور لخط مستقيم (Asystole)",
            "correct": false,
            "feedback": "❌ الـ Asystole و الـ PEA إيقاعات غير قابلة للصدم (Non-shockable)؛ تعالج بـ CPR + Adrenaline 1mg IV والبحث عن 5Hs & 5Ts."
          }
        ]
      }
    ],
    "stationNumber": 100,
    "stationDurationMinutes": 8,
    "checklist": [
      {
        "categoryEn": "الخطوات الإكلينيكية والدوائية الحرجة (OSCE & ER Core Steps)",
        "items": [
          {
            "id": "case-cardio-arrest_chk_1",
            "textEn": "1. Shockable VF Algorithm (Immediate Defibrillation + CPR + Drugs)",
            "textAr": "إعطاء صدمة كهربائية غير متزامنة فوراً (Defibrillation 200J) والعودة المباشرة لضغطات الصدر عالية الجودة لمدة دقيقتين، ثم إعطاء Adrenaline 1mg IV كل 3-5 دقائق بعد الصدمة الثانية و Amiodarone 300mg IV بعد الصدمة الثالثة",
            "weight": 2,
            "critical": true
          }
        ]
      }
    ]
  }
];
