import React, { useEffect, useRef } from 'react';
import SkillIcon from './SkillIcon';

// Rotating 3D sphere of words, steered by the pointer
const TagSphere = ({ words }) => {
    const wrap = useRef(null);
    const items = useRef([]);

    useEffect(() => {
        const el = wrap.current;
        const n = words.length;
        const pts = words.map((_, i) => {
            const phi = Math.acos(-1 + (2 * i + 1) / n);
            const theta = Math.sqrt(n * Math.PI) * phi;
            return [Math.cos(theta) * Math.sin(phi), Math.sin(theta) * Math.sin(phi), Math.cos(phi)];
        });
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let vx = 0.004, vy = 0.006, tx = vx, ty = vy;
        let ax = 0, ay = 0;
        let raf, visible = true;

        const render = () => {
            const r = el.offsetWidth / 2.4;
            ax += vx; ay += vy;
            vx += (tx - vx) * 0.05;
            vy += (ty - vy) * 0.05;
            const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
            pts.forEach(([x, y, z], i) => {
                const y1 = y * cx - z * sx;
                const z1 = y * sx + z * cx;
                const x2 = x * cy + z1 * sy;
                const z2 = -x * sy + z1 * cy;
                const scale = (z2 + 2) / 3;
                const node = items.current[i];
                if (!node) return;
                node.style.transform = `translate(-50%, -50%) translate3d(${x2 * r}px, ${y1 * r}px, 0) scale(${scale})`;
                node.style.opacity = 0.25 + ((z2 + 1) / 2) * 0.75;
                node.style.zIndex = Math.round(scale * 100);
            });
            if (!reduce && visible) raf = requestAnimationFrame(render);
        };

        const onMove = (e) => {
            const rect = el.getBoundingClientRect();
            const dx = (e.clientX - rect.left) / rect.width - 0.5;
            const dy = (e.clientY - rect.top) / rect.height - 0.5;
            ty = dx * 0.04;
            tx = -dy * 0.04;
        };
        const onLeave = () => { tx = 0.004; ty = 0.006; };

        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            cancelAnimationFrame(raf);
            if (visible) raf = requestAnimationFrame(render);
        });
        io.observe(el);
        render();
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        return () => {
            cancelAnimationFrame(raf);
            io.disconnect();
            el.removeEventListener('pointermove', onMove);
            el.removeEventListener('pointerleave', onLeave);
        };
    }, [words]);

    return (
        <div className="tag-sphere" ref={wrap} aria-label="Technologies I work with">
            {words.map((w, i) => (
                <span key={w} ref={node => { items.current[i] = node; }} className={`t${i % 5}`}><SkillIcon name={w} size={16} />{w}</span>
            ))}
        </div>
    );
};

export default TagSphere;
