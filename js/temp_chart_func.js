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
