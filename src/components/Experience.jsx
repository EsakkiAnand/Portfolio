import React from 'react';
import { Briefcase } from 'lucide-react';
import { experience } from '../data';

const Experience = () => {
    return (
        <section className="experience" id="experience">
            <h2 className="heading"><Briefcase /> <span className="fl">Experience</span></h2>

            <div className="timeline">
                {experience.map(({ org, role, date, points }, i) => (
                    <div className={`container ${i % 2 === 0 ? 'left' : 'right'} reveal`} key={org + role}>
                        <div className="dot"><Briefcase size={14} /></div>
                        <div className="content tilt" data-tilt-max="8">
                            <div className="tag depth-sm"><h2>{org}</h2></div>
                            <div className="desc depth-sm">
                                <h3>{role}</h3>
                                <p className="date">{date}</p>
                                <ul>
                                    {points.map(p => <li key={p}>{p}</li>)}
                                </ul>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
