import React from 'react';
import { Laptop } from 'lucide-react';
import { skills, techCloud } from '../data';
import { iconMap } from './iconMap';
import TagSphere from './TagSphere';
import SkillIcon from './SkillIcon';
import { skillColor } from './skillIcons';
import Flap from './Flap';

// Accent gradient per category card (cycled)
const accents = [
    ['#00e5ff', '#2563eb'],
    ['#ffd900', '#ff7b00'],
    ['#f472b6', '#8a2be2'],
    ['#34d399', '#0ea5e9'],
    ['#fb923c', '#e11d48'],
    ['#a78bfa', '#6366f1'],
    ['#22d3ee', '#0d9488'],
    ['#ff4ecd', '#ff7b00'],
    ['#facc15', '#16a34a'],
];

const Skills = () => {
    return (
        <section className="skills" id="skills">
            <h2 className="heading"><Laptop /> <Flap text="Skills &" /> <span className="fl">Abilities</span></h2>

            <div className="skills-top">
                <div className="sphere-wrap reveal">
                    <TagSphere words={techCloud} />
                    <p className="sphere-hint">Move your pointer over the sphere</p>
                </div>
            </div>

            <div className="container">
                <div className="row">
                    {skills.map(({ title, icon, items }, i) => {
                        const Icon = iconMap[icon];
                        const [a, b] = accents[i % accents.length];
                        return (
                            <div className="bar tilt reveal" data-tilt-max="10" key={title}
                                style={{ '--a1': a, '--a2': b }}>
                                <div className="info depth">
                                    <span className="cat-icon"><Icon size={26} /></span>
                                    <div>
                                        <h3>{title}</h3>
                                        <small>{items.length} skills</small>
                                    </div>
                                </div>
                                <ul className="chips depth-sm">
                                    {items.map(item => (
                                        <li key={item} style={{ '--brand': skillColor(item) }}>
                                            <span className="logo"><SkillIcon name={item} size={16} /></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Skills;
