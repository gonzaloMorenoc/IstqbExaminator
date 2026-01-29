import { describe, it, expect, beforeEach, vi } from 'vitest';

// Create basic DOM structure needed for i18n
document.body.innerHTML = `
  <div class="subtitle"></div>
  <div class="timer"><small></small></div>
  <button id="btnPlay"></button>
  <button id="btnPause"></button>
  <button id="btnCorrect"></button>
  <button id="btnReset"></button>
  <button id="btnSwitchExam"></button>
  <button id="btnStats"></button>
  <button id="btnExamView"></button>
  <button id="btnTheme"></button>
  <button id="btnLang"></button>
  <input id="search" />
  <div id="results">
    <h2></h2>
    <div class="grid">
        <div class="kpi"><div class="label"></div></div>
        <div class="kpi"><div class="label"></div></div>
        <div class="kpi"><div class="label"></div></div>
    </div>
  </div>
  <button id="btnGoTop"></button>
  <main><p class="note"></p></main>
  <aside>
    <h2></h2>
    <ul><li></li><li></li><li></li></ul>
    <div class="history-card"><h2></h2><p class="note"></p></div>
  </aside>
  <div id="historyCard"><h2></h2></div>
  <button id="btnExportHistory"></button>
`;

import { t, setLanguage, currentLang } from '../js/i18n.js';

describe('i18n', () => {
  it('should return correct translations for Spanish', () => {
    setLanguage('es');
    expect(t('correcta')).toBe('Correcta');
    expect(t('ptos')).toBe('ptos');
  });

  it('should return correct translations for English', () => {
    setLanguage('en');
    expect(t('correcta')).toBe('Correct');
    expect(t('ptos')).toBe('pts');
  });

  it('should replace placeholders in templates', () => {
    setLanguage('es');
    const template = t('confirm_load_attempt', { name: 'Test' });
    expect(template).toContain('Test');
    expect(template).toContain('¿Quieres cargar');
  });

  it('should trigger render logic if globals are present', () => {
    global.renderExam = vi.fn();
    global.QUESTIONS = [];
    global.ANSWER_KEY = new Map();
    global.STATE = {};
    global.renderNavGrid = vi.fn();
    global.updateBadges = vi.fn();

    setLanguage('en');
    expect(global.renderExam).toHaveBeenCalled();
    expect(global.renderNavGrid).toHaveBeenCalled();
    expect(global.updateBadges).toHaveBeenCalled();
  });
});
