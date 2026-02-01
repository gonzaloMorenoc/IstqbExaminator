/**
 * Main application logic for the Exam Application
 */

const PASS_PERCENT = 0.65;
let QUESTIONS = [];
let ANSWER_KEY = new Map();
let STATE = {};

let STORAGE_KEY = "";
let HISTORY_KEY = "";
const THEME_KEY = "exam_theme";
const DEFAULT_SECONDS = 60 * 60;
let CURRENT_CERT_ID = null;
let CURRENT_EXAM_ID = null;

// DOM Elements
let elExam, elTimeText, elBtnPlay, elBtnPause, elBtnCorrect, elBtnReset, elSearch, elLockNote, elBtnTheme, elResults, elScoreLine, elKpiOk, elKpiBad, elKpiNa, elResultsNote, elBadgeCount, elBadgeAnswered, elBadgePoints, elBtnSwitchExam, elBtnGoTop, elBtnLang, elBtnStats, elBtnExamView, elExamView, elStatsView, elAttemptsList, elFullHistoryList, elBtnExportHistory, elBtnClearHistory, elProgressBar, elNavGrid, elBtnWeaknessExam, elBtnMode;
let elBtnMenuToggle, elBtnCloseMenu, elMenuOverlay, elMenuDrawer;
let elInitScreen, elInitTitle, elInitSubtitle, elCertificationList;

function initElements() {
    elExam = document.getElementById("exam");
    elTimeText = document.getElementById("timeText");
    elBtnPlay = document.getElementById("btnPlay");
    elBtnPause = document.getElementById("btnPause");
    elBtnCorrect = document.getElementById("btnCorrect");
    elBtnReset = document.getElementById("btnReset");
    elSearch = document.getElementById("search");
    elLockNote = document.getElementById("lockNote");
    elBtnTheme = document.getElementById("btnTheme");
    elResults = document.getElementById("results");
    elScoreLine = document.getElementById("scoreLine");
    elKpiOk = document.getElementById("kpiOk");
    elKpiBad = document.getElementById("kpiBad");
    elKpiNa = document.getElementById("kpiNa");
    elResultsNote = document.getElementById("resultsNote");
    elBadgeCount = document.getElementById("badgeCount");
    elBadgeAnswered = document.getElementById("badgeAnswered");
    elBadgePoints = document.getElementById("badgePoints");
    elBtnSwitchExam = document.getElementById("btnSwitchExam");
    elBtnGoTop = document.getElementById("btnGoTop");
    elBtnLang = document.getElementById("btnLang");
    elBtnStats = document.getElementById("btnStats");
    elBtnExamView = document.getElementById("btnExamView");
    elExamView = document.getElementById("examView");
    elStatsView = document.getElementById("statsView");
    elAttemptsList = document.getElementById("attemptsList");
    elFullHistoryList = document.getElementById("fullHistoryList");
    elBtnExportHistory = document.getElementById("btnExportHistory");
    elBtnClearHistory = document.getElementById("btnClearHistory");
    elProgressBar = document.getElementById("progressBar");
    elNavGrid = document.getElementById("navGrid");
    elBtnWeaknessExam = document.getElementById("btnWeaknessExam");
    elBtnMode = document.getElementById("btnMode");

    // Menu
    elBtnMenuToggle = document.getElementById("btnMenuToggle");
    elBtnCloseMenu = document.getElementById("btnCloseMenu");
    elMenuOverlay = document.getElementById("menuOverlay");
    elMenuDrawer = document.getElementById("menuDrawer");

    // Init Screen
    elInitScreen = document.getElementById("initScreen");
    elInitTitle = document.getElementById("initTitle");
    elInitSubtitle = document.getElementById("initSubtitle");
    elCertificationList = document.getElementById("certificationList");
}

// Initial selection
initElements();

let timerHandle = null;
let evolutionChart = null;
let topicChart = null;

// Intersection Observer for highlighting current question in navigation
let navObserver = null;

/**
 * Event Listeners
 */
function setupEventListeners() {
    elBtnPlay.addEventListener("click", startTimer);
    elBtnPause.addEventListener("click", pauseTimer);
    elBtnCorrect.addEventListener("click", async () => {
        const unansweredCount = QUESTIONS.length - Object.values(STATE.answers).filter(v =>
            Array.isArray(v) ? v.length > 0 : !!v
        ).length;

        let confirmMsg = unansweredCount > 0
            ? t('confirm_grade_unanswered', { n: unansweredCount })
            : t('confirm_grade_all');

        if (await showModal({ title: t('btn_correct'), message: confirmMsg, icon: '✅' })) {
            STATE.locked = true;
            STATE.corrected = true;
            STATE.timerRunning = false;
            saveState(STATE);
            applyLockUI(STATE);
            applyCorrectionUI(QUESTIONS, ANSWER_KEY, STATE);
            showResults();
        }
    });
    elBtnReset.addEventListener("click", async () => {
        if (await showModal({ title: t('btn_reset_tooltip'), message: t('confirm_reset'), icon: '♻' })) {
            STATE = makeInitialState(QUESTIONS);
            saveState(STATE);
            loadExam(CURRENT_CERT_ID, CURRENT_EXAM_ID);
        }
    });
    elBtnTheme.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "light" ? "dark" : "light");
    });
    elBtnLang.addEventListener("click", () => {
        setLanguage(currentLang === 'es' ? 'en' : 'es');
    });
    elBtnStats.addEventListener("click", showStatsView);
    elBtnExamView.addEventListener("click", showExamView);
    elBtnClearHistory.addEventListener("click", () => {
        if (confirm(t('confirm_delete_all'))) {
            Object.keys(CERTIFICATIONS).forEach(id => {
                localStorage.removeItem(`exam_history_${id}`);
            });
            renderHistory();
            updateDashboard();
        }
    });
    elSearch.addEventListener("input", () => applySearchFilter(QUESTIONS));
    elBtnGoTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    elBtnSwitchExam.addEventListener("click", showExamSwitcher);
    elBtnSwitchExam.addEventListener("click", showExamSwitcher);
    elBtnExportHistory.addEventListener("click", exportCompleteHistory);
    elBtnWeaknessExam.addEventListener("click", startWeaknessExam);
    elBtnMode.addEventListener("click", toggleMode);

    // Menu logic
    elBtnMenuToggle.addEventListener("click", openMenu);
    elBtnCloseMenu.addEventListener("click", closeMenu);
    elMenuOverlay.addEventListener("click", closeMenu);

    // Auto-close menu when clicking any menu item
    document.querySelectorAll(".menu-item").forEach(item => {
        item.addEventListener("click", closeMenu);
    });

    // Setup intersection observer
    navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const qNum = entry.target.id.replace('q', '');
                updateNavHighlight(qNum);
            }
        });
    }, { threshold: 0.5 });
}

function openMenu() {
    elMenuOverlay.classList.remove("hidden");
    setTimeout(() => elMenuOverlay.classList.add("show"), 10);
    elMenuDrawer.classList.add("open");
}

function closeMenu() {
    elMenuOverlay.classList.remove("show");
    elMenuDrawer.classList.remove("open");
    setTimeout(() => {
        if (!elMenuDrawer.classList.contains("open")) {
            elMenuOverlay.classList.add("hidden");
        }
    }, 300);
}

