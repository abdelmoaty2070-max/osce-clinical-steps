/**
 * OSCE Clinical Steps - Application Engine
 * Combines:
 * 1. Interactive Clinical Simulator (upgraded from user's legacy WordPress SPA code)
 * 2. Interactive OSCE Examiner Checklist with weighted grading & Critical Item tracking
 * 3. 8-Minute OSCE Station Timer with audio/visual alerts
 * 4. Legacy & Modern JSON Case Importer / Builder with LocalStorage persistence
 */

(function () {
  const STORAGE_KEYS = {
    SCORE: 'osce_clinical_total_score_v1',
    CUSTOM_CASES: 'osce_clinical_custom_cases_v1',
    CHECKLIST_PROGRESS: 'osce_clinical_checklist_state_v1'
  };

  // State
  let allCases = [];
  let activeSpecialty = 'all';
  let searchQuery = '';
  let activeCase = null;
  let activeMode = 'simulator'; // 'simulator' | 'checklist' | 'pearls'

  // Simulator State
  let simStepIdx = 0;

  // Checklist State: { [caseId]: { [itemId]: 'done' | 'partial' | 'missed' } }
  let checklistState = {};

  // Timer State
  let timerSecondsRemaining = 8 * 60;
  let timerDefaultSeconds = 8 * 60;
  let timerInterval = null;
  let timerRunning = false;

  // DOM Elements
  const elSpecialtyFilters = document.getElementById('specialty-filters');
  const elStationsList = document.getElementById('stations-list');
  const elStationsCountBadge = document.getElementById('stations-count-badge');
  const elSearchInput = document.getElementById('station-search-input');
  const elGlobalScore = document.getElementById('global-score-val');

  // Active Station Header Elements
  const elStationNum = document.getElementById('active-station-num');
  const elStationType = document.getElementById('active-station-type');
  const elStationDiff = document.getElementById('active-station-diff');
  const elTitleAr = document.getElementById('active-title-ar');
  const elTitleEn = document.getElementById('active-title-en');
  const elInstructionsAr = document.getElementById('active-instructions-ar');
  const elInstructionsEn = document.getElementById('active-instructions-en');
  const elPatientProfile = document.getElementById('active-patient-profile');
  const elVitalsGrid = document.getElementById('active-vitals-grid');

  // Simulator Elements
  const elChatDisplay = document.getElementById('cln-chat-display');
  const elActionsPanel = document.getElementById('cln-actions-panel');
  const elSimStepLabel = document.getElementById('sim-step-label');
  const elSimProgressFill = document.getElementById('sim-progress-fill');

  // Checklist Elements
  const elChecklistContainer = document.getElementById('checklist-container');
  const elChecklistPercentCircle = document.getElementById('checklist-percent-circle');
  const elChecklistPointsText = document.getElementById('checklist-points-text');
  const elChecklistPassStatus = document.getElementById('checklist-pass-status');

  // Pearls Elements
  const elRedFlagsList = document.getElementById('active-red-flags-list');
  const elClinicalPearls = document.getElementById('active-clinical-pearls');
  const elStepsRoadmap = document.getElementById('active-steps-roadmap');

  // Timer Elements
  const elTimerBox = document.getElementById('station-timer-box');
  const elTimerDisplay = document.getElementById('timer-display');
  const elBtnTimerToggle = document.getElementById('btn-timer-toggle');
  const elBtnTimerReset = document.getElementById('btn-timer-reset');

  // Modal Elements
  const elBuilderModal = document.getElementById('builder-modal');
  const elNewTitleAr = document.getElementById('new-case-title-ar');
  const elNewTitleEn = document.getElementById('new-case-title-en');
  const elNewSpecialty = document.getElementById('new-case-specialty');
  const elNewInstructions = document.getElementById('new-case-instructions');
  const elNewJson = document.getElementById('new-case-json');
  const elValidationMsg = document.getElementById('json-validation-msg');

  // Initialize Application
  function init() {
    loadPersistedData();
    renderSpecialtyChips();
    renderStationsSidebar();
    bindEvents();

    if (allCases.length > 0) {
      selectCase(allCases[0].id);
    }
  }

  function loadPersistedData() {
    // Score
    const savedScore = parseInt(localStorage.getItem(STORAGE_KEYS.SCORE) || '0', 10);
    elGlobalScore.textContent = isNaN(savedScore) ? 0 : savedScore;

    // Checklist state
    try {
      const savedChk = localStorage.getItem(STORAGE_KEYS.CHECKLIST_PROGRESS);
      if (savedChk) checklistState = JSON.parse(savedChk);
    } catch (e) {
      checklistState = {};
    }

    // Merge Default Cases + User Custom Cases
    let customCases = [];
    try {
      const savedCustom = localStorage.getItem(STORAGE_KEYS.CUSTOM_CASES);
      if (savedCustom) customCases = JSON.parse(savedCustom);
    } catch (e) {
      customCases = [];
    }

    allCases = [...(window.DEFAULT_OSCE_CASES || []), ...customCases];
  }

  function updateGlobalScore(delta) {
    const current = parseInt(elGlobalScore.textContent || '0', 10) || 0;
    const next = current + delta;
    elGlobalScore.textContent = next;
    localStorage.setItem(STORAGE_KEYS.SCORE, String(next));
  }

  // Render Specialty Filter Chips
  function renderSpecialtyChips() {
    elSpecialtyFilters.innerHTML = '';
    (window.OSCE_SPECIALTIES || []).forEach((sp) => {
      const btn = document.createElement('button');
      btn.className = `sp-chip ${sp.id === activeSpecialty ? 'active' : ''}`;
      btn.innerHTML = `<span>${sp.icon}</span><span>${sp.nameAr}</span>`;
      btn.addEventListener('click', () => {
        activeSpecialty = sp.id;
        renderSpecialtyChips();
        renderStationsSidebar();
      });
      elSpecialtyFilters.appendChild(btn);
    });
  }

  // Filter & Render Stations List
  function getFilteredCases() {
    return allCases.filter((c) => {
      const matchSp = activeSpecialty === 'all' || c.specialty === activeSpecialty;
      if (!matchSp) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        (c.titleAr && c.titleAr.toLowerCase().includes(q)) ||
        (c.titleEn && c.titleEn.toLowerCase().includes(q)) ||
        (c.candidateInstructionsAr && c.candidateInstructionsAr.toLowerCase().includes(q))
      );
    });
  }

  function renderStationsSidebar() {
    const filtered = getFilteredCases();
    elStationsCountBadge.textContent = filtered.length;
    elStationsList.innerHTML = '';

    if (filtered.length === 0) {
      elStationsList.innerHTML = `<div style="padding:20px; text-align:center; color:#64748b; font-size:0.88rem;">لا توجد حالات مطابقة للبحث.</div>`;
      return;
    }

    filtered.forEach((c, idx) => {
      const spObj = (window.OSCE_SPECIALTIES || []).find((s) => s.id === c.specialty);
      const card = document.createElement('div');
      card.className = `station-item-card ${activeCase && activeCase.id === c.id ? 'active' : ''}`;
      card.innerHTML = `
        <div class="station-item-top">
          <span>${spObj ? spObj.icon + ' ' + spObj.nameAr : '🩺 محطة'}</span>
          <span>⏱️ ${c.stationDurationMinutes || 8} د</span>
        </div>
        <div class="station-item-title-ar">${idx + 1}. ${escapeHtml(c.titleAr)}</div>
        <div class="station-item-title-en">${escapeHtml(c.titleEn || '')}</div>
      `;
      card.addEventListener('click', () => selectCase(c.id));
      elStationsList.appendChild(card);
    });
  }

  // Select and Load an OSCE Case
  function selectCase(caseId) {
    const found = allCases.find((c) => c.id === caseId);
    if (!found) return;
    activeCase = found;

    // Update Sidebar Active State
    renderStationsSidebar();

    // Update Header Meta
    elStationNum.textContent = `OSCE Station #${found.stationNumber || 1}`;
    elStationType.textContent = `${found.stationTypeAr || ''} | ${found.stationType || 'OSCE Station'}`;
    elStationDiff.textContent = `المستوى: ${found.difficultyAr || 'متوسط'} (${found.difficulty || 'Standard'})`;
    elTitleAr.textContent = found.titleAr;
    elTitleEn.textContent = found.titleEn || '';
    elInstructionsAr.textContent = found.candidateInstructionsAr || '';
    elInstructionsEn.textContent = found.candidateInstructionsEn || '';

    // Patient Profile Mini Card
    const p = found.patientProfile || {};
    elPatientProfile.innerHTML = `
      <span class="patient-pill">👤 المريض: ${escapeHtml(p.name || 'مريض افتراضي')}</span>
      <span class="patient-pill">🎂 العمر: ${escapeHtml(p.age || 'غير محدد')}</span>
      <span class="patient-pill">🩺 الشكوى: ${escapeHtml(p.chiefComplaint || '')}</span>
    `;

    // Vitals Monitor
    const v = found.vitals || { bp: '120/80 mmHg', hr: '80 bpm', rr: '16 /min', temp: '37.0 °C', spo2: '98% Room Air' };
    elVitalsGrid.innerHTML = `
      <div class="vital-item vital-hr">
        <div class="vital-label">HR (Pulse)</div>
        <div class="vital-val">♥ ${escapeHtml(v.hr)}</div>
      </div>
      <div class="vital-item vital-bp">
        <div class="vital-label">NIBP (Blood Pressure)</div>
        <div class="vital-val">${escapeHtml(v.bp)}</div>
      </div>
      <div class="vital-item vital-spo2">
        <div class="vital-label">SpO2</div>
        <div class="vital-val">${escapeHtml(v.spo2)}</div>
      </div>
      <div class="vital-item vital-temp">
        <div class="vital-label">RR / Temp</div>
        <div class="vital-val">${escapeHtml(v.rr)} | ${escapeHtml(v.temp)}</div>
      </div>
    `;

    // Reset Timer to Case Duration
    timerDefaultSeconds = (found.stationDurationMinutes || 8) * 60;
    resetTimer();

    // Render all 3 views
    startInteractiveSimulator();
    renderChecklistView();
    renderPearlsView();
  }

  /* ==========================================================================
     VIEW 1: INTERACTIVE CLINICAL SIMULATOR
     ========================================================================== */
  function startInteractiveSimulator() {
    if (!activeCase) return;
    simStepIdx = 0;
    elChatDisplay.innerHTML = '';
    elActionsPanel.innerHTML = '';
    renderCurrentSimulatorStep();
  }

  function appendChatBubble(htmlContent, type, imgUrl = null) {
    const div = document.createElement('div');
    div.className = `cln-msg-bubble bubble-${type}`;
    const imgHtml = imgUrl ? `<img src="${escapeHtml(imgUrl)}" class="cln-img-step" alt="Clinical Finding" />` : '';
    div.innerHTML = `${imgHtml}${htmlContent}`;
    elChatDisplay.appendChild(div);
    elChatDisplay.scrollTop = elChatDisplay.scrollHeight;
  }

  function renderCurrentSimulatorStep() {
    if (!activeCase || !Array.isArray(activeCase.steps)) return;
    const steps = activeCase.steps;
    const total = steps.length;
    elActionsPanel.innerHTML = '';

    if (simStepIdx >= total) {
      elSimStepLabel.textContent = `اكتملت جميع خطوات المحطة (${total} / ${total})`;
      elSimProgressFill.style.width = '100%';
      appendChatBubble(
        `🎊 <strong>أحسنت! أتممت محاكاة المحطة الإكلينيكية بنجاح.</strong><br/>يمكنك الآن الانتقال إلى تبويب <strong>"2. قائمة تقييم الأوسكي (OSCE Checklist)"</strong> لمراجعة بنود التقييم القياسية وحساب درجتك النهائية.`,
        'system'
      );
      return;
    }

    const current = steps[simStepIdx];
    const progressPct = Math.round(((simStepIdx + 1) / total) * 100);
    elSimStepLabel.textContent = `الخطوة ${simStepIdx + 1} من ${total} — ${current.stageTitleEn || ''}`;
    elSimProgressFill.style.width = `${progressPct}%`;

    if (current.stageTitleEn) {
      appendChatBubble(`📍 ${escapeHtml(current.stageTitleEn)}`, 'stage');
    }

    appendChatBubble(`👤 <strong>المريض / السيناريو:</strong> ${escapeHtml(current.patientSay)}`, 'patient', current.image || null);

    setTimeout(() => {
      const noteHtml = current.clinicalNote
        ? `<div class="bubble-clinical-note">💡 <strong>OSCE Key Focus:</strong> ${escapeHtml(current.clinicalNote)}</div>`
        : '';
      appendChatBubble(`🩺 <strong>سؤال المحطة:</strong> ${escapeHtml(current.systemAsk)}${noteHtml}`, 'system');

      const letters = ['أ', 'ب', 'ج', 'د', 'هـ'];
      (current.options || []).forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'cln-answer-btn';
        btn.innerHTML = `
          <span class="cln-btn-icon">${letters[idx] || '•'}</span>
          <span>${escapeHtml(opt.text)}</span>
        `;
        btn.addEventListener('click', () => {
          elActionsPanel.innerHTML = '';
          if (opt.correct) {
            appendChatBubble(`<strong>إجراء سريري صحيح (+10 نقاط):</strong><br/>${escapeHtml(opt.feedback)}`, 'correct');
            updateGlobalScore(10);
            simStepIdx++;
            setTimeout(renderCurrentSimulatorStep, 1100);
          } else {
            appendChatBubble(`<strong>ملاحظة تصحيحية من الممتحن:</strong><br/>${escapeHtml(opt.feedback)}`, 'wrong');
            setTimeout(renderCurrentSimulatorStep, 1800);
          }
        });
        elActionsPanel.appendChild(btn);
      });
    }, 350);
  }

  /* ==========================================================================
     VIEW 2: INTERACTIVE OSCE EXAMINER CHECKLIST
     ========================================================================== */
  function getEffectiveChecklist(caseObj) {
    if (Array.isArray(caseObj.checklist) && caseObj.checklist.length > 0) {
      return caseObj.checklist;
    }
    // Auto-generate checklist from legacy steps if not explicitly provided
    const autoItems = (caseObj.steps || []).map((st, idx) => {
      const correctOpt = (st.options || []).find((o) => o.correct);
      return {
        id: `auto_${idx}`,
        textEn: st.stageTitleEn || `Clinical Step ${idx + 1}: ${st.systemAsk}`,
        textAr: correctOpt ? correctOpt.text : st.systemAsk,
        weight: 2,
        critical: idx === 0
      };
    });
    return [
      {
        categoryEn: 'OSCE Clinical Steps Evaluation (تقييم الخطوات السريرية)',
        items: autoItems
      }
    ];
  }

  function renderChecklistView() {
    if (!activeCase) return;
    const categories = getEffectiveChecklist(activeCase);
    const caseState = checklistState[activeCase.id] || {};

    elChecklistContainer.innerHTML = '';

    categories.forEach((cat) => {
      const block = document.createElement('div');
      block.className = 'checklist-category-block';

      const header = document.createElement('div');
      header.className = 'checklist-cat-header';
      header.innerHTML = `<span>${escapeHtml(cat.categoryEn)}</span><span>${(cat.items || []).length} بنود</span>`;
      block.appendChild(header);

      (cat.items || []).forEach((item) => {
        const status = caseState[item.id] || null; // 'done' | 'partial' | 'missed' | null
        const row = document.createElement('div');
        row.className = `checklist-item-row ${status ? 'state-' + status : ''}`;

        const critHtml = item.critical ? `<span class="critical-tag">★ خطوة حرجة (Critical Safety)</span>` : '';
        const weightHtml = `<span class="weight-tag">${item.weight || 1} pts</span>`;

        row.innerHTML = `
          <div class="chk-text-col">
            <div class="chk-text-en">${escapeHtml(item.textEn)}</div>
            <div class="chk-text-ar">${critHtml}${weightHtml} ${escapeHtml(item.textAr || '')}</div>
          </div>
          <div class="chk-grade-btns">
            <button type="button" class="btn-grade ${status === 'done' ? 'active-done' : ''}" data-grade="done">✔ أتقن (Done)</button>
            <button type="button" class="btn-grade ${status === 'partial' ? 'active-partial' : ''}" data-grade="partial">◐ جزئي (Partial)</button>
            <button type="button" class="btn-grade ${status === 'missed' ? 'active-missed' : ''}" data-grade="missed">✕ لم يفعل (Not Done)</button>
          </div>
        `;

        row.querySelectorAll('.btn-grade').forEach((btn) => {
          btn.addEventListener('click', () => {
            const g = btn.getAttribute('data-grade');
            if (!checklistState[activeCase.id]) checklistState[activeCase.id] = {};
            checklistState[activeCase.id][item.id] = g;
            localStorage.setItem(STORAGE_KEYS.CHECKLIST_PROGRESS, JSON.stringify(checklistState));
            renderChecklistView();
          });
        });

        block.appendChild(row);
      });

      elChecklistContainer.appendChild(block);
    });

    updateChecklistSummaryScore(categories, caseState);
  }

  function updateChecklistSummaryScore(categories, caseState) {
    let earnedPoints = 0;
    let maxPoints = 0;
    let totalItems = 0;
    let gradedItems = 0;
    let missedCritical = 0;

    categories.forEach((cat) => {
      (cat.items || []).forEach((item) => {
        const w = item.weight || 1;
        maxPoints += w;
        totalItems++;
        const st = caseState[item.id];
        if (st === 'done') {
          earnedPoints += w;
          gradedItems++;
        } else if (st === 'partial') {
          earnedPoints += w * 0.5;
          gradedItems++;
        } else if (st === 'missed') {
          gradedItems++;
          if (item.critical) missedCritical++;
        }
      });
    });

    const pct = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;
    elChecklistPercentCircle.textContent = `${pct}%`;
    elChecklistPointsText.textContent = `${earnedPoints} / ${maxPoints} درجة (${gradedItems} من ${totalItems} خطوة تم تقييمها)`;

    elChecklistPassStatus.className = 'pass-badge';
    if (gradedItems === 0) {
      elChecklistPassStatus.classList.add('pending');
      elChecklistPassStatus.textContent = 'في انتظار التقييم';
    } else if (missedCritical > 0) {
      elChecklistPassStatus.classList.add('fail');
      elChecklistPassStatus.textContent = `⚠️ تحذير: تم إغفال (${missedCritical}) خطوة حرجة لسلامة المريض!`;
    } else if (pct >= 75) {
      elChecklistPassStatus.classList.add('pass');
      elChecklistPassStatus.textContent = '✅ ناجح بتفوق (Clear Pass - OSCE Competent)';
    } else if (pct >= 60) {
      elChecklistPassStatus.classList.add('borderline');
      elChecklistPassStatus.textContent = '🟡 ناجح حدي (Borderline Pass - يحتاج مراجعة)';
    } else {
      elChecklistPassStatus.classList.add('fail');
      elChecklistPassStatus.textContent = '❌ يحتاج إعادة تدريب (Below Pass Standard)';
    }
  }

  /* ==========================================================================
     VIEW 3: RED FLAGS & CLINICAL PEARLS
     ========================================================================== */
  function renderPearlsView() {
    if (!activeCase) return;
    elRedFlagsList.innerHTML = '';
    const flags = activeCase.redFlags || ['تأكد من استقرار العلامات الحيوية ومجرى الهواء (ABCDE) أولاً.'];
    flags.forEach((f) => {
      const li = document.createElement('li');
      li.textContent = f;
      elRedFlagsList.appendChild(li);
    });

    elClinicalPearls.textContent =
      activeCase.clinicalPearls ||
      'اتبع الترتيب المنهجي في محطة الأوسكي: التعريف بالنفس واستئذان المريض (WIPER)، التاريخ المركز، الفحص الموجه، ثم الفحوصات والتدبير.';

    elStepsRoadmap.innerHTML = '';
    (activeCase.steps || []).forEach((st, i) => {
      const correctOpt = (st.options || []).find((o) => o.correct);
      const div = document.createElement('div');
      div.className = 'roadmap-item';
      div.innerHTML = `
        <div style="color:#0369a1; font-family:'Inter','Cairo',sans-serif;">${escapeHtml(st.stageTitleEn || 'Step ' + (i + 1))}</div>
        <div style="font-weight:600; color:#334155; margin-top:2px;">✔ ${escapeHtml(correctOpt ? correctOpt.text : st.systemAsk)}</div>
      `;
      elStepsRoadmap.appendChild(div);
    });
  }

  /* ==========================================================================
     OSCE STATION TIMER (8 MINUTES WITH ALERTS)
     ========================================================================== */
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateTimerUI() {
    elTimerDisplay.textContent = formatTime(timerSecondsRemaining);
    elTimerBox.classList.remove('timer-warning', 'timer-danger');
    if (timerSecondsRemaining <= 60 && timerSecondsRemaining > 0) {
      elTimerBox.classList.add('timer-danger');
    } else if (timerSecondsRemaining <= 120 && timerSecondsRemaining > 60) {
      elTimerBox.classList.add('timer-warning');
    }
  }

  function toggleTimer() {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
      elBtnTimerToggle.textContent = '▶ استئناف';
    } else {
      if (timerSecondsRemaining <= 0) {
        timerSecondsRemaining = timerDefaultSeconds;
      }
      timerRunning = true;
      elBtnTimerToggle.textContent = '⏸ إيقاف مؤقت';
      timerInterval = setInterval(() => {
        if (timerSecondsRemaining > 0) {
          timerSecondsRemaining--;
          updateTimerUI();
        } else {
          clearInterval(timerInterval);
          timerRunning = false;
          elBtnTimerToggle.textContent = '▶ ابدأ المحطة';
        }
      }, 1000);
    }
  }

  function resetTimer() {
    clearInterval(timerInterval);
    timerRunning = false;
    timerSecondsRemaining = timerDefaultSeconds;
    elBtnTimerToggle.textContent = '▶ ابدأ المحطة';
    updateTimerUI();
  }

  /* ==========================================================================
     CASE BUILDER & LEGACY WORDPRESS JSON IMPORTER
     ========================================================================== */
  const SAMPLE_LEGACY_JSON = {
    steps: [
      {
        stageTitleEn: 'Step 1: RUQ Pain Assessment (تقييم ألم المرارة الحاد)',
        patientSay: 'يا دكتور عندي وجع شديد في جنبي اليمين من فوق بعد ما أكلت أكلة دسمة، ومسمّع في كتفي اليمين!',
        systemAsk: 'ما هي العلامة السريرية الخاصة بالتهاب المرارة الحاد (Acute Cholecystitis) التي تفحصها وما الفحص التصويري الأول؟',
        options: [
          {
            text: 'فحص علامة مورفي (Murphy’s Sign) أثناء الشهيق وطلب أشعة سونار على البطن (Abdominal Ultrasound) كخط أول',
            correct: true,
            feedback: '✅ أحسنت! إيجابية Murphy sign مع السونار هما حجر الأساس لتشخيص التهاب المرارة الحاد.'
          },
          {
            text: 'الاكتفاء بإعطاء مضاد حموضة وصرف المريضة بدون أشعة',
            correct: false,
            feedback: '❌ غير صحيح: الألم الممتد للكتف الأيمن مع حرارة بعد وجبة دسمة يستلزم استبعاد التهاب المرارة الحاد.'
          }
        ]
      }
    ]
  };

  function validateJsonInput() {
    const raw = elNewJson.value.trim();
    try {
      const parsed = JSON.parse(raw);
      const steps = Array.isArray(parsed) ? parsed : parsed.steps;
      if (!Array.isArray(steps) || steps.length === 0) {
        throw new Error('يجب أن يحتوي الكود على مصفوفة steps وبداخلها خطوة واحدة على الأقل.');
      }
      for (let i = 0; i < steps.length; i++) {
        if (!steps[i].patientSay || !steps[i].systemAsk || !Array.isArray(steps[i].options)) {
          throw new Error(`الخطوة رقم ${i + 1} تفتقد أحد الحقول الأساسية (patientSay, systemAsk, options).`);
        }
      }
      elValidationMsg.textContent = `✅ الكود سليم 100% (${steps.length} خطوات تدريبية جاهزة للحفظ)`;
      elValidationMsg.style.color = '#10b981';
      return parsed;
    } catch (err) {
      elValidationMsg.textContent = `❌ خطأ في بنية JSON: ${err.message}`;
      elValidationMsg.style.color = '#ef4444';
      return null;
    }
  }

  function saveCustomCase() {
    const parsed = validateJsonInput();
    if (!parsed) return;

    const titleAr = elNewTitleAr.value.trim() || 'حالة تدريبية مخصصة (Custom OSCE Case)';
    const titleEn = elNewTitleEn.value.trim() || 'Custom Clinical OSCE Station';
    const specialty = elNewSpecialty.value || 'surg';
    const instructions =
      elNewInstructions.value.trim() ||
      'قم بأخذ التاريخ المرضي المركز، وتحديد الفحوصات المطلوبة، واختيار القرار السريري الصحيح في كل خطوة.';

    const newCaseObj = {
      id: 'custom-' + Date.now(),
      specialty,
      stationNumber: allCases.length + 1,
      stationDurationMinutes: 8,
      difficulty: 'Custom',
      difficultyAr: 'مخصص',
      titleAr,
      titleEn,
      stationType: 'Custom OSCE Station',
      stationTypeAr: 'محطة أوسكي مخصصة',
      candidateInstructionsAr: instructions,
      candidateInstructionsEn: titleEn,
      patientProfile: parsed.patientProfile || {
        name: 'مريض المحطة التدريبية',
        age: '42 سنة',
        chiefComplaint: titleAr
      },
      vitals: parsed.vitals || {
        bp: '130/85 mmHg',
        hr: '96 bpm',
        rr: '18 /min',
        temp: '37.8 °C',
        spo2: '98% Room Air'
      },
      steps: Array.isArray(parsed) ? parsed : parsed.steps,
      checklist: parsed.checklist || null,
      redFlags: parsed.redFlags || ['تأكد من تطبيق خطوات التقييم السريري القياسية ومراقبة العلامات الحيوية.'],
      clinicalPearls: parsed.clinicalPearls || 'تمت إضافة هذه الحالة عبر أداة استيراد الحالات المتوافقة مع JSON.'
    };

    // Save to localStorage
    let customCases = [];
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CUSTOM_CASES);
      if (saved) customCases = JSON.parse(saved);
    } catch (e) {
      customCases = [];
    }
    customCases.push(newCaseObj);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_CASES, JSON.stringify(customCases));

    allCases.push(newCaseObj);
    activeSpecialty = 'all';
    renderSpecialtyChips();
    selectCase(newCaseObj.id);
    closeBuilderModal();
  }

  function openBuilderModal() {
    if (!elNewJson.value.trim()) {
      elNewJson.value = JSON.stringify(SAMPLE_LEGACY_JSON, null, 2);
    }
    elValidationMsg.textContent = '';
    elBuilderModal.classList.add('open');
  }

  function closeBuilderModal() {
    elBuilderModal.classList.remove('open');
  }

  /* ==========================================================================
     EVENT LISTENERS
     ========================================================================== */
  function bindEvents() {
    // Search
    elSearchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      renderStationsSidebar();
    });

    // Mode Tabs
    document.querySelectorAll('.mode-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeMode = tab.getAttribute('data-mode');
        document.querySelectorAll('.mode-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');

        document.querySelectorAll('.mode-view').forEach((v) => v.classList.remove('active'));
        const targetView = document.getElementById(`view-${activeMode}`);
        if (targetView) targetView.classList.add('active');
      });
    });

    // Restart Simulator
    document.getElementById('btn-restart-sim').addEventListener('click', () => {
      startInteractiveSimulator();
    });

    // Checklist Bulk Actions
    document.getElementById('btn-mark-all-done').addEventListener('click', () => {
      if (!activeCase) return;
      const cats = getEffectiveChecklist(activeCase);
      if (!checklistState[activeCase.id]) checklistState[activeCase.id] = {};
      cats.forEach((c) => (c.items || []).forEach((it) => (checklistState[activeCase.id][it.id] = 'done')));
      localStorage.setItem(STORAGE_KEYS.CHECKLIST_PROGRESS, JSON.stringify(checklistState));
      renderChecklistView();
    });

    document.getElementById('btn-reset-checklist').addEventListener('click', () => {
      if (!activeCase) return;
      delete checklistState[activeCase.id];
      localStorage.setItem(STORAGE_KEYS.CHECKLIST_PROGRESS, JSON.stringify(checklistState));
      renderChecklistView();
    });

    // Timer controls
    elBtnTimerToggle.addEventListener('click', toggleTimer);
    elBtnTimerReset.addEventListener('click', resetTimer);

    // Modal Builder controls
    document.getElementById('btn-open-builder').addEventListener('click', openBuilderModal);
    document.getElementById('btn-close-builder').addEventListener('click', closeBuilderModal);
    document.getElementById('btn-cancel-builder').addEventListener('click', closeBuilderModal);

    document.getElementById('btn-load-sample-json').addEventListener('click', () => {
      elNewTitleAr.value = 'التهاب المرارة الحاد (Acute Cholecystitis)';
      elNewTitleEn.value = 'Acute Cholecystitis - RUQ Pain Station';
      elNewSpecialty.value = 'surg';
      elNewJson.value = JSON.stringify(SAMPLE_LEGACY_JSON, null, 2);
      validateJsonInput();
    });

    document.getElementById('btn-validate-json').addEventListener('click', validateJsonInput);
    document.getElementById('btn-save-custom-case').addEventListener('click', saveCustomCase);

    document.getElementById('btn-export-current-json').addEventListener('click', () => {
      if (!activeCase) return;
      const exportPayload = {
        steps: activeCase.steps,
        checklist: activeCase.checklist
      };
      elNewJson.value = JSON.stringify(exportPayload, null, 2);
      elValidationMsg.textContent = '📋 تم نسخ بيانات الحالة الحالية في المحرر؛ يمكنك تعديلها أو نسخها.';
      elValidationMsg.style.color = '#0369a1';
    });
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Start on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
