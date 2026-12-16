import React, { useEffect, useState } from 'react';

// Full-screen intro with a rotating 3D cube
const Loader = () => {
    const [hidden, setHidden] = useState(false);
    const [gone, setGone] = useState(false);

    useEffect(() => {
        const start = performance.now();
        const finish = () => {
            const wait = Math.max(0, 1400 - (performance.now() - start));
            setTimeout(() => {
                setHidden(true);
                setTimeout(() => setGone(true), 900);
            }, wait);
        };
        if (document.readyState === 'complete') finish();
        else window.addEventListener('load', finish, { once: true });
        const failsafe = setTimeout(finish, 4000);
        return () => {
            clearTimeout(failsafe);
            window.removeEventListener('load', finish);
        };
    }, []);

    if (gone) return null;

    return (
        <div className={`loader ${hidden ? 'hidden' : ''}`} aria-hidden="true">
            <div className="loader-scene">
                <div className="cube">
                    {['front', 'back', 'right', 'left', 'top', 'bottom'].map(f => (
                        <span key={f} className={`face ${f}`}>{f === 'front' || f === 'back' ? 'EA' : ''}</span>
                    ))}
                </div>
            </div>
            <p className="loader-name">Esakki <span>Anand M</span></p>
            <div className="loader-bar"><i /></div>
        </div>
    );
};

export default Loader;
