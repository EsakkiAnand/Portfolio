import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { profile } from '../data';

const Chatbot = () => {
    const [isActive, setIsActive] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi! I'm Esakki Anand's AI assistant. Ask me about his skills, projects, experience or how to contact him!", isUser: false }
    ]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isActive]);

    const getBotResponse = (input) => {
        const q = input.toLowerCase();
        const has = (...words) => words.some(w => q.includes(w));
        if (has('skill', 'tech', 'stack', 'language')) {
            return "Core skills: Python, Java, C, JavaScript & TypeScript; full stack with MERN, Angular, Next.js, Spring Boot, FastAPI, REST & WebSockets; ML/DL with Pandas, NumPy, Scikit-Learn, PyTorch, YOLOv8 & OpenCV; tools like Git, Docker, AWS, Vercel, Render, Hailo-8 and Raspberry Pi 5 AI HAT+.";
        } else if (has('project', 'work', 'portfolio', 'built')) {
            return "Highlights: Retailer Credit Tracker (credit collection app for wholesalers, live demo), ReputIQ AI (AI reputation management SaaS), Seraph Zenith (drone vision & edge AI, 86.2% mAP@50), ServeQR (multi-restaurant QR ordering, live demo), MSME Hub (incubation platform, live demo) and a GPS + LoRa boundary surveillance system for coastal fishermen. See the Work section for all of them!";
        } else if (has('contact', 'email', 'hire', 'reach', 'phone')) {
            return `You can reach me at ${profile.email} or ${profile.phone}, or connect on LinkedIn via the links on this page.`;
        } else if (has('education', 'college', 'study', 'university', 'degree', 'cgpa')) {
            return "I'm pursuing a B.Tech in Computer Science and Business Systems at Francis Xavier Engineering College (2023–2027) with a CGPA of 8.61. HSC (Maths & CS): 88.2%.";
        } else if (has('experience', 'intern', 'job')) {
            return "Experience: Software Developer at Profit.co (OKR module), Full Stack Intern at IIT Ropar (MERN), ML Intern at Corizo, and AIML in-plant training at Codebind Technologies.";
        } else if (has('award', 'hackathon', 'prize', 'achieve')) {
            return "First prizes at VISAI Hackathon 2026, Aatral Project Expo, Gracevity Project Expo and NGC Tirunelveli Quiz; 2nd at PCI Coder's Battle; 3rd at QModelX Hackathon. I'm also an active Google Student Ambassador (2025).";
        } else if (has('cert')) {
            return "Certifications: NPTEL (IoT, Joy of Computing using Python), Cisco Software Development Essentials, DeepLearning.AI Neural Networks & Deep Learning, IBM EDA for ML, and Google Foundations of Project Management.";
        } else if (has('hi', 'hello', 'hey')) {
            return "Hello there! Ask me about Esakki's skills, projects, experience, achievements or how to get in touch.";
        }
        return "Good question! I'm a simple bot — for anything detailed, please reach out through the contact form.";
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const msgText = inputValue.trim();
        if (!msgText) return;

        setMessages(prev => [...prev, { text: msgText, isUser: true }]);
        setInputValue('');

        setTimeout(() => {
            setMessages(prev => [...prev, { text: getBotResponse(msgText), isUser: false }]);
        }, 600);
    };

    return (
        <div className="chatbot-container">
            {/* Chat Window */}
            <div className={`chat-window ${isActive ? 'active' : ''}`} id="chatWindow">
                <div className="chat-header">
                    <div>
                        <h3 style={{ fontSize: '1rem', margin: '0', color: 'var(--text-main)' }}>Esakki Anand AI Assistant</h3>
                        <span style={{ fontSize: '0.75rem', color: 'var(--accent-secondary)' }}>Online</span>
                    </div>
                    <button className="chat-close-btn" id="chatCloseBtn" onClick={() => setIsActive(false)}>&times;</button>
                </div>
                <div className="chat-messages" id="chatMessages" data-lenis-prevent>
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`message ${msg.isUser ? 'user-message' : 'bot-message'}`}>
                            {msg.text}
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
                <form className="chat-input-area" id="chatForm" onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        id="chatInput" 
                        placeholder="Type your message..." 
                        autoComplete="off" 
                        required 
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                    />
                    <button type="submit" className="chat-send-btn">➤</button>
                </form>
            </div>
            {/* Floating Button */}
            <button className="chat-fab" id="chatFab" title="Chat with Esakki Anand AI Assistant" onClick={() => setIsActive(true)}>
                <MessageCircle />
            </button>
        </div>
    );
};

export default Chatbot;