/**
 * State Management
 */
function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch { return null; }
}

function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function makeInitialState(questions) {
    return {
        mode: 'exam', // 'exam' or 'study'
        answers: {},
        flagged: {}, // New: Tracking flagged questions
        remainingSeconds: DEFAULT_SECONDS,
        timerRunning: false,
        locked: false,
        corrected: false,
        historySaved: false,
        isWeaknessExam: false,
        lastTickAt: null,
        questionsMeta: { count: questions.length }
    };
}

async function toggleMode() {
    if (await showModal({ title: t('btn_mode_tooltip'), message: t('confirm_change_mode'), icon: '⏱' })) {
        const newMode = STATE.mode === 'study' ? 'exam' : 'study';
        STATE = makeInitialState(QUESTIONS);
        STATE.mode = newMode;
        saveState(STATE);
        loadExam(CURRENT_EXAM_ID);
    }
}

function updateModeUI() {
    const targetMode = STATE.mode === 'study' ? 'exam' : 'study';
    // Update Menu Item (Icon and Label)
    const elIcon = elBtnMode.querySelector('.icon');
    const elLabel = document.getElementById('lblMode');

    if (elIcon && elLabel) {
        elIcon.innerHTML = targetMode === 'study' ? t('btn_mode_study') : t('btn_mode_exam');
        elLabel.textContent = targetMode === 'study' ? t('mode_study_active') : t('mode_exam_active');
    }

    // Tooltips
    const tooltipText = targetMode === 'study' ? t('mode_study_active') : t('mode_exam_active');
    elBtnMode.title = `${t('btn_mode_tooltip')} → ${tooltipText}`;

    if (STATE.mode === 'study') {
        document.body.classList.add('mode-study');

        if (elTimeText) elTimeText.style.visibility = 'hidden';
        const elSmall = document.querySelector('.timer small');
        if (elSmall) elSmall.style.visibility = 'hidden';

        if (elBtnPlay) elBtnPlay.style.display = 'none';
        if (elBtnPause) elBtnPause.style.display = 'none';
        // In study mode, keep Correct button visible to allow finishing/saving session
        if (elBtnCorrect) elBtnCorrect.style.display = '';

        // In study mode, ensure explanations are visible if answered
        QUESTIONS.forEach(q => gradeQuestionImmediate(q, QUESTIONS, ANSWER_KEY, STATE));

    } else {
        document.body.classList.remove('mode-study');

        if (elTimeText) elTimeText.style.visibility = 'visible';
        const elSmall = document.querySelector('.timer small');
        if (elSmall) elSmall.style.visibility = 'visible';

        if (elBtnPlay) elBtnPlay.style.display = '';
        if (elBtnPause) elBtnPause.style.display = '';
        if (elBtnCorrect) elBtnCorrect.style.display = '';
    }
}

/**
 * Application Core
 */
function init() {
    migrateLegacyHistory();
    setupEventListeners();
    const savedCertId = localStorage.getItem("current_cert_id");
    const savedExamId = localStorage.getItem("current_exam_id");

    if (savedCertId && CERTIFICATIONS[savedCertId] && savedExamId && EXAMS[savedExamId]) {
        loadExam(savedCertId, savedExamId);
        elInitScreen.classList.add("hidden");
    } else {
        showCertificationSelector();
    }

    initTheme();
    updateUIStrings();
    renderHistory();
    validateParsedData();
}

function migrateLegacyHistory() {
    console.log("Checking for legacy history...");
    // Migrate old exam-based history to certification-based history
    Object.keys(EXAMS).forEach(examId => {
        const legacyKey = `exam_history_${examId}`;
        const legacyData = localStorage.getItem(legacyKey);
        if (legacyData) {
            try {
                const history = JSON.parse(legacyData);
                if (!Array.isArray(history) || history.length === 0) {
                    localStorage.removeItem(legacyKey);
                    return;
                }
                const certId = EXAMS[examId].certId;
                if (certId) {
                    const certKey = `exam_history_${certId}`;
                    const currentCertHistory = JSON.parse(localStorage.getItem(certKey) || "[]");

                    // Ensure items have the correct meta
                    const processedLegacy = history.map(h => ({ ...h, examId: h.examId || examId, certId: certId }));

                    // Merge and filter duplicates by ID
                    const merged = [...processedLegacy, ...currentCertHistory];
                    const seen = new Set();
                    const unique = merged.filter(h => {
                        if (seen.has(h.id)) return false;
                        seen.add(h.id);
                        return true;
                    });

                    localStorage.setItem(certKey, JSON.stringify(unique));
                    localStorage.removeItem(legacyKey);
                    console.log(`✅ Migrated ${processedLegacy.length} attempts from ${examId} to certification ${certId}`);
                }
            } catch (e) {
                console.error("❌ Migration failed for", examId, e);
            }
        }
    });
}

function showCertificationSelector() {
    elInitScreen.classList.remove("hidden");
    elInitTitle.textContent = t('init_title');
    elInitSubtitle.textContent = t('init_subtitle');

    const fullHistory = getAllHistory();

    elCertificationList.innerHTML = "";
    Object.keys(CERTIFICATIONS).forEach(id => {
        const cert = CERTIFICATIONS[id];
        const card = document.createElement("div");
        card.className = "cert-card";

        // Get attempt count for this certification including external history
        const certAttempts = fullHistory.filter(h => h.certId === id).length;
        const attemptLabel = certAttempts > 0
            ? t('stats_attempts', { n: certAttempts })
            : t('no_stats_attempts');

        card.innerHTML = `
            <div class="cert-icon">${cert.icon || '📝'}</div>
            <div class="cert-name">${cert.name}</div>
            <div class="cert-desc">${cert.desc || ''}</div>
            <div class="cert-stats">${attemptLabel}</div>
        `;

        card.onclick = () => {
            if (cert.exams && cert.exams.length > 1) {
                showExamSelector(id);
            } else if (cert.exams && cert.exams.length === 1) {
                selectExam(id, cert.exams[0]);
            } else {
                alert("No exams available for this certification yet.");
            }
        };
        elCertificationList.appendChild(card);
    });
}

function showExamSelector(certId) {
    const cert = CERTIFICATIONS[certId];
    elInitTitle.textContent = cert.name;
    elInitSubtitle.textContent = t('select_exam');

    const fullHistory = getAllHistory();

    elCertificationList.innerHTML = "";

    // Back button
    const backBtn = document.createElement("button");
    backBtn.className = "btn-back";
    backBtn.innerHTML = "← " + t('btn_back');
    backBtn.onclick = showCertificationSelector;
    elCertificationList.appendChild(backBtn);

    cert.exams.forEach(examId => {
        const exam = EXAMS[examId];
        if (!exam) return;

        const card = document.createElement("div");
        card.className = "cert-card exam-subcard";

        // Get attempt count for this specific exam
        const examAttempts = fullHistory.filter(h => h.examId === examId).length;
        const attemptLabel = examAttempts > 0
            ? t('stats_attempts', { n: examAttempts })
            : t('no_stats_attempts');

        card.innerHTML = `
            <div class="cert-icon small">📄</div>
            <div class="cert-name">${exam.name}</div>
            <div class="cert-desc">${exam.desc || ''}</div>
            <div class="cert-stats">${attemptLabel}</div>
        `;

        card.onclick = () => {
            selectExam(certId, examId);
        };
        elCertificationList.appendChild(card);
    });
}

