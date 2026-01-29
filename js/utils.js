/**
 * Utility functions for the Exam Application
 */

export function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
}

export function pad2(n) {
    return String(n).padStart(2, "0");
}

export function formatMMSS(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const mm = Math.floor(s / 60);
    const ss = s % 60;
    return `${pad2(mm)}:${pad2(ss)}`;
}

export function normalizeLineBreaks(txt) {
    return (txt || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
}

export function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": "&#039;"
    }[m]));
}

/**
 * Parses the raw answer key string into a Map
 */
export function parseAnswerKey(raw) {
    const map = new Map();
    const lines = normalizeLineBreaks(raw).split("\n");
    for (const line0 of lines) {
        const line = line0.trim();
        if (!line) continue;
        const m = line.match(/^(\d+)\s*[:=\-]\s*([A-ZÁÉÍÓÚÑ,\s]+)\b/i);
        if (m) {
            const q = Number(m[1]);
            const letters = m[2].replace(/[\s,]+/g, "").toUpperCase();
            map.set(q, letters);
        }
    }
    return map;
}

/**
 * Parses the raw exam text into an array of question objects
 */
export function parseExam(text) {
    const t = normalizeLineBreaks(text);
    const rawLines = t.split("\n");
    const lines = rawLines.map(l => l.replace(/\s+$/, ""));

    const rxIstqbHeader = /^\s*Pregunta\s*[:#]?\s*(\d{1,3})\s*$/i;
    const rxAstqbHeader = /^\s*(\d{1,3})\s*[\.\)]\s*\(\s*(\d+)\s*(?:pto|ptos|puntos?)\s*\)\s*(.+)?$/i;
    const rxPointsLine = /^\s*Puntos?\s*[:#]?\s*(\d+)\s*$/i;
    const rxOption = /^\s*([a-e])\s*[\.\)]\s*(.+)\s*$/;
    const rxMulti = /marca\s+todas|selecciona\s+todas|elija\s+dos|elige\s+dos|dos\s+opciones|marca\s+las\s+correctas/i;

    const starts = [];
    for (let i = 0; i < lines.length; i++) {
        const ln = lines[i].trim();
        if (!ln) continue;
        const mIstqb = ln.match(rxIstqbHeader);
        const mAstqb = ln.match(rxAstqbHeader);
        if (mIstqb || mAstqb) starts.push(i);
    }

    const questions = [];

    for (let si = 0; si < starts.length; si++) {
        const start = starts[si];
        const end = si < starts.length - 1 ? starts[si + 1] : lines.length;
        const block = lines.slice(start, end);

        let number = null;
        let points = 1;
        let cursor = 0;

        const first = block[0].trim();
        const mAstqb = first.match(rxAstqbHeader);
        const mIstqb = first.match(rxIstqbHeader);

        if (mAstqb) {
            number = Number(mAstqb[1]);
            points = Number(mAstqb[2] || 1);
            cursor = 1;
        } else if (mIstqb) {
            number = Number(mIstqb[1]);
            cursor = 1;
            while (cursor < block.length) {
                const maybePoints = block[cursor].trim();
                const pm = maybePoints.match(rxPointsLine);
                if (pm) {
                    points = Number(pm[1] || 1);
                    cursor++;
                    break;
                }
                if (!maybePoints) { cursor++; continue; }
                break;
            }
        } else continue;

        const stemLines = [];
        const options = [];
        let inOptions = false;

        if (mAstqb && mAstqb[3]) {
            const firstAstqbStemInline = mAstqb[3].trim();
            if (firstAstqbStemInline) stemLines.push(firstAstqbStemInline);
        }

        for (; cursor < block.length; cursor++) {
            const raw = block[cursor];
            const line = raw.trim();
            if (!line) {
                if (!inOptions) stemLines.push("");
                continue;
            }
            const om = line.match(rxOption);
            if (om) {
                inOptions = true;
                options.push({ letter: om[1].toUpperCase(), text: om[2].trim() });
                continue;
            }
            if (!inOptions) stemLines.push(line);
            else if (options.length) {
                options[options.length - 1].text += " " + line;
            }
        }

        const cleanOptions = options.filter(o => /^[A-E]$/.test(o.letter));
        const stemText = stemLines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
        const multiple = rxMulti.test(stemText);

        questions.push({
            number,
            points,
            stem: stemText,
            options: cleanOptions,
            multiple
        });
    }
    return questions.sort((a, b) => a.number - b.number);
}
