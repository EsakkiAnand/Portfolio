import React from 'react';
import { GraduationCap } from 'lucide-react';
import { education } from '../data';
import { iconMap } from './iconMap';
import Flap from './Flap';

const Education = () => {
    return (
        <section className="education" id="education">
            <h2 className="heading"><GraduationCap /> <span className="white-text"><Flap text="My" /></span> <span className="fl">Education</span></h2>
            <p className="qoute">Education is not the learning of facts, but the training of the mind to think.</p>

            <div className="box-container">
                {education.map(({ degree, school, meta, score, icon, grad }) => {
                    const Icon = iconMap[icon];
                    return (
                        <div className="box tilt reveal" data-tilt-max="6" key={degree}>
                            <div className="image" style={{ background: grad }}>
                                <div className="icon-3d depth"><Icon size={72} /></div>
                            </div>
                            <div className="content depth-sm">
                                <h3>{degree}</h3>
                                <p>{school}</p>
                                <h4>{meta}</h4>
                                <p className="score">{score}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Education;
