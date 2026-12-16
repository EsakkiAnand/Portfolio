import React from 'react';
import useInView from '../lib/useInView';

const DIGITS = [...'0123456789'];

// Each digit is a 10-sided 3D drum that spins to its value when the number scrolls into view
const Odometer = ({ value }) => {
    const [ref, inView] = useInView('0px');
    let drum = 0;

    return (
        <span className={`odometer ${inView ? 'roll' : ''}`} ref={ref} aria-label={value}>
            {[...value].map((ch, i) => {
                if (!/\d/.test(ch)) return <span className="odo-char" key={i} aria-hidden="true">{ch}</span>;
                const n = drum++;
                return (
                    <span className="drum" key={i} aria-hidden="true" style={{ '--d': ch, '--n': n }}>
                        <span className="cyl">
                            {DIGITS.map(d => <span className="face" key={d} style={{ '--f': d }}>{d}</span>)}
                        </span>
                        <span className="ghost">{ch}</span>
                    </span>
                );
            })}
        </span>
    );
};

export default Odometer;
