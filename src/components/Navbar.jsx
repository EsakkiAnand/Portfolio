import React, { useState, useEffect } from 'react';
import { Menu, X, Code, Play, Pause, House, User, Laptop, GraduationCap, FolderGit2, Briefcase, Award, Headphones } from 'lucide-react';

const links = [
    ['home', 'Home', House],
    ['about', 'About', User],
    ['skills', 'Skills', Laptop],
    ['education', 'Education', GraduationCap],
    ['work', 'Work', FolderGit2],
    ['experience', 'Experience', Briefcase],
    ['certification', 'Certification', Award],
    ['contact', 'Contact', Headphones],
];
const iconFor = Object.fromEntries(links.map(([id, , Icon]) => [id, Icon]));

// Logo cube: turns a quarter each time the section changes; the face that comes forward shows its icon
const LogoCube = ({ turn, faces }) => (
    <span className="logo-cube" aria-hidden="true">
        <span className="cube-body" style={{ '--turn': turn }}>
            {faces.map((id, i) => {
                const Icon = iconFor[id] || Code;
                return <span className="cube-face" key={i} style={{ '--i': i }}><Icon size={16} /></span>;
            })}
        </span>
    </span>
);

const Navbar = ({ autoScroll, onToggleAutoScroll }) => {
    const [open, setOpen] = useState(false);
    const [nav, setNav] = useState({ active: 'home', turn: 0, faces: ['home', 'code', 'code', 'code'] });
    const { active } = nav;

    // Highlight the link of the section in view
    useEffect(() => {
        const onScroll = () => {
            let current = 'home';
            for (const [id] of links) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= 120) current = id;
            }
            setNav(prev => {
                if (prev.active === current) return prev;
                const turn = prev.turn + 1;
                const faces = [...prev.faces];
                faces[((turn % 4) + 4) % 4] = current;
                return { active: current, turn, faces };
            });
            setOpen(false);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header className="header">
            <a href="#home" className="logo"><LogoCube turn={nav.turn} faces={nav.faces} /> Esakki Anand</a>

            <nav className={`navbar ${open ? 'nav-toggle' : ''}`}>
                <ul>
                    {links.map(([id, label]) => (
                        <li key={id}>
                            <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="header-actions">
                <button
                    className={`auto-btn ${autoScroll ? 'on' : ''}`}
                    onClick={onToggleAutoScroll}
                    title={autoScroll ? 'Stop auto scroll' : 'Auto scroll the page'}
                    aria-pressed={autoScroll}
                >
                    {autoScroll ? <Pause size={16} /> : <Play size={16} />}
                    <span>Auto Scroll</span>
                </button>
                <button className="menu-btn" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
                    {open ? <X /> : <Menu />}
                </button>
            </div>
        </header>
    );
};

export default Navbar;
