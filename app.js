/**
 * OSCE Clinical Steps - Clean Mobile-First Application Engine
 * Tailored for Medical Interns (أطباء الامتياز) & Investors Demo
 */

(function () {
  const STORAGE_KEYS = {
    SCORE: 'osce_intern_score_v2',
    CHECKLIST_PROGRESS: 'osce_intern_checklist_v2'
  };

  let allCases = window.DEFAULT_OSCE_CASES || [];
  let activeSpecialty = 'all';
  let activeCase = null;
  let simStepIdx = 0;
  let checklistState = {};
  let briefExpanded = false;

  // Timer State
  let timerSecondsRemaining = 8 * 60;
  let timerDefaultSeconds = 8 * 60;
  let timerInterval = null;
  let timerRunning = false;

  // DOM Elements
  const elSpecialtyFilters = document.getElementById('specialty-filters');
  const elStationsList = document.getElementById('stations-list');
  const elCasesDrawer = document.getElementById('cases-drawer');
  const elPickerStationTag = document.getElementById('picker-station-tag');
  const elPickerCaseTitle = document.getElementById('picker-case-title');
  const elGlobalScore = document.getElementById('global-score-val');

  // Patient Brief & Vitals
  const elTitleAr = document.getElementById('active-title-ar');
  const elPatientProfile = document.getElementById('active-patient-profile');
  const elVitalsGrid = document.getElementById('active-vitals-grid');
  const elInstructionsAr = document.getElementById('active-instructions-ar');
  const elDoorNoteBox = document.getElementById('door-note-box');
  const elBriefToggleText = document.getElementById('brief-toggle-text');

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

  function init() {
    loadPersistedData();
    renderSpecialtyPills();
    bindEvents();

    if (allCases.length > 0) {
      selectCase(allCases[0].id);
    }
  }

  function loadPersistedData() {
    const savedScore = parseInt(localStorage.getItem(STORAGE_KEYS.SCORE) || '0', 10);
    elGlobalScore.textContent = isNaN(savedScore) ? 0 : savedScore;

    try {
      const savedChk = localStorage.getItem(STORAGE_KEYS.CHECKLIST_PROGRESS);
      if (savedChk) checklistState = JSON.parse(savedChk);
    } catch (e) {
      checklistState = {};
    }
  }

  function updateGlobalScore(delta) {
    const current = parseInt(elGlobalScore.textContent || '0', 10) || 0;
    const next = current + delta;
    elGlobalScore.textContent = next;
    localStorage.setItem(STORAGE_KEYS.SCORE, String(next));
  }

  // Render Horizontal Specialty Pills
  function renderSpecialtyPills() {
    elSpecialtyFilters.innerHTML = '';
    (window.OSCE_SPECIALTIES || []).forEach((sp) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sp-pill ${sp.id === activeSpecialty ? 'active' : ''}`;
      btn.innerHTML = `<span>${sp.icon}</span><span>${sp.nameAr}</span>`;
      btn.addEventListener('click', () => {
        activeSpecialty = sp.id;
        renderSpecialtyPills();
        const matching = getFilteredCases();
        if (matching.length > 0) {
          // Immediately load the first case of that specialty for instant UX
          selectCase(matching[0].id);
        }
      });
      elSpecialtyFilters.appendChild(btn);
    });
  }

  function getFilteredCases() {
    if (activeSpecialty === 'all') return allCases;
    return allCases.filter((c) => c.specialty === activeSpecialty);
  }

  function renderCasesDrawerList() {
    const list = getFilteredCases();
    elStationsList.innerHTML = '';

    list.forEach((c) => {
      const spObj = (window.OSCE_SPECIALTIES || []).find((s) => s.id === c.specialty);
      const item = document.createElement('div');
      item.className = `drawer-case-item ${activeCase && activeCase.id === c.id ? 'active' : ''}`;
      item.innerHTML = `
        <div>
          <div class="drawer-case-title-ar">${spObj ? spObj.icon : '🩺'} ${escapeHtml(c.titleAr)}</div>
          <div class="drawer-case-title-en">${escapeHtml(c.titleEn || '')}</div>
        </div>
        <span class="drawer-case-badge">محطة ${c.stationNumber}</span>
      `;
      item.addEventListener('click', () => {
        selectCase(c.id);
        elCasesDrawer.classList.remove('open');
      });
      elStationsList.appendChild(item);
    });
  }

  function selectCase(caseId) {
    const found = allCases.find((c) => c.id === caseId);
    if (!found) return;
    activeCase = found;

    // Update Top Picker Button
    elPickerStationTag.textContent = `محطة ${found.stationNumber || 1}`;
    elPickerCaseTitle.textContent = found.titleAr;

    // Update Patient Brief Card
    elTitleAr.textContent = found.titleAr;
    const p = found.patientProfile || {};
    elPatientProfile.textContent = `${p.name || 'مريض'} • ${p.age || ''} • ${p.chiefComplaint || ''}`;
    elInstructionsAr.textContent = `📋 سيناريو المحطة: ${found.candidateInstructionsAr || ''}`;

    // Update Compact Vitals Strip
    const v = found.vitals || { bp: '120/80', hr: '80 bpm', rr: '16/m', temp: '37.0°C', spo2: '98%' };
    elVitalsGrid.innerHTML = `
      <div class="v-box">
        <span class="v-lbl">HR</span>
        <span class="v-val v-hr">♥ ${escapeHtml(v.hr)}</span>
      </div>
      <div class="v-box">
        <span class="v-lbl">BP</span>
        <span class="v-val v-bp">${escapeHtml(v.bp)}</span>
      </div>
      <div class="v-box">
        <span class="v-lbl">SpO2</span>
        <span class="v-val v-spo2">${escapeHtml(v.spo2)}</span>
      </div>
      <div class="v-box">
        <span class="v-lbl">Temp / RR</span>
        <span class="v-val v-temp">${escapeHtml(v.temp)}</span>
      </div>
    `;

    // Reset Timer
    timerDefaultSeconds = (found.stationDurationMinutes || 8) * 60;
    resetTimer();

    // Render Views
    renderCasesDrawerList();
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

  function appendChatBubble(htmlContent, type) {
    const div = document.createElement('div');
    div.className = `cln-msg-bubble bubble-${type}`;
    div.innerHTML = htmlContent;
    elChatDisplay.appendChild(div);
    elChatDisplay.scrollTop = elChatDisplay.scrollHeight;
  }

  function renderCurrentSimulatorStep() {
    if (!activeCase || !Array.isArray(activeCase.steps)) return;
    const steps = activeCase.steps;
    const total = steps.length;
    elActionsPanel.innerHTML = '';

    if (simStepIdx >= total) {
      elSimStepLabel.textContent = `✅ اكتملت المحطة (${total} / ${total})`;
      elSimProgressFill.style.width = '100%';
      appendChatBubble(
        `🎊 <strong>أحسنت يا دكتور! أتممت خطوات المحطة بنجاح.</strong><br/>اضغط على تبويب <strong>"✅ تقييم الأوسكي"</strong> بالأعلى لمراجعة قائمة التقييم، أو اختر محطة أخرى.`,
        'system'
      );
      return;
    }

    const current = steps[simStepIdx];
    const progressPct = Math.round(((simStepIdx + 1) / total) * 100);
    elSimStepLabel.textContent = `الخطوة ${simStepIdx + 1} من ${total}`;
    elSimProgressFill.style.width = `${progressPct}%`;

    if (current.stageTitleEn) {
      appendChatBubble(escapeHtml(current.stageTitleEn), 'stage');
    }

    appendChatBubble(`👤 <strong>المريض:</strong> ${escapeHtml(current.patientSay)}`, 'patient');

    setTimeout(() => {
      const noteHtml = current.clinicalNote
        ? `<div class="bubble-clinical-note">💡 ${escapeHtml(current.clinicalNote)}</div>`
        : '';
      appendChatBubble(`🩺 <strong>القرار المطلوب:</strong> ${escapeHtml(current.systemAsk)}${noteHtml}`, 'system');

      const letters = ['أ', 'ب', 'ج', 'د'];
      (current.options || []).forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cln-answer-btn';
        btn.innerHTML = `
          <span class="cln-btn-icon">${letters[idx] || '•'}</span>
          <span>${escapeHtml(opt.text)}</span>
        `;
        btn.addEventListener('click', () => {
          elActionsPanel.innerHTML = '';
          if (opt.correct) {
            appendChatBubble(`${escapeHtml(opt.feedback)}`, 'correct');
            updateGlobalScore(10);
            simStepIdx++;
            setTimeout(renderCurrentSimulatorStep, 900);
          } else {
            appendChatBubble(`${escapeHtml(opt.feedback)}`, 'wrong');
            setTimeout(renderCurrentSimulatorStep, 1500);
          }
        });
        elActionsPanel.appendChild(btn);
      });
    }, 250);
  }

  /* ==========================================================================
     VIEW 2: OSCE EXAMINER CHECKLIST
     ========================================================================== */
  function renderChecklistView() {
    if (!activeCase) return;
    const categories = activeCase.checklist || [];
    const caseState = checklistState[activeCase.id] || {};

    elChecklistContainer.innerHTML = '';

    categories.forEach((cat) => {
      const block = document.createElement('div');
      block.className = 'checklist-category-block';

      const header = document.createElement('div');
      header.className = 'checklist-cat-header';
      header.textContent = cat.categoryEn;
      block.appendChild(header);

      (cat.items || []).forEach((item) => {
        const status = caseState[item.id] || null;
        const row = document.createElement('div');
        row.className = `checklist-item-row ${status ? 'state-' + status : ''}`;

        const critHtml = item.critical ? `<span class="critical-tag">★ خطوة حرجة</span>` : '';

        row.innerHTML = `
          <div>
            <div class="chk-text-ar">${critHtml}${escapeHtml(item.textAr || '')}</div>
            <div class="chk-text-en">${escapeHtml(item.textEn)}</div>
          </div>
          <div class="chk-grade-btns">
            <button type="button" class="btn-grade ${status === 'done' ? 'active-done' : ''}" data-grade="done">✔ أتقن</button>
            <button type="button" class="btn-grade ${status === 'partial' ? 'active-partial' : ''}" data-grade="partial">◐ جزئي</button>
            <button type="button" class="btn-grade ${status === 'missed' ? 'active-missed' : ''}" data-grade="missed">✕ لم يفعل</button>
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
    let gradedItems = 0;
    let totalItems = 0;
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
    elChecklistPointsText.textContent = `${earnedPoints} من ${maxPoints} درجة (${gradedItems}/${totalItems} خطوات)`;

    if (gradedItems === 0) {
      elChecklistPassStatus.textContent = 'قيّم خطواتك في المحطة';
      elChecklistPassStatus.style.color = '#0f172a';
    } else if (missedCritical > 0) {
      elChecklistPassStatus.textContent = `⚠️ تنبيه: أغفلت (${missedCritical}) خطوة حرجة!`;
      elChecklistPassStatus.style.color = '#b91c1c';
    } else if (pct >= 75) {
      elChecklistPassStatus.textContent = '✅ ناجح بتفوق (Clear Pass)';
      elChecklistPassStatus.style.color = '#065f46';
    } else {
      elChecklistPassStatus.textContent = '🟡 يحتاج مراجعة بعض الخطوات';
      elChecklistPassStatus.style.color = '#92400e';
    }
  }

  /* ==========================================================================
     VIEW 3: RED FLAGS & GOLDEN PEARLS
     ========================================================================== */
  function renderPearlsView() {
    if (!activeCase) return;
    elClinicalPearls.textContent = activeCase.clinicalPearls || '';

    elRedFlagsList.innerHTML = '';
    (activeCase.redFlags || []).forEach((f) => {
      const li = document.createElement('li');
      li.textContent = f;
      elRedFlagsList.appendChild(li);
    });

    elStepsRoadmap.innerHTML = '';
    (activeCase.steps || []).forEach((st, i) => {
      const correctOpt = (st.options || []).find((o) => o.correct);
      const div = document.createElement('div');
      div.className = 'roadmap-item';
      div.innerHTML = `
        <div style="color:#0284c7; font-weight:800;">${escapeHtml(st.stageTitleEn || 'خطوة ' + (i + 1))}</div>
        <div style="font-weight:700; color:#334155; margin-top:3px;">✔ ${escapeHtml(correctOpt ? correctOpt.text : '')}</div>
      `;
      elStepsRoadmap.appendChild(div);
    });
  }

  /* ==========================================================================
     COMPACT TIMER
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
      elBtnTimerToggle.textContent = '▶';
    } else {
      if (timerSecondsRemaining <= 0) timerSecondsRemaining = timerDefaultSeconds;
      timerRunning = true;
      elBtnTimerToggle.textContent = '⏸';
      timerInterval = setInterval(() => {
        if (timerSecondsRemaining > 0) {
          timerSecondsRemaining--;
          updateTimerUI();
        } else {
          clearInterval(timerInterval);
          timerRunning = false;
          elBtnTimerToggle.textContent = '▶';
        }
      }, 1000);
    }
  }

  function resetTimer() {
    clearInterval(timerInterval);
    timerRunning = false;
    timerSecondsRemaining = timerDefaultSeconds;
    elBtnTimerToggle.textContent = '▶';
    updateTimerUI();
  }

  /* ==========================================================================
     EVENTS
     ========================================================================== */
  function bindEvents() {
    // Open / Close Station Drawer
    document.getElementById('btn-open-case-drawer').addEventListener('click', () => {
      renderCasesDrawerList();
      elCasesDrawer.classList.add('open');
    });
    document.getElementById('btn-close-case-drawer').addEventListener('click', () => {
      elCasesDrawer.classList.remove('open');
    });
    elCasesDrawer.addEventListener('click', (e) => {
      if (e.target === elCasesDrawer) elCasesDrawer.classList.remove('open');
    });

    // Toggle Patient Door Details
    document.getElementById('btn-toggle-brief').addEventListener('click', () => {
      briefExpanded = !briefExpanded;
      if (briefExpanded) {
        elDoorNoteBox.classList.remove('collapsed');
        elBriefToggleText.textContent = 'إخفاء ▴';
      } else {
        elDoorNoteBox.classList.add('collapsed');
        elBriefToggleText.textContent = 'السيناريو ▾';
      }
    });

    // Segmented Mode Tabs
    document.querySelectorAll('.seg-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const mode = tab.getAttribute('data-mode');
        document.querySelectorAll('.seg-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');

        document.querySelectorAll('.mode-view').forEach((v) => v.classList.remove('active'));
        const target = document.getElementById(`view-${mode}`);
        if (target) target.classList.add('active');
      });
    });

    // Simulator Restart
    document.getElementById('btn-restart-sim').addEventListener('click', startInteractiveSimulator);

    // Checklist Bulk Actions
    document.getElementById('btn-mark-all-done').addEventListener('click', () => {
      if (!activeCase) return;
      if (!checklistState[activeCase.id]) checklistState[activeCase.id] = {};
      (activeCase.checklist || []).forEach((c) =>
        (c.items || []).forEach((it) => (checklistState[activeCase.id][it.id] = 'done'))
      );
      localStorage.setItem(STORAGE_KEYS.CHECKLIST_PROGRESS, JSON.stringify(checklistState));
      renderChecklistView();
    });

    document.getElementById('btn-reset-checklist').addEventListener('click', () => {
      if (!activeCase) return;
      delete checklistState[activeCase.id];
      localStorage.setItem(STORAGE_KEYS.CHECKLIST_PROGRESS, JSON.stringify(checklistState));
      renderChecklistView();
    });

    // Timer
    elBtnTimerToggle.addEventListener('click', toggleTimer);
    elBtnTimerReset.addEventListener('click', resetTimer);
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
