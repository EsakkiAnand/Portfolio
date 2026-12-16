import React from 'react';

// Splits text into letters (.fl) for the split-flap heading effect.
// App.jsx staggers them (--i) and adds .flap to the heading when it scrolls into view.
const Flap = ({ text }) => (
    <>
        {text.split(' ').map((word, w, words) => (
            <React.Fragment key={w}>
                <i className="w" aria-hidden="true">
                    {[...word].map((ch, c) => <i className="fl" key={c}>{ch}</i>)}
                </i>
                {w < words.length - 1 && ' '}
            </React.Fragment>
        ))}
        <span className="sr-only">{text}</span>
    </>
);

export default Flap;
