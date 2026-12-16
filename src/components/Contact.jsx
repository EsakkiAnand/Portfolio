import React from 'react';
import { Send, User, Mail, Phone, MessageSquare, Headphones, MapPin } from 'lucide-react';
import { profile } from '../data';
import Flap from './Flap';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const f = e.target;
        const body = `${f.message.value}\n\n— ${f.name.value} (${f.email.value}${f.phone.value ? ', ' + f.phone.value : ''})`;
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.name.value)}&body=${encodeURIComponent(body)}`;
    };

    return (
        <section className="contact" id="contact">
            <h2 className="heading"><Headphones /> <Flap text="Get in" /> <span className="fl">Touch</span></h2>

            <div className="container reveal">
                <div className="content">
                    <div className="image-box">
                        <h3>Let's build something awesome together!</h3>
                        <p>Looking for a full-stack or AI/ML developer for your team or project? My inbox is always open.</p>
                        <ul>
                            <li><Mail size={18} /> <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                            <li><Phone size={18} /> <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></li>
                            <li><MapPin size={18} /> {profile.location}</li>
                        </ul>
                    </div>

                    <form id="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <div className="field">
                                <input type="text" name="name" placeholder="Name" required />
                                <User size={18} />
                            </div>
                            <div className="field">
                                <input type="email" name="email" placeholder="Email" required />
                                <Mail size={18} />
                            </div>
                            <div className="field">
                                <input type="tel" name="phone" placeholder="Phone" />
                                <Phone size={18} />
                            </div>
                            <div className="message">
                                <textarea name="message" placeholder="Message" required></textarea>
                                <MessageSquare size={18} />
                            </div>
                        </div>
                        <div className="button-area">
                            <button type="submit">Submit <Send size={16} /></button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
