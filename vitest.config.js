import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: ['./tests/setup.js'],
        coverage: {
            provider: 'v8',
            exclude: [
                '**/node_modules/**',
                '**/tests/**',
                'service-worker.js',
                'history_data.js',
                'js/exams_data.js' // Mostly text data
            ],
            reporter: ['text', 'json', 'html'],
        },
    },
});
