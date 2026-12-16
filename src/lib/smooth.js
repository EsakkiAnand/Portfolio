import Lenis from 'lenis';

let lenis = null;

export const HEADER_OFFSET = -65;

export function initSmoothScroll() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let raf;
    const loop = (t) => {
        lenis.raf(t);
        raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Route in-page anchor links through Lenis
    const onClick = (e) => {
        const a = e.target.closest('a[href^="#"]');
        if (!a) return;
        const id = a.getAttribute('href');
        const target = id === '#' ? 0 : document.querySelector(id);
        if (target === null) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: target === 0 ? 0 : HEADER_OFFSET });
        history.replaceState(null, '', id);
    };
    document.addEventListener('click', onClick);

    return () => {
        cancelAnimationFrame(raf);
        document.removeEventListener('click', onClick);
        lenis.destroy();
        lenis = null;
    };
}

export const getLenis = () => lenis;
