/**
 * OSCE Clinical Steps - Production SaaS Engine (100 Cases + Strict Supabase Auth & Subscription Gating)
 * Business Logic:
 * 1. Guest (Unregistered): Can ONLY preview Demo Case #1. Cases #2–#100 & Instant Quick Rx are strictly LOCKED 🔒 behind Sign Up / Sign In!
 * 2. Registered Intern: Gets a real server-enforced 14-day Trial (`subscription_expires_at` on Supabase).
 * 3. Viral Anti-Fraud Affiliate Extension:
 *    - Direct Intern inviting 3 Active Qualified Doctors (>=3 distinct cases completed on separate devices) -> +60 Days (2 Months Free) added on server!
 *    - Referred Affiliate Intern inviting 3 Active Qualified Doctors -> +30 Days (1 Month Free) added on server!
 * 4. Expired Subscription (`is_subscription_active === false`): Locks cases & prompts Affiliate Extension or Paid Upgrade!
 */

(function () {
  const SUPABASE_URL = 'https://svnrjqwgdezifasxtsau.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_UvoQ3sNAynzil8zCNJ_xGQ_R0dpMzd3';

  const STORAGE_KEYS = {
    USER_PROFILE: 'osce_intern_saas_user_v5',
    DEVICE_FP: 'osce_device_fp_v4',
    PENDING_REF: 'osce_pending_ref_code_v4',
    LOCAL_SCORE: 'osce_local_score_v4',
    DEMO_CASE_FINISHED: 'osce_demo_case1_done_v5'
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
  let currentUser = null;
  let authTabMode = 'signup'; // 'signup' | 'signin'
  let currentCaseIdx = 0;
  let stepIdx = 0;
  let firstTryCorrectCount = 0;
  let currentStepHadMistake = false;

  // Finder Modal State
  let finderMode = 'complaint';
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
  const elAuthTabsWrap = document.getElementById('auth-tabs-wrap');
  const elTabBtnSignup = document.getElementById('tab-btn-signup');
  const elTabBtnSignin = document.getElementById('tab-btn-signin');
  const elRegForm = document.getElementById('intern-reg-form');
  const elLoginForm = document.getElementById('intern-login-form');
  const elDashboardView = document.getElementById('intern-dashboard-view');
  const elPlatformStats = document.getElementById('platform-stats-strip');

  /* ==========================================================================
     INITIALIZATION & SERVER SESSION REFRESH
     ========================================================================== */
  async function init() {
    ensureDeviceFingerprint();
    captureReferralFromUrl();
    populateRotationSelect();
    loadUserSessionFromStorage();
    bindGlobalEvents();

    // Refresh live subscription status from Supabase server if logged in
    if (currentUser && currentUser.id) {
      refreshServerSession();
    }

    if (cases.length > 0) {
      let startIdx = 0;
      if (hasActiveAccess() && currentUser.specialty_rotation && currentUser.specialty_rotation !== 'all') {
        const rotIdx = cases.findIndex((c) => c.specialty === currentUser.specialty_rotation);
        if (rotIdx >= 0) startIdx = rotIdx;
      }
      startCase(startIdx, true);
    }

    fetchPlatformStats();
  }

  function hasActiveAccess() {
    return Boolean(currentUser && currentUser.id && currentUser.is_subscription_active !== false);
  }

  function ensureDeviceFingerprint() {
    let fp = localStorage.getItem(STORAGE_KEYS.DEVICE_FP);
    if (!fp) {
      // Build composite hardware + canvas signature
      let canvasHash = '';
      try {
        const cv = document.createElement('canvas');
        const ctx = cv.getContext('2d');
        ctx.textBaseline = 'top';
        ctx.font = '14px Arial';
        ctx.fillText('OSCE-Shield-FP', 2, 2);
        canvasHash = cv.toDataURL().slice(-32);
      } catch (e) {}

      const hwSig = [
        navigator.userAgent,
        screen.width + 'x' + screen.height,
        screen.colorDepth,
        navigator.hardwareConcurrency || 4,
        Intl.DateTimeFormat().resolvedOptions().timeZone || '',
        canvasHash
      ].join('|');

      let hash = 0;
      for (let i = 0; i < hwSig.length; i++) {
        hash = (hash << 5) - hash + hwSig.charCodeAt(i);
        hash |= 0;
      }
      fp = 'HW-' + Math.abs(hash).toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 9).toUpperCase();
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
        refBadge.textContent = `🎁 تمت دعوتك بواسطة زميلك (كود: ${savedRef}) — سجّل الآن وأكمل 3 حالات لتفعيل المكافأة!`;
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

  function loadUserSessionFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.id) currentUser = parsed;
      }
    } catch (e) {
      currentUser = null;
    }
    syncHeaderWithUser();
  }

  async function refreshServerSession() {
    if (!currentUser || !currentUser.id) return;
    try {
      const data = await callSupabaseRpc('get_intern_dashboard', {
        p_user_id: currentUser.id,
        p_session_token: currentUser.session_token || null,
        p_device_fp: ensureDeviceFingerprint()
      });
      if (data && data.ok && data.user) {
        currentUser = data.user;
        localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(currentUser));
        syncHeaderWithUser();
      } else if (data && data.session_invalid) {
        localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
        currentUser = null;
        syncHeaderWithUser();
        startCase(0, false);
        openAccountModal('signin', '🛡️ تم تسجيل الخروج تلقائياً لحماية الحساب من الاستخدام على أكثر من جهاز!');
      }
    } catch (e) {}
  }

  function syncHeaderWithUser() {
    const elGuestBar = document.getElementById('guest-auth-bar');
    const elLoggedBar = document.getElementById('logged-doctor-bar');
    const elLoggedDocName = document.getElementById('logged-doc-name');

    if (currentUser) {
      if (elGuestBar) elGuestBar.style.display = 'none';
      if (elLoggedBar) elLoggedBar.style.display = 'flex';
      elScore.textContent = currentUser.total_points || 0;
      const daysLeft = currentUser.days_remaining !== undefined ? currentUser.days_remaining : 14;
      const subText =
        currentUser.is_subscription_active === false
          ? '⚠️ انتهت الفترة المجانية'
          : `⏳ متبقي ${daysLeft} يوم نشط`;

      if (elLoggedDocName) elLoggedDocName.textContent = `${currentUser.full_name} (${subText})`;

      const rotObj = (window.INTERN_ROTATIONS || []).find((r) => r.id === currentUser.specialty_rotation);
      elWelcomeSub.textContent = `${rotObj ? rotObj.label : 'طبيب امتياز'} • كودك: ${currentUser.referral_code}`;
      elAccountBtnLabel.textContent =
        (currentUser.free_pro_months_earned || 0) > 0
          ? `🎁 +${currentUser.free_pro_months_earned} شهر مكتسب`
          : '🎁 اكسب شهرين مجاناً';
    } else {
      if (elGuestBar) elGuestBar.style.display = 'grid';
      if (elLoggedBar) elLoggedBar.style.display = 'none';
      const localPts = parseInt(localStorage.getItem(STORAGE_KEYS.LOCAL_SCORE) || '0', 10) || 0;
      elScore.textContent = localPts;
      elWelcomeSub.textContent = 'وضع الزائر (معاينة الحالة 1 فقط — سجّل لفتح الـ 100 حالة)';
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
            <div class="istat-lbl">حالة طوارئ وأوسكي</div>
          </div>
          <div class="istat-box">
            <div class="istat-num">${data.total_doctors || 0}</div>
            <div class="istat-lbl">طبيب مسجل</div>
          </div>
          <div class="istat-box">
            <div class="istat-num">${data.total_cases_solved || 0}</div>
            <div class="istat-lbl">حالة مكتملة</div>
          </div>
        `;
      }
    } catch (e) {}
  }

  /* ==========================================================================
     3-SECOND SMART ER CASE FINDER (Shows Lock 🔒 on Cases 2..100 for Guests!)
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

    if (activeChipId !== 'all') {
      list = list.filter(({ c }) =>
        finderMode === 'complaint' ? c.complaintTag === activeChipId : c.specialty === activeChipId
      );
    }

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

    if (userRot && activeChipId === 'all' && !q) {
      list.sort((a, b) => {
        const aMatch = a.c.specialty === userRot ? 0 : 1;
        const bMatch = b.c.specialty === userRot ? 0 : 1;
        return aMatch - bMatch || a.originalIdx - b.originalIdx;
      });
      const rotObj = (window.INTERN_ROTATIONS || []).find((r) => r.id === userRot);
      elFinderRotHint.textContent = rotObj ? `✨ مرتبة حسب: ${rotObj.label}` : '';
    } else if (!currentUser) {
      elFinderRotHint.textContent = '🔒 سجّل حسابك المجاني لفتح الحالات 2 إلى 100';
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
    const unlockedAll = hasActiveAccess();

    if (filtered.length === 0) {
      elFinderList.innerHTML = `<div style="text-align:center; padding:28px; color:#64748b; font-weight:700;">لا توجد حالة مطابقة؛ جرّب كلمة أخرى مثل (صدر، سكر، نزيف، أطفال، سموم).</div>`;
      return;
    }

    filtered.forEach(({ c, originalIdx }) => {
      const icon = SPECIALTY_AVATARS[c.specialty] || '🩺';
      const isDone = completedSet.has(c.id);
      const isLocked = !unlockedAll && originalIdx !== 0;
      const card = document.createElement('div');
      card.className = `fcase-card ${originalIdx === currentCaseIdx ? 'active' : ''} ${isDone ? 'done-case' : ''}`;

      const p = c.patientProfile || {};
      const lockIcon = isLocked ? '🔒 ' : isDone ? '✅ ' : '';

      card.innerHTML = `
        <div class="fcase-info">
          <div class="fcase-title-ar">${lockIcon}${icon} ${originalIdx + 1}. ${escapeHtml(c.titleAr)}</div>
          <div class="fcase-sub">${escapeHtml(c.difficultyAr || '')} • ${escapeHtml(p.chiefComplaint || c.titleEn || '')}</div>
        </div>
        <div class="fcase-btns">
          <button type="button" class="btn-fcase-rx">${isLocked ? '🔒 روشتة' : '⚡ روشتة'}</button>
          <button type="button" class="btn-fcase-train">${isLocked ? '🔒 سجّل للفتح' : 'تدريب'}</button>
        </div>
      `;

      const selectToTrain = () => {
        closeFinderModal();
        attemptSelectCase(originalIdx, false);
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

  // STRICT ACCESS CONTROL GATE:
  // 1. If not logged in -> Only Case #0 (Demo Case 1) is allowed for training preview; Cases #1..#99 & Quick Rx require Sign Up / Sign In!
  // 2. If logged in, but subscription_expires_at has expired -> Open Account Modal to extend via 3 Active Referrals or Upgrade!
  function attemptSelectCase(idx, openQuickRxImmediately = false) {
    if (!currentUser) {
      if (idx !== 0 || openQuickRxImmediately) {
        openAccountModal('signup', '🔒 سجّل حسابك المجاني لفتح الـ 100 حالة والروشتات السريعة!');
        return;
      }
      startCase(0, false);
      return;
    }

    if (currentUser.is_subscription_active === false) {
      openAccountModal('dashboard', '⚠️ انتهت فترتك المجانية! ادعُ 3 زملاء نشطين لتمديد اشتراكك مجاناً.');
      return;
    }

    startCase(idx, false);
    if (openQuickRxImmediately) {
      openQuickRxSheet(cases[idx]);
    }
  }

  /* ==========================================================================
     INSTANT ER QUICK RX SHEET (Requires Registered Active Account!)
     ========================================================================== */
  function openQuickRxSheet(caseObj) {
    if (!currentUser) {
      openAccountModal('signup', '🔒 ميزة (⚡ الروشتة الفورية للطوارئ) مخصصة للأطباء المسجلين مجاناً!');
      return;
    }
    if (currentUser.is_subscription_active === false) {
      openAccountModal('dashboard', '⚠️ انتهت فترتك المجانية — مدّد اشتراكك عبر دعوة 3 زملاء نشطين!');
      return;
    }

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
        🩺 ابدأ التدريب التفاعلي على خطوات هذه الحالة (+نقاط وتفعيل)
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

    const demoPrefix = !currentUser && idx === 0 ? '[معاينة مجانية] ' : '';
    elSelectedName.textContent = `${demoPrefix}${idx + 1}. ${activeCase.titleAr}`;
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
      if (currentCaseIdx === 0) localStorage.setItem(STORAGE_KEYS.DEMO_CASE_FINISHED, '1');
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
        p_points_earned: pts,
        p_session_token: currentUser.session_token || null,
        p_device_fp: ensureDeviceFingerprint()
      });
      if (res && res.ok && res.user) {
        currentUser = res.user;
        localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(currentUser));
        syncHeaderWithUser();
        fetchPlatformStats();
      } else if (res && res.session_invalid) {
        localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
        currentUser = null;
        syncHeaderWithUser();
        openAccountModal('signin', '🛡️ الجلسة غير صالحة أو فُتح الحساب على جهاز آخر!');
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
           <div class="aff-title">🔒 انتهت المعاينة التجريبية — سجّل الآن لفتح الـ 99 حالة المتبقية!</div>
           <div class="aff-desc">احصل على <b>14 يوماً مجاناً</b> فور التسجيل، ومدّد اشتراكك <b>شهرين إضافيين مجاناً</b> بدعوة 3 من زملائك النشطين في الامتياز!</div>
           <button type="button" class="btn-submit-reg" style="width:100%;" id="btn-post-reg">👨‍⚕️ تسجيل حساب طبيب جديد (Sign Up)</button>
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
          <button type="button" class="btn-primary-action" id="btn-go-next">${!currentUser ? '🔒 سجّل لفتح التالية' : '⬅️ التالية: ' + escapeHtml(nextCaseTitle)}</button>
          <button type="button" class="btn-secondary-action" id="btn-go-finder">🔎 كل الـ 100 حالة</button>
        </div>
      </div>
    `;

    const btnPostReg = document.getElementById('btn-post-reg');
    if (btnPostReg) btnPostReg.addEventListener('click', () => openAccountModal('signup'));

    document.getElementById('btn-go-next').addEventListener('click', () => attemptSelectCase(nextIdx, false));
    document.getElementById('btn-go-finder').addEventListener('click', openFinderModal);
  }

  /* ==========================================================================
     SIGN UP, SIGN IN & ANTI-FRAUD AFFILIATE DASHBOARD
     ========================================================================== */
  function switchAuthTab(mode) {
    authTabMode = mode;
    document.getElementById('reg-error-msg').textContent = '';
    document.getElementById('login-error-msg').textContent = '';

    if (mode === 'signin') {
      elTabBtnSignin.classList.add('active');
      elTabBtnSignup.classList.remove('active');
      elRegForm.style.display = 'none';
      elLoginForm.style.display = 'flex';
    } else {
      elTabBtnSignup.classList.add('active');
      elTabBtnSignin.classList.remove('active');
      elRegForm.style.display = 'flex';
      elLoginForm.style.display = 'none';
    }
  }

  async function openAccountModal(targetMode = 'signup', customHeading = null) {
    elAccountModal.classList.add('open');
    const titleEl = document.getElementById('acc-modal-title');
    const subEl = document.getElementById('acc-modal-sub');

    if (!currentUser) {
      elAuthTabsWrap.style.display = 'grid';
      elDashboardView.style.display = 'none';
      switchAuthTab(targetMode === 'signin' ? 'signin' : 'signup');
      titleEl.textContent = customHeading || '👨‍⚕️ بوابة التسجيل ودخول الأطباء';
      subEl.textContent = 'سجّل حسابك الرسمي لفتح الـ 100 حالة طوارئ والروشتات ومكافآت الأفلييت';
    } else {
      elAuthTabsWrap.style.display = 'none';
      elRegForm.style.display = 'none';
      elLoginForm.style.display = 'none';
      elDashboardView.style.display = 'block';
      titleEl.textContent = customHeading || `👨‍⚕️ حساب ${currentUser.full_name}`;
      subEl.textContent = `صلاحية الاشتراك النشط حتى: ${currentUser.subscription_expires_at || ''} (${currentUser.days_remaining || 0} يوم متبقٍ)`;
      await renderInternAffiliateDashboard();
    }
    fetchPlatformStats();
  }

  function closeAccountModal() {
    elAccountModal.classList.remove('open');
  }

  async function handleSignUpSubmit(e) {
    e.preventDefault();
    const errEl = document.getElementById('reg-error-msg');
    const submitBtn = document.getElementById('btn-submit-reg');
    errEl.textContent = '';

    const fullName = document.getElementById('reg-name').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const specialty = document.getElementById('reg-specialty').value;
    const refCode = document.getElementById('reg-ref-code').value.trim();

    submitBtn.disabled = true;
    submitBtn.textContent = '⏳ جاري إنشاء حسابك وتفعيل الـ 14 يوماً...';

    try {
      const res = await callSupabaseRpc('signup_intern', {
        p_full_name: fullName,
        p_email: email,
        p_phone: phone,
        p_password: password,
        p_specialty: specialty,
        p_referred_by: refCode || null,
        p_device_fp: ensureDeviceFingerprint()
      });

      if (!res || !res.ok) {
        errEl.textContent = (res && res.error) || 'تعذر إنشاء الحساب، تأكد من البيانات.';
        submitBtn.disabled = false;
        submitBtn.textContent = '🚀 إنشاء الحساب وفتح الـ 100 حالة الآن';
        return;
      }

      currentUser = res.user;
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(currentUser));

      if (localStorage.getItem(STORAGE_KEYS.DEMO_CASE_FINISHED) === '1' && cases[0]) {
        await recordCompletionToSupabase(cases[0].id, 30);
      }

      syncHeaderWithUser();
      await openAccountModal('dashboard');
    } catch (err) {
      errEl.textContent = 'حدث خطأ في الاتصال بالسيرفر، حاول مرة أخرى.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = '🚀 إنشاء الحساب وفتح الـ 100 حالة الآن';
    }
  }

  async function handleSignInSubmit(e) {
    e.preventDefault();
    const errEl = document.getElementById('login-error-msg');
    const submitBtn = document.getElementById('btn-submit-login');
    errEl.textContent = '';

    const identifier = document.getElementById('login-identifier').value.trim();
    const password = document.getElementById('login-password').value;

    submitBtn.disabled = true;
    submitBtn.textContent = '⏳ جاري التحقق من الحساب...';

    try {
      const res = await callSupabaseRpc('signin_intern', {
        p_identifier: identifier,
        p_password: password,
        p_device_fp: ensureDeviceFingerprint(),
        p_transfer_device: window.__osceTransferRequested === true
      });
      window.__osceTransferRequested = false;

      const transferBox = document.getElementById('device-transfer-box');
      if (transferBox) transferBox.style.display = res && res.device_locked && res.can_transfer ? 'block' : 'none';

      if (!res || !res.ok) {
        errEl.textContent = (res && res.error) || 'بيانات الدخول غير صحيحة.';
        submitBtn.disabled = false;
        submitBtn.textContent = '🔑 دخول إلى حسابي';
        return;
      }

      currentUser = res.user;
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(currentUser));
      syncHeaderWithUser();
      await openAccountModal('dashboard');
    } catch (err) {
      errEl.textContent = 'حدث خطأ في الاتصال بالسيرفر، حاول مرة أخرى.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = '🔑 دخول إلى حسابي';
    }
  }

  async function renderInternAffiliateDashboard() {
    elDashboardView.innerHTML = `<div style="text-align:center; padding:20px; font-weight:700;">🔄 جاري مزامنة الاشتراك والدعوات من السيرفر...</div>`;

    try {
      const data = await callSupabaseRpc('get_intern_dashboard', {
        p_user_id: currentUser.id,
        p_session_token: currentUser.session_token || null,
        p_device_fp: ensureDeviceFingerprint()
      });
      if (data && data.session_invalid) {
        localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
        currentUser = null;
        syncHeaderWithUser();
        openAccountModal('signin', '🛡️ تم إغلاق الجلسة: الحساب مفتوح على جهاز آخر.');
        return;
      }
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
      const waText = `يا دكتور! سجلت على تطبيق Emtiazy (امتيازي) وعليه 100 حالة طوارئ واستقبال بالروشتات والجرعات العملية على طريقة امتيازولوجي 🩺🔥\nسجّل من الرابط ده وكمل 3 حالات عشان يتفعل اشتراكنا المجاني إحنا الاتنين:\n${shareUrl}`;

      const myQualBadge = u.is_active_qualified
        ? `<span class="status-pill-ok">✅ طبيب نشط مؤهل (أتممت ${u.completed_cases_count} حالات)</span>`
        : `<span class="status-pill-wait">⏳ أكمل ${Math.max(3 - (u.completed_cases_count || 0), 1)} حالات مختلفة لتنشيط عضويتك (${u.completed_cases_count || 0}/3)</span>`;

      const subBoxStyle =
        u.is_subscription_active === false
          ? 'background:#fef2f2; border:1.5px solid #f87171; color:#991b1b;'
          : 'background:#ecfdf5; border:1.5px solid #6ee7b7; color:#065f46;';

      const inviteesHtml =
        invitees.length === 0
          ? `<div style="font-size:0.8rem; color:#64748b; text-align:center; padding:12px;">لم يسجل أحد برابطك بعد — انسخ رابطك وشاركه على جروب واتساب دفعة الامتياز لتمديد اشتراكك مجاناً!</div>`
          : invitees
              .map((inv) => {
                let badge = '';
                if (inv.same_device_flag) {
                  badge = `<span class="status-pill-wait">⚠️ نفس الجهاز (مرفوض لمنع الاحتيال)</span>`;
                } else if (inv.is_qualified) {
                  badge = `<span class="status-pill-ok">✅ نشط ومحتسب (${inv.cases_done} حالات)</span>`;
                } else {
                  badge = `<span class="status-pill-wait">⏳ سجل وبانتظار إكمال 3 حالات (${inv.cases_done}/3)</span>`;
                }
                return `<div class="invitee-row"><span>👨‍⚕️ ${escapeHtml(inv.name)}</span>${badge}</div>`;
              })
              .join('');

      const rotOptionsHtml = (window.INTERN_ROTATIONS || [])
        .map(
          (r) =>
            `<option value="${r.id}" ${r.id === u.specialty_rotation ? 'selected' : ''}>${escapeHtml(r.label)}</option>`
        )
        .join('');

      elDashboardView.innerHTML = `
        <div class="profile-summary-card">
          <div>
            <div style="font-weight:900; font-size:0.96rem;">${escapeHtml(u.full_name)}</div>
            <div style="font-size:0.75rem; color:#64748b;">${escapeHtml(u.email)} • ${escapeHtml(u.phone)}</div>
            <div style="margin-top:6px;">${myQualBadge}</div>
          </div>
          <div style="text-align:center; padding:8px 13px; border-radius:12px; ${subBoxStyle}">
            <div style="font-size:1.15rem; font-weight:900;">${u.days_remaining || 0} يوم</div>
            <div style="font-size:0.68rem; font-weight:800;">صلاحية الاشتراك النشط</div>
            <div style="font-size:0.65rem; opacity:0.85;">ينتهي: ${escapeHtml(u.subscription_expires_at || '')}</div>
          </div>
        </div>

        <div class="input-group" style="margin-bottom:14px;">
          <label for="dash-rot-select">🏥 تغيير روتيشن الامتياز الحالي (يرتب الـ 100 حالة حسب قسمك):</label>
          <select id="dash-rot-select">${rotOptionsHtml}</select>
        </div>

        <div class="affiliate-hero-box">
          <div class="aff-title">🎁 مدّد اشتراكك ${rewardPer3 === 2 ? 'شهرين (+60 يوماً) مجاناً' : 'شهراً (+30 يوماً) مجاناً'} لكل 3 أطباء نشطين!</div>
          <div class="aff-desc">
            ${
              rewardPer3 === 2
                ? 'عندما يسجل 3 أطباء امتياز برابطك ويكمل كل منهم 3 حالات حقيقية، يضيف السيرفر لحسابك <b>+60 يوماً (شهرين كاملين مجاناً)</b> تلقائياً، وكل زميل تحته يحصل على <b>+30 يوماً مجاناً</b> عندما يفعل 3 أصدقاء!'
                : 'بصفتك مسجلاً عبر دعوة زميل، عندما تدعو 3 أصدقاء نشطين يكمل كل منهم 3 حالات حقيقية، يضيف السيرفر لحسابك <b>+30 يوماً (شهر كامل مجاناً)</b> عن كل 3 أطباء!'
            }
          </div>

          <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:900; color:#92400e; margin-bottom:4px;">
            <span>الأطباء النشطون المفعلون تحتك: ${qualifiedCnt} (كسبت +${u.free_pro_months_earned || 0} شهر)</span>
            <span>باقي ${neededForNext} للمكافأة القادمة!</span>
          </div>
          <div class="aff-progress-track">
            <div class="aff-progress-fill" style="width:${progressPct}%"></div>
          </div>

          <div class="share-link-row">
            <input type="text" class="share-link-input" id="aff-share-input" readonly value="${escapeHtml(shareUrl)}" />
            <button type="button" class="btn-copy-code" id="btn-copy-aff">📋 نسخ</button>
          </div>

          <button type="button" class="btn-whatsapp-share" id="btn-wa-aff">
            📲 مشاركة رابط الإحالة على واتساب مع دفعتك
          </button>
        </div>

        <div>
          <div style="font-size:0.84rem; font-weight:900; color:#0f172a;">👥 الأطباء المسجلون بكودك (${u.referral_code}):</div>
          <p style="font-size:0.72rem; color:#64748b;">نظام منع الاحتيال مفعل: يُستبعد التسجيل من نفس الجهاز أو الحسابات الصورية التي لم تكمل 3 حالات إكلينيكية مختلفة.</p>
          <div class="invitees-list">${inviteesHtml}</div>
        </div>

        <div style="margin-top:16px; display:flex; justify-content:space-between; align-items:center;">
          <button type="button" class="btn-primary-action" style="padding:8px 14px; font-size:0.8rem;" id="btn-back-to-cases">🩺 العودة للتدريب والـ 100 حالة</button>
          <button type="button" style="background:none; border:none; color:#dc2626; font-family:'Cairo'; font-size:0.78rem; font-weight:800; cursor:pointer;" id="btn-logout-user">تسجيل الخروج (Sign Out)</button>
        </div>
      `;

      document.getElementById('dash-rot-select').addEventListener('change', async (ev) => {
        const newRot = ev.target.value;
        try {
          const res = await callSupabaseRpc('update_intern_specialty', {
            p_user_id: currentUser.id,
            p_specialty: newRot
          });
          if (res && res.ok && res.user) {
            currentUser = res.user;
            localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(currentUser));
            syncHeaderWithUser();
          }
        } catch (e) {}
      });

      document.getElementById('btn-copy-aff').addEventListener('click', (ev) => {
        navigator.clipboard.writeText(shareUrl);
        ev.target.textContent = '✅ تم النسخ!';
        setTimeout(() => (ev.target.textContent = '📋 نسخ'), 2000);
      });

      document.getElementById('btn-wa-aff').addEventListener('click', () => {
        window.open(`https://wa.me/?text=${encodeURIComponent(waText)}`, '_blank');
      });

      document.getElementById('btn-back-to-cases').addEventListener('click', closeAccountModal);

      document.getElementById('btn-logout-user').addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
        currentUser = null;
        syncHeaderWithUser();
        startCase(0, false);
        openAccountModal('signin');
      });
    } catch (e) {
      elDashboardView.innerHTML = `<div style="color:#dc2626; padding:14px;">تعذر جلب البيانات حالياً، تأكد من الاتصال بالإنترنت.</div>`;
    }
  }

  /* ==========================================================================
     GLOBAL EVENT BINDINGS
     ========================================================================== */
  function bindGlobalEvents() {
    // Prominent Header Sign Up / Sign In Buttons
    const btnHeaderSignup = document.getElementById('btn-header-signup');
    const btnHeaderSignin = document.getElementById('btn-header-signin');
    if (btnHeaderSignup) btnHeaderSignup.addEventListener('click', () => openAccountModal('signup'));
    if (btnHeaderSignin) btnHeaderSignin.addEventListener('click', () => openAccountModal('signin'));

    // Modal Auth Switcher Tabs
    elTabBtnSignup.addEventListener('click', () => switchAuthTab('signup'));
    elTabBtnSignin.addEventListener('click', () => switchAuthTab('signin'));

    // Logged-in Header Account Button
    document.getElementById('btn-open-account').addEventListener('click', () => openAccountModal('dashboard'));
    document.getElementById('btn-close-account').addEventListener('click', closeAccountModal);
    elAccountModal.addEventListener('click', (e) => {
      if (e.target === elAccountModal) closeAccountModal();
    });

    // Forms
    elRegForm.addEventListener('submit', handleSignUpSubmit);
    elLoginForm.addEventListener('submit', handleSignInSubmit);
    const btnTransfer = document.getElementById('btn-confirm-transfer');
    if (btnTransfer) {
      btnTransfer.addEventListener('click', () => {
        if (!confirm('سيتم نقل الحساب لهذا الهاتف وإغلاقه نهائياً على الهاتف القديم، ولن تستطيع النقل مرة أخرى قبل 90 يوماً. متأكد؟')) return;
        window.__osceTransferRequested = true;
        elLoginForm.requestSubmit();
      });
    }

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

    // Contact Us & Feature Suggestion Modal
    const elContactModal = document.getElementById('contact-modal');
    const elContactForm = document.getElementById('contact-feedback-form');
    const elFbGuestFields = document.getElementById('fb-guest-fields');
    document.getElementById('btn-open-contact').addEventListener('click', () => {
      if (currentUser) {
        if (elFbGuestFields) elFbGuestFields.style.display = 'none';
      } else {
        if (elFbGuestFields) elFbGuestFields.style.display = 'grid';
      }
      document.getElementById('fb-status-msg').textContent = '';
      elContactModal.classList.add('open');
    });
    document.getElementById('btn-close-contact').addEventListener('click', () => {
      elContactModal.classList.remove('open');
    });
    elContactModal.addEventListener('click', (e) => {
      if (e.target === elContactModal) elContactModal.classList.remove('open');
    });
    elContactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const statusEl = document.getElementById('fb-status-msg');
      const btn = document.getElementById('btn-submit-feedback');
      btn.disabled = true;
      btn.textContent = '⏳ جاري الإرسال...';
      statusEl.textContent = '';
      try {
        const docName = currentUser
          ? currentUser.full_name
          : document.getElementById('fb-name').value.trim();
        const docContact = currentUser
          ? `${currentUser.phone || ''} | ${currentUser.email || ''}`
          : document.getElementById('fb-contact').value.trim();

        const res = await callSupabaseRpc('submit_intern_feedback', {
          p_user_id: currentUser ? currentUser.id : null,
          p_doctor_name: docName,
          p_contact_info: docContact,
          p_category: document.getElementById('fb-category').value,
          p_message: document.getElementById('fb-message').value.trim()
        });
        if (res && res.ok) {
          statusEl.style.color = '#059669';
          statusEl.textContent = '✅ تم استلام رسالتك بنجاح! شكراً لمساهمتك في تطوير التطبيق.';
          document.getElementById('fb-message').value = '';
          setTimeout(() => elContactModal.classList.remove('open'), 1500);
        } else {
          statusEl.style.color = '#dc2626';
          statusEl.textContent = (res && res.error) || 'تعذر الإرسال، حاول مرة أخرى.';
        }
      } catch (err) {
        statusEl.style.color = '#dc2626';
        statusEl.textContent = 'حدث خطأ في الاتصال، حاول مرة أخرى.';
      } finally {
        btn.disabled = false;
        btn.textContent = '📩 إرسال الاقتراح لإدارة التطبيق';
      }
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
