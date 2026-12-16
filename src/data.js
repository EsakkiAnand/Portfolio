// Single source of truth for portfolio content (from resume, Dec 2026)

export const profile = {
    name: 'Esakki Anand M',
    firstName: 'Esakki',
    lastName: 'Anand M',
    title: 'Full Stack & AIML Developer',
    email: 'esakkianand852@gmail.com',
    phone: '+91 8838790512',
    location: 'Tirunelveli, Tamil Nadu, India',
    github: 'https://github.com/EsakkiAnand',
    githubUser: 'EsakkiAnand',
    linkedin: 'https://www.linkedin.com/in/esakki-anand-m-a2843b300',
    leetcode: 'https://leetcode.com/u/esakkianand852/',
    leetcodeUser: 'esakkianand852',
    gfg: 'https://www.geeksforgeeks.org/profile/esakkianand',
    gfgUser: 'esakkianand',
    instagram: 'https://www.instagram.com/___.empire___',
    instagramUser: '___.empire___',
    resume: 'resume.pdf',
    typed: ['Full Stack Development', 'AI/ML Engineering', 'Computer Vision', 'Edge AI Systems', 'REST APIs & Spring Boot'],
    objective:
        'Computer Science and Business Systems undergraduate with hands-on experience in software development and AI/ML technologies. Skilled in Java, Python, JavaScript, and full-stack development, with knowledge of building responsive applications, developing REST APIs, and database management.',
    objective2:
        'Additionally experienced in Machine Learning, Deep Learning, and Computer Vision, with a passion for building scalable software applications and real-time solutions.',
    languages: ['Tamil', 'English', 'Hindi (Basic – Read & Write)'],
};

export const stats = [
    ['4', 'Internships'],
    ['10+', 'Projects Built'],
    ['6', 'Hackathon & Expo Prizes'],
    ['8.61', 'CGPA'],
];

export const skills = [
    { title: 'Programming Languages', icon: 'code', items: ['Python', 'Java', 'C', 'JavaScript', 'TypeScript'] },
    { title: 'Full Stack Development', icon: 'globe', items: ['MERN Stack', 'Angular', 'Next.js', 'Spring Boot', 'FastAPI', 'REST API', 'WebSockets', 'SQL', 'PostgreSQL'] },
    { title: 'Machine Learning', icon: 'brain', items: ['Pandas', 'NumPy', 'Scikit-Learn', 'Preprocessing', 'Model Evaluation'] },
    { title: 'Deep Learning & Vision', icon: 'eye', items: ['PyTorch', 'YOLOv8', 'OpenCV', 'ONNX', 'CNN', 'Grad-CAM'] },
    { title: 'AI, Edge & DevOps Tools', icon: 'cpu', items: ['Git', 'Docker', 'AWS', 'Vercel', 'Render', 'Hailo-8', 'Raspberry Pi 5 AI HAT+'] },
    { title: 'Soft Skills', icon: 'users', items: ['Leadership', 'Adaptability', 'Problem Solving', 'Resilience'] },
];

// Words for the rotating 3D tech sphere
export const techCloud = [
    'Python', 'Java', 'C', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Next.js', 'Node.js', 'Express',
    'MongoDB', 'Spring Boot', 'FastAPI', 'REST API', 'WebSockets', 'SQL', 'PostgreSQL', 'Tailwind', 'Vite',
    'Pandas', 'NumPy', 'Scikit-Learn', 'PyTorch', 'YOLOv8', 'OpenCV', 'ONNX', 'Hailo-8', 'Raspberry Pi',
    'Git', 'Docker', 'AWS', 'Vercel', 'Render', 'LLMs', 'Computer Vision', 'Edge AI',
];

export const education = [
    {
        degree: 'B.Tech – Computer Science and Business Systems',
        school: 'Francis Xavier Engineering College, Tirunelveli',
        meta: '2023 – 2027 | Pursuing',
        score: 'CGPA: 8.61',
        icon: 'grad',
        grad: 'linear-gradient(135deg, #2506ad, #8a2be2)',
    },
    {
        degree: 'Higher Secondary (HSC) – Maths & Computer Science',
        school: 'Little Flower Matric Higher Secondary School',
        meta: '2022 – 2023 | Completed',
        score: 'Percentage: 88.2%',
        icon: 'school',
        grad: 'linear-gradient(135deg, #ff7b00, #ec4899)',
    },
];

