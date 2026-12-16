import React, { useState, useEffect, Suspense, lazy } from 'react';
import { ArrowRight, Download, Mail } from 'lucide-react';
import Particles from './Particles';
import { socials } from './socials';
import { profile } from '../data';
import useInView from '../lib/useInView';

const HeroScene = lazy(() => import('../three/HeroScene'));

const Hero = () => {
    const [typedText, setTypedText] = useState('');
    const [ref, inView] = useInView('0px');

    useEffect(() => {
        let timeout;
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const words = profile.typed;

        const type = () => {
            const currentWord = words[wordIndex];
            charIndex += isDeleting ? -1 : 1;
            setTypedText(currentWord.substring(0, charIndex));

            let speed = isDeleting ? 40 : 90;
            if (!isDeleting && charIndex === currentWord.length) {
                speed = 1800;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                speed = 400;
            }
            timeout = setTimeout(type, speed);
        };

        type();
        return () => clearTimeout(timeout);
    }, []);

    return (
        <section className="home" id="home" ref={ref}>
            <Particles />

            <div className="content">
                <span className="hello-chip">👋 Welcome to my portfolio</span>
                <h2>Hi There,<br /> I'm {profile.firstName} <span>{profile.lastName}</span></h2>
                <p>
                    I am into <span className="typing-text">{typedText}</span>
                    <span className="cursor-bar">|</span>
                </p>
                <div className="home-btns">
                    <a href="#about" className="btn"><span>About Me</span> <ArrowRight size={18} /></a>
                    <a href={profile.resume} className="btn btn-ghost" download="Esakki_Anand_Resume.pdf">
                        <span>Resume</span> <Download size={18} />
                    </a>
                </div>
                <div className="socials">
                    <ul className="social-icons">
                        {socials.map(({ name, href, Icon, cls }) => (
                            <li key={name}>
                                <a className={cls} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                                    <Icon size={20} />
                                </a>
                            </li>
                        ))}
                        <li>
                            <a className="mail" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={20} /></a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="image">
                <div className="hero-3d">
                    <Suspense fallback={null}>
                        <HeroScene active={inView} />
                    </Suspense>
                    <img src="profile.webp" alt={profile.name} />
                </div>
            </div>

            <a href="#globe" className="scroll-hint" aria-label="Scroll down"><span /></a>
        </section>
    );
};

export default Hero;
