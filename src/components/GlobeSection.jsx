import React, { Suspense, lazy, useEffect, useState } from 'react';
import { MapPin, Clock, Globe } from 'lucide-react';
import useInView from '../lib/useInView';
import Flap from './Flap';

const GlobeScene = lazy(() => import('../three/GlobeScene'));

const istTime = () =>
    new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });

const GlobeSection = () => {
    const [ref, inView] = useInView('300px');
    const [mounted, setMounted] = useState(false);
    const [time, setTime] = useState(istTime);

    useEffect(() => { if (inView) setMounted(true); }, [inView]);
    useEffect(() => {
        const id = setInterval(() => setTime(istTime()), 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <section className="globe" id="globe" ref={ref}>
            <h2 className="heading"><Globe /> <Flap text="My" /> <span className="fl">World</span></h2>

            <div className="globe-section">
                <div className="globe-info reveal">
                    <h3>Based in India,<br /> working <span>across time zones</span></h3>
                    <p>
                        I collaborate comfortably with teams around the globe — async-friendly, clear in communication and
                        always open to remote and on-site opportunities.
                    </p>
                    <div className="globe-meta">
                        <div><MapPin size={18} /> Tirunelveli, Tamil Nadu, India</div>
                        <div><Clock size={18} /> <span className="clock">{time}</span> IST (UTC+5:30)</div>
                    </div>
                    <a href="#contact" className="btn">Let's Collaborate</a>
                </div>

                <div className="globe-card reveal">
                    <div className="location-header"><MapPin size={14} /> Tirunelveli, India · drag to spin</div>
                    <div className="globe-wrapper">
                        {mounted && (
                            <Suspense fallback={<div className="globe-fallback" />}>
                                <GlobeScene active={inView} />
                            </Suspense>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GlobeSection;
