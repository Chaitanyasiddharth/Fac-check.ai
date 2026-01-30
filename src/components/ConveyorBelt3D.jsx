import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Html } from '@react-three/drei';
import { AlertCircle, Activity } from 'lucide-react';

function Roller({ position, speed }) {
    const meshRef = useRef();

    useFrame((state, delta) => {
        meshRef.current.rotation.z -= delta * speed * 2; // Spin rollers
    });

    return (
        <mesh ref={meshRef} position={position} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 2.2, 32]} />
            <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.2} />
        </mesh>
    );
}

function Belt({ speed }) {
    return (
        <mesh position={[0, 0.21, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[6, 2]} />
            <meshStandardMaterial color="#334155" roughness={0.6} />
        </mesh>
    );
}

function Motor({ position, isOverheating, onClick }) {
    const ref = useRef();

    useFrame((state) => {
        if (isOverheating) {
            ref.current.color.setHSL(0, 1, 0.5 + Math.sin(state.clock.elapsedTime * 10) * 0.2);
        } else {
            ref.current.color.set('#0ea5e9'); // Cyan normally
        }
    });

    return (
        <group position={position} onClick={onClick}>
            <mesh>
                <boxGeometry args={[0.8, 0.8, 0.8]} />
                <meshStandardMaterial ref={ref} color="#0ea5e9" metalness={0.6} />
            </mesh>
            <mesh position={[0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.2, 0.2, 0.4, 32]} />
                <meshStandardMaterial color="#64748b" />
            </mesh>
            {isOverheating && (
                <Html position={[0, 1, 0]} center>
                    <div className="bg-red-500/90 text-white px-2 py-1 rounded text-xs font-bold whitespace-nowrap animate-pulse flex items-center gap-1 border border-red-400">
                        <AlertCircle size={12} /> OVERHEATING
                    </div>
                </Html>
            )}
        </group>
    )
}

function SensorBar({ position, isTriggered }) {
    return (
        <group position={position}>
            <mesh position={[0, 0.5, 1.2]} rotation={[0, 0, 0]}>
                <boxGeometry args={[0.2, 1.5, 0.2]} />
                <meshStandardMaterial color="#94a3b8" />
            </mesh>
            <mesh position={[0, 0.5, -1.2]} rotation={[0, 0, 0]}>
                <boxGeometry args={[0.2, 1.5, 0.2]} />
                <meshStandardMaterial color="#94a3b8" />
            </mesh>
            <mesh position={[0, 1.2, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.05, 0.05, 2.4, 16]} />
                <meshStandardMaterial color={isTriggered ? "#ef4444" : "#10b981"} emissive={isTriggered ? "#ef4444" : "#10b981"} emissiveIntensity={0.5} />
            </mesh>
            {isTriggered && (
                <Html position={[0, 1.5, 0]} center>
                    <div className="bg-amber-500/90 text-white px-2 py-1 rounded text-xs font-bold whitespace-nowrap flex items-center gap-1">
                        <Activity size={12} /> SCANNING
                    </div>
                </Html>
            )}
        </group>
    )
}

function Frame() {
    return (
        <group>
            {/* Side rails */}
            <mesh position={[0, 0, 1.1]}>
                <boxGeometry args={[6.2, 0.5, 0.1]} />
                <meshStandardMaterial color="#0f172a" metalness={0.5} />
            </mesh>
            <mesh position={[0, 0, -1.1]}>
                <boxGeometry args={[6.2, 0.5, 0.1]} />
                <meshStandardMaterial color="#0f172a" metalness={0.5} />
            </mesh>

            {/* Legs */}
            {[[-2.5, 1], [2.5, 1], [-2.5, -1], [2.5, -1]].map((coord, i) => (
                <mesh key={i} position={[coord[0], -1.5, coord[1]]}>
                    <boxGeometry args={[0.2, 3, 0.2]} />
                    <meshStandardMaterial color="#334155" />
                </mesh>
            ))}
        </group>
    )
}

function BoxProduct({ isMoving, speed }) {
    const boxRef = useRef();

    useFrame((state, delta) => {
        if (isMoving) {
            boxRef.current.position.x += delta * speed * 1.5;
            if (boxRef.current.position.x > 3.5) {
                boxRef.current.position.x = -3.5;
            }
        }
    });

    return (
        <mesh ref={boxRef} position={[-3, 0.6, 0]}>
            <boxGeometry args={[0.6, 0.6, 0.6]} />
            <meshStandardMaterial color="#f59e0b" />
        </mesh>
    )
}

export default function ConveyorBelt3D() {
    const [isOverheating, setIsOverheating] = useState(false);
    const [isRunning, setIsRunning] = useState(true);
    const [speed, setSpeed] = useState(1);

    const toggleMotor = () => {
        setIsOverheating(!isOverheating);
        if (!isOverheating) {
            // Simulate failure
            setSpeed(0.2);
        } else {
            // Fix
            setSpeed(1);
        }
    };

    return (
        <div className="w-full h-full min-h-[300px] bg-slate-900/50 rounded-xl overflow-hidden relative group">
            <div className="absolute top-4 left-4 z-10 flex gap-2">
                <div className="bg-slate-800/80 backdrop-blur px-3 py-1 rounded text-xs text-cyan-400 border border-cyan-500/30">
                    Digital Twin v2.0
                </div>
                <div className={`px-3 py-1 rounded text-xs border ${isOverheating ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'}`}>
                    {isOverheating ? 'CRITICAL FAILURE' : 'SYSTEM OPTIMAL'}
                </div>
            </div>

            <div className='absolute bottom-4 left-4 z-10 text-xs text-slate-400 bg-slate-900/80 px-2 py-1 rounded pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity'>
                Try clicking the motor block!
            </div>

            <Canvas shadows>
                <PerspectiveCamera makeDefault position={[5, 4, 6]} fov={45} />
                <OrbitControls enableZoom={true} minDistance={5} maxDistance={20} autoRotate={!isOverheating} autoRotateSpeed={2} />

                <Environment preset="city" />
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 10, 5]} intensity={1} castShadow />

                <group>
                    <Frame />
                    {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((x, i) => (
                        <Roller key={i} position={[x, 0, 0]} speed={speed} />
                    ))}
                    <Belt speed={speed} />

                    <Motor position={[-3.2, 0, 1.5]} isOverheating={isOverheating} onClick={toggleMotor} />
                    <SensorBar position={[2, 0, 0]} isTriggered={!isOverheating} />

                    <BoxProduct isMoving={isRunning} speed={speed} />
                </group>

                <ContactShadows position={[0, -3, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
            </Canvas>
        </div>
    );
}