function selectExam(certId, examId) {
    // Animation
    const cards = elCertificationList.querySelectorAll('.cert-card');
    cards.forEach(c => {
        if (c.querySelector('.cert-name').textContent === EXAMS[examId].name) {
            c.style.transform = "scale(0.95)";
            c.style.opacity = "0.7";
        }
    });

    setTimeout(() => {
        elInitScreen.classList.add("hidden");
        loadExam(certId, examId);
    }, 300);
}

function showExamSwitcher() {
    showCertificationSelector();
    closeMenu();
}

function loadExam(certId, examId) {
    if (!CERTIFICATIONS[certId] || !EXAMS[examId]) {
        showCertificationSelector();
        return;
    }

    CURRENT_CERT_ID = certId;
    CURRENT_EXAM_ID = examId;

    localStorage.setItem("current_cert_id", certId);
    localStorage.setItem("current_exam_id", examId);

    STORAGE_KEY = `exam_state_${examId}`;
    HISTORY_KEY = `exam_history_${certId}`;

    const examData = EXAMS[examId];
    QUESTIONS = parseExam(examData.text);
    ANSWER_KEY = parseAnswerKey(examData.answers);

    document.querySelector("header h1").textContent = examData.name;

    const saved = loadState();
    if (saved && saved.questionsMeta && saved.questionsMeta.count === QUESTIONS.length) {
        STATE = saved;
        if (!STATE.mode) STATE.mode = 'exam';
        if (STATE.timerRunning && typeof STATE.lastTickAt === "number") {
            const now = Date.now();
            const deltaSec = Math.floor((now - STATE.lastTickAt) / 1000);
            if (deltaSec > 0) {
                STATE.remainingSeconds = clamp(STATE.remainingSeconds - deltaSec, 0, DEFAULT_SECONDS);
                STATE.lastTickAt = now;
                if (STATE.remainingSeconds === 0) {
                    STATE.timerRunning = false;
                    STATE.lastTickAt = null;
                    STATE.locked = true;
                }
                saveState(STATE);
            }
        }
    } else {
        STATE = makeInitialState(QUESTIONS);
        saveState(STATE);
    }

    if (timerHandle) clearInterval(timerHandle);
    renderExam(QUESTIONS, ANSWER_KEY, STATE);
    renderNavGrid(QUESTIONS, STATE); // New: Initial nav grid render
    setTimerText();
    applyLockUI(STATE);
    updateProgressBar(QUESTIONS, STATE); // New: Initial progress update

    if (STATE.timerRunning && !STATE.locked) {
        elBtnPlay.disabled = true;
        elBtnPause.disabled = false;
        timerHandle = setInterval(tickTimer, 250);
    }

    hideResults();
    elSearch.value = "";
    updateBadges(QUESTIONS, STATE);
    renderHistory();
    updateModeUI();
}

/**
 * UI Rendering
 */
function renderExam(questions, answerKey, state) {
    elExam.innerHTML = "";
    const frag = document.createDocumentFragment();
    for (const q of questions) {
        const qEl = document.createElement("section");
        qEl.className = "question";
        qEl.id = `q${q.number}`;
        qEl.innerHTML = `
      <div class="qhead">
        <div style="flex:1">
          <div style="display:flex; align-items:center; gap:12px; margin-bottom:4px;">
            <div class="qnum">${t('pregunta')} ${q.number}</div>
            <button class="btn-flag ${state.flagged && state.flagged[q.number] ? 'active' : ''}" 
                    data-q="${q.number}" title="${t('btn_flag_mark')}">
              ${state.flagged && state.flagged[q.number] ? t('btn_flag_marked') : t('btn_flag_mark')}
            </button>
          </div>
          <p class="qtext">${escapeHtml(q.stem).replace(/\n/g, "<br>")}</p>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
          <div class="qpoints">${q.points} ${t('ptos')}</div>
          <div class="status na" id="status${q.number}">⚪ <span>${t('sin_corregir')}</span></div>
        </div>
      </div>
      <fieldset>
        <legend class="sr-only">Respuestas</legend>
        <div class="options" id="opts${q.number}"></div>
        <div class="correct-answer" id="correct${q.number}">
          <strong>Correcta:</strong> <span class="caText"></span>
        </div>
        ${hasExplanation(CURRENT_EXAM_ID, q.number) ? `
        <button class="btn-explanation" id="btnExpl${q.number}" data-q="${q.number}" style="display:none;">
          ${currentLang === 'en' ? '📖 View Explanation' : '📖 Ver Explicación'}
        </button>
        <div class="explanation" id="expl${q.number}"></div>
        ` : ''}
      </fieldset>
    `;
        const optsDiv = qEl.querySelector(`#opts${q.number}`);
        for (const o of q.options) {
            const opt = document.createElement("div");
            opt.className = "opt";
            const input = document.createElement("input");
            input.type = q.multiple ? "checkbox" : "radio";
            input.name = `q_${q.number}`;
            input.value = o.letter;
            input.disabled = state.locked;
            const saved = state.answers[q.number];
            if (q.multiple) input.checked = Array.isArray(saved) && saved.includes(o.letter);
            else input.checked = saved === o.letter;
            input.onclick = () => onAnswerChange(q, o.letter, input.checked);
            const lbl = document.createElement("label");
            lbl.innerHTML = `<span class="letter">${o.letter}.</span> ${escapeHtml(o.text)}`;
            opt.appendChild(input);
            opt.appendChild(lbl);
            optsDiv.appendChild(opt);
        }
        frag.appendChild(qEl);
        navObserver.observe(qEl);
    }
    elExam.appendChild(frag);

    // Setup flag clicks
    elExam.querySelectorAll('.btn-flag').forEach(btn => {
        btn.onclick = (e) => {
            const qNum = btn.dataset.q;
            toggleFlag(qNum);
            e.preventDefault();
        };
    });

    // Setup explanation clicks
    elExam.querySelectorAll('.btn-explanation').forEach(btn => {
        btn.onclick = (e) => {
            const qNum = parseInt(btn.dataset.q);
            toggleExplanation(qNum);
            e.preventDefault();
        };
    });

    if (state.corrected) applyCorrectionUI(questions, answerKey, state);
    applyLockUI(state);
    updateBadges(questions, state);
}

function onAnswerChange(q, letter, checked) {
    if (q.multiple) {
        const current = Array.isArray(STATE.answers[q.number]) ? [...STATE.answers[q.number]] : [];
        const idx = current.indexOf(letter);
        if (checked && idx === -1) current.push(letter);
        if (!checked && idx !== -1) current.splice(idx, 1);
        current.sort();
        STATE.answers[q.number] = current;
    } else {
        STATE.answers[q.number] = letter;
    }

    if (STATE.mode === 'study') {
        gradeQuestionImmediate(q, QUESTIONS, ANSWER_KEY, STATE);
    } else {
        if (STATE.corrected) {
            STATE.corrected = false;
            hideResults();
            resetPerQuestionStatusUI();
        }
    }

    saveState(STATE);
    updateBadges(QUESTIONS, STATE);
    updateProgressBar(QUESTIONS, STATE);
    updateNavGridStatus(q.number, true);
}

