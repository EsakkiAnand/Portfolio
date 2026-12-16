import React from 'react';
import { Trophy, Medal, Award, Star } from 'lucide-react';
import { achievements } from '../data';
import Flap from './Flap';

const tierIcon = { gold: Trophy, silver: Medal, bronze: Award, google: Star };

// 3D flip cards: front shows the rank, back shows the event
const Achievements = () => {
    return (
        <section className="achievements" id="achievements">
            <h2 className="heading"><Trophy /> <Flap text="Achievements &" /> <span className="fl">Awards</span></h2>
            <p className="sub">Hover or tap a card to flip it</p>

            <div className="flip-grid">
                {achievements.map(({ rank, title, kind, tier }) => {
                    const Icon = tierIcon[tier];
                    return (
                        <button className={`flip-card reveal ${tier}`} key={title} aria-label={`${kind} — ${title}`}
                            onClick={e => e.currentTarget.classList.toggle('flipped')}>
                            <div className="flip-inner">
                                <div className="flip-front">
                                    <Icon size={44} />
                                    <strong>{rank}</strong>
                                    <small>{kind}</small>
                                </div>
                                <div className="flip-back">
                                    <Icon size={28} />
                                    <h3>{title}</h3>
                                    <small>{kind}</small>
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>
        </section>
    );
};

export default Achievements;
