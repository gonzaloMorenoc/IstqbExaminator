import { vi } from 'vitest';

// Mock DOM elements for app.js
document.body.innerHTML = `
  <div class="container">
    <header>
      <div class="title">
        <h1>Examen interactivo</h1>
        <p class="subtitle"></p>
      </div>
    </header>

    <div class="bar">
      <div class="bar-main">
        <div class="pill">
          <div class="timer" id="timer">
            <small></small>
            <span id="timeText"></span>
          </div>
        </div>
        <button id="btnPlay"></button>
        <button id="btnPause"></button>
        <button id="btnCorrect"></button>
        <button id="btnReset"></button>
        <button id="btnSwitchExam"></button>
        <button id="btnStats"></button>
        <button id="btnExamView"></button>
        <button id="btnTheme"></button>
        <button id="btnLang"></button>
      </div>
      <div class="progress-container">
        <div class="progress-fill" id="progressBar"></div>
      </div>
    </div>

    <div id="statsView" class="hidden">
      <h2 id="statsViewTitle"></h2>
      <div class="grid">
        <div class="kpi">
          <div class="label" id="lblAvgScore"></div>
          <div class="value" id="statsAvgScore"></div>
        </div>
        <div class="kpi">
          <div class="label" id="lblPassRate"></div>
          <div class="value" id="statsPassRate"></div>
        </div>
        <div class="kpi">
          <div class="label" id="lblTotalExams"></div>
          <div class="value" id="statsTotalAttempts"></div>
        </div>
      </div>
      <canvas id="evolutionChart"></canvas>
      <h2 id="historyTitleStats"></h2>
      <button id="btnClearHistory"></button>
      <div id="fullHistoryList"></div>
    </div>

    <div class="layout" id="examView">
      <main class="card">
        <div class="top-actions">
           <input id="search" />
           <div class="meta" id="meta">
             <span class="badge" id="badgeCount"></span>
             <span class="badge" id="badgeAnswered"></span>
             <span class="badge" id="badgePoints"></span>
           </div>
        </div>
        <div class="results card" id="results">
           <h2></h2>
           <div class="big" id="scoreLine"></div>
           <div class="grid">
             <div class="kpi"><div class="label"></div><div class="value" id="kpiOk"></div></div>
             <div class="kpi"><div class="label"></div><div class="value" id="kpiBad"></div></div>
             <div class="kpi"><div class="label"></div><div class="value" id="kpiNa"></div></div>
           </div>
           <p class="note" id="resultsNote"></p>
        </div>
        <div id="exam"></div>
        <button id="btnGoTop"></button>
        <p class="note"></p>
      </main>
      <aside class="card side">
        <div class="side-content">
          <h2></h2>
          <ul><li></li><li></li><li></li></ul>
          <div class="note" id="lockNote"></div>
          <div class="history-card"><h2></h2><div id="navGrid" class="nav-grid"></div><p class="note"></p></div>
          <div class="history-card" id="historyCard"><h2></h2><div id="attemptsList"></div><button id="btnExportHistory"></button></div>
        </div>
      </aside>
    </div>
  </div>
`;

// Mock global Chart.js
global.Chart = vi.fn().mockImplementation(() => ({
  destroy: vi.fn(),
  update: vi.fn()
}));

// Mock IntersectionObserver
global.IntersectionObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn()
}));

// Mock scrollTo
window.scrollTo = vi.fn();

// Mock URL
global.URL.createObjectURL = vi.fn(() => 'mock-url');
global.Blob = vi.fn().mockImplementation(() => ({}));
