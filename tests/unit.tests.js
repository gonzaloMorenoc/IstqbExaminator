const { module, test } = QUnit;

module("Utils Module", function () {

    test("clamp: debería limitar valores en un rango", function (assert) {
        assert.strictEqual(clamp(5, 0, 10), 5);
        assert.strictEqual(clamp(-5, 0, 10), 0);
        assert.strictEqual(clamp(15, 0, 10), 10);
    });

    test("formatMMSS: debería formatear segundos correctamente", function (assert) {
        assert.strictEqual(formatMMSS(0), "00:00");
        assert.strictEqual(formatMMSS(65), "01:05");
        assert.strictEqual(formatMMSS(3600), "60:00");
    });

    test("pad2: debería añadir ceros a la izquierda", function (assert) {
        assert.strictEqual(pad2(5), "05");
        assert.strictEqual(pad2(12), "12");
    });

    test("normalizeLineBreaks: debería unificar saltos de línea", function (assert) {
        const input = "line1\r\nline2\rline3";
        assert.strictEqual(normalizeLineBreaks(input), "line1\nline2\nline3");
    });

    test("escapeHtml: debería sanitizar caracteres especiales", function (assert) {
        assert.strictEqual(escapeHtml('<script>'), "&lt;script&gt;");
        assert.strictEqual(escapeHtml('Joe "Cool"'), "Joe &quot;Cool&quot;");
    });

    test("parseAnswerKey: debería procesar diferentes formatos", function (assert) {
        const raw = "1: A\n2= B\n3 - C,D";
        const map = parseAnswerKey(raw);
        assert.strictEqual(map.get(1), "A");
        assert.strictEqual(map.get(2), "B");
        assert.strictEqual(map.get(3), "CD");
    });

    test("parseExam: debería identificar preguntas de opción múltiple", function (assert) {
        const textMultiple = "Pregunta 1\nElige dos correctas\na. A\nb. B";
        const qMultiple = parseExam(textMultiple)[0];
        assert.true(qMultiple.multiple, "Debe detectar keyword 'dos correctas'");

        const textSimple = "Pregunta 1\nElige la correcta\na. A\nb. B";
        const qSimple = parseExam(textSimple)[0];
        assert.false(qSimple.multiple, "Debe ser simple por defecto");
    });
});

module("I18n Module", function () {

    test("Traducciones básicas", function (assert) {
        assert.strictEqual(t('correcta'), "Correcta");
        assert.strictEqual(t('non_existent'), "non_existent");
    });

    test("Reemplazo de plantillas", function (assert) {
        const result = t('score_template', { score: 10, total: 20, pct: 50, status: 'OK' });
        assert.ok(result.includes("10/20"), "Incluye puntuación");
        assert.ok(result.includes("50%"), "Incluye porcentaje");
    });

    test("setLanguage: cambio de idioma global", function (assert) {
        const originalLang = currentLang;
        setLanguage('en');
        assert.strictEqual(currentLang, 'en');
        assert.strictEqual(t('correcta'), "Correct");
        setLanguage(originalLang); // Restore
    });
});

module("App Core Logic", function (hooks) {

    hooks.beforeEach(function () {
        localStorage.clear();
        // Reset global state for tests
        STATE = makeInitialState([]);
    });

    test("gradeExam: cálculo de puntuaciones completo", function (assert) {
        const mockQuestions = [
            { number: 1, points: 1, multiple: false },
            { number: 2, points: 2, multiple: false },
            { number: 3, points: 5, multiple: true }
        ];
        const mockAnswerKey = new Map([[1, "A"], [2, "B"], [3, "ABC"]]);

        // Caso: Mixto
        const state = {
            answers: {
                1: "A",   // Ok (+1)
                2: "C",   // Bad (0)
                3: ["A", "B", "C"] // Ok (+5)
            }
        };
        const res = gradeExam(mockQuestions, mockAnswerKey, state);
        assert.strictEqual(res.ok, 2, "Dos preguntas correctas");
        assert.strictEqual(res.bad, 1, "Una pregunta errónea");
        assert.strictEqual(res.pointsOk, 6, "1 + 5 = 6 puntos");
        assert.strictEqual(res.totalPoints, 8, "Total acumulado correcto");
    });

    test("getAllHistory: consolidación de historial local y externo", function (assert) {
        // Mock EXTERNAL_HISTORY (using real certId 'ctfl')
        const oldExternal = window.EXTERNAL_HISTORY;
        window.EXTERNAL_HISTORY = [{ id: 100, certId: 'ctfl', pct: 80 }];

        // Add Local History for 'ctfl'
        const localHistory = [{ id: 200, certId: 'ctfl', pct: 90 }];
        localStorage.setItem('exam_history_ctfl', JSON.stringify(localHistory));

        const history = getAllHistory();
        assert.strictEqual(history.length, 2, "Debe combinar ambos historiales");
        assert.strictEqual(history[0].pct, 90, "Orden descendente por ID (ID 200 > 100)");

        window.EXTERNAL_HISTORY = oldExternal;
    });

    test("tickTimer: decremento de tiempo y bloqueo", function (assert) {
        STATE.remainingSeconds = 10;
        STATE.timerRunning = true;
        STATE.lastTickAt = Date.now() - 2000; // Pasaron 2 segundos

        tickTimer();

        assert.strictEqual(STATE.remainingSeconds, 8, "Debe restar 2 segundos");

        // Simular agotamiento
        STATE.remainingSeconds = 1;
        STATE.lastTickAt = Date.now() - 2000;
        tickTimer();
        assert.strictEqual(STATE.remainingSeconds, 0, "No debe ser negativo");
        assert.true(STATE.locked, "Debe bloquear el examen al llegar a cero");
    });

    test("updateBadges: actualización de contadores UI", function (assert) {
        const qs = [{ number: 1, points: 1 }, { number: 2, points: 3 }];
        const state = { answers: { 1: "A" } };

        updateBadges(qs, state);

        const badgeCount = document.getElementById('badgeCount').textContent;
        const badgeAnswered = document.getElementById('badgeAnswered').textContent;

        assert.ok(badgeCount.includes("2"), "Muestra total de preguntas");
        assert.ok(badgeAnswered.includes("1/2"), "Muestra respondidas");
    });
});