function gradeQuestionImmediate(q, questions, answerKey, state) {
    const correct = answerKey.get(q.number);
    const user = state.answers[q.number];
    const statusEl = document.getElementById(`status${q.number}`);
    const correctBox = document.getElementById(`correct${q.number}`);
    const explBtn = document.getElementById(`btnExpl${q.number}`);

    if (!statusEl || !correctBox) return;

    let isCorrect = false;
    let hasAnswered = false;

    if (q.multiple) {
        hasAnswered = Array.isArray(user) && user.length > 0;
        if (hasAnswered) {
            const userStr = [...user].sort().join("").toUpperCase();
            isCorrect = userStr === String(correct).toUpperCase();
        }
    } else {
        hasAnswered = !!user;
        if (hasAnswered) {
            isCorrect = String(user).toUpperCase() === String(correct).toUpperCase();
        }
    }

    if (hasAnswered) {
        statusEl.className = "status";
        if (isCorrect) {
            statusEl.classList.add("ok");
            statusEl.innerHTML = `✅ <span>${t('correcta')}</span>`;
            correctBox.style.display = 'none';
        } else {
            statusEl.classList.add("bad");
            statusEl.innerHTML = `❌ <span>${t('incorrecta')}</span>`;

            correctBox.querySelector(".caText").textContent = String(correct).split("").join(", ");
            correctBox.querySelector("strong").textContent = t('ca_label');
            correctBox.style.display = "block";
        }

        if (explBtn && hasExplanation(CURRENT_EXAM_ID, q.number)) {
            explBtn.style.display = 'inline-flex';
            const explDiv = document.getElementById(`expl${q.number}`);
            if (explDiv && !explDiv.classList.contains('show')) {
                renderExplanation(q.number, explDiv);
                explDiv.classList.add('show');
                // Update button text to "Hide"
                const labels = currentLang === 'en' ? { hide: '📖 Hide Explanation' } : { hide: '📖 Ocultar Explicación' };
                explBtn.textContent = labels.hide;
            }
        }
    } else {
        statusEl.className = "status na";
        statusEl.innerHTML = `⚪ <span>${t('sin_corregir')}</span>`;
        correctBox.style.display = 'none';
        if (explBtn) explBtn.style.display = 'none';

        // Also hide explanation if un-answered
        const explDiv = document.getElementById(`expl${q.number}`);
        if (explDiv) {
            explDiv.classList.remove('show');
            explDiv.innerHTML = ''; // Clear content
        }
    }
}


function toggleFlag(qNum) {
    if (STATE.locked) return;
    if (!STATE.flagged) STATE.flagged = {};
    STATE.flagged[qNum] = !STATE.flagged[qNum];

    const btn = elExam.querySelector(`.btn-flag[data-q="${qNum}"]`);
    if (btn) {
        btn.classList.toggle('active', STATE.flagged[qNum]);
        btn.innerHTML = STATE.flagged[qNum] ? t('btn_flag_marked') : t('btn_flag_mark');
    }

    saveState(STATE);
    updateNavGridStatus(qNum);
}

function toggleExplanation(qNum) {
    const explDiv = document.getElementById(`expl${qNum}`);
    const btn = document.getElementById(`btnExpl${qNum}`);

    if (!explDiv || !btn) return;

    // Localized button labels
    const btnLabels = {
        es: {
            show: '📖 Ver Explicación',
            hide: '📖 Ocultar Explicación'
        },
        en: {
            show: '📖 View Explanation',
            hide: '📖 Hide Explanation'
        }
    };

    const labels = btnLabels[currentLang] || btnLabels.es;

    if (explDiv.classList.contains('show')) {
        explDiv.classList.remove('show');
        btn.textContent = labels.show;
    } else {
        // Render explanation if not already rendered
        if (!explDiv.innerHTML) {
            renderExplanation(qNum, explDiv);
        }
        explDiv.classList.add('show');
        btn.textContent = labels.hide;
    }
}

function renderExplanation(qNum, container) {
    const explanation = getExplanation(CURRENT_EXAM_ID, qNum);
    if (!explanation) return;

    const section = getSyllabusSection(explanation.syllabusRef);
    const sectionTitle = section ? (currentLang === 'es' ? section.title : section.titleEN) : '';

    // Get localized text
    const explText = getLocalizedText(explanation.text, currentLang);
    const explKeyPoints = getLocalizedText(explanation.keyPoints, currentLang);
    const explQuote = getLocalizedText(explanation.syllabusQuote, currentLang);

    // Localized labels
    const labels = {
        es: {
            header: '💡 Explicación',
            section: '📚 Sección',
            keyPoints: '🔑 Puntos Clave',
            quote: '📖 Cita del Syllabus'
        },
        en: {
            header: '💡 Explanation',
            section: '📚 Section',
            keyPoints: '🔑 Key Points',
            quote: '📖 Syllabus Quote'
        }
    };

    const label = labels[currentLang] || labels.es;

    let html = `
        <div class="explanation-header">
            ${label.header}
        </div>
        <div class="explanation-text">${explText}</div>
    `;

    if (explanation.syllabusRef && sectionTitle) {
        html += `
            <div class="explanation-syllabus">
                ${label.section} ${explanation.syllabusRef}: ${sectionTitle}
            </div>
        `;
    }

    if (explKeyPoints && explKeyPoints.length > 0) {
        html += `
            <details class="explanation-keypoints">
                <summary>${label.keyPoints}</summary>
                <ul>
                    ${explKeyPoints.map(point => `<li>${point}</li>`).join('')}
                </ul>
            </details>
        `;
    }

    // Show syllabus quote in current language
    if (explQuote) {
        html += `
            <details class="explanation-keypoints" style="margin-top: 8px;">
                <summary>${label.quote}</summary>
                <div style="padding: 8px 0; font-style: italic; color: var(--muted);">
                    "${explQuote}"
                </div>
            </details>
        `;
    }

    container.innerHTML = html;
}

function updateProgressBar(questions, state) {
    const answered = questions.reduce((acc, q) => {
        const v = state.answers[q.number];
        if (q.multiple) return acc + ((Array.isArray(v) && v.length) ? 1 : 0);
        return acc + (typeof v === "string" && v ? 1 : 0);
    }, 0);

    const pct = questions.length > 0 ? (answered / questions.length) * 100 : 0;
    elProgressBar.style.width = `${pct}%`;
}

