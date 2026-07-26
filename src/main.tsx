import React from 'react';
import ReactDOM from 'react-dom/client';
import Lenis from 'lenis';
import App from './App';
import './index.css';
import { initializeTheme } from './hooks/use-appearance';

// Initialize the theme on load
initializeTheme();

// Smooth scroll (skipped for reduced-motion users)
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced) {
    const lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
    });

    // Anchor navigation support (delegated — works for React-rendered links)
    document.addEventListener('click', (e) => {
        const anchor = (e.target as HTMLElement).closest('a[href^="#"]');
        if (!anchor) return;
        const id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (target) {
            e.preventDefault();
            lenis.scrollTo(target as HTMLElement, { offset: -64 });
        }
    });

    function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);
