import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Heart, ChevronRight, Smartphone } from 'lucide-react';
import { socials } from './socials';
import { profile } from '../data';

const quick = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['education', 'Education'], ['work', 'Work'], ['experience', 'Experience'], ['certification', 'Certification']];

// "Install Portfolio" — shows when the browser offers PWA installation
const useInstallPrompt = () => {
    const [prompt, setPrompt] = useState(null);
    useEffect(() => {
        const onPrompt = (e) => { e.preventDefault(); setPrompt(e); };
        const onInstalled = () => setPrompt(null);
        window.addEventListener('beforeinstallprompt', onPrompt);
        window.addEventListener('appinstalled', onInstalled);
        return () => {
            window.removeEventListener('beforeinstallprompt', onPrompt);
            window.removeEventListener('appinstalled', onInstalled);
        };
    }, []);
    const install = async () => {
        if (!prompt) return;
        prompt.prompt();
        await prompt.userChoice;
        setPrompt(null);
    };
    return [!!prompt, install];
};

const Footer = () => {
    const [canInstall, install] = useInstallPrompt();

    return (
        <footer className="footer">
            <div className="box-container">
                <div className="box">
                    <h3>Esakki Anand's Portfolio</h3>
                    <p>Thank you for visiting my personal portfolio website. Connect with me over socials. Keep building, keep learning!</p>
                    {canInstall && (
                        <button className="install-btn" onClick={install}><Smartphone size={16} /> Install Portfolio</button>
                    )}
                </div>

                <div className="box">
                    <h3>Quick Links</h3>
                    {quick.map(([id, label]) => (
                        <a key={id} href={`#${id}`}><ChevronRight size={14} /> {label}</a>
                    ))}
                </div>

                <div className="box">
                    <h3>Contact Info</h3>
                    <p><Phone size={16} /> {profile.phone}</p>
                    <p><Mail size={16} /> {profile.email}</p>
                    <p><MapPin size={16} /> {profile.location}</p>
                    <div className="share">
                        {socials.map(({ name, href, Icon }) => (
                            <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                                <Icon size={18} />
                            </a>
                        ))}
                        <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
                    </div>
                </div>
            </div>

            <h1 className="credit">
                Designed with <Heart size={16} className="pound" /> by <span>{profile.name}</span> · © 2026 All Rights Reserved
            </h1>
        </footer>
    );
};

export default Footer;