function renderNavGrid(questions, state) {
    elNavGrid.innerHTML = "";
    questions.forEach(q => {
        const item = document.createElement("div");
        item.className = "nav-item";
        item.id = `nav-q${q.number}`;
        item.textContent = q.number;

        // Initial status
        const ans = state.answers[q.number];
        const isAnswered = q.multiple ? (Array.isArray(ans) && ans.length > 0) : (!!ans);
        if (isAnswered) item.classList.add("answered");
        if (state.flagged && state.flagged[q.number]) item.classList.add("flagged");

        item.onclick = () => {
            const el = document.getElementById(`q${q.number}`);
            if (el) {
                const offset = 140; // Space for the header/bar
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = el.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        };
        elNavGrid.appendChild(item);
    });
}

function updateNavGridStatus(qNum, answered) {
    const item = document.getElementById(`nav-q${qNum}`);
    if (!item) return;

    if (answered !== undefined) {
        item.classList.toggle("answered", answered);
    }
    if (STATE.flagged) {
        item.classList.toggle("flagged", !!STATE.flagged[qNum]);
    }
}

function updateNavHighlight(activeQNum) {
    elNavGrid.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('current', item.id === `nav-q${activeQNum}`);
    });
}

function updateBadges(questions, state) {
    const answered = questions.reduce((acc, q) => {
        const v = state.answers[q.number];
        if (q.multiple) return acc + ((Array.isArray(v) && v.length) ? 1 : 0);
        return acc + (typeof v === "string" && v ? 1 : 0);
    }, 0);

    const totalPoints = questions.reduce((acc, q) => acc + (q.points || 1), 0);

    elBadgeCount.textContent = `${t('badge_questions')}: ${questions.length}`;
    elBadgeAnswered.textContent = `${t('badge_answered')}: ${answered}/${questions.length}`;
    elBadgePoints.textContent = `${t('badge_total_points')}: ${totalPoints}`;
}

/**
 * Timer Logic
 */
function setTimerText() {
    elTimeText.textContent = formatMMSS(STATE.remainingSeconds);
    if (STATE.remainingSeconds <= 60 && STATE.remainingSeconds > 0) {
        elTimeText.style.color = "var(--warn)";
    } else if (STATE.remainingSeconds === 0) {
        elTimeText.style.color = "var(--bad)";
    } else {
        elTimeText.style.color = "";
    }
}

function startTimer() {
    if (STATE.locked) return;
    if (STATE.timerRunning) return;

    STATE.timerRunning = true;
    STATE.lastTickAt = Date.now();
    saveState(STATE);

    elBtnPlay.disabled = true;
    elBtnPause.disabled = false;

    if (timerHandle) clearInterval(timerHandle);
    timerHandle = setInterval(tickTimer, 250);
}

function pauseTimer() {
    if (!STATE.timerRunning) return;
    tickTimer();

    STATE.timerRunning = false;
    STATE.lastTickAt = null;
    saveState(STATE);

    elBtnPlay.disabled = STATE.locked;
    elBtnPause.disabled = true;

    if (timerHandle) {
        clearInterval(timerHandle);
        timerHandle = null;
    }
}

function tickTimer() {
    if (!STATE.timerRunning || STATE.locked) return;

    const now = Date.now();
    const last = STATE.lastTickAt ?? now;
    const deltaSec = Math.floor((now - last) / 1000);

    if (deltaSec <= 0) return;

    STATE.remainingSeconds = clamp(STATE.remainingSeconds - deltaSec, 0, DEFAULT_SECONDS);
    STATE.lastTickAt = last + deltaSec * 1000;

    if (STATE.remainingSeconds === 0) {
        STATE.timerRunning = false;
        STATE.lastTickAt = null;
        STATE.locked = true;

        if (timerHandle) {
            clearInterval(timerHandle);
            timerHandle = null;
        }

        saveState(STATE);
        applyLockUI(STATE);
        setTimerText();

        elBtnPlay.disabled = true;
        elBtnPause.disabled = true;
        elLockNote.textContent = t('lock_timeout');
        elBtnCorrect.focus();
        return;
    }

    saveState(STATE);
    setTimerText();
}

function applyLockUI(state) {
    const inputs = document.querySelectorAll("#exam input");
    inputs.forEach(inp => inp.disabled = state.locked);

    const sections = document.querySelectorAll(".question");
    sections.forEach(s => s.classList.toggle("locked", state.locked));

    elBtnPlay.disabled = state.locked || state.timerRunning;
    elBtnPause.disabled = state.locked || !state.timerRunning;

    if (state.locked) {
        elLockNote.textContent = t('lock_manual');
    } else {
        elLockNote.textContent = state.timerRunning ? t('timer_running') : t('timer_paused');
    }
}

/**
 * Grading and Results
 */
function gradeExam(questions, answerKey, state) {
    let ok = 0, bad = 0, na = 0;
    let pointsOk = 0;
    const totalPoints = questions.reduce((acc, q) => acc + (q.points || 1), 0);

    for (const q of questions) {
        const correct = answerKey.get(q.number);
        const user = state.answers[q.number];

        if (q.multiple) {
            if (!Array.isArray(user) || user.length === 0) na++;
            else {
                const userStr = [...user].sort().join("").toUpperCase();
                if (userStr === String(correct).toUpperCase()) {
                    ok++;
                    pointsOk += (q.points || 1);
                } else bad++;
            }
        } else {
            if (!user) na++;
            else if (String(user).toUpperCase() === String(correct).toUpperCase()) {
                ok++;
                pointsOk += (q.points || 1);
            } else bad++;
        }
    }
    return { ok, bad, na, pointsOk, totalPoints };
}

function applyCorrectionUI(questions, answerKey, state) {
    for (const q of questions) {
        const correct = answerKey.get(q.number);
        const user = state.answers[q.number];
        const statusEl = document.getElementById(`status${q.number}`);
        const correctBox = document.getElementById(`correct${q.number}`);

        if (!statusEl || !correctBox) continue;

        statusEl.className = "status";
        correctBox.style.display = "none";

        let isCorrect = false;
        let hasAnswered = false;

        if (q.multiple) {
            hasAnswered = Array.isArray(user) && user.length > 0;
            if (hasAnswered) {
                const userStr = [...user].sort().join("").toUpperCase();
                isCorrect = userStr === String(correct).toUpperCase();
            }
        } else {
            hasAnswered = !!user;
            if (hasAnswered) {
                isCorrect = String(user).toUpperCase() === String(correct).toUpperCase();
            }
        }

        if (!hasAnswered) {
            statusEl.classList.add("na");
            statusEl.innerHTML = `⚪ <span>${t('sin_responder')}</span>`;
        } else if (isCorrect) {
            statusEl.classList.add("ok");
            statusEl.innerHTML = `✅ <span>${t('correcta')}</span>`;
        } else {
            statusEl.classList.add("bad");
            statusEl.innerHTML = `❌ <span>${t('incorrecta')}</span>`;
        }


        if (!isCorrect && correct) {
            correctBox.querySelector(".caText").textContent = String(correct).split("").join(", ");
            correctBox.querySelector("strong").textContent = t('ca_label');
            correctBox.style.display = "block";
        }

        // Show explanation button if available
        const explBtn = document.getElementById(`btnExpl${q.number}`);
        if (explBtn && hasExplanation(CURRENT_EXAM_ID, q.number)) {
            explBtn.style.display = 'inline-flex';
        }
    }
}

