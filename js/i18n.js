/**
 * Internationalization (i18n) Module
 */

const TRANSLATIONS = {
    es: {
        subtitle: "Respuestas guardadas automáticamente · Temporizador 60:00 · Corrección al final",
        timer_remaining: "Tiempo restante",
        btn_play: "▶",
        btn_pause: "⏸",
        btn_correct: "✅ Corregir",
        btn_reset: "♻",
        btn_switch: "📁",
        btn_stats: "📊",
        btn_exam_view: "📝",
        btn_theme_dark: "🌙",
        btn_theme_light: "☀️",
        btn_lang: "🌐",
        search_placeholder: "Buscar en preguntas y opciones...",
        badge_questions: "Preguntas",
        badge_answered: "Respondidas",
        badge_total_points: "Puntos totales",
        results_title: "Resultados",
        kpi_hits: "Aciertos",
        kpi_errors: "Errores",
        kpi_unanswered: "Sin responder",
        btn_go_top: "⬆ Volver arriba",
        footer_tip: "Consejo: puedes pausar el temporizador si necesitas parar. Al llegar a 00:00, el examen se bloquea.",
        status_title: "Estado",
        status_auto_save: "Auto-guardado al marcar opciones.",
        status_persistence: "Se restaura al recargar.",
        status_correction: "Muestra la respuesta correcta si fallas.",
        nav_title: "Navegación",
        nav_tip: "Haz clic en un número para saltar.",
        history_title: "Historial de Intentos",
        btn_export: "📥 Exportar Historial",
        confirm_reset: "¿Seguro que quieres reiniciar el examen? Perderás el progreso actual.",
        confirm_switch: "¿Cambiar a \"{name}\"? Tu progreso actual se guardará.",
        lock_timeout: "⏱ Tiempo agotado. El examen se ha bloqueado. Ya puedes corregir.",
        lock_manual: "🔒 Examen bloqueado (no puedes cambiar respuestas).",
        timer_running: "⏱ Temporizador en marcha.",
        timer_paused: "⏸ Temporizador en pausa / detenido.",
        score_template: "Puntuación: {score}/{total} ({pct}%) — {status}",
        status_passed: "✅ APROBADO",
        status_failed: "❌ SUSPENSO",
        criteria_template: "Criterio: aprobado si ≥ {pct}% del total ({req} puntos sobre {total}).",
        no_history: "No hay intentos registrados.",
        btn_flag_mark: "🏳️ Marcar",
        btn_flag_marked: "🚩 Marcada",
        ca_label: "Correcta:",
        pregunta: "Pregunta",
        sin_corregir: "Sin corregir",
        correcta: "Correcta",
        incorrecta: "Incorrecta",
        sin_responder: "Sin responder",
        ptos: "ptos",
        btn_view_attempt: "Ver respuestas del intento",
        btn_delete_attempt: "Borrar este intento",
        confirm_load_attempt: "¿Quieres cargar las respuestas de este intento ({name})? Esto reemplazará tu progreso actual.",
        export_success: "¡Historial exportado! El contenido se ha copiado al portapapeles.",
        prompt_exam_number: "Escribe el número del examen que quieres cargar:",
        confirm_grade_unanswered: "Te faltan {n} preguntas por responder. ¿Estás seguro de que quieres finalizar y corregir ya?",
        confirm_grade_all: "¿Has terminado? ¿Estás seguro de que quieres finalizar y corregir el examen?",
        confirm_delete_attempt: "¿Estás seguro de que quieres borrar este intento?",
        stats_avg_score: "Puntuación Media",
        stats_pass_rate: "Tasa de Aprobado",
        stats_total_exams: "Total Realizados",
        stats_evolution: "Evolución últimos {n} intentos",
        stats_view_title: "Panel de Rendimiento",
        btn_delete_all: "🗑️ Borrar Todo",
        confirm_delete_all: "¿Estás seguro de que quieres borrar TODO el historial? Esta acción no se puede deshacer.",
        weakness_title: "{name} (Repaso de Fallos)",
        btn_mode_study: "📖",
        btn_mode_exam: "⏱",
        btn_mode_tooltip: "Cambiar modo (Estudio/Examen)",
        mode_study_active: "Modo Estudio",
        mode_exam_active: "Modo Examen",
        confirm_change_mode: "¿Cambiar de modo? Se reiniciará el examen actual.",

        // Tooltips for icons
        tooltip_play: "Reanudar",
        tooltip_pause: "Pausar",
        tooltip_correct: "Corregir respuestas",
        tooltip_reset: "Reiniciar examen",
        tooltip_switch: "Cambiar Examen",
        tooltip_stats: "Ver Estadísticas",
        tooltip_exam_view: "Volver al Examen",
        tooltip_theme: "Cambiar Tema",
        tooltip_lang: "Cambiar Idioma",
        menu_title: "Opciones",
        lbl_mode: "Cambiar modo",
        lbl_stats: "Estadísticas",
        lbl_reset: "Reiniciar examen",
        lbl_switch: "Cambiar certificación",
        lbl_theme: "Cambiar tema",
        lbl_lang: "Idioma: Castellano",
        init_title: "¿Qué quieres estudiar hoy?",
        init_subtitle: "Selecciona tu certificación para comenzar",
        btn_start_exam: "Comenzar Preparación",
        stats_attempts: "{n} intentos previos",
        no_stats_attempts: "Sin intentos previos",
        btn_back: "Volver",
        select_exam: "Selecciona un examen",
    },
    en: {
        subtitle: "Answers saved automatically · Timer 60:00 · Final correction",
        timer_remaining: "Time remaining",
        btn_play: "▶",
        btn_pause: "⏸",
        btn_correct: "✅ Grade",
        btn_reset: "♻",
        btn_switch: "📁",
        btn_stats: "📊",
        btn_exam_view: "📝",
        btn_theme_dark: "🌙",
        btn_theme_light: "☀️",
        btn_lang: "🌐",
        search_placeholder: "Search questions and options...",
        badge_questions: "Questions",
        badge_answered: "Answered",
        badge_total_points: "Total Points",
        results_title: "Results",
        kpi_hits: "Hits",
        kpi_errors: "Errors",
        kpi_unanswered: "Unanswered",
        btn_go_top: "⬆ Back to top",
        footer_tip: "Tip: you can pause the timer if needed. At 00:00, the exam locks.",
        status_title: "Status",
        status_auto_save: "Auto-saved when picking options.",
        status_persistence: "Restored on reload.",
        status_correction: "Shows correct answer on failure.",
        nav_title: "Navigation",
        nav_tip: "Click a number to jump.",
        history_title: "Attempt History",
        btn_export: "📥 Export History",
        confirm_reset: "Are you sure you want to reset? Current progress will be lost.",
        confirm_switch: "Switch to \"{name}\"? Current progress will be saved.",
        lock_timeout: "⏱ Time's up. Exam locked. You can now grade it.",
        lock_manual: "🔒 Exam locked (no more changes).",
        timer_running: "⏱ Timer running.",
        timer_paused: "⏸ Timer paused.",
        score_template: "Score: {score}/{total} ({pct}%) — {status}",
        status_passed: "✅ PASSED",
        status_failed: "❌ FAILED",
        criteria_template: "Criteria: pass if ≥ {pct}% of total ({req} points out of {total}).",
        no_history: "No attempts recorded.",
        btn_flag_mark: "🏳️ Flag",
        btn_flag_marked: "🚩 Flagged",
        ca_label: "Correct:",
        pregunta: "Question",
        sin_corregir: "Not graded",
        correcta: "Correct",
        incorrecta: "Incorrect",
        sin_responder: "Unanswered",
        ptos: "pts",
        btn_view_attempt: "View attempt answers",
        btn_delete_attempt: "Delete this attempt",
        confirm_load_attempt: "Switch to \"{name}\"? Current progress will be overwritten.",
        export_success: "History exported! Content copied to clipboard.",
        prompt_exam_number: "Enter the exam number:",
        confirm_grade_unanswered: "You have {n} unanswered questions. Are you sure you want to finish and grade now?",
        confirm_grade_all: "Done? Are you sure you want to finish and grade the exam?",
        confirm_delete_attempt: "Are you sure you want to delete this attempt?",
        stats_avg_score: "Average Score",
        stats_pass_rate: "Pass Rate",
        stats_total_exams: "Total Attempts",
        stats_evolution: "Evolution of last {n} attempts",
        stats_view_title: "Performance Dashboard",
        btn_delete_all: "🗑️ Clear All",
        confirm_delete_all: "Are you sure you want to clear ALL history? This action cannot be undone.",
        no_weakness: "Excellent! You have no recorded failures for this exam. Try completing one first.",
        weakness_start: "Review Mode started with the {n} questions you previously failed.",
        weakness_title: "{name} (Weakness Attack Review)",
        btn_mode_study: "📖",
        btn_mode_exam: "⏱",
        btn_mode_tooltip: "Switch Mode (Study/Exam)",
        mode_study_active: "Study Mode",
        mode_exam_active: "Exam Mode",
        confirm_change_mode: "Switch mode? This will reset the current exam.",

        // Tooltips
        tooltip_play: "Resume",
        tooltip_pause: "Pause",
        tooltip_correct: "Grade Answers",
        tooltip_reset: "Reset Exam",
        tooltip_switch: "Switch Exam",
        tooltip_stats: "View Stats",
        tooltip_exam_view: "Back to Exam",
        tooltip_theme: "Toggle Theme",
        tooltip_lang: "Change Language",
        menu_title: "Options",
        lbl_mode: "Switch mode",
        lbl_stats: "Statistics",
        lbl_reset: "Reset exam",
        lbl_switch: "Switch certification",
        lbl_theme: "Switch theme",
        lbl_lang: "Language: English",
        init_title: "What do you want to study today?",
        init_subtitle: "Select your certification to begin",
        btn_start_exam: "Start Preparation",
        stats_attempts: "{n} previous attempts",
        no_stats_attempts: "No previous attempts",
        btn_back: "Back",
        select_exam: "Select an exam",
    }
};

