import React from 'react';
import { User, ArrowRight, Mail, MapPin, Phone, Languages } from 'lucide-react';
import { profile, stats } from '../data';
import Flap from './Flap';
import Odometer from './Odometer';

const About = () => {
    return (
        <section className="about" id="about">
            <h2 className="heading"><User /> <Flap text="About" /> <span className="fl">Me</span></h2>

            <div className="row">
                <div className="image reveal">
                    <div className="photo-3d tilt" data-tilt-max="12">
                        <img src="profile.webp" alt={profile.name} />
                        <div className="photo-frame" />
                    </div>
                </div>
                <div className="content reveal">
                    <h3>I'm {profile.name}</h3>
                    <span className="tag">{profile.title}</span>

                    <p>{profile.objective}</p>
                    <p>{profile.objective2}</p>

                    <div className="box-container">
                        <div className="box">
                            <p><Mail size={16} /> <span>email :</span> {profile.email}</p>
                            <p><Phone size={16} /> <span>phone :</span> {profile.phone}</p>
                        </div>
                        <div className="box">
                            <p><MapPin size={16} /> <span>place :</span> {profile.location}</p>
                            <p><Languages size={16} /> <span>speaks :</span> {profile.languages.join(', ')}</p>
                        </div>
                    </div>

                    <div className="stats">
                        {stats.map(([n, label]) => (
                            <div className="stat tilt" data-tilt-max="18" key={label}>
                                <strong><Odometer value={n} /></strong>
                                <small>{label}</small>
                            </div>
                        ))}
                    </div>

                    <div className="resumebtn">
                        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn">
                            <span>Resume</span> <ArrowRight size={18} />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
