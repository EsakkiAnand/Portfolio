import React, { useEffect, useRef } from 'react';

// Lightweight connected-dots particle background (no dependency)
const Particles = () => {
    const ref = useRef(null);

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas.getContext('2d');
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let w, h, dots, raf;
        const mouse = { x: -9999, y: -9999 };

        const init = () => {
            const dpr = window.devicePixelRatio || 1;
            w = canvas.offsetWidth;
            h = canvas.offsetHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.min(90, Math.floor((w * h) / 14000));
            dots = Array.from({ length: count }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.6,
                vy: (Math.random() - 0.5) * 0.6,
                r: Math.random() * 2 + 1.5,
            }));
        };

        const draw = () => {
            ctx.clearRect(0, 0, w, h);
            for (const d of dots) {
                d.x += d.vx;
                d.y += d.vy;
                if (d.x < 0 || d.x > w) d.vx *= -1;
                if (d.y < 0 || d.y > h) d.vy *= -1;
                ctx.beginPath();
                ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(37, 6, 173, 0.55)';
                ctx.fill();
            }
            for (let i = 0; i < dots.length; i++) {
                for (let j = i + 1; j < dots.length; j++) {
                    const a = dots[i], b = dots[j];
                    const dist = Math.hypot(a.x - b.x, a.y - b.y);
                    if (dist < 140) {
                        ctx.strokeStyle = `rgba(37, 6, 173, ${0.25 * (1 - dist / 140)})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
                const md = Math.hypot(dots[i].x - mouse.x, dots[i].y - mouse.y);
                if (md < 180) {
                    ctx.strokeStyle = `rgba(255, 123, 0, ${0.5 * (1 - md / 180)})`;
                    ctx.beginPath();
                    ctx.moveTo(dots[i].x, dots[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
            if (!reduce) raf = requestAnimationFrame(draw);
        };

        const onMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };
        const onLeave = () => { mouse.x = mouse.y = -9999; };
        const onResize = () => { init(); if (reduce) draw(); };

        init();
        draw();
        window.addEventListener('resize', onResize);
        canvas.parentElement.addEventListener('pointermove', onMove);
        canvas.parentElement.addEventListener('pointerleave', onLeave);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('resize', onResize);
            canvas.parentElement?.removeEventListener('pointermove', onMove);
            canvas.parentElement?.removeEventListener('pointerleave', onLeave);
        };
    }, []);

    return <canvas ref={ref} className="particles" aria-hidden="true" />;
};

export default Particles;
