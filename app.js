/**
 * المدرب الإكلينيكي التفاعلي - OSCE Clinical Steps
 * واجهة مبسطة ومباشرة 100% لطبيب الامتياز:
 * 1. اختيار الحالة من القائمة العلوية البسيطة
 * 2. التدريب خطوة بخطوة (حوار المريض -> سؤال المحطة -> اختيار القرار السريري)
 * 3. ظهور التقييم والتحليل الإكلينيكي والخطوات القياسية فقط بعد إتمام الحالة!
 */

(function () {
  const SCORE_KEY = 'osce_clinical_trainer_score_v3';
  const cases = window.DEFAULT_OSCE_CASES || [];

  let currentCaseIdx = 0;
  let stepIdx = 0;
  let firstTryCorrectCount = 0;
  let currentStepHadMistake = false;

  // DOM Elements
  const elScore = document.getElementById('cln-user-score');
  const elProgressText = document.getElementById('cln-progress-text');
  const elProgressFill = document.getElementById('cln-progress-fill');
  const elSelectedName = document.getElementById('cln-selected-name');
  const elTrigger = document.getElementById('cln-main-trigger');
  const elMenu = document.getElementById('cln-main-menu');
  const elPatientBar = document.getElementById('cln-patient-bar');
  const elChat = document.getElementById('cln-chat-display');
  const elPanel = document.getElementById('cln-actions-panel');

  function init() {
    // Load saved score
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

  function buildCasesMenu() {
    elMenu.innerHTML = '';
    cases.forEach((c, idx) => {
      const item = document.createElement('div');
      item.className = 'cln-option-item';
      item.setAttribute('data-idx', idx);
      item.innerHTML = `
        <span>📖 الحالة ${idx + 1}: ${escapeHtml(c.titleAr)}</span>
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

    // Update Dropdown Header
    elSelectedName.textContent = `الحالة ${idx + 1}: ${activeCase.titleAr}`;
    document.querySelectorAll('.cln-option-item').forEach((el, i) => {
      el.classList.toggle('active', i === idx);
    });

    // Update Compact Patient Bar
    const p = activeCase.patientProfile || {};
    const v = activeCase.vitals || {};
    elPatientBar.innerHTML = `
      <div class="patient-summary-text">👤 ${escapeHtml(p.name || 'المريض')} (${escapeHtml(p.age || '')}) — ${escapeHtml(p.chiefComplaint || '')}</div>
      <div class="vitals-badges">
        <span class="v-pill">BP ${escapeHtml(v.bp || '120/80')}</span>
        <span class="v-pill">HR ${escapeHtml(v.hr || '80')}</span>
        <span class="v-pill">SpO2 ${escapeHtml(v.spo2 || '98%')}</span>
      </div>
    `;

    elChat.innerHTML = '';
    elPanel.innerHTML = '';
    renderCurrentStep();
  }

  function appendBubble(html, type) {
    const div = document.createElement('div');
    div.className = `cln-msg-bubble bubble-${type}`;
    div.innerHTML = html;
    elChat.appendChild(div);
    elChat.scrollTop = elChat.scrollHeight;
  }

  function renderCurrentStep() {
    const activeCase = cases[currentCaseIdx];
    const steps = activeCase.steps || [];
    const total = steps.length;

    elPanel.innerHTML = '';

    // Check if all steps are finished -> Show Post-Test Assessment & OSCE Summary!
    if (stepIdx >= total) {
      elProgressText.textContent = `اكتملت الحالة (${total}/${total})`;
      elProgressFill.style.width = '100%';
      renderPostCaseReport(activeCase);
      return;
    }

    currentStepHadMistake = false;
    const current = steps[stepIdx];
    elProgressText.textContent = `الخطوة ${stepIdx + 1} من ${total}`;
    elProgressFill.style.width = `${Math.round(((stepIdx + 1) / total) * 100)}%`;

    // 1. Patient speaks
    appendBubble(`👤 <b>المريض:</b> ${escapeHtml(current.patientSay)}`, 'patient');

    // 2. System asks & options appear
    setTimeout(() => {
      appendBubble(`🩺 <b>الخطوة المطلوبة (${stepIdx + 1}/${total}):</b><br>${escapeHtml(current.systemAsk)}`, 'system');

      const promptLbl = document.createElement('div');
      promptLbl.className = 'options-prompt-label';
      promptLbl.textContent = 'اختر القرار الإكلينيكي الصحيح:';
      elPanel.appendChild(promptLbl);

      const letters = ['أ', 'ب', 'ج', 'د'];
      (current.options || []).forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cln-answer-btn';
        btn.innerHTML = `
          <span class="cln-btn-icon">${letters[i] || '•'}</span>
          <span>${escapeHtml(opt.text)}</span>
        `;

        btn.addEventListener('click', () => {
          elPanel.innerHTML = '';
          if (opt.correct) {
            appendBubble(`${escapeHtml(opt.feedback)}`, 'correct');
            if (!currentStepHadMistake) {
              firstTryCorrectCount++;
            }
            addPoints(10);
            stepIdx++;
            setTimeout(renderCurrentStep, 1200);
          } else {
            currentStepHadMistake = true;
            appendBubble(`${escapeHtml(opt.feedback)}`, 'wrong');
            setTimeout(renderCurrentStep, 2000);
          }
        });

        elPanel.appendChild(btn);
      });

      elChat.scrollTop = elChat.scrollHeight;
    }, 350);
  }

  // Shown ONLY AFTER finishing the case test
  function renderPostCaseReport(activeCase) {
    const totalSteps = (activeCase.steps || []).length || 1;
    const accuracyPct = Math.round((firstTryCorrectCount / totalSteps) * 100);

    // Flatten OSCE checklist items for clean summary review
    const checklistItems = [];
    (activeCase.checklist || []).forEach((cat) => {
      (cat.items || []).forEach((it) => {
        checklistItems.push(it);
      });
    });

    const checklistHtml = checklistItems
      .map((it) => `<li>✔ ${escapeHtml(it.textAr)} <br><small style="color:#64748b; direction:ltr; display:inline-block;">${escapeHtml(it.textEn)}</small></li>`)
      .join('');

    const redFlagsHtml = (activeCase.redFlags || [])
      .map((rf) => `<li>⚠️ ${escapeHtml(rf)}</li>`)
      .join('');

    const reportDiv = document.createElement('div');
    reportDiv.className = 'final-report-card';
    reportDiv.innerHTML = `
      <div class="report-header">
        <div class="report-title">🎊 نتيجة وتقييم الحالة الإكلينيكية</div>
        <div class="report-score-pill">الدقة من أول محاولة: ${accuracyPct}%</div>
      </div>

      <div class="report-section-title">💡 الخلاصة الذهبية للامتحان (Clinical Pearl):</div>
      <div class="report-pearl-box">${escapeHtml(activeCase.clinicalPearls || '')}</div>

      <div class="report-section-title">✅ قائمة خطوات الأوسكي القياسية التي تدربت عليها (OSCE Checklist):</div>
      <ul class="report-checklist">${checklistHtml}</ul>

      <div class="report-section-title">🚨 أخطاء قاتلة يجب تجنبها في هذه الحالة (Red Flags):</div>
      <ul class="report-redflags">${redFlagsHtml}</ul>
    `;

    elChat.appendChild(reportDiv);
    elChat.scrollTop = elChat.scrollHeight;

    // Footer actions: Retry or Next Case
    const nextIdx = (currentCaseIdx + 1) % cases.length;
    const nextCaseTitle = cases[nextIdx] ? cases[nextIdx].titleAr : 'الحالة التالية';

    elPanel.innerHTML = `
      <div class="post-actions-row">
        <button type="button" class="btn-next-case" id="btn-go-next">⬅️ الحالة التالية: ${escapeHtml(nextCaseTitle)}</button>
        <button type="button" class="btn-retry-case" id="btn-go-retry">🔄 إعادة تدريب الحالة</button>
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
