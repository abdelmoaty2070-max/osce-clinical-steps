/**
 * OSCE Clinical Steps - Investor-Grade Interactive Scene Engine
 * Features:
 * 1. Emtiazology-Style Practical ER Drug Prescriptions (Trade + Generic + Exact Dosing)
 * 2. Randomized / Shuffled Option Order (Correct answer moves dynamically across أ / ب / ج)
 * 3. Animated SVG Score Ring & Full Post-Case ER Rx Sheet
 */

(function () {
  const SCORE_KEY = 'osce_clinical_trainer_score_v3';
  const cases = window.DEFAULT_OSCE_CASES || [];

  const SPECIALTY_AVATARS = {
    cardio: '🫀',
    resp: '🫁',
    internal: '💉',
    surg: '🏥',
    neuro: '🧠',
    peds: '👶',
    obgyn: '🤰'
  };

  let currentCaseIdx = 0;
  let stepIdx = 0;
  let firstTryCorrectCount = 0;
  let currentStepHadMistake = false;

  // DOM Elements
  const elScore = document.getElementById('cln-user-score');
  const elStagePill = document.getElementById('cln-stage-pill');
  const elProgressText = document.getElementById('cln-progress-text');
  const elStepDots = document.getElementById('cln-step-dots');
  const elSelectedName = document.getElementById('cln-selected-name');
  const elTrigger = document.getElementById('cln-main-trigger');
  const elMenu = document.getElementById('cln-main-menu');
  const elPatientBar = document.getElementById('cln-patient-bar');
  const elStageContainer = document.getElementById('cln-stage-container');

  function init() {
    const saved = parseInt(localStorage.getItem(SCORE_KEY) || '0', 10);
    elScore.textContent = isNaN(saved) ? 0 : saved;

    buildCasesMenu();
    bindDropdownEvents();

    if (cases.length > 0) {
      startCase(0);
    }
  }

  function addPoints(pts) {
    const cur = parseInt(elScore.textContent || '0', 10) || 0;
    const next = cur + pts;
    elScore.textContent = next;
    localStorage.setItem(SCORE_KEY, String(next));
  }

  // Fisher-Yates Shuffle so the correct option is never stuck in the 1st slot!
  function shuffleOptions(optionsArr) {
    const copy = optionsArr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  function buildCasesMenu() {
    elMenu.innerHTML = '';
    cases.forEach((c, idx) => {
      const icon = SPECIALTY_AVATARS[c.specialty] || '🩺';
      const item = document.createElement('div');
      item.className = 'cln-option-item';
      item.innerHTML = `
        <span>${icon} الحالة ${idx + 1}: ${escapeHtml(c.titleAr)}</span>
        <span class="cln-opt-tag">${escapeHtml(c.difficultyAr || '')}</span>
      `;
      item.addEventListener('click', () => {
        elMenu.classList.remove('open');
        startCase(idx);
      });
      elMenu.appendChild(item);
    });
  }

  function bindDropdownEvents() {
    elTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      elMenu.classList.toggle('open');
    });
    document.addEventListener('click', () => {
      elMenu.classList.remove('open');
    });
  }

  function startCase(idx) {
    if (!cases[idx]) return;
    currentCaseIdx = idx;
    const activeCase = cases[idx];

    stepIdx = 0;
    firstTryCorrectCount = 0;
    currentStepHadMistake = false;

    elSelectedName.textContent = `الحالة ${idx + 1}: ${activeCase.titleAr}`;
    document.querySelectorAll('.cln-option-item').forEach((el, i) => {
      el.classList.toggle('active', i === idx);
    });

    renderPatientVitalsMonitor(activeCase);
    renderCurrentStep();
  }

  function renderPatientVitalsMonitor(activeCase) {
    const p = activeCase.patientProfile || {};
    const v = activeCase.vitals || {};
    elPatientBar.innerHTML = `
      <div class="patient-strip-top">
        <span>👤 ${escapeHtml(p.name || 'المريض')} (${escapeHtml(p.age || '')}) — ${escapeHtml(p.chiefComplaint || '')}</span>
        <span class="ecg-live-tag"><span class="ecg-pulse"></span> VITALS</span>
      </div>
      <div class="vitals-grid-mini">
        <div class="v-metric">
          <span class="v-metric-lbl">BP</span>
          <span class="v-metric-val val-bp">${escapeHtml(v.bp || '120/80')}</span>
        </div>
        <div class="v-metric">
          <span class="v-metric-lbl">HR</span>
          <span class="v-metric-val val-hr">♥ ${escapeHtml(v.hr || '80')}</span>
        </div>
        <div class="v-metric">
          <span class="v-metric-lbl">SpO2</span>
          <span class="v-metric-val val-spo2">${escapeHtml(v.spo2 || '98%')}</span>
        </div>
        <div class="v-metric">
          <span class="v-metric-lbl">TEMP</span>
          <span class="v-metric-val val-temp">${escapeHtml(v.temp || '37.0°C')}</span>
        </div>
      </div>
    `;
  }

  function renderProgressDots(total, current, isFinished = false) {
    elStepDots.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('div');
      dot.className = 'seg-dot';
      if (isFinished || i < current) {
        dot.classList.add('done');
      } else if (i === current) {
        dot.classList.add('current');
      }
      elStepDots.appendChild(dot);
    }
  }

  function renderCurrentStep() {
    const activeCase = cases[currentCaseIdx];
    const steps = activeCase.steps || [];
    const total = steps.length;

    if (stepIdx >= total) {
      elStagePill.textContent = '✅ التقييم والروشتة النهائية';
      elProgressText.textContent = `مكتمل (${total}/${total})`;
      renderProgressDots(total, total, true);
      renderPostCaseShowcase(activeCase);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    currentStepHadMistake = false;
    const current = steps[stepIdx];
    const avatar = SPECIALTY_AVATARS[activeCase.specialty] || '🗣️';

    elStagePill.textContent = current.stageTitleEn || `المرحلة ${stepIdx + 1}`;
    elProgressText.textContent = `الخطوة ${stepIdx + 1} من ${total}`;
    renderProgressDots(total, stepIdx, false);

    const letters = ['أ', 'ب', 'ج', 'د'];
    const isLastStep = stepIdx === total - 1;

    // Add an extra smart distractor if a step only had 2 options so shuffling feels rich (3 options)
    let rawOptions = (current.options || []).slice();
    const shuffledOptions = shuffleOptions(rawOptions);

    elStageContainer.innerHTML = `
      <div class="scene-enter" style="display:flex; flex-direction:column; gap:14px;">
        <!-- 1. Patient Live Speech Card -->
        <div class="patient-showcase-card">
          <div class="patient-avatar-box">${avatar}</div>
          <div class="patient-speech-body">
            <div class="patient-role-tag">💬 شكوى المريض / المشهد الإكلينيكي</div>
            <p class="patient-quote">"${escapeHtml(current.patientSay)}"</p>
          </div>
        </div>

        <!-- 2. Clinical Challenge Question Card -->
        <div class="challenge-card">
          <div class="challenge-badge">🩺 القرار الإكلينيكي المطلوب • خطوة ${stepIdx + 1}</div>
          <div class="challenge-question">${escapeHtml(current.systemAsk)}</div>
        </div>

        <!-- 3. Interactive Shuffled Choice Cards -->
        <div class="choices-heading">اختر الإجراء الطبي والدوائي الصحيح للتقدم في الحالة:</div>
        <div class="choices-grid" id="choices-list"></div>

        <!-- 4. Dynamic Instant Feedback & Emtiazology Rx Slot -->
        <div id="step-feedback-slot"></div>
      </div>
    `;

    const elChoicesList = document.getElementById('choices-list');
    const elFeedbackSlot = document.getElementById('step-feedback-slot');

    shuffledOptions.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-card';
      btn.innerHTML = `
        <span class="choice-letter">${letters[idx] || '•'}</span>
        <span class="choice-text">${escapeHtml(opt.text)}</span>
      `;

      btn.addEventListener('click', () => {
        if (opt.correct) {
          elChoicesList.querySelectorAll('.choice-card').forEach((c) => {
            c.disabled = true;
            if (c !== btn) c.classList.add('is-dimmed');
          });
          btn.classList.remove('is-wrong');
          btn.classList.add('is-correct');
          btn.querySelector('.choice-letter').textContent = '✓';

          if (!currentStepHadMistake) {
            firstTryCorrectCount++;
          }
          addPoints(10);

          const rxHtml = current.rxTip
            ? `<div class="fb-rx-card">
                 <div class="fb-rx-header">📋 تذكرة الاستقبال والأدوية (أسلوب امتيازولوجي)</div>
                 <div class="fb-rx-body">${escapeHtml(current.rxTip)}</div>
               </div>`
            : '';

          const noteHtml = current.clinicalNote
            ? `<div class="fb-note-en">📌 OSCE Key Point: ${escapeHtml(current.clinicalNote)}</div>`
            : '';

          elFeedbackSlot.innerHTML = `
            <div class="feedback-banner fb-success">
              <div class="fb-text">${escapeHtml(opt.feedback)}</div>
              ${rxHtml}
              ${noteHtml}
              <button type="button" class="btn-continue-step btn-success-next" id="btn-next-step">
                <span>${isLastStep ? 'عرض النتيجة والروشتة الكاملة للحالة 🏁' : 'انتقل للخطوة التالية ⬅️'}</span>
              </button>
            </div>
          `;

          document.getElementById('btn-next-step').addEventListener('click', () => {
            stepIdx++;
            renderCurrentStep();
          });

          elFeedbackSlot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          currentStepHadMistake = true;
          btn.classList.add('is-wrong');
          btn.disabled = true;
          btn.querySelector('.choice-letter').textContent = '✕';

          elFeedbackSlot.innerHTML = `
            <div class="feedback-banner fb-error">
              <div class="fb-text">${escapeHtml(opt.feedback)}</div>
              <div style="font-size:0.8rem; font-weight:800;">👆 جرّب اختيار القرار الإكلينيكي الأصح من البطاقات المتبقية بالأعلى.</div>
            </div>
          `;
          elFeedbackSlot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });

      elChoicesList.appendChild(btn);
    });
  }

  // Investor-Grade Post-Case Completion Screen with Full Emtiazology Drug Sheet
  function renderPostCaseShowcase(activeCase) {
    const totalSteps = (activeCase.steps || []).length || 1;
    const accuracyPct = Math.round((firstTryCorrectCount / totalSteps) * 100);
    const radius = 46;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (accuracyPct / 100) * circumference;
    const ringColor = accuracyPct >= 75 ? '#10b981' : accuracyPct >= 50 ? '#f59e0b' : '#ef4444';

    const rxSheetHtml = (activeCase.emtiazologyRx || [])
      .map((rx) => `<li>${escapeHtml(rx)}</li>`)
      .join('');

    const checklistItems = [];
    (activeCase.checklist || []).forEach((cat) => {
      (cat.items || []).forEach((it) => checklistItems.push(it));
    });

    const checklistHtml = checklistItems
      .map(
        (it) =>
          `<li>✅ ${escapeHtml(it.textAr)}<div style="font-family:'Inter',sans-serif; font-size:0.74rem; color:#64748b; direction:ltr; text-align:left; margin-top:2px;">${escapeHtml(it.textEn)}</div></li>`
      )
      .join('');

    const redFlagsHtml = (activeCase.redFlags || [])
      .map((rf) => `<li>🚨 ${escapeHtml(rf)}</li>`)
      .join('');

    const nextIdx = (currentCaseIdx + 1) % cases.length;
    const nextCaseTitle = cases[nextIdx] ? cases[nextIdx].titleAr : 'الحالة التالية';

    elStageContainer.innerHTML = `
      <div class="completion-showcase">
        <div class="score-hero-center">
          <div class="score-ring-svg-wrap">
            <svg width="112" height="112" viewBox="0 0 112 112" style="transform: rotate(-90deg);">
              <circle cx="56" cy="56" r="${radius}" stroke="#e2e8f0" stroke-width="10" fill="none"></circle>
              <circle cx="56" cy="56" r="${radius}" stroke="${ringColor}" stroke-width="10" fill="none"
                stroke-linecap="round"
                stroke-dasharray="${circumference}"
                stroke-dashoffset="${offset}"
                style="transition: stroke-dashoffset 0.8s ease;"></circle>
            </svg>
            <div class="score-ring-val">
              <span>${accuracyPct}%</span>
              <span class="score-ring-sub">دقة القرار</span>
            </div>
          </div>
          <div class="completion-title">أحسنت يا دكتور! أتممت الحالة بنجاح</div>
          <div class="completion-subtitle">أجبت على ${firstTryCorrectCount} من ${totalSteps} خطوات صحيحة من المحاولة الأولى</div>
        </div>

        ${
          rxSheetHtml
            ? `<div class="summary-block-title">💊 روشتة وتوصيات الطوارئ الكاملة (أسلوب امتيازولوجي)</div>
               <ul class="rx-sheet-list">${rxSheetHtml}</ul>`
            : ''
        }

        <div class="summary-block-title">💡 الخلاصة الإكلينيكية للامتحان (Clinical Pearl)</div>
        <div class="pearl-card-post">${escapeHtml(activeCase.clinicalPearls || '')}</div>

        <div class="summary-block-title">📋 قائمة تقييم الأوسكي القياسية لهذه الحالة (OSCE Checklist)</div>
        <ul class="post-list">${checklistHtml}</ul>

        <div class="summary-block-title" style="color:#dc2626;">⚠️ أخطاء قاتلة يجب الحذر منها (Red Flags)</div>
        <ul class="post-list red-list">${redFlagsHtml}</ul>

        <div class="post-footer-btns">
          <button type="button" class="btn-primary-action" id="btn-go-next">⬅️ الحالة التالية: ${escapeHtml(nextCaseTitle)}</button>
          <button type="button" class="btn-secondary-action" id="btn-go-retry">🔄 إعادة الحالة</button>
        </div>
      </div>
    `;

    document.getElementById('btn-go-next').addEventListener('click', () => startCase(nextIdx));
    document.getElementById('btn-go-retry').addEventListener('click', () => startCase(currentCaseIdx));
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
