import React from 'react';
import { BadgeCheck, Award } from 'lucide-react';
import { certifications } from '../data';
import Flap from './Flap';

const Certifications = () => {
    return (
        <section className="certification" id="certification">
            <h2 className="heading"><Award /> <Flap text="Certifications" /> <span className="fl">Earned</span></h2>

            <div className="cert-container">
                {certifications.map(({ issuer, title, color }) => (
                    <div className="box tilt reveal" data-tilt-max="14" key={title} style={{ '--c': color }}>
                        <div className="ribbon depth">{issuer}</div>
                        <BadgeCheck className="badge depth" size={42} />
                        <div className="desc depth-sm">
                            <h3>{title}</h3>
                            <p>{issuer}</p>
                        </div>
                        <div className="shine" />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Certifications;
