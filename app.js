/**
 * OSCE Clinical Steps - Production Platform Engine (100 Cases + Supabase Auth & Viral Referral)
 * Features:
 * 1. 100 Distinct ER & OSCE Cases (Emtiazology Practical Drug Prescriptions)
 * 2. 3-Second ER Case Finder (Instant Search + Chief Complaint Triage + Rotation Personalization + Instant Rx)
 * 3. Frictionless Intern Registration (Name, Phone, Email, Specialty) backed by Supabase RPC
 * 4. Anti-Fraud Double-Sided Viral Referral (2 Free Months for 3 Active Doctors / 1 Free Month Tier-2; requires 3 real completed cases + distinct device fingerprint)
 */

(function () {
  const SUPABASE_URL = 'https://svnrjqwgdezifasxtsau.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_UvoQ3sNAynzil8zCNJ_xGQ_R0dpMzd3';

  const STORAGE_KEYS = {
    USER_PROFILE: 'osce_intern_profile_v4',
    DEVICE_FP: 'osce_device_fp_v4',
    PENDING_REF: 'osce_pending_ref_code_v4',
    LOCAL_SCORE: 'osce_local_score_v4',
    FREE_TRIAL_DONE: 'osce_free_case_tried_v4'
  };

  const SPECIALTY_AVATARS = {
    cardio: '🫀',
    resp: '🫁',
    internal: '💉',
    gi: '🩺',
    surg: '🏥',
    neuro: '🧠',
    peds: '👶',
    obgyn: '🤰',
    tox: '🧪',
    ent: '👁️'
  };

  const cases = window.DEFAULT_OSCE_CASES || [];
  let currentUser = null; // Loaded from localStorage & synced with Supabase
  let currentCaseIdx = 0;
  let stepIdx = 0;
  let firstTryCorrectCount = 0;
  let currentStepHadMistake = false;

  // Finder Modal State
  let finderMode = 'complaint'; // 'complaint' | 'specialty'
  let activeChipId = 'all';
  let searchQuery = '';

  // DOM References
  const elScore = document.getElementById('cln-user-score');
  const elWelcomeSub = document.getElementById('header-welcome-sub');
  const elAccountBtnLabel = document.getElementById('account-btn-label');
  const elStagePill = document.getElementById('cln-stage-pill');
  const elProgressText = document.getElementById('cln-progress-text');
  const elStepDots = document.getElementById('cln-step-dots');
  const elSelectedName = document.getElementById('cln-selected-name');
  const elPatientBar = document.getElementById('cln-patient-bar');
  const elStageContainer = document.getElementById('cln-stage-container');

  // Modals
  const elFinderModal = document.getElementById('finder-modal');
  const elFinderSearch = document.getElementById('finder-search-input');
  const elFinderChips = document.getElementById('finder-chips-bar');
  const elFinderList = document.getElementById('finder-cases-list');
  const elFinderCount = document.getElementById('finder-results-count');
  const elFinderRotHint = document.getElementById('finder-rotation-hint');

  const elQuickRxModal = document.getElementById('quick-rx-modal');
  const elQrxTitle = document.getElementById('qrx-title');
  const elQrxBody = document.getElementById('qrx-body');

  const elAccountModal = document.getElementById('account-modal');
  const elRegForm = document.getElementById('intern-reg-form');
  const elDashboardView = document.getElementById('intern-dashboard-view');
  const elPlatformStats = document.getElementById('platform-stats-strip');

  /* ==========================================================================
     INITIALIZATION & URL REFERRAL CAPTURE
     ========================================================================== */
  function init() {
    ensureDeviceFingerprint();
    captureReferralFromUrl();
    populateRotationSelect();
    loadUserSession();
    bindGlobalEvents();

    if (cases.length > 0) {
      // Start with first case matching user's rotation if registered, else Case #0
      let startIdx = 0;
      if (currentUser && currentUser.specialty_rotation && currentUser.specialty_rotation !== 'all') {
        const rotIdx = cases.findIndex((c) => c.specialty === currentUser.specialty_rotation);
        if (rotIdx >= 0) startIdx = rotIdx;
      }
      startCase(startIdx, true);
    }

    fetchPlatformStats();
  }

  function ensureDeviceFingerprint() {
    let fp = localStorage.getItem(STORAGE_KEYS.DEVICE_FP);
    if (!fp) {
      const navSig = [navigator.userAgent, screen.width, screen.height, navigator.language].join('|');
      let hash = 0;
      for (let i = 0; i < navSig.length; i++) {
        hash = (hash << 5) - hash + navSig.charCodeAt(i);
        hash |= 0;
      }
      fp = 'DFP-' + Math.abs(hash).toString(36) + '-' + Math.random().toString(36).substring(2, 8);
      localStorage.setItem(STORAGE_KEYS.DEVICE_FP, fp);
    }
    return fp;
  }

  function captureReferralFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref');
      if (ref && ref.trim()) {
        localStorage.setItem(STORAGE_KEYS.PENDING_REF, ref.trim().toUpperCase());
      }
    } catch (e) {}

    const savedRef = localStorage.getItem(STORAGE_KEYS.PENDING_REF);
    if (savedRef) {
      const refInput = document.getElementById('reg-ref-code');
      const refBadge = document.getElementById('referral-detected-badge');
      if (refInput) refInput.value = savedRef;
      if (refBadge) {
        refBadge.style.display = 'block';
        refBadge.textContent = `🎁 تمت دعوتك بواسطة زميلك (كود: ${savedRef}) — سجّل وأكمل 3 حالات لتفعيل مكافأتكما!`;
      }
    }
  }

  function populateRotationSelect() {
    const sel = document.getElementById('reg-specialty');
    if (!sel) return;
    sel.innerHTML = '';
    (window.INTERN_ROTATIONS || []).forEach((r) => {
      const opt = document.createElement('option');
      opt.value = r.id;
      opt.textContent = r.label;
      sel.appendChild(opt);
    });
  }

  function loadUserSession() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      if (raw) {
        currentUser = JSON.parse(raw);
      }
    } catch (e) {
      currentUser = null;
    }
    syncHeaderWithUser();
  }

  function syncHeaderWithUser() {
    if (currentUser) {
      elScore.textContent = currentUser.total_points || 0;
      const rotObj = (window.INTERN_ROTATIONS || []).find((r) => r.id === currentUser.specialty_rotation);
      elWelcomeSub.textContent = `أهلاً ${currentUser.full_name} • ${rotObj ? rotObj.label : 'طبيب امتياز'}`;
      const months = currentUser.free_pro_months_earned || 0;
      elAccountBtnLabel.textContent = months > 0 ? `رصيدك: ${months} شهر مجاناً` : 'حسابي والأفلييت';
    } else {
      const localPts = parseInt(localStorage.getItem(STORAGE_KEYS.LOCAL_SCORE) || '0', 10) || 0;
      elScore.textContent = localPts;
      elWelcomeSub.textContent = '100 حالة طوارئ وأوسكي مجاناً لأطباء الامتياز';
      elAccountBtnLabel.textContent = 'شهرين مجاناً';
    }
  }

  /* ==========================================================================
     SUPABASE RPC CLIENT
     ========================================================================== */
  async function callSupabaseRpc(fnName, payload = {}) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  }

  async function fetchPlatformStats() {
    try {
      const data = await callSupabaseRpc('get_platform_stats', {});
      if (data && elPlatformStats) {
        elPlatformStats.innerHTML = `
          <div class="istat-box">
            <div class="istat-num">${cases.length}</div>
            <div class="istat-lbl">حالة طوارئ جاهزة</div>
          </div>
          <div class="istat-box">
            <div class="istat-num">${data.total_doctors || 0}</div>
            <div class="istat-lbl">طبيب امتياز مسجل</div>
          </div>
          <div class="istat-box">
            <div class="istat-num">${data.total_cases_solved || 0}</div>
            <div class="istat-lbl">حالة تم إتقانها</div>
          </div>
        `;
      }
    } catch (e) {}
  }

  /* ==========================================================================
     3-SECOND SMART ER CASE FINDER
     ========================================================================== */
  function openFinderModal() {
    renderFinderChips();
    renderFinderResults();
    elFinderModal.classList.add('open');
    setTimeout(() => elFinderSearch.focus(), 120);
  }

  function closeFinderModal() {
    elFinderModal.classList.remove('open');
  }

  function renderFinderChips() {
    elFinderChips.innerHTML = '';
    const sourceList =
      finderMode === 'complaint' ? window.ER_COMPLAINT_TAGS || [] : window.OSCE_SPECIALTIES || [];

    sourceList.forEach((item) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `f-chip ${item.id === activeChipId ? 'active' : ''}`;
      chip.textContent = finderMode === 'complaint' ? item.label : `${item.icon} ${item.nameAr}`;
      chip.addEventListener('click', () => {
        activeChipId = item.id;
        renderFinderChips();
        renderFinderResults();
      });
      elFinderChips.appendChild(chip);
    });
  }

  function getFilteredAndSortedCases() {
    const q = searchQuery.trim().toLowerCase();
    const userRot = currentUser && currentUser.specialty_rotation !== 'all' ? currentUser.specialty_rotation : null;

    let list = cases.map((c, originalIdx) => ({ c, originalIdx }));

    // Filter by chip
    if (activeChipId !== 'all') {
      list = list.filter(({ c }) =>
        finderMode === 'complaint' ? c.complaintTag === activeChipId : c.specialty === activeChipId
      );
    }

    // Filter by instant search query (Arabic title, English title, complaint, keywords, drugs)
    if (q) {
      list = list.filter(({ c }) => {
        const hay = [
          c.titleAr,
          c.titleEn,
          c.keywords,
          c.difficultyAr,
          c.patientProfile && c.patientProfile.chiefComplaint
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      });
    }

    // Prioritize intern's current rotation at the top when viewing 'all'
    if (userRot && activeChipId === 'all' && !q) {
      list.sort((a, b) => {
        const aMatch = a.c.specialty === userRot ? 0 : 1;
        const bMatch = b.c.specialty === userRot ? 0 : 1;
        return aMatch - bMatch || a.originalIdx - b.originalIdx;
      });
      const rotObj = (window.INTERN_ROTATIONS || []).find((r) => r.id === userRot);
      elFinderRotHint.textContent = rotObj ? `✨ مرتبة حسب: ${rotObj.label}` : '';
    } else {
      elFinderRotHint.textContent = '';
    }

    return list;
  }

  function renderFinderResults() {
    const filtered = getFilteredAndSortedCases();
    elFinderCount.textContent = `عرض ${filtered.length} من ${cases.length} حالة`;
    elFinderList.innerHTML = '';

    const completedSet = new Set(
      currentUser && Array.isArray(currentUser.completed_cases_list) ? currentUser.completed_cases_list : []
    );

    if (filtered.length === 0) {
      elFinderList.innerHTML = `<div style="text-align:center; padding:28px; color:#64748b; font-weight:700;">لا توجد حالة مطابقة؛ جرّب كلمة أخرى مثل (صدر، سكر، نزيف، أطفال، سموم).</div>`;
      return;
    }

    filtered.forEach(({ c, originalIdx }) => {
      const icon = SPECIALTY_AVATARS[c.specialty] || '🩺';
      const isDone = completedSet.has(c.id);
      const card = document.createElement('div');
      card.className = `fcase-card ${originalIdx === currentCaseIdx ? 'active' : ''} ${isDone ? 'done-case' : ''}`;

      const p = c.patientProfile || {};
      card.innerHTML = `
        <div class="fcase-info">
          <div class="fcase-title-ar">${isDone ? '✅ ' : ''}${icon} ${originalIdx + 1}. ${escapeHtml(c.titleAr)}</div>
          <div class="fcase-sub">${escapeHtml(c.difficultyAr || '')} • ${escapeHtml(p.chiefComplaint || c.titleEn || '')}</div>
        </div>
        <div class="fcase-btns">
          <button type="button" class="btn-fcase-rx" title="الروشتة الفورية للطوارئ">⚡ روشتة</button>
          <button type="button" class="btn-fcase-train">تدريب</button>
        </div>
      `;

      const selectToTrain = () => {
        closeFinderModal();
        attemptSelectCase(originalIdx);
      };

      card.querySelector('.fcase-info').addEventListener('click', selectToTrain);
      card.querySelector('.btn-fcase-train').addEventListener('click', selectToTrain);
      card.querySelector('.btn-fcase-rx').addEventListener('click', (e) => {
        e.stopPropagation();
        closeFinderModal();
        attemptSelectCase(originalIdx, true);
      });

      elFinderList.appendChild(card);
    });
  }

  // Gate: Let guest try 1st case freely; ask for quick free registration when exploring the 100 cases!
  function attemptSelectCase(idx, openQuickRxImmediately = false) {
    const triedOne = localStorage.getItem(STORAGE_KEYS.FREE_TRIAL_DONE) === '1';
    if (!currentUser && triedOne && idx !== currentCaseIdx) {
      openAccountModal(true);
      return;
    }
    startCase(idx, false);
    if (openQuickRxImmediately) {
      openQuickRxSheet(cases[idx]);
    }
  }

  /* ==========================================================================
     INSTANT ER QUICK RX SHEET (3-Second Emergency Reference)
     ========================================================================== */
  function openQuickRxSheet(caseObj) {
    const target = caseObj || cases[currentCaseIdx];
    if (!target) return;

    elQrxTitle.textContent = target.titleAr;
    const rxList = (target.emtiazologyRx || []).map((r) => `<li>${escapeHtml(r)}</li>`).join('');
    const flagsList = (target.redFlags || []).map((f) => `<li>🚨 ${escapeHtml(f)}</li>`).join('');

    elQrxBody.innerHTML = `
      <div class="summary-block-title" style="margin-top:0;">💊 خطوات الطوارئ والجرعات العملية (امتيازولوجي)</div>
      <ul class="rx-sheet-list">${rxList}</ul>

      <div class="summary-block-title">💡 الخلاصة السريرية السريعة</div>
      <div class="pearl-card-post">${escapeHtml(target.clinicalPearls || '')}</div>

      <div class="summary-block-title" style="color:#dc2626;">⚠️ محظورات وأخطاء قاتلة في الاستقبال (Red Flags)</div>
      <ul class="post-list red-list">${flagsList}</ul>

      <button type="button" class="btn-primary-action" style="width:100%; margin-top:16px;" id="btn-start-train-from-rx">
        🩺 ابدأ التدريب التفاعلي على خطوات هذه الحالة (+نقاط)
      </button>
    `;

    document.getElementById('btn-start-train-from-rx').addEventListener('click', () => {
      elQuickRxModal.classList.remove('open');
    });

    elQuickRxModal.classList.add('open');
  }

  /* ==========================================================================
     INTERACTIVE CLINICAL STAGE & SHUFFLED CHOICES
     ========================================================================== */
  function shuffleOptions(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function startCase(idx, isInitialLoad) {
    if (!cases[idx]) return;
    currentCaseIdx = idx;
    const activeCase = cases[idx];

    stepIdx = 0;
    firstTryCorrectCount = 0;
    currentStepHadMistake = false;

    elSelectedName.textContent = `${idx + 1}. ${activeCase.titleAr}`;
    renderPatientVitalsMonitor(activeCase);
    renderCurrentStep();

    if (!isInitialLoad) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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
      if (isFinished || i < current) dot.classList.add('done');
      else if (i === current) dot.classList.add('current');
      elStepDots.appendChild(dot);
    }
  }

  function addLocalOrUserPoints(pts) {
    if (currentUser) {
      currentUser.total_points = (currentUser.total_points || 0) + pts;
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(currentUser));
      elScore.textContent = currentUser.total_points;
    } else {
      const cur = parseInt(localStorage.getItem(STORAGE_KEYS.LOCAL_SCORE) || '0', 10) || 0;
      const next = cur + pts;
      localStorage.setItem(STORAGE_KEYS.LOCAL_SCORE, String(next));
      elScore.textContent = next;
    }
  }

  function renderCurrentStep() {
    const activeCase = cases[currentCaseIdx];
    const steps = activeCase.steps || [];
    const total = steps.length;

    if (stepIdx >= total) {
      localStorage.setItem(STORAGE_KEYS.FREE_TRIAL_DONE, '1');
      elStagePill.textContent = '✅ التقييم والروشتة النهائية';
      elProgressText.textContent = `مكتمل (${total}/${total})`;
      renderProgressDots(total, total, true);
      recordCompletionToSupabase(activeCase.id, total * 10);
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
    const shuffledOptions = shuffleOptions(current.options || []);

    elStageContainer.innerHTML = `
      <div class="scene-enter" style="display:flex; flex-direction:column; gap:14px;">
        <div class="patient-showcase-card">
          <div class="patient-avatar-box">${avatar}</div>
          <div class="patient-speech-body">
            <div class="patient-role-tag">💬 شكوى المريض / المشهد في الاستقبال</div>
            <p class="patient-quote">"${escapeHtml(current.patientSay)}"</p>
          </div>
        </div>

        <div class="challenge-card">
          <div class="challenge-badge">🩺 القرار الإكلينيكي المطلوب • خطوة ${stepIdx + 1}</div>
          <div class="challenge-question">${escapeHtml(current.systemAsk)}</div>
        </div>

        <div class="choices-heading">اختر الإجراء الطبي والدوائي الصحيح:</div>
        <div class="choices-grid" id="choices-list"></div>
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

          if (!currentStepHadMistake) firstTryCorrectCount++;
          addLocalOrUserPoints(10);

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
              <button type="button" class="btn-continue-step" id="btn-next-step">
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

  async function recordCompletionToSupabase(caseId, pts) {
    if (!currentUser || !currentUser.id) return;
    try {
      const res = await callSupabaseRpc('record_completed_case', {
        p_user_id: currentUser.id,
        p_case_id: caseId,
        p_points_earned: pts
      });
      if (res && res.ok && res.user) {
        currentUser = res.user;
        localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(currentUser));
        syncHeaderWithUser();
        fetchPlatformStats();
      }
    } catch (e) {}
  }

  function renderPostCaseShowcase(activeCase) {
    const totalSteps = (activeCase.steps || []).length || 1;
    const accuracyPct = Math.round((firstTryCorrectCount / totalSteps) * 100);
    const radius = 44;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (accuracyPct / 100) * circumference;
    const ringColor = accuracyPct >= 75 ? '#10b981' : accuracyPct >= 50 ? '#f59e0b' : '#ef4444';

    const rxSheetHtml = (activeCase.emtiazologyRx || [])
      .map((rx) => `<li>${escapeHtml(rx)}</li>`)
      .join('');

    const redFlagsHtml = (activeCase.redFlags || [])
      .map((rf) => `<li>🚨 ${escapeHtml(rf)}</li>`)
      .join('');

    const nextIdx = (currentCaseIdx + 1) % cases.length;
    const nextCaseTitle = cases[nextIdx] ? cases[nextIdx].titleAr : 'الحالة التالية';

    const guestPromptHtml = !currentUser
      ? `<div class="affiliate-hero-box" style="margin-top:14px;">
           <div class="aff-title">🎁 افتح الـ 100 حالة مجاناً + اكسب شهرين PRO مجاناً!</div>
           <div class="aff-desc">سجّل حسابك المجاني في 10 ثوانٍ لحفظ تقدمك وترتيب الطوارئ على روتيشن امتيازك والحصول على رابط دعوتك الخاص.</div>
           <button type="button" class="btn-submit-reg" style="width:100%;" id="btn-post-reg">👨‍⚕️ تسجيل طبيب امتياز مجاناً</button>
         </div>`
      : '';

    elStageContainer.innerHTML = `
      <div class="completion-showcase">
        <div class="score-hero-center">
          <div class="score-ring-svg-wrap">
            <svg width="108" height="108" viewBox="0 0 108 108" style="transform: rotate(-90deg);">
              <circle cx="54" cy="54" r="${radius}" stroke="#e2e8f0" stroke-width="9" fill="none"></circle>
              <circle cx="54" cy="54" r="${radius}" stroke="${ringColor}" stroke-width="9" fill="none"
                stroke-linecap="round"
                stroke-dasharray="${circumference}"
                stroke-dashoffset="${offset}"></circle>
            </svg>
            <div class="score-ring-val">
              <span>${accuracyPct}%</span>
              <span class="score-ring-sub">دقة القرار</span>
            </div>
          </div>
          <div class="completion-title">أحسنت يا دكتور! أتممت الحالة بنجاح</div>
          <div class="completion-subtitle">أجبت على ${firstTryCorrectCount} من ${totalSteps} خطوات صحيحة من المحاولة الأولى</div>
        </div>

        ${guestPromptHtml}

        <div class="summary-block-title">💊 روشتة وتوصيات الطوارئ الكاملة (أسلوب امتيازولوجي)</div>
        <ul class="rx-sheet-list">${rxSheetHtml}</ul>

        <div class="summary-block-title">💡 الخلاصة الإكلينيكية للامتحان والشيفت</div>
        <div class="pearl-card-post">${escapeHtml(activeCase.clinicalPearls || '')}</div>

        <div class="summary-block-title" style="color:#dc2626;">⚠️ أخطاء قاتلة يجب الحذر منها (Red Flags)</div>
        <ul class="post-list red-list">${redFlagsHtml}</ul>

        <div class="post-footer-btns">
          <button type="button" class="btn-primary-action" id="btn-go-next">⬅️ التالية: ${escapeHtml(nextCaseTitle)}</button>
          <button type="button" class="btn-secondary-action" id="btn-go-finder">🔎 كل الـ 100 حالة</button>
        </div>
      </div>
    `;

    const btnPostReg = document.getElementById('btn-post-reg');
    if (btnPostReg) btnPostReg.addEventListener('click', () => openAccountModal(false));

    document.getElementById('btn-go-next').addEventListener('click', () => attemptSelectCase(nextIdx));
    document.getElementById('btn-go-finder').addEventListener('click', openFinderModal);
  }

  /* ==========================================================================
     INTERN REGISTRATION & ANTI-FRAUD AFFILIATE HUB
     ========================================================================== */
  async function openAccountModal(fromGate = false) {
    elAccountModal.classList.add('open');
    const titleEl = document.getElementById('acc-modal-title');
    const subEl = document.getElementById('acc-modal-sub');

    if (!currentUser) {
      elRegForm.style.display = 'flex';
      elDashboardView.style.display = 'none';
      if (fromGate) {
        titleEl.textContent = '🔓 افتح الـ 100 حالة مجاناً الآن!';
        subEl.textContent = 'سجّل في 10 ثوانٍ مجاناً بدون أي رسوم لفتح كل حالات الطوارئ والأفلييت';
      } else {
        titleEl.textContent = '👨‍⚕️ تسجيل طبيب الامتياز المجاني';
        subEl.textContent = 'مجاناً بالكامل لأطباء الامتياز في الشهور التأسيسية';
      }
    } else {
      elRegForm.style.display = 'none';
      elDashboardView.style.display = 'block';
      titleEl.textContent = `👨‍⚕️ حساب ${currentUser.full_name}`;
      subEl.textContent = 'لوحة التقدم ونظام دعوة الزملاء (Affiliate Rewards)';
      await renderInternAffiliateDashboard();
    }
    fetchPlatformStats();
  }

  function closeAccountModal() {
    elAccountModal.classList.remove('open');
  }

  async function handleRegistrationSubmit(e) {
    e.preventDefault();
    const errEl = document.getElementById('reg-error-msg');
    const submitBtn = document.getElementById('btn-submit-reg');
    errEl.textContent = '';

    const fullName = document.getElementById('reg-name').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const specialty = document.getElementById('reg-specialty').value;
    const refCode = document.getElementById('reg-ref-code').value.trim();

    submitBtn.disabled = true;
    submitBtn.textContent = '⏳ جاري تفعيل الحساب...';

    try {
      const res = await callSupabaseRpc('register_or_login_intern', {
        p_full_name: fullName,
        p_email: email,
        p_phone: phone,
        p_specialty: specialty,
        p_referred_by: refCode || null,
        p_device_fp: ensureDeviceFingerprint()
      });

      if (!res || !res.ok) {
        errEl.textContent = (res && res.error) || 'تعذر التسجيل، يرجى التأكد من الإيميل ورقم الموبايل.';
        submitBtn.disabled = false;
        submitBtn.textContent = '🚀 تفعيل الحساب المجاني وفتح الـ 100 حالة';
        return;
      }

      currentUser = res.user;
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(currentUser));

      // Credit free trial case if already finished
      if (localStorage.getItem(STORAGE_KEYS.FREE_TRIAL_DONE) === '1' && cases[currentCaseIdx]) {
        await recordCompletionToSupabase(cases[currentCaseIdx].id, 30);
      }

      syncHeaderWithUser();
      await openAccountModal(false);
    } catch (err) {
      errEl.textContent = 'حدث خطأ في الاتصال، يرجى المحاولة مرة أخرى.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = '🚀 تفعيل الحساب المجاني وفتح الـ 100 حالة';
    }
  }

  async function renderInternAffiliateDashboard() {
    elDashboardView.innerHTML = `<div style="text-align:center; padding:20px; font-weight:700;">🔄 جاري تحديث بيانات الدعوات والمكافآت...</div>`;

    try {
      const data = await callSupabaseRpc('get_intern_dashboard', { p_user_id: currentUser.id });
      if (data && data.ok && data.user) {
        currentUser = data.user;
        localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(currentUser));
        syncHeaderWithUser();
      }

      const u = currentUser;
      const invitees = (data && data.invitees) || [];
      const rewardPer3 = (data && data.reward_months_per_3) || (u.referred_by_code ? 1 : 2);
      const qualifiedCnt = u.qualified_referrals_count || 0;
      const progressInCurrentCycle = qualifiedCnt % 3;
      const neededForNext = 3 - progressInCurrentCycle;
      const progressPct = Math.round((progressInCurrentCycle / 3) * 100);

      const shareUrl = `${window.location.origin}/?ref=${encodeURIComponent(u.referral_code)}`;
      const waText = `يا دكتور! لقيت تطبيق عبقري عليه 100 حالة طوارئ واستقبال بالروشتات والجرعات العملية على طريقة امتيازولوجي مجاناً لأطباء الامتياز 🩺🔥\nسجّل من الرابط ده وكمل 3 حالات عشان يتفعل حسابنا المجاني إحنا الاتنين:\n${shareUrl}`;

      const myQualBadge = u.is_active_qualified
        ? `<span class="status-pill-ok">✅ حسابك نشط ومؤهل (${u.completed_cases_count} حالات مكتملة)</span>`
        : `<span class="status-pill-wait">⏳ أكمل ${Math.max(3 - (u.completed_cases_count || 0), 1)} حالات لتنشيط حسابك بالكامل (${u.completed_cases_count || 0}/3)</span>`;

      const inviteesHtml =
        invitees.length === 0
          ? `<div style="font-size:0.8rem; color:#64748b; text-align:center; padding:12px;">لم يسجل أحد برابطك بعد — شارك الرابط مع جروب دفعة الامتياز على واتساب!</div>`
          : invitees
              .map((inv) => {
                let badge = '';
                if (inv.same_device_flag) {
                  badge = `<span class="status-pill-wait">⚠️ نفس الجهاز (غير محتسب)</span>`;
                } else if (inv.is_qualified) {
                  badge = `<span class="status-pill-ok">✅ نشط ومحتسب (${inv.cases_done} حالات)</span>`;
                } else {
                  badge = `<span class="status-pill-wait">⏳ قيد التفعيل (${inv.cases_done}/3 حالات)</span>`;
                }
                return `<div class="invitee-row"><span>👨‍⚕️ ${escapeHtml(inv.name)}</span>${badge}</div>`;
              })
              .join('');

      elDashboardView.innerHTML = `
        <div class="profile-summary-card">
          <div>
            <div style="font-weight:900; font-size:0.95rem;">${escapeHtml(u.full_name)}</div>
            <div style="font-size:0.76rem; color:#64748b;">${escapeHtml(u.email)} • ${escapeHtml(u.phone)}</div>
            <div style="margin-top:6px;">${myQualBadge}</div>
          </div>
          <div style="text-align:center; background:#ecfdf5; border:1px solid #6ee7b7; padding:8px 14px; border-radius:12px;">
            <div style="font-size:1.2rem; font-weight:900; color:#047857;">${u.free_pro_months_earned || 0} شهر</div>
            <div style="font-size:0.7rem; font-weight:800; color:#065f46;">رصيد PRO المجاني</div>
          </div>
        </div>

        <div class="affiliate-hero-box">
          <div class="aff-title">🎁 برنامج سفراء الامتياز: احصل على ${rewardPer3 === 2 ? 'شهرين مجاناً' : 'شهر مجاناً'} لكل 3 زملاء نشطين!</div>
          <div class="aff-desc">
            ${
              rewardPer3 === 2
                ? 'ادعُ 3 من زملائك في الامتياز؛ بمجرد تسجيلهم وإكمال كل زميل 3 حالات تدريبية حقيقية تحصل فوراً على <b>شهرين PRO مجاناً</b>، وكل زميل يدعو 3 آخرين يحصل على <b>شهر مجاناً</b>!'
                : 'بصفتك مسجلاً بدعوة زميل، ادعُ 3 من أصدقائك النشطين (يكمل كل منهم 3 حالات حقيقية) لتحصل على <b>شهر PRO مجاناً</b> عن كل 3 زملاء!'
            }
          </div>

          <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:900; color:#92400e; margin-bottom:4px;">
            <span>الأطباء النشطون المفعلون تحتك: ${qualifiedCnt}</span>
            <span>باقي ${neededForNext} طبيب نشط للمكافأة القادمة!</span>
          </div>
          <div class="aff-progress-track">
            <div class="aff-progress-fill" style="width:${progressPct}%"></div>
          </div>

          <div class="share-link-row">
            <input type="text" class="share-link-input" id="aff-share-input" readonly value="${escapeHtml(shareUrl)}" />
            <button type="button" class="btn-copy-code" id="btn-copy-aff">📋 نسخ</button>
          </div>

          <button type="button" class="btn-whatsapp-share" id="btn-wa-aff">
            📲 مشاركة رابط دعوتك على واتساب مع دفعتك
          </button>
        </div>

        <div>
          <div style="font-size:0.84rem; font-weight:900; color:#0f172a;">👥 الزملاء المسجلون عبر كودك (${u.referral_code}):</div>
          <p style="font-size:0.72rem; color:#64748b;">ملاحظة حماية الجودة: لا يُحتسب التسجيل الصوري أو من نفس الجهاز؛ يجب أن يُكمل الزميل 3 حالات مختلفة ليتحول إلى نشط.</p>
          <div class="invitees-list">${inviteesHtml}</div>
        </div>

        <div style="margin-top:14px; display:flex; justify-content:space-between; align-items:center;">
          <button type="button" class="btn-secondary-action" style="padding:7px 12px; font-size:0.76rem;" id="btn-switch-rotation">🔄 تغيير الروتيشن الحالي</button>
          <button type="button" style="background:none; border:none; color:#dc2626; font-family:'Cairo'; font-size:0.76rem; font-weight:800; cursor:pointer;" id="btn-logout-user">تسجيل خروج</button>
        </div>
      `;

      document.getElementById('btn-copy-aff').addEventListener('click', (ev) => {
        navigator.clipboard.writeText(shareUrl);
        ev.target.textContent = '✅ تم النسخ!';
        setTimeout(() => (ev.target.textContent = '📋 نسخ'), 2000);
      });

      document.getElementById('btn-wa-aff').addEventListener('click', () => {
        window.open(`https://wa.me/?text=${encodeURIComponent(waText)}`, '_blank');
      });

      document.getElementById('btn-switch-rotation').addEventListener('click', () => {
        elRegForm.style.display = 'flex';
        elDashboardView.style.display = 'none';
        document.getElementById('reg-name').value = u.full_name || '';
        document.getElementById('reg-email').value = u.email || '';
        document.getElementById('reg-phone').value = u.phone || '';
        document.getElementById('reg-specialty').value = u.specialty_rotation || 'internal';
      });

      document.getElementById('btn-logout-user').addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
        currentUser = null;
        syncHeaderWithUser();
        openAccountModal(false);
      });
    } catch (e) {
      elDashboardView.innerHTML = `<div style="color:#dc2626; padding:14px;">تعذر جلب البيانات حالياً، تأكد من الاتصال بالإنترنت.</div>`;
    }
  }

  /* ==========================================================================
     GLOBAL EVENT BINDINGS
     ========================================================================== */
  function bindGlobalEvents() {
    // Finder Modal
    document.getElementById('btn-open-finder').addEventListener('click', openFinderModal);
    document.getElementById('btn-close-finder').addEventListener('click', closeFinderModal);
    elFinderModal.addEventListener('click', (e) => {
      if (e.target === elFinderModal) closeFinderModal();
    });

    elFinderSearch.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      renderFinderResults();
    });

    document.getElementById('fmode-complaint').addEventListener('click', (e) => {
      finderMode = 'complaint';
      activeChipId = 'all';
      e.target.classList.add('active');
      document.getElementById('fmode-specialty').classList.remove('active');
      renderFinderChips();
      renderFinderResults();
    });

    document.getElementById('fmode-specialty').addEventListener('click', (e) => {
      finderMode = 'specialty';
      activeChipId = 'all';
      e.target.classList.add('active');
      document.getElementById('fmode-complaint').classList.remove('active');
      renderFinderChips();
      renderFinderResults();
    });

    // Quick Rx Modal
    document.getElementById('btn-quick-rx').addEventListener('click', () => {
      openQuickRxSheet(cases[currentCaseIdx]);
    });
    document.getElementById('btn-close-qrx').addEventListener('click', () => {
      elQuickRxModal.classList.remove('open');
    });
    elQuickRxModal.addEventListener('click', (e) => {
      if (e.target === elQuickRxModal) elQuickRxModal.classList.remove('open');
    });

    // Account & Affiliate Modal
    document.getElementById('btn-open-account').addEventListener('click', () => openAccountModal(false));
    document.getElementById('btn-close-account').addEventListener('click', closeAccountModal);
    elAccountModal.addEventListener('click', (e) => {
      if (e.target === elAccountModal) closeAccountModal();
    });

    elRegForm.addEventListener('submit', handleRegistrationSubmit);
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
