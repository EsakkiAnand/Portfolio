import React from 'react';
import { ICONS, fallbackIcon } from './skillIcons';

const SkillIcon = ({ name, size = 18 }) => {
    const entry = ICONS[name] || fallbackIcon;
    if (entry.Icon) return <entry.Icon size={size} color={entry.color} strokeWidth={2.2} aria-hidden="true" />;
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={entry.color} aria-hidden="true">
            <path d={entry.path} />
        </svg>
    );
};

export default SkillIcon;
