import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, QuadraticBezierLine } from '@react-three/drei';

const R = 2;
const HOME = { lat: 8.7139, lon: 77.7567 }; // Tirunelveli
const CITIES = [
    { lat: 12.97, lon: 77.59 },   // Bengaluru
    { lat: 1.35, lon: 103.82 },   // Singapore
    { lat: 25.2, lon: 55.27 },    // Dubai
    { lat: 51.5, lon: -0.12 },    // London
    { lat: 40.71, lon: -74.0 },   // New York
    { lat: 37.77, lon: -122.42 }, // San Francisco
    { lat: -33.87, lon: 151.21 }, // Sydney
    { lat: 35.68, lon: 139.69 },  // Tokyo
];

function toVec3(lat, lon, r = R) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

// Evenly distributed dots on a sphere (Fibonacci lattice)
function DotSphere() {
    const geometry = useMemo(() => {
        const n = 3200;
        const pos = new Float32Array(n * 3);
        const golden = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < n; i++) {
            const y = 1 - (i / (n - 1)) * 2;
            const rad = Math.sqrt(1 - y * y);
            const t = golden * i;
            pos.set([Math.cos(t) * rad * R, y * R, Math.sin(t) * rad * R], i * 3);
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        return g;
    }, []);
    return (
        <points geometry={geometry}>
            <pointsMaterial color="#64a3f5" size={0.028} sizeAttenuation transparent opacity={0.85} />
        </points>
    );
}

// Soft rim glow
function Atmosphere() {
    const material = useMemo(() => new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `varying vec3 vN; void main(){ float i = pow(0.72 - dot(vN, vec3(0.0,0.0,1.0)), 2.2); gl_FragColor = vec4(0.45,0.35,1.0,1.0) * i; }`,
    }), []);
    return (
        <mesh scale={1.18} material={material}>
            <sphereGeometry args={[R, 64, 64]} />
        </mesh>
    );
}

function HomeMarker() {
    const pos = useMemo(() => toVec3(HOME.lat, HOME.lon, R * 1.005), []);
    const pulse = useRef();
    const quat = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize()), [pos]);
    useFrame(({ clock }) => {
        const t = (clock.elapsedTime % 1.8) / 1.8;
        pulse.current.scale.setScalar(1 + t * 3);
        pulse.current.material.opacity = 1 - t;
    });
    return (
        <group position={pos} quaternion={quat}>
            <mesh>
                <circleGeometry args={[0.05, 32]} />
                <meshBasicMaterial color="#ff7b00" side={THREE.DoubleSide} />
            </mesh>
            <mesh ref={pulse}>
                <ringGeometry args={[0.05, 0.075, 40]} />
                <meshBasicMaterial color="#ff7b00" transparent side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 0, 0.18]}>
                <cylinderGeometry args={[0.008, 0.008, 0.36, 8]} />
                <meshBasicMaterial color="#ffae00" />
            </mesh>
        </group>
    );
}

function Arcs() {
    const start = useMemo(() => toVec3(HOME.lat, HOME.lon), []);
    return CITIES.map((c, i) => {
        const end = toVec3(c.lat, c.lon);
        const mid = start.clone().add(end).multiplyScalar(0.5);
        mid.setLength(R + start.distanceTo(end) * 0.45);
        return (
            <group key={i}>
                <QuadraticBezierLine start={start} end={end} mid={mid} color={i % 2 ? '#ec4899' : '#00e5ff'} lineWidth={1.4} transparent opacity={0.8} />
                <mesh position={end}>
                    <sphereGeometry args={[0.03, 12, 12]} />
                    <meshBasicMaterial color="#ffffff" />
                </mesh>
            </group>
        );
    });
}

export default function GlobeScene({ active = true }) {
    // Rotate so India initially faces the camera
    const initialY = useMemo(() => {
        const v = toVec3(HOME.lat, HOME.lon);
        return -Math.atan2(v.x, v.z);
    }, []);

    return (
        <Canvas camera={{ position: [0, 0.9, 5.6], fov: 45 }} dpr={[1, 1.75]} frameloop={active ? 'always' : 'never'} gl={{ alpha: true, antialias: true }}>
            <group rotation={[0.15, initialY, 0]}>
                <mesh>
                    <sphereGeometry args={[R * 0.985, 64, 64]} />
                    <meshBasicMaterial color="#0b0820" />
                </mesh>
                <DotSphere />
                <HomeMarker />
                <Arcs />
            </group>
            <Atmosphere />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} rotateSpeed={0.5} minPolarAngle={Math.PI * 0.25} maxPolarAngle={Math.PI * 0.75} />
        </Canvas>
    );
}