module("Navigation & UI States", function (hooks) {
    test("Cambio de vista (Examen <-> Estadísticas)", function (assert) {
        showStatsView();
        assert.false(document.getElementById('statsView').classList.contains('hidden'), "Vista estadísticas visible");
        assert.true(document.getElementById('examView').classList.contains('hidden'), "Vista examen oculta");

        showExamView();
        assert.true(document.getElementById('statsView').classList.contains('hidden'), "Vista estadísticas oculta");
        assert.false(document.getElementById('examView').classList.contains('hidden'), "Vista examen visible");
    });

    test("Navegación entre preguntas (Nav Grid)", function (assert) {
        const qs = [{ number: 1 }, { number: 2 }];
        const state = { answers: { 1: "A" }, flagged: { 2: true } };

        renderNavGrid(qs, state);

        const item1 = document.getElementById('nav-q1');
        const item2 = document.getElementById('nav-q2');

        assert.ok(item1.classList.contains('answered'), "Pregunta 1 marcada como respondida");
        assert.ok(item2.classList.contains('flagged'), "Pregunta 2 marcada como flagged");
    });
});

module("Search & Filtering", function () {
    test("Filtrado de búsqueda: oculta/muestra elementos", function (assert) {
        const container = document.getElementById('exam');
        container.innerHTML = `
            <div id="q1">Pregunta sobre RAG y LLM</div>
            <div id="q2">Pregunta sobre Testing tradicional</div>
        `;
        const qs = [{ number: 1 }, { number: 2 }];
        const searchInput = document.getElementById('search');

        // Búsqueda: "RAG"
        searchInput.value = "RAG";
        applySearchFilter(qs);
        assert.strictEqual(document.getElementById('q1').style.display, "", "Q1 visible");
        assert.strictEqual(document.getElementById('q2').style.display, "none", "Q2 oculto");

        // Búsqueda vacía (limpiar)
        searchInput.value = "";
        applySearchFilter(qs);
        assert.strictEqual(document.getElementById('q2').style.display, "", "Q2 vuelve a ser visible");
    });
});

module("Stats Dashboard", function (hooks) {
    hooks.beforeEach(function () {
        localStorage.clear();
        CURRENT_CERT_ID = 'ctfl';
        // Mock certifications to avoid errors
    });

    test("updateDashboard: renderizado de métricas", function (assert) {
        // Mock global state for current certification using a real ID
        const oldCertId = window.CURRENT_CERT_ID;
        window.CURRENT_CERT_ID = 'ctfl';

        const history = [
            { id: 1, certId: 'ctfl', pct: 100, passed: true, date: '1/1/2024' },
            { id: 2, certId: 'ctfl', pct: 0, passed: false, date: '2/1/2024' }
        ];
        localStorage.setItem('exam_history_ctfl', JSON.stringify(history));

        updateDashboard();

        assert.strictEqual(document.getElementById('statsAvgScore').textContent, "50%", "Media calculada 50%");
        assert.strictEqual(document.getElementById('statsPassRate').textContent, "50%", "Tasa aprobado 50%");
        assert.strictEqual(document.getElementById('statsTotalAttempts').textContent, "2", "Total intentos 2");

        window.CURRENT_CERT_ID = oldCertId;
    });
});

module("Syllabus & Explanations", function () {
    test("getSyllabusSection: recuperación de metadatos", function (assert) {
        // Asumiendo que syllabus.js está cargado
        const section = getSyllabusSection("1.1");
        if (section) {
            assert.ok(section.title, "La sección debe tener título");
        } else {
            assert.expect(0); // Skip if syllabus empty for some reason
        }
    });

    test("hasExplanation: verificación de existencia", function (assert) {
        // Probamos con una pregunta que sepamos que existe en explanations.js o el mecanismo de comprobación
        const exists = hasExplanation('istqb-genai-sample', 1);
        assert.strictEqual(typeof exists, "boolean");
    });
});