function showResults() {
    const g = gradeExam(QUESTIONS, ANSWER_KEY, STATE);
    const requiredPoints = Math.ceil(g.totalPoints * PASS_PERCENT);
    const pct = g.totalPoints > 0 ? Math.round((g.pointsOk / g.totalPoints) * 100) : 0;
    const passed = g.pointsOk >= requiredPoints;

    elScoreLine.textContent = t('score_template', {
        score: g.pointsOk,
        total: g.totalPoints,
        pct: pct,
        status: passed ? t('status_passed') : t('status_failed')
    });
    elKpiOk.textContent = `${g.ok}`;
    elKpiBad.textContent = `${g.bad}`;
    elKpiNa.textContent = `${g.na}`;
    elResultsNote.textContent = t('criteria_template', {
        pct: Math.round(PASS_PERCENT * 100),
        req: requiredPoints,
        total: g.totalPoints
    });
    elResults.style.display = "block";

    if (!STATE.historySaved) {
        saveAttemptToHistory(g, pct, passed);
        STATE.historySaved = true;
        saveState(STATE);
    }
}

function hideResults() {
    elResults.style.display = "none";
}

function resetPerQuestionStatusUI() {
    for (const q of QUESTIONS) {
        const statusEl = document.getElementById(`status${q.number}`);
        const correctBox = document.getElementById(`correct${q.number}`);
        if (!statusEl || !correctBox) continue;
        statusEl.className = "status na";
        statusEl.innerHTML = `⚪ <span>${t('sin_corregir')}</span>`;
        correctBox.style.display = "none";
    }
}

/**
 * History
 */
function saveAttemptToHistory(results, percentage, passed) {
    const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    const timeUsedSec = DEFAULT_SECONDS - STATE.remainingSeconds;
    const attempt = {
        id: Date.now(),
        examId: CURRENT_EXAM_ID,
        certId: CURRENT_CERT_ID,
        examName: EXAMS[CURRENT_EXAM_ID].name,
        date: new Date().toLocaleString("es-ES"),
        score: results.pointsOk,
        total: results.totalPoints,
        pct: percentage,
        passed: passed,
        details: { ok: results.ok, bad: results.bad, na: results.na },
        remainingSeconds: STATE.remainingSeconds,
        timeUsed: formatMMSS(timeUsedSec),
        answers: JSON.parse(JSON.stringify(STATE.answers))
    };
    history.unshift(attempt);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    if (!CURRENT_CERT_ID) return;

    let allHistory = getAllHistory();
    // Filter to current certification
    const uniqueHistory = allHistory.filter(h => h.certId === CURRENT_CERT_ID);

    if (!elAttemptsList) return;

    if (uniqueHistory.length === 0) {
        elAttemptsList.innerHTML = `<p class="note">${t('no_history')}</p>`;
        return;
    }

    elAttemptsList.innerHTML = uniqueHistory.map(h => `
    <div class="attempt-item" style="border-left: 4px solid ${h.examId.includes('istqb') ? '#10b981' : '#3b82f6'}">
      <div class="attempt-info">
        <span class="attempt-date">
          <strong>${h.examName || h.examId}</strong><br>
          ${h.date} | ⏱️ ${h.timeUsed || '??'}
        </span>
        <span class="attempt-score ${h.passed ? 'ok-text' : 'bad-text'}">
          ${h.score}/${h.total} (${h.pct}%)
        </span>
      </div>
      <div class="attempt-actions">
        <button class="btn btn-sm" onclick="loadExternalAttempt(${h.id})" title="${t('btn_view_attempt')}">👁️</button>
        ${h.isExternal ? '' : `<button class="btn btn-sm danger" onclick="deleteAttempt(${h.id})" title="${t('btn_delete_attempt')}">🗑️</button>`}
      </div>
    </div>
  `).join("");
}