export const projects = [
    {
        title: 'Seraph Zenith',
        subtitle: 'AI-Powered Drone Vision & Edge AI System',
        icon: 'zap',
        grad: 'linear-gradient(135deg, #2506ad, #00e5ff)',
        tags: ['React', 'Spring Boot', 'PyTorch', 'YOLOv8', 'ONNX', 'Hailo-8'],
        desc: 'Real-time computer vision system and monitoring dashboard for aerial object detection, environmental hazard recognition and stranded-victim detection. 86.2% mAP@50, 43.5 FPS on RTX 3050; exported to ONNX and deployed on Hailo-8 (Raspberry Pi 5 AI HAT+).',
        featured: true,
    },
    {
        title: 'ServeQR',
        subtitle: 'Multi-Restaurant QR-Based Food Ordering System',
        icon: 'qr',
        grad: 'linear-gradient(135deg, #f68c09, #ec4899)',
        tags: ['React', 'TypeScript', 'Next.js', 'PostgreSQL', 'Docker'],
        desc: 'Multi-restaurant ordering platform where customers browse digital menus and order via QR codes, with dedicated dashboards for restaurant admins, kitchen staff and customers.',
        live: 'https://qr-order-system-j7ln.vercel.app/',
        featured: true,
    },
    {
        title: 'MSME Hub',
        subtitle: 'FXEC–MSME Business Incubation Platform',
        icon: 'building',
        grad: 'linear-gradient(135deg, #0d9488, #2506ad)',
        tags: ['React', 'Vite', 'TypeScript', 'Tailwind', 'Spring Boot', 'FastAPI', 'AWS'],
        desc: 'Responsive public homepage and reusable UI components for an incubation platform connecting MSME problem statements with students, mentors and institutional resources.',
        live: 'https://fxec-msme-hub.vercel.app/',
        featured: true,
    },
    {
        title: 'Geospatial Boundary Surveillance',
        subtitle: 'For Coastal Fishermen',
        icon: 'ship',
        grad: 'linear-gradient(135deg, #0b3d91, #4a90e2)',
        tags: ['ESP32', 'Embedded C', 'Python', 'GPS', 'LoRa', 'Geofencing'],
        desc: 'Offline-capable real-time surveillance system using GPS (NEO-6M) and LoRa (SX1278) to track fishing vessels and compute proximity to maritime boundaries with the Haversine formula.',
        github: 'https://github.com/Nowfil5/Geospatial-Boundary-surviellance-System',
        featured: true,
    },
    {
        title: 'FileMind AI',
        subtitle: 'LLM-Powered File Retrieval',
        icon: 'brain',
        grad: 'linear-gradient(135deg, #7c3aed, #4a90e2)',
        tags: ['React.js', 'Python', 'LLM'],
        desc: 'An intelligent file search system leveraging Large Language Models to contextualize and retrieve data intuitively.',
        github: 'https://github.com/EsakkiAnand/Filemind-AI',
    },
    {
        title: 'LesionAware-XAI',
        subtitle: 'Explainable Plant Disease Classification',
        icon: 'leaf',
        grad: 'linear-gradient(135deg, #0f9b58, #a3e635)',
        tags: ['Deep Learning', 'CNN', 'Grad-CAM', 'XAI'],
        desc: 'Validating the explainability of a CNN for apple-leaf disease classification using Grad-CAM and Intersection over Union (IoU).',
        github: 'https://github.com/EsakkiAnand/LesionAware-XAI',
    },
    {
        title: 'EmpowerHer',
        subtitle: "Women's Safety Web App",
        icon: 'shield',
        grad: 'linear-gradient(135deg, #ec4899, #8a2be2)',
        tags: ['Machine Learning', 'OpenCV', 'Web App'],
        desc: "A women's safety web application with instant SOS alerts, live tracking and computer-vision techniques.",
    },
    {
        title: 'Seasonal Deceptive Website Detector',
        subtitle: 'Fraud Website Detection',
        icon: 'eye',
        grad: 'linear-gradient(135deg, #1e1329, #8a2be2)',
        tags: ['Machine Learning', 'Python', 'Streamlit'],
        desc: 'An ML-based detector that identifies fraudulent or deceptive websites exploiting seasonal trends.',
        github: 'https://github.com/mohamed-mydeen/seasonal-deceptive-website-detector',
    },
    {
        title: 'Smart Home Anomaly Detection',
        subtitle: 'ML Security for IoT Homes',
        icon: 'home',
        grad: 'linear-gradient(135deg, #0d9488, #4a90e2)',
        tags: ['Machine Learning', 'Anomaly Detection', 'IoT'],
        desc: 'Detects and flags unusual patterns or anomalous behaviour in smart-home environments using machine learning.',
    },
    {
        title: 'Smart Thermal Analysis',
        subtitle: 'Semiconductor Reliability',
        icon: 'thermo',
        grad: 'linear-gradient(135deg, #ff4d4d, #ff7b00)',
        tags: ['Deep Learning', 'CNN'],
        desc: 'Predictive models assessing thermal constraints and output variance in semiconductor chips for long-term hardware reliability.',
    },
    {
        title: 'Food Delivery Web App',
        subtitle: 'MERN Full-Stack',
        icon: 'food',
        grad: 'linear-gradient(135deg, #f68c09, #ffd900)',
        tags: ['MongoDB', 'Express', 'React', 'Node.js'],
        desc: 'Full-stack MERN application with authentication, dynamic menu management and a robust ordering system.',
    },
    {
        title: 'CRUD Game Dashboard',
        subtitle: 'Spring Boot + React',
        icon: 'game',
        grad: 'linear-gradient(135deg, #011aff, #ec4899)',
        tags: ['Spring Boot', 'React.js', 'MySQL'],
        desc: 'Full-stack game dashboard to manage game states and user interactions effectively.',
    },
];

