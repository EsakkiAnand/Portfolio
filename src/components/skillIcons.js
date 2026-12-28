import {
    siPython, siC, siJavascript, siTypescript, siMongodb, siExpress, siReact, siNodedotjs, siAngular,
    siNextdotjs, siSpringboot, siFastapi, siPostgresql, siSocketdotio, siPandas, siNumpy, siScikitlearn,
    siPytorch, siOpencv, siOnnx, siGit, siDocker, siVercel, siRender, siRaspberrypi, siTailwindcss,
    siVite, siYolo, siClaude, siPicsart, siDavinciresolve,
} from 'simple-icons';
import {
    Coffee, Cloud, Webhook, Database, Funnel, Gauge, Network, ScanEye, Microchip, Crown, Shuffle,
    Puzzle, Mountain, Sparkles, BrainCircuit, Code, Scissors, ImageUp, Clapperboard,
} from 'lucide-react';

// Brand logos (simple-icons) and fallbacks (lucide) for every skill name used in data.js.
// `color` overrides a brand colour that is too dark/neutral to read as an accent.
const brand = (icon, color) => ({ path: icon.path, color: color || `#${icon.hex}` });
const glyph = (Icon, color) => ({ Icon, color });

export const ICONS = {
    Python: brand(siPython),
    Java: glyph(Coffee, '#f89820'),
    C: brand(siC, '#5c6bc0'),
    JavaScript: brand(siJavascript, '#e8c400'),
    TypeScript: brand(siTypescript),
    'MERN Stack': brand(siMongodb),
    MongoDB: brand(siMongodb),
    Express: brand(siExpress, '#444'),
    React: brand(siReact, '#149eca'),
    'Node.js': brand(siNodedotjs),
    Angular: brand(siAngular, '#dd0031'),
    'Next.js': brand(siNextdotjs),
    'Spring Boot': brand(siSpringboot),
    FastAPI: brand(siFastapi),
    'REST API': glyph(Webhook, '#ff6c37'),
    WebSockets: brand(siSocketdotio),
    SQL: glyph(Database, '#00758f'),
    PostgreSQL: brand(siPostgresql),
    Tailwind: brand(siTailwindcss),
    Vite: brand(siVite),
    Pandas: brand(siPandas),
    NumPy: brand(siNumpy, '#4dabcf'),
    'Scikit-Learn': brand(siScikitlearn),
    Preprocessing: glyph(Funnel, '#8a2be2'),
    'Model Evaluation': glyph(Gauge, '#16a34a'),
    PyTorch: brand(siPytorch),
    YOLOv8: brand(siYolo, '#0b23a9'),
    OpenCV: brand(siOpencv),
    ONNX: brand(siOnnx),
    CNN: glyph(Network, '#2563eb'),
    'Grad-CAM': glyph(ScanEye, '#e11d48'),
    Git: brand(siGit),
    Docker: brand(siDocker),
    AWS: glyph(Cloud, '#ff9900'),
    Vercel: brand(siVercel),
    Render: brand(siRender),
    'Hailo-8': glyph(Microchip, '#00a3e0'),
    'Raspberry Pi': brand(siRaspberrypi),
    'Raspberry Pi 5 AI HAT+': brand(siRaspberrypi),
    LLMs: glyph(Sparkles, '#d97757'),
    'Computer Vision': glyph(ScanEye, '#5c3ee8'),
    'Edge AI': glyph(BrainCircuit, '#0ea5e9'),
    Claude: brand(siClaude),
    PicsArt: brand(siPicsart),
    CapCut: glyph(Scissors, '#111111'),
    'DaVinci Resolve': brand(siDavinciresolve, '#3a6ea5'),
    'Adobe Photoshop': glyph(ImageUp, '#31a8ff'),
    Photoshop: glyph(ImageUp, '#31a8ff'),
    'After Effects': glyph(Clapperboard, '#7b61ff'),
    Leadership: glyph(Crown, '#f59e0b'),
    Adaptability: glyph(Shuffle, '#10b981'),
    'Problem Solving': glyph(Puzzle, '#8b5cf6'),
    Resilience: glyph(Mountain, '#ef4444'),
};

export const skillColor = name => (ICONS[name] || {}).color || '#8a2be2';

export const fallbackIcon = glyph(Code, '#8a2be2');