function loadExternalAttempt(id) {
    let allHistory = [];
    Object.keys(EXAMS).forEach(eid => {
        const key = `exam_history_${eid}`;
        allHistory = allHistory.concat(JSON.parse(localStorage.getItem(key) || "[]"));
    });
    if (window.EXTERNAL_HISTORY) allHistory = allHistory.concat(window.EXTERNAL_HISTORY);

    const attempt = allHistory.find(h => h.id === id);
    if (!attempt) return;

    if (confirm(t('confirm_load_attempt', { name: attempt.examName || attempt.examId }))) {
        if (attempt.examId && attempt.examId !== CURRENT_EXAM_ID) {
            const cId = attempt.certId || (EXAMS[attempt.examId] ? EXAMS[attempt.examId].certId : null);
            if (cId) {
                loadExam(cId, attempt.examId);
            }
        }
        STATE.answers = JSON.parse(JSON.stringify(attempt.answers));
        STATE.corrected = true;
        STATE.locked = true;
        STATE.timerRunning = false;
        STATE.remainingSeconds = attempt.remainingSeconds || 0;
        STATE.historySaved = true;
        saveState(STATE);
        renderExam(QUESTIONS, ANSWER_KEY, STATE);
        showResults();
        showExamView();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}
window.loadExternalAttempt = loadExternalAttempt;

function deleteAttempt(id) {
    // Find which certification this attempt belongs to
    let foundCertId = null;
    let history = [];

    for (const cid of Object.keys(CERTIFICATIONS)) {
        const key = `exam_history_${cid}`;
        const localHistory = JSON.parse(localStorage.getItem(key) || "[]");
        if (localHistory.some(h => h.id === id)) {
            foundCertId = cid;
            history = localHistory;
            break;
        }
    }

    if (!foundCertId) return;

    if (confirm(t('confirm_delete_attempt'))) {
        const newHistory = history.filter(h => h.id !== id);
        localStorage.setItem(`exam_history_${foundCertId}`, JSON.stringify(newHistory));
        renderHistory();
        if (!elStatsView.classList.contains('hidden')) {
            updateDashboard();
        }
    }
}
window.deleteAttempt = deleteAttempt;

function exportCompleteHistory() {
    let allHistory = [];
    Object.keys(CERTIFICATIONS).forEach(id => {
        const key = `exam_history_${id}`;
        allHistory = allHistory.concat(JSON.parse(localStorage.getItem(key) || "[]"));
    });
    if (window.EXTERNAL_HISTORY) allHistory = allHistory.concat(window.EXTERNAL_HISTORY);

    const uniqueHistory = [];
    const seenIds = new Set();
    allHistory.sort((a, b) => b.id - a.id).forEach(h => {
        if (!seenIds.has(h.id)) {
            seenIds.add(h.id);
            uniqueHistory.push(h);
        }
    });

    const dataStr = "window.EXTERNAL_HISTORY = " + JSON.stringify(uniqueHistory, null, 2) + ";";

    return navigator.clipboard.writeText(dataStr).then(() => {
        alert(t('export_success'));
    }).catch(err => {
        console.error("Error al copiar:", err);
        const blob = new Blob([dataStr], { type: 'text/javascript' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'history_data.js';
        a.click();
    });
}

/**
 * Search and Themes
 */
function applySearchFilter(questions) {
    const term = (elSearch.value || "").trim().toLowerCase();
    for (const q of questions) {
        const sec = document.getElementById(`q${q.number}`);
        if (!sec) continue;
        if (!term) {
            sec.style.display = "";
            continue;
        }
        const hay = (sec.innerText || "").toLowerCase();
        sec.style.display = hay.includes(term) ? "" : "none";
    }
}

function applyTheme(theme) {
    const tStr = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", tStr);
    localStorage.setItem(THEME_KEY, tStr);
    elBtnTheme.textContent = tStr === "light" ? t('btn_theme_light') : t('btn_theme_dark');
}

function initTheme() {
    applyTheme(localStorage.getItem(THEME_KEY) || "dark");
}

/**
 * Stats View and Charts
 */
function showStatsView() {
    elExamView.classList.add('hidden');
    elStatsView.classList.remove('hidden');
    elBtnStats.classList.add('hidden');
    elBtnExamView.classList.remove('hidden');
    updateDashboard();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showExamView() {
    elStatsView.classList.add('hidden');
    elExamView.classList.remove('hidden');
    elBtnExamView.classList.add('hidden');
    elBtnStats.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateDashboard() {
    let allHistory = getAllHistory();
    // Filter by current certification
    allHistory = allHistory.filter(h => h.certId === CURRENT_CERT_ID);

    const certName = CERTIFICATIONS[CURRENT_CERT_ID] ? CERTIFICATIONS[CURRENT_CERT_ID].name : '';

    // Dashboard Strings
    document.getElementById('statsViewTitle').textContent = `${t('stats_view_title')} - ${certName}`;
    document.getElementById('lblAvgScore').textContent = t('stats_avg_score');
    document.getElementById('lblPassRate').textContent = t('stats_pass_rate');
    document.getElementById('lblTotalExams').textContent = t('stats_total_exams');
    document.getElementById('historyTitleStats').textContent = t('history_title');
    document.getElementById('btnClearHistory').textContent = t('btn_delete_all');

    if (allHistory.length === 0) {
        document.getElementById('statsAvgScore').textContent = "0%";
        document.getElementById('statsPassRate').textContent = "0%";
        document.getElementById('statsTotalAttempts').textContent = "0";
        if (evolutionChart) evolutionChart.destroy();
        if (topicChart) topicChart.destroy();
        elFullHistoryList.innerHTML = `<p class="note">${t('no_history')}</p>`;
        return;
    }

    // Calculate Metrics
    const avgScore = Math.round(allHistory.reduce((acc, h) => acc + h.pct, 0) / allHistory.length);
    const passRate = Math.round((allHistory.filter(h => h.passed).length / allHistory.length) * 100);

    document.getElementById('statsAvgScore').textContent = `${avgScore}%`;
    document.getElementById('statsPassRate').textContent = `${passRate}%`;
    document.getElementById('statsTotalAttempts').textContent = allHistory.length;

    // Render Chart
    renderEvolutionChart(allHistory);
    renderTopicChart(allHistory);

    // Render Full History List
    renderFullHistory(allHistory);
}

function getAllHistory() {
    let allHistory = [];
    Object.keys(CERTIFICATIONS).forEach(id => {
        const key = `exam_history_${id}`;
        try {
            const local = JSON.parse(localStorage.getItem(key) || "[]");
            allHistory = allHistory.concat(local.map(h => ({ ...h, certId: id, isExternal: false })));
        } catch (e) { console.error("Error parsing history for", id, e); }
    });

    // Add external history and ensure they have a certId for filtering
    if (window.EXTERNAL_HISTORY && Array.isArray(window.EXTERNAL_HISTORY)) {
        allHistory = allHistory.concat(window.EXTERNAL_HISTORY.map(h => {
            let cId = h.certId;
            if (!cId && h.examId && EXAMS[h.examId]) {
                cId = EXAMS[h.examId].certId;
            }
            return { ...h, certId: cId, isExternal: true };
        }));
    }

    const seenIds = new Set();
    return allHistory.sort((a, b) => b.id - a.id).filter(h => {
        if (!h.certId) return false; // Filter out items that couldn't be mapped
        const uniqueKey = `${h.certId}_${h.id}`;
        if (seenIds.has(uniqueKey)) return false;
        seenIds.add(uniqueKey);
        return true;
    });
}

function renderEvolutionChart(history) {
    const ctx = document.getElementById('evolutionChart').getContext('2d');
    const recentHistory = [...history].reverse().slice(-10); // Last 10 attempts

    const labels = recentHistory.map(h => h.date.split(',')[0]);
    const data = recentHistory.map(h => h.pct);

    if (evolutionChart) evolutionChart.destroy();

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const color = isDark ? '#60a5fa' : '#2563eb';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    const textColor = isDark ? '#e5e7eb' : '#1e293b';

    evolutionChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: t('badge_total_points').split(':')[0] + ' (%)',
                data: data,
                borderColor: color,
                backgroundColor: color + '20',
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: t('stats_evolution', { n: recentHistory.length }),
                    color: textColor,
                    font: { size: 16, weight: 'bold' }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: gridColor },
                    ticks: { color: textColor }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: textColor }
                }
            }
        }
    });
}

