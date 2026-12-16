import React, { useEffect, useRef } from 'react';

// Two-ball blend-mode cursor (desktop / fine pointers only)
const Cursor = () => {
    const big = useRef(null);
    const small = useRef(null);

    useEffect(() => {
        if (!window.matchMedia('(pointer: fine)').matches) return;
        document.body.classList.add('has-cursor');
        const pos = { x: -100, y: -100 };
        const lag = { x: -100, y: -100 };
        let hover = false;
        let down = false;
        let raf;

        const move = (e) => {
            pos.x = e.clientX;
            pos.y = e.clientY;
            hover = !!e.target.closest('a, button, input, textarea, .tilt, .tag-sphere');
        };
        const press = () => { down = true; };
        const release = () => { down = false; };
        const loop = () => {
            lag.x += (pos.x - lag.x) * 0.18;
            lag.y += (pos.y - lag.y) * 0.18;
            const s = down ? 0.7 : hover ? 2.2 : 1;
            big.current.style.transform = `translate3d(${lag.x}px, ${lag.y}px, 0) translate(-50%, -50%) scale(${s})`;
            small.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
            raf = requestAnimationFrame(loop);
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerdown', press);
        window.addEventListener('pointerup', release);
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            document.body.classList.remove('has-cursor');
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerdown', press);
            window.removeEventListener('pointerup', release);
        };
    }, []);

    return (
        <div className="cursor" aria-hidden="true">
            <div ref={big} className="cursor__ball cursor__ball--big" />
            <div ref={small} className="cursor__ball cursor__ball--small" />
        </div>
    );
};

export default Cursor;
