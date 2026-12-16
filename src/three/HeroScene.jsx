import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';

// Orbiting ring with a small satellite
function Ring({ radius, tilt, color, speed, satColor }) {
    const group = useRef();
    useFrame((_, dt) => { group.current.rotation.z += dt * speed; });
    return (
        <group rotation={tilt}>
            <group ref={group}>
                <mesh>
                    <torusGeometry args={[radius, 0.018, 16, 160]} />
                    <meshBasicMaterial color={color} transparent opacity={0.85} />
                </mesh>
                <mesh position={[radius, 0, 0]}>
                    <sphereGeometry args={[0.09, 24, 24]} />
                    <meshStandardMaterial color={satColor} emissive={satColor} emissiveIntensity={1.4} />
                </mesh>
            </group>
        </group>
    );
}

function FloatingShape({ position, geometry, color, speed = 1 }) {
    const ref = useRef();
    useFrame((_, dt) => {
        ref.current.rotation.x += dt * 0.4 * speed;
        ref.current.rotation.y += dt * 0.6 * speed;
    });
    return (
        <Float speed={2 * speed} floatIntensity={1.4} rotationIntensity={0.6}>
            <mesh ref={ref} position={position}>
                {geometry}
                <meshStandardMaterial color={color} metalness={0.5} roughness={0.25} wireframe={false} />
            </mesh>
        </Float>
    );
}

// Whole scene gently follows the pointer
function Rig({ children }) {
    const ref = useRef();
    useFrame(({ pointer }) => {
        ref.current.rotation.y += (pointer.x * 0.35 - ref.current.rotation.y) * 0.05;
        ref.current.rotation.x += (-pointer.y * 0.25 - ref.current.rotation.x) * 0.05;
    });
    return <group ref={ref}>{children}</group>;
}

export default function HeroScene({ active = true }) {
    return (
        <Canvas
            className="hero-canvas"
            camera={{ position: [0, 0, 6.2], fov: 45 }}
            dpr={[1, 1.75]}
            frameloop={active ? 'always' : 'never'}
            gl={{ antialias: true, alpha: true }}
        >
            <ambientLight intensity={0.7} />
            <directionalLight position={[4, 4, 5]} intensity={1.6} />
            <pointLight position={[-4, -2, 3]} intensity={30} color="#ff7b00" />

            <Rig>
                {/* Liquid core behind the portrait */}
                <Float speed={1.5} floatIntensity={0.6}>
                    <mesh scale={1.75}>
                        <icosahedronGeometry args={[1, 24]} />
                        <MeshDistortMaterial color="#2506ad" distort={0.38} speed={1.8} roughness={0.15} metalness={0.55} />
                    </mesh>
                </Float>

                <Ring radius={2.35} tilt={[1.2, 0.2, 0]} color="#ff7b00" satColor="#ffae00" speed={0.6} />
                <Ring radius={2.6} tilt={[1.9, -0.5, 0.3]} color="#8a2be2" satColor="#00e5ff" speed={-0.45} />
                <Ring radius={2.85} tilt={[0.6, 0.9, 0]} color="#4a90e2" satColor="#ec4899" speed={0.3} />

                <FloatingShape position={[-2.6, 1.6, -0.5]} color="#ff7b00" geometry={<octahedronGeometry args={[0.28]} />} />
                <FloatingShape position={[2.7, -1.5, -0.3]} color="#00e5ff" geometry={<torusKnotGeometry args={[0.18, 0.06, 80, 12]} />} speed={1.3} />
                <FloatingShape position={[2.4, 1.9, -1]} color="#ec4899" geometry={<boxGeometry args={[0.32, 0.32, 0.32]} />} speed={0.8} />
                <FloatingShape position={[-2.3, -1.9, -0.8]} color="#ffd900" geometry={<dodecahedronGeometry args={[0.25]} />} />

                <Sparkles count={60} scale={7} size={2.2} speed={0.4} color="#8a2be2" />
            </Rig>
        </Canvas>
    );
}
