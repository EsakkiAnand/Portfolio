import React, { useState } from 'react';
import { Laptop, ExternalLink, Lock, ChevronDown, ChevronUp } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects } from '../data';
import { iconMap } from './iconMap';
import Flap from './Flap';

const Projects = () => {
    const [showAll, setShowAll] = useState(false);
    const list = showAll ? projects : projects.filter(p => p.featured);

    return (
        <section className="work" id="work">
            <h2 className="heading"><Laptop /> <Flap text="Projects" /> <span className="fl">Made</span></h2>

            <div className="box-container">
                {list.map(({ title, subtitle, icon, grad, tags, desc, github, live }) => {
                    const Icon = iconMap[icon];
                    return (
                        <div className="box tilt" data-tilt-max="10" key={title}>
                            <div className="cover" style={{ background: grad }}>
                                <div className="cover-icon depth"><Icon size={80} /></div>
                                <span className="cover-sub depth-sm">{subtitle}</span>
                            </div>
                            <div className="content">
                                <div className="tag">
                                    <h3>{title}</h3>
                                </div>
                                <div className="desc">
                                    <div className="chips">
                                        {tags.map(t => <span key={t}>{t}</span>)}
                                    </div>
                                    <p>{desc}</p>
                                    <div className="btns">
                                        {live && (
                                            <a href={live} className="btn" target="_blank" rel="noopener noreferrer">
                                                <ExternalLink size={16} /> Live
                                            </a>
                                        )}
                                        {github && (
                                            <a href={github} className="btn" target="_blank" rel="noopener noreferrer">
                                                <GithubIcon size={16} /> Code
                                            </a>
                                        )}
                                        {!live && !github && (
                                            <span className="btn btn-muted"><Lock size={16} /> Private</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="viewall">
                <button className="btn" onClick={() => setShowAll(!showAll)}>
                    <span>{showAll ? 'Show Featured' : `View All (${projects.length})`}</span>
                    {showAll ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
            </div>
        </section>
    );
};

export default Projects;
