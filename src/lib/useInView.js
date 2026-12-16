import { useEffect, useRef, useState } from 'react';

// Tracks whether an element is on screen (used to pause / lazy-mount 3D canvases)
export default function useInView(rootMargin = '200px') {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
        io.observe(el);
        return () => io.disconnect();
    }, [rootMargin]);
    return [ref, inView];
}
