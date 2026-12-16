import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronUp } from 'lucide-react';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GlobeSection from './components/GlobeSection';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import GithubSection from './components/GithubSection';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';
import { initSmoothScroll, getLenis } from './lib/smooth';

const TITLE = 'Esakki Anand M | Portfolio';

// Pointer-driven 3D tilt + glare for every `.tilt` element (event delegation, so new cards work too)
function useTilt() {
    useEffect(() => {
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        let current = null;

        const reset = (el) => {
            el.style.transform = '';
            el.classList.remove('tilting');
        };
        const onMove = (e) => {
            const el = e.target.closest?.('.tilt');
            if (current && current !== el) reset(current);
            current = el;
            if (!el) return;
            const max = Number(el.dataset.tiltMax || 12);
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            el.classList.add('tilting');
            el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) scale3d(1.03,1.03,1.03)`;
            el.style.setProperty('--gx', `${px * 100}%`);
            el.style.setProperty('--gy', `${py * 100}%`);
        };
        const onLeave = () => { if (current) reset(current); current = null; };

        document.addEventListener('pointermove', onMove, { passive: true });
        document.documentElement.addEventListener('pointerleave', onLeave);
        return () => {
            document.removeEventListener('pointermove', onMove);
            document.documentElement.removeEventListener('pointerleave', onLeave);
        };
    }, []);
}

function App() {
    const [showTop, setShowTop] = useState(false);
    const [autoScroll, setAutoScroll] = useState(false);
    const autoRaf = useRef(0);

    useTilt();

    useEffect(() => {
        const stopSmooth = initSmoothScroll();

        // Reveal-on-scroll (also picks up elements added later, e.g. "View All" projects)
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });
        const observeAll = () => document.querySelectorAll('.reveal:not(.visible)').forEach(el => io.observe(el));
        observeAll();
        const mo = new MutationObserver(observeAll);
        mo.observe(document.getElementById('root'), { childList: true, subtree: true });

        // Split-flap headings: stagger the letters, then flip them in once the heading is on screen
        const flapIo = new IntersectionObserver((entries) => {
            entries.forEach(({ isIntersecting, target }) => {
                if (!isIntersecting) return;
                target.querySelectorAll('.fl').forEach((el, i) => el.style.setProperty('--i', i));
                target.classList.add('flap');
                flapIo.unobserve(target);
            });
        }, { threshold: 0.6 });
        document.querySelectorAll('.heading').forEach(h => flapIo.observe(h));

        const onScroll = () => setShowTop(window.scrollY > 60);
        window.addEventListener('scroll', onScroll, { passive: true });

        // Change the tab title when the visitor switches away
        const onVisibility = () => {
            document.title = document.visibilityState === 'visible' ? TITLE : 'Come back to my portfolio 👋';
        };
        document.addEventListener('visibilitychange', onVisibility);

        return () => {
            stopSmooth?.();
            io.disconnect();
            flapIo.disconnect();
            mo.disconnect();
            window.removeEventListener('scroll', onScroll);
            document.removeEventListener('visibilitychange', onVisibility);
        };
    }, []);

    // Auto scroll: glides down the page; any manual input stops it
    useEffect(() => {
        if (!autoScroll) return;
        const step = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            if (window.scrollY >= max - 2) { setAutoScroll(false); return; }
            const lenis = getLenis();
            if (lenis) lenis.scrollTo(lenis.scroll + 1.6, { immediate: true });
            else window.scrollBy(0, 1.6);
            autoRaf.current = requestAnimationFrame(step);
        };
        autoRaf.current = requestAnimationFrame(step);
        const stop = () => setAutoScroll(false);
        const opts = { passive: true };
        window.addEventListener('wheel', stop, opts);
        window.addEventListener('touchstart', stop, opts);
        window.addEventListener('keydown', stop);
        return () => {
            cancelAnimationFrame(autoRaf.current);
            window.removeEventListener('wheel', stop, opts);
            window.removeEventListener('touchstart', stop, opts);
            window.removeEventListener('keydown', stop);
        };
    }, [autoScroll]);

    const toggleAuto = useCallback(() => setAutoScroll(a => !a), []);

    return (
        <>
            <Loader />
            <Cursor />
            <Navbar autoScroll={autoScroll} onToggleAutoScroll={toggleAuto} />
            <main>
                <Hero />
                <GlobeSection />
                <About />
                <Skills />
                <Education />
                <Projects />
                <Experience />
                <Achievements />
                <Certifications />
                <GithubSection />
                <Contact />
            </main>
            <Footer />
            <Chatbot />
            <a href="#home" aria-label="Back to top" className={`scroll-top ${showTop ? 'active' : ''}`}>
                <ChevronUp />
            </a>
        </>
    );
}

export default App;
