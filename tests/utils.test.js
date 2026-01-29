import { describe, it, expect } from 'vitest';
import { clamp, pad2, formatMMSS, parseAnswerKey, parseExam, normalizeLineBreaks, escapeHtml } from '../js/utils.js';

describe('Utils', () => {
    describe('clamp', () => {
        it('should clamp value within range', () => {
            expect(clamp(10, 0, 100)).toBe(10);
            expect(clamp(-5, 0, 100)).toBe(0);
            expect(clamp(150, 0, 100)).toBe(100);
        });

        it('should handle min equals max', () => {
            expect(clamp(10, 5, 5)).toBe(5);
        });
    });

    describe('pad2', () => {
        it('should pad single digits with zero', () => {
            expect(pad2(5)).toBe('05');
            expect(pad2(12)).toBe('12');
            expect(pad2(0)).toBe('00');
        });
    });

    describe('formatMMSS', () => {
        it('should format seconds into MM:SS', () => {
            expect(formatMMSS(60)).toBe('01:00');
            expect(formatMMSS(3600)).toBe('60:00');
            expect(formatMMSS(0)).toBe('00:00');
            expect(formatMMSS(45)).toBe('00:45');
        });
    });

    describe('normalizeLineBreaks', () => {
        it('should replace various line breaks with \\n', () => {
            expect(normalizeLineBreaks("Line1\r\nLine2\rLine3\nLine4")).toBe("Line1\nLine2\nLine3\nLine4");
        });

        it('should handle non-string inputs gracefully', () => {
            expect(normalizeLineBreaks(null)).toBe("");
            expect(normalizeLineBreaks(undefined)).toBe("");
        });
    });

    describe('escapeHtml', () => {
        it('should escape HTML characters', () => {
            expect(escapeHtml('<b>"test"</b> & \'fun\'')).toBe('&lt;b&gt;&quot;test&quot;&lt;/b&gt; &amp; &#039;fun&#039;');
        });
    });

    describe('parseAnswerKey', () => {
        it('should parse raw answer string correctly', () => {
            const raw = "1: A\n2: B\n3: CE\n  4 = D ";
            const map = parseAnswerKey(raw);
            expect(map.get(1)).toBe('A');
            expect(map.get(2)).toBe('B');
            expect(map.get(3)).toBe('CE');
            expect(map.get(4)).toBe('D');
        });

        it('should skip empty lines and invalid formats', () => {
            const raw = "\n\nInvalid line\n5: F";
            const map = parseAnswerKey(raw);
            expect(map.size).toBe(1);
            expect(map.get(5)).toBe('F');
        });
    });

    describe('parseExam', () => {
        it('should parse ASTQB style questions', () => {
            const text = `1. (1 pto) ¿Pregunta?\na. Opción 1\nb. Opción 2`;
            const questions = parseExam(text);
            expect(questions.length).toBe(1);
            expect(questions[0].number).toBe(1);
            expect(questions[0].points).toBe(1);
            expect(questions[0].options.length).toBe(2);
            expect(questions[0].options[0].letter).toBe('A');
        });

        it('should parse ISTQB style questions', () => {
            const text = `Pregunta: 01\nPuntos: 05\n¿Pregunta?\na) Op 1\nb) Op 2`;
            const questions = parseExam(text);
            expect(questions.length).toBe(1);
            expect(questions[0].number).toBe(1);
            expect(questions[0].points).toBe(5);
        });

        it('should detect multiple choice from keywords', () => {
            const text = `1. (1 pto) Elige dos opciones:\na. O1\nb. O2`;
            const questions = parseExam(text);
            expect(questions[0].multiple).toBe(true);
        });

        it('should handle multiline options', () => {
            const text = `1. (1 pto) Q\na. First\nline\nb. Second`;
            const questions = parseExam(text);
            expect(questions[0].options[0].text).toBe('First line');
        });

        it('should handle empty lines in stem', () => {
            const text = `1. (1 pto) Q\n\nStill Q\na. A\nb. B`;
            const questions = parseExam(text);
            expect(questions[0].stem).toContain('Still Q');
        });

        it('should handle ISTQB with multiple leading points lines or empty lines', () => {
            const text = `Pregunta: 1\n\nPuntos: 2\nQ\na) A`;
            const questions = parseExam(text);
            expect(questions[0].points).toBe(2);
        });

        it('should handle ISTQB without points line explicitly', () => {
            const text = `Pregunta: 1\nStem\na) A\nb) B`;
            const questions = parseExam(text);
            expect(questions[0].points).toBe(1);
        });

        it('should skip invalid blocks', () => {
            const text = `Not a question\nRandom text`;
            const questions = parseExam(text);
            expect(questions.length).toBe(0);
        });
    });
});
