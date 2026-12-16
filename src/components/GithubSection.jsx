import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Mail, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon, GfgIcon, InstagramIcon } from './Icons';
import { profile } from '../data';
import Flap from './Flap';

const cards = [
    { name: 'GitHub', handle: `@${profile.githubUser}`, href: profile.github, Icon: GithubIcon, bg: 'linear-gradient(135deg,#24292e,#4b5563)', cta: 'Follow' },
    { name: 'LinkedIn', handle: 'Esakki Anand M', href: profile.linkedin, Icon: LinkedinIcon, bg: 'linear-gradient(135deg,#0a66c2,#4a90e2)', cta: 'Connect' },
    { name: 'LeetCode', handle: `@${profile.leetcodeUser}`, href: profile.leetcode, Icon: LeetcodeIcon, bg: 'linear-gradient(135deg,#1a1a1a,#ffa116)', cta: 'Solve' },
    { name: 'GeeksforGeeks', handle: `@${profile.gfgUser}`, href: profile.gfg, Icon: GfgIcon, bg: 'linear-gradient(135deg,#2f8d46,#0f5132)', cta: 'Practice' },
    { name: 'Instagram', handle: `@${profile.instagramUser}`, href: profile.instagram, Icon: InstagramIcon, bg: 'linear-gradient(135deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)', cta: 'Follow' },
    { name: 'Email', handle: profile.email, href: `mailto:${profile.email}`, Icon: Mail, bg: 'linear-gradient(135deg,#ff7b00,#ec4899)', cta: 'Write' },
    { name: 'Resume', handle: 'Download PDF', href: profile.resume, Icon: FileText, bg: 'linear-gradient(135deg,#2506ad,#8a2be2)', cta: 'Open' },
];

const hideOnError = e => { e.currentTarget.style.display = 'none'; };

const GithubSection = () => {
    const track = useRef(null);
    const slide = dir => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' });

    return (
        <section className="github-section" id="github">
            <h2 className="heading"><GithubIcon size={32} /> <Flap text="My" /> <span className="fl">GitHub</span></h2>

            <a className="gh-card tilt reveal" data-tilt-max="6" href={profile.github} target="_blank" rel="noopener noreferrer">
                <div className="gh-head depth-sm">
                    <GithubIcon size={40} />
                    <div>
                        <h3>{profile.githubUser}</h3>
                        <p>Code, experiments and open-source work</p>
                    </div>
                </div>
                <div className="gh-stats depth-sm">
                    <img loading="lazy" alt="GitHub stats" onError={hideOnError}
                        src={`https://github-readme-stats.vercel.app/api?username=${profile.githubUser}&show_icons=true&hide_border=true&theme=tokyonight`} />
                    <img loading="lazy" alt="Top languages" onError={hideOnError}
                        src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${profile.githubUser}&layout=compact&hide_border=true&theme=tokyonight`} />
                </div>
                <img className="gh-chart" loading="lazy" alt="GitHub contribution chart" onError={hideOnError}
                    src={`https://ghchart.rshah.org/2506ad/${profile.githubUser}`} />
            </a>

            <div className="social-slider reveal">
                <button className="arrow" aria-label="Previous" onClick={() => slide(-1)}><ChevronLeft /></button>
                <div className="track" ref={track}>
                    {cards.map(({ name, handle, href, Icon, bg, cta }) => (
                        <a key={name} className="social-card tilt" data-tilt-max="14" href={href}
                            target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" style={{ background: bg }}>
                            <Icon size={38} />
                            <h3 className="depth-sm">{name}</h3>
                            <p className="depth-sm">{handle}</p>
                            <span className="pill depth">{cta}</span>
                        </a>
                    ))}
                </div>
                <button className="arrow" aria-label="Next" onClick={() => slide(1)}><ChevronRight /></button>
            </div>
        </section>
    );
};

export default GithubSection;