export const experience = [
    {
        org: 'Profit.co, Madurai',
        role: 'Software Developer',
        date: 'July – September 2026',
        points: ['Developed new features and fixed production bugs in the Objectives & Key Results (OKR) module.'],
    },
    {
        org: 'IIT Ropar (Online)',
        role: 'Full Stack Intern',
        date: 'May – August 2026',
        points: ['Developed full-stack web application features using the MERN stack (MongoDB, Express.js, React.js, Node.js).'],
    },
    {
        org: 'Corizo Private Limited, Bangalore',
        role: 'Machine Learning Intern',
        date: 'June – August 2024',
        points: ['Worked on machine learning concepts using Python and model implementation.', 'Performed data preprocessing and basic predictive analysis tasks.'],
    },
    {
        org: 'Codebind Technologies, Coimbatore',
        role: 'AIML In-plant Training',
        date: 'May – June 2024',
        points: ['Gained exposure to artificial intelligence and machine learning workflows.'],
    },
];

export const achievements = [
    { rank: '1st', title: 'VISAI Hackathon 2026', kind: 'First Prize', tier: 'gold' },
    { rank: '1st', title: 'Aatral Project Expo', kind: 'First Prize', tier: 'gold' },
    { rank: '1st', title: 'Gracevity Project Expo', kind: 'First Prize', tier: 'gold' },
    { rank: '1st', title: 'NGC Tirunelveli Quiz', kind: 'First Prize', tier: 'gold' },
    { rank: '2nd', title: "PCI Coder's Battle", kind: 'Second Prize', tier: 'silver' },
    { rank: '3rd', title: 'QModelX Hackathon', kind: 'Third Prize', tier: 'bronze' },
    { rank: '★', title: 'Google Student Ambassador', kind: 'Active Member · 2025', tier: 'google' },
];

export const certifications = [
    { issuer: 'NPTEL', title: 'Introduction to Internet of Things', color: '#ff7b00' },
    { issuer: 'NPTEL', title: 'The Joy of Computing using Python', color: '#ff7b00' },
    { issuer: 'Cisco', title: 'Software Development Essentials', color: '#049fd9' },
    { issuer: 'DeepLearning.AI', title: 'Neural Networks and Deep Learning', color: '#e33d4b' },
    { issuer: 'IBM', title: 'Exploratory Data Analysis for Machine Learning', color: '#0f62fe' },
    { issuer: 'Google', title: 'Foundations of Project Management', color: '#34a853' },
];
