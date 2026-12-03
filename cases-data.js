/**
 * OSCE Clinical Steps - Comprehensive Bilingual Medical Cases Database
 * Enhanced with "Emtiazology-Style" Practical ER Drug Prescriptions (Trade + Generic + Exact Dosing)
 * Includes 8 High-Yield Internship Stations (including Pulmonary Embolism & DKA)
 */

window.OSCE_SPECIALTIES = [
  { id: 'all', nameAr: 'الكل', nameEn: 'All', icon: '🩺' },
  { id: 'cardio', nameAr: 'القلب', nameEn: 'Cardiology', icon: '❤️' },
  { id: 'resp', nameAr: 'الصدرية', nameEn: 'Pulmonology', icon: '🫁' },
  { id: 'internal', nameAr: 'الباطنة والطوارئ', nameEn: 'ER & Internal', icon: '💉' },
  { id: 'surg', nameAr: 'الجراحة', nameEn: 'Surgery', icon: '🔪' },
  { id: 'neuro', nameAr: 'الأعصاب', nameEn: 'Neurology', icon: '🧠' },
  { id: 'peds', nameAr: 'الأطفال', nameEn: 'Pediatrics', icon: '👶' },
  { id: 'obgyn', nameAr: 'النساء والتوليد', nameEn: 'OB/GYN', icon: '🤰' }
];

window.DEFAULT_OSCE_CASES = [
  {
    id: 'case-resp-pe',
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
  }
];