function renderTopicChart(history) {
    const elCanvas = document.getElementById('topicChart');
    if (!elCanvas) return;
    const ctx = elCanvas.getContext('2d');

    // Aggregate data per topic
    const stats = {};
    if (typeof SYLLABUS !== 'undefined') {
        Object.keys(SYLLABUS).forEach(k => {
            // Default "Unknown" title just in case
            stats[k] = { total: 0, ok: 0, title: SYLLABUS[k].title };
        });
    }

    // Process all attempts
    history.forEach(attempt => {
        const examId = attempt.examId || 'astqb_genai';
        const examData = EXAMS[examId];
        if (!examData) return;

        // Parse answer key for this exam
        const answerKey = parseAnswerKey(examData.answers);
        const userAnswers = attempt.answers || {};

        Object.keys(userAnswers).forEach(qNumStr => {
            const qNum = Number(qNumStr);
            const userAns = userAnswers[qNumStr];

            // Get correct answer
            const correctAns = answerKey.get(qNum);
            if (!correctAns) return;

            // Determine correctness
            let isCorrect = false;
            if (Array.isArray(userAns)) {
                const u = [...userAns].sort().join("").toUpperCase();
                isCorrect = u === String(correctAns).toUpperCase();
            } else if (userAns) {
                isCorrect = String(userAns).toUpperCase() === String(correctAns).toUpperCase();
            } else {
                return; // Unanswered
            }

            // Find Topic via Explanation
            const explanation = (EXPLANATIONS[examId] && EXPLANATIONS[examId][qNum]) || null;

            if (explanation && explanation.syllabusRef) {
                const chapterId = explanation.syllabusRef.split('.')[0];
                if (stats[chapterId]) {
                    stats[chapterId].total++;
                    if (isCorrect) stats[chapterId].ok++;
                }
            }
        });
    });

    const labels = [];
    const data = [];

    // Keys 1..N sorted
    Object.keys(stats).sort((a, b) => Number(a) - Number(b)).forEach(k => {
        // Filter: ISTQB GenAI Syllabus has 5 chapters. Ignore 6 and 7 if present in syllabus.js but unused.
        if (Number(k) > 5) return;

        const s = stats[k];

        let title = s.title;
        if (typeof SYLLABUS !== 'undefined' && SYLLABUS[k]) {
            title = currentLang === 'es' ? SYLLABUS[k].title : SYLLABUS[k].titleEN;
        }

        // Shorten title
        const shortTitle = title.length > 25 ? title.substring(0, 23) + '...' : title;
        labels.push(`${k}. ${shortTitle}`);

        const pct = s.total > 0 ? Math.round((s.ok / s.total) * 100) : 0;
        data.push(pct);
    });

    if (topicChart) topicChart.destroy();

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#e5e7eb' : '#1e293b';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';

    topicChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Performance %',
                data: data,
                fill: true,
                backgroundColor: 'rgba(139, 92, 246, 0.2)',
                borderColor: '#8b5cf6',
                pointBackgroundColor: '#8b5cf6',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#8b5cf6'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: gridColor },
                    grid: { color: gridColor },
                    pointLabels: {
                        color: textColor,
                        font: { size: 10 }
                    },
                    suggestedMin: 0,
                    suggestedMax: 100,
                    ticks: {
                        backdropColor: 'transparent',
                        color: textColor,
                        stepSize: 20
                    }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

function renderFullHistory(history) {
    elFullHistoryList.innerHTML = history.map(h => `
    <div class="attempt-item" style="border-left: 4px solid ${h.examId.includes('istqb') ? '#10b981' : '#3b82f6'}; padding: 16px; margin-bottom: 12px; background: rgba(11, 15, 23, 0.15);">
      <div class="attempt-info" style="flex: 1;">
        <span class="attempt-date">
          <strong style="font-size: 1.1rem; color: var(--text);">${h.examName || h.examId}</strong><br>
          <span style="color: var(--muted);">${h.date} | ⏱️ ${h.timeUsed || '??'}</span>
        </span>
      </div>
      <div style="display: flex; align-items: center; gap: 24px;">
        <div style="text-align: center;">
          <div class="label" style="font-size: 0.7rem; color: var(--muted); text-transform: uppercase;">${t('results_title')}</div>
          <div class="attempt-score ${h.passed ? 'ok-text' : 'bad-text'}" style="font-size: 1.25rem;">
            ${h.score}/${h.total} (${h.pct}%)
          </div>
        </div>
        <div class="attempt-actions">
          <button class="btn btn-sm" onclick="loadExternalAttempt(${h.id})" title="${t('btn_view_attempt')}">👁️</button>
          ${h.isExternal ? '' : `<button class="btn btn-sm danger" onclick="deleteAttempt(${h.id})" title="${t('btn_delete_attempt')}">🗑️</button>`}
        </div>
      </div>
    </div>
  `).join("");
}

function validateParsedData() {
    const missingInKey = QUESTIONS.map(q => q.number).filter(n => !ANSWER_KEY.has(n));
    if (missingInKey.length) console.warn("Faltan respuestas correctas para:", missingInKey);
    const maxQ = QUESTIONS.length ? QUESTIONS[QUESTIONS.length - 1].number : 0;
    for (const [n] of ANSWER_KEY.entries()) {
        if (!QUESTIONS.some(q => q.number === n)) {
            console.warn("Respuesta correcta definida para pregunta que no existe:", n, "(máx:", maxQ, ")");
        }
    }
}

// Start the app
init();

/**
 * Weakness Attack / Smart Review Features
 */
function getWeaknessQuestions(examId) {
    const certId = EXAMS[examId] ? EXAMS[examId].certId : null;
    if (!certId) return [];

    const history = getAllHistory().filter(h => h.certId === certId);
    if (history.length === 0) return [];

    const examData = EXAMS[examId];
    if (!examData) return [];

    const answerKey = parseAnswerKey(examData.answers);
    const failedSet = new Set();

    // Analyze all history for failures
    history.forEach(attempt => {
        const userAnswers = attempt.answers || {};
        Object.keys(userAnswers).forEach(qNumStr => {
            const qNum = Number(qNumStr);
            const userAns = userAnswers[qNumStr];
            const correctAns = answerKey.get(qNum);

            if (!correctAns) return;

            let isCorrect = false;
            if (Array.isArray(userAns)) {
                const u = [...userAns].sort().join("").toUpperCase();
                isCorrect = u === String(correctAns).toUpperCase();
            } else if (userAns) {
                isCorrect = String(userAns).toUpperCase() === String(correctAns).toUpperCase();
            }

            if (!isCorrect) {
                failedSet.add(qNum);
            }
        });
    });

    return Array.from(failedSet).sort((a, b) => a - b);
}

async function startWeaknessExam() {
    // 1. Get failures
    const failedNums = getWeaknessQuestions(CURRENT_EXAM_ID);

    if (failedNums.length === 0) {
        await showModal({ title: t('btn_weakness_exam'), message: t('no_weakness'), icon: '🎯', confirmOnly: true });
        return;
    }

    // 2. Alert user and confirm
    if (!(await showModal({ title: t('btn_weakness_exam'), message: t('weakness_start', { n: failedNums.length }), icon: '🎯' }))) return;

    // 3. Prepare Sub-Exam
    const examData = EXAMS[CURRENT_EXAM_ID];
    const allQuestions = parseExam(examData.text); // Helper to get fresh objects

    const filteredQuestions = allQuestions.filter(q => failedNums.includes(q.number));

    // 4. Overwrite global QUESTIONS and STATE
    QUESTIONS = filteredQuestions;
    STATE = makeInitialState(QUESTIONS);
    STATE.isWeaknessExam = true;

    // 5. Update UI Context
    const baseName = examData.name;
    const newTitle = t('weakness_title', { name: baseName });
    document.querySelector("header h1").textContent = newTitle;

    // 6. Reset Timer/Render
    saveState(STATE);

    if (timerHandle) clearInterval(timerHandle);
    renderExam(QUESTIONS, ANSWER_KEY, STATE);
    renderNavGrid(QUESTIONS, STATE);
    setTimerText();
    applyLockUI(STATE);
    updateProgressBar(QUESTIONS, STATE);
    hideResults();
    updateBadges(QUESTIONS, STATE);

    // Ensure we are in Exam View
    showExamView();
}

/**
 * Custom Modal System
 */
function showModal({ title, message, icon = '💡', confirmOnly = false }) {
    return new Promise((resolve) => {
        const overlay = document.getElementById('modalOverlay');
        const elTitle = document.getElementById('modalTitle');
        const elMsg = document.getElementById('modalMessage');
        const elIcon = document.getElementById('modalIcon');
        const btnCancel = document.getElementById('modalBtnCancel');
        const btnConfirm = document.getElementById('modalBtnConfirm');

        elTitle.textContent = title;
        elMsg.innerHTML = message;
        elIcon.textContent = icon;
        btnCancel.style.display = confirmOnly ? 'none' : 'block';

        overlay.classList.remove('hidden');

        const cleanup = (result) => {
            overlay.classList.add('hidden');
            btnConfirm.onclick = null;
            btnCancel.onclick = null;
            resolve(result);
        };

        btnConfirm.onclick = () => cleanup(true);
        btnCancel.onclick = () => cleanup(false);
        overlay.onclick = (e) => { if (e.target === overlay) cleanup(false); };
    });
}

// Global replacements (hooking into app.js logic)
const originalConfirm = window.confirm;
const originalAlert = window.alert;

// We need to refactor event listeners in app.js that use confirm/alert
// Since those are synchronous and custom modals are async