let currentLang = localStorage.getItem('app_lang') || 'es';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('app_lang', lang);
    updateUIStrings();
    // Re-render if functions are available in global scope
    if (typeof renderExam === 'function' && typeof QUESTIONS !== 'undefined') {
        renderExam(QUESTIONS, ANSWER_KEY, STATE);
        renderNavGrid(QUESTIONS, STATE);
        updateBadges(QUESTIONS, STATE);
        if (typeof updateModeUI === 'function') updateModeUI();
        if (typeof elStatsView !== 'undefined' && !elStatsView.classList.contains('hidden')) {
            updateDashboard();
        }
    }
}

function t(key, data = {}) {
    let text = TRANSLATIONS[currentLang][key] || key;
    Object.keys(data).forEach(k => {
        text = text.replace(`{${k}}`, data[k]);
    });
    return text;
}

function updateUIStrings() {
    const safeSetText = (selector, key) => {
        const el = selector.startsWith('#') ? document.getElementById(selector.slice(1)) : document.querySelector(selector);
        if (el) el.textContent = t(key);
    };
    const safeSetHTML = (selector, key) => {
        const el = selector.startsWith('#') ? document.getElementById(selector.slice(1)) : document.querySelector(selector);
        if (el) el.innerHTML = t(key);
    };
    const safeSetTitle = (selector, key) => {
        const el = selector.startsWith('#') ? document.getElementById(selector.slice(1)) : document.querySelector(selector);
        if (el) el.title = t(key);
    };

    safeSetText('.subtitle', 'subtitle');
    safeSetText('.timer small', 'timer_remaining');

    // Main toolbar buttons should only have titles updated to preserve icons
    safeSetTitle('#btnPlay', 'tooltip_play');
    safeSetTitle('#btnPause', 'tooltip_pause');
    safeSetHTML('#btnCorrect', 'btn_correct'); // This one has text + icon usually, or just text
    safeSetTitle('#btnCorrect', 'tooltip_correct');
    safeSetTitle('#btnReset', 'tooltip_reset');
    safeSetTitle('#btnSwitchExam', 'tooltip_switch');
    safeSetTitle('#btnStats', 'tooltip_stats');
    safeSetTitle('#btnExamView', 'tooltip_exam_view');

    const elTheme = document.getElementById('btnTheme');
    if (elTheme) elTheme.title = t('tooltip_theme');

    const elLang = document.getElementById('btnLang');
    if (elLang) elLang.title = t('tooltip_lang');

    const elSearch = document.getElementById('search');
    if (elSearch) elSearch.placeholder = t('search_placeholder');

    safeSetText('#results h2', 'results_title');
    safeSetText('#results .kpi:nth-child(1) .label', 'kpi_hits');
    safeSetText('#results .kpi:nth-child(2) .label', 'kpi_errors');
    safeSetText('#results .kpi:nth-child(3) .label', 'kpi_unanswered');

    safeSetHTML('#btnGoTop', 'btn_go_top');
    safeSetHTML('main > .note', 'footer_tip');

    safeSetText('aside h2', 'status_title');

    // Status items (defensive split)
    ['status_auto_save', 'status_persistence', 'status_correction'].forEach((key, i) => {
        const el = document.querySelector(`aside ul li:nth-child(${i + 1})`);
        if (el) {
            const str = t(key);
            const first = str.split(' ')[0];
            const rest = str.split(' ').slice(1).join(' ');
            el.innerHTML = `<strong>${first}</strong> ${rest}`;
        }
    });

    safeSetText('aside .history-card h2', 'nav_title');
    safeSetText('aside .history-card .note', 'nav_tip');
    safeSetText('#historyCard h2', 'history_title');
    safeSetHTML('#btnExportHistory', 'btn_export');

    // Menu Drawer - Update ONLY the .label spans to preserve icons
    const safeSetMenuLabel = (btnId, key) => {
        const btn = document.getElementById(btnId);
        if (btn) {
            const label = btn.querySelector('.label');
            if (label) label.textContent = t(key);
        }
    };

    safeSetText('#menuTitle', 'menu_title');
    safeSetMenuLabel('btnMode', 'lbl_mode');
    safeSetMenuLabel('btnStats', 'lbl_stats');
    safeSetMenuLabel('btnReset', 'lbl_reset');
    safeSetMenuLabel('btnSwitchExam', 'lbl_switch');
    safeSetMenuLabel('btnTheme', 'lbl_theme');
    safeSetMenuLabel('btnLang', 'lbl_lang');
    safeSetMenuLabel('btnExamView', 'btn_exam_view');
}

// Initial update
window.addEventListener('DOMContentLoaded', updateUIStrings);
