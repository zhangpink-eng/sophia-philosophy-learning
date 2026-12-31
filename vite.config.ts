import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('react')) return 'vendor-react';
          }
          if (id.includes('/src/components/diagrams/flagship/')) return 'diagrams-flagship';
          if (
            id.includes('/src/data/philosophers/ancientGreek') ||
            id.includes('/src/data/philosophers/hellenisticRoman') ||
            id.includes('/src/data/philosophers/medieval') ||
            id.includes('/src/data/philosophers/earlyModern')
          ) {
            return 'data-philosophers-early';
          }
          if (id.includes('/src/data/philosophers/')) return 'data-philosophers-modern';
          if (id.includes('/src/data/experiments')) return 'data-experiments';
          if (id.includes('/src/data/glossary')) return 'data-glossary';
          if (id.includes('/src/data/quizzes')) return 'data-quizzes';
          if (id.includes('/src/data/agoraDebates')) return 'data-agora';
          if (id.includes('/src/data/culturalResonanceDeep')) return 'data-resonance';
          if (id.includes('/src/data/thematicPathways')) return 'data-resonance';
          if (id.includes('/src/data/artworksCatalog')) return 'data-artworks';
          if (id.includes('/src/data/culturalEchoes')) return 'data-cultural';
          if (id.includes('/src/data/resonanceReadings')) return 'data-resonance-readings';
          if (id.includes('/src/data/classicReadings')) return 'data-readings';
          if (id.includes('/src/data/gamesData')) return 'data-games';
          if (id.includes('/src/data/v5StudioData')) return 'data-v5';
          if (id.includes('/src/data/argumentSandbox')) return 'data-sandbox';
        },
      },
    },
  },
});
