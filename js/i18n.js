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
        lbl_switch: "Cambiar examen",
        lbl_theme: "Cambiar tema",
        lbl_lang: "Idioma: Castellano",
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
        lbl_switch: "Switch exam",
        lbl_theme: "Switch theme",
        lbl_lang: "Language: English",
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
    document.querySelector('.subtitle').textContent = t('subtitle');
    document.querySelector('.timer small').textContent = t('timer_remaining');
    document.getElementById('btnPlay').innerHTML = t('btn_play');
    document.getElementById('btnPlay').title = t('tooltip_play');

    document.getElementById('btnPause').innerHTML = t('btn_pause');
    document.getElementById('btnPause').title = t('tooltip_pause');

    document.getElementById('btnCorrect').innerHTML = t('btn_correct');
    document.getElementById('btnCorrect').title = t('tooltip_correct');

    document.getElementById('btnReset').innerHTML = t('btn_reset');
    document.getElementById('btnReset').title = t('tooltip_reset');

    document.getElementById('btnSwitchExam').innerHTML = t('btn_switch');
    document.getElementById('btnSwitchExam').title = t('tooltip_switch');

    document.getElementById('btnStats').innerHTML = t('btn_stats');
    document.getElementById('btnStats').title = t('tooltip_stats');

    document.getElementById('btnExamView').innerHTML = t('btn_exam_view');
    document.getElementById('btnExamView').title = t('tooltip_exam_view');

    document.getElementById('btnTheme').innerHTML = document.documentElement.getAttribute('data-theme') === 'light' ? t('btn_theme_light') : t('btn_theme_dark');
    document.getElementById('btnTheme').title = t('tooltip_theme');

    document.getElementById('btnLang').innerHTML = t('btn_lang');
    document.getElementById('btnLang').title = t('tooltip_lang');
    document.getElementById('search').placeholder = t('search_placeholder');
    document.querySelector('#results h2').textContent = t('results_title');
    document.querySelector('#results .kpi:nth-child(1) .label').textContent = t('kpi_hits');
    document.querySelector('#results .kpi:nth-child(2) .label').textContent = t('kpi_errors');
    document.querySelector('#results .kpi:nth-child(3) .label').textContent = t('kpi_unanswered');
    document.getElementById('btnGoTop').innerHTML = t('btn_go_top');
    document.querySelector('main > .note').innerHTML = t('footer_tip');
    document.querySelector('aside h2').textContent = t('status_title');
    document.querySelector('aside ul li:nth-child(1)').innerHTML = `<strong>${t('status_auto_save').split(' ')[0]}</strong> ${t('status_auto_save').split(' ').slice(1).join(' ')}`;
    document.querySelector('aside ul li:nth-child(2)').innerHTML = `<strong>${t('status_persistence').split(' ')[0]}</strong> ${t('status_persistence').split(' ').slice(1).join(' ')}`;
    document.querySelector('aside ul li:nth-child(3)').innerHTML = `<strong>${t('status_correction').split(' ')[0]}</strong> ${t('status_correction').split(' ').slice(1).join(' ')}`;
    document.querySelector('aside .history-card h2').textContent = t('nav_title');
    document.querySelector('aside .history-card .note').textContent = t('nav_tip');
    document.querySelector('#historyCard h2').textContent = t('history_title');
    document.getElementById('btnExportHistory').innerHTML = t('btn_export');

    // Menu Drawer
    document.getElementById('menuTitle').textContent = t('menu_title');
    document.getElementById('lblMode').textContent = t('lbl_mode');
    document.getElementById('lblStats').textContent = t('lbl_stats');
    document.getElementById('lblReset').textContent = t('lbl_reset');
    document.getElementById('lblSwitch').textContent = t('lbl_switch');
    document.getElementById('lblTheme').textContent = t('lbl_theme');
    document.getElementById('lblLang').textContent = t('lbl_lang');
    document.getElementById('lblExamView').textContent = t('btn_exam_view');
}

// Initial update
window.addEventListener('DOMContentLoaded', updateUIStrings);
