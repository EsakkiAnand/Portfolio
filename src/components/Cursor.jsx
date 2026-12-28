import React, { useEffect, useRef } from 'react';

// "Comet" cursor (desktop / fine pointers only): a glowing core, a tapered ribbon trail that
// shifts violet → sky → orange, an orbit ring with two satellites that widens over links and
// cards, and a spark burst on click. Reduced-motion users get the core and ring only.
const TRAIL = 28;
const COLORS = [[138, 43, 226], [74, 144, 226], [255, 123, 0]]; // --violet, --sky, --orange

const mix = (t) => {
    const seg = t * (COLORS.length - 1);
    const i = Math.min(Math.floor(seg), COLORS.length - 2);
    const f = seg - i;
    return COLORS[i].map((c, k) => Math.round(c + (COLORS[i + 1][k] - c) * f));
};

const Cursor = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (!window.matchMedia('(pointer: fine)').matches) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        document.body.classList.add('has-cursor');

        let w = 0, h = 0, dpr = 1;
        const resize = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();

        const pos = { x: -200, y: -200 };
        const ring = { x: -200, y: -200, r: 16 };
        const trail = Array.from({ length: TRAIL }, () => ({ x: -200, y: -200 }));
        const sparks = [];
        let visible = false;
        let hover = false;
        let down = false;
        let angle = 0;
        let raf;

        const move = (e) => {
            if (!visible) {
                // Start the trail at the pointer instead of streaking in from off screen
                trail.forEach(p => { p.x = e.clientX; p.y = e.clientY; });
                ring.x = e.clientX; ring.y = e.clientY;
            }
            visible = true;
            pos.x = e.clientX;
            pos.y = e.clientY;
            hover = !!e.target.closest?.('a, button, input, textarea, .tilt, .tag-sphere');
        };
        const press = (e) => {
            down = true;
            if (reduced) return;
            for (let i = 0; i < 12; i++) {
                const a = (i / 12) * Math.PI * 2 + Math.random() * 0.4;
                const v = 3 + Math.random() * 3;
                sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c: mix(i / 11) });
            }
            sparks.push({ x: e.clientX, y: e.clientY, wave: true, life: 1 });
        };
        const release = () => { down = false; };
        const leave = () => { visible = false; };

        const loop = () => {
            ctx.clearRect(0, 0, w, h);
            if (visible) {
                // Trail: each point eases toward the one ahead of it
                trail[0].x += (pos.x - trail[0].x) * 0.55;
                trail[0].y += (pos.y - trail[0].y) * 0.55;
                for (let i = 1; i < TRAIL; i++) {
                    trail[i].x += (trail[i - 1].x - trail[i].x) * 0.36;
                    trail[i].y += (trail[i - 1].y - trail[i].y) * 0.36;
                }
                if (!reduced) {
                    ctx.lineCap = 'round';
                    for (let i = 1; i < TRAIL; i++) {
                        const t = i / (TRAIL - 1);
                        const [r, g, b] = mix(t);
                        ctx.strokeStyle = `rgba(${r},${g},${b},${(1 - t) * 0.9})`;
                        ctx.lineWidth = (1 - t) * 8 + 0.8;
                        ctx.beginPath();
                        ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
                        ctx.lineTo(trail[i].x, trail[i].y);
                        ctx.stroke();
                    }
                }

                // Orbit ring with two satellites
                ring.x += (pos.x - ring.x) * 0.16;
                ring.y += (pos.y - ring.y) * 0.16;
                const target = down ? 10 : hover ? 28 : 16;
                ring.r += (target - ring.r) * 0.18;
                angle += reduced ? 0 : hover ? 0.09 : 0.035;

                ctx.save();
                ctx.translate(ring.x, ring.y);
                ctx.strokeStyle = hover ? 'rgba(255,123,0,0.9)' : 'rgba(138,43,226,0.75)';
                ctx.lineWidth = 1.6;
                if (hover) { ctx.setLineDash([5, 5]); ctx.rotate(angle); }
                ctx.beginPath();
                ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
                ctx.setLineDash([]);

                for (let k = 0; k < 2; k++) {
                    const a = angle * (k ? -1.4 : 1) + k * Math.PI;
                    const [r, g, b] = COLORS[k ? 2 : 1];
                    ctx.fillStyle = `rgb(${r},${g},${b})`;
                    ctx.beginPath();
                    ctx.arc(ring.x + Math.cos(a) * ring.r, ring.y + Math.sin(a) * ring.r, 2.6, 0, Math.PI * 2);
                    ctx.fill();
                }

                // Glowing core at the exact pointer position
                ctx.save();
                ctx.shadowColor = 'rgba(138,43,226,0.9)';
                ctx.shadowBlur = 12;
                ctx.fillStyle = '#fff';
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, 3.6, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
                ctx.fillStyle = 'rgb(138,43,226)';
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, 1.6, 0, Math.PI * 2);
                ctx.fill();
            }

            // Click sparks and shock wave
            for (let i = sparks.length - 1; i >= 0; i--) {
                const s = sparks[i];
                s.life -= s.wave ? 0.04 : 0.025;
                if (s.life <= 0) { sparks.splice(i, 1); continue; }
                if (s.wave) {
                    ctx.strokeStyle = `rgba(74,144,226,${s.life * 0.7})`;
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, (1 - s.life) * 46 + 6, 0, Math.PI * 2);
                    ctx.stroke();
                } else {
                    s.x += s.vx; s.y += s.vy;
                    s.vx *= 0.93; s.vy *= 0.93;
                    const [r, g, b] = s.c;
                    ctx.fillStyle = `rgba(${r},${g},${b},${s.life})`;
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, 3.4 * s.life + 1, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            raf = requestAnimationFrame(loop);
        };

        window.addEventListener('resize', resize);
        window.addEventListener('pointermove', move, { passive: true });
        window.addEventListener('pointerdown', press);
        window.addEventListener('pointerup', release);
        document.documentElement.addEventListener('pointerleave', leave);
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            document.body.classList.remove('has-cursor');
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerdown', press);
            window.removeEventListener('pointerup', release);
            document.documentElement.removeEventListener('pointerleave', leave);
        };
    }, []);

    return <canvas ref={canvasRef} className="cursor" aria-hidden="true" />;
};

export default Cursor;
