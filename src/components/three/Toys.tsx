"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { Group } from "three";

export function Robot({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
    const ref = useRef<Group>(null);

    useFrame((state) => {
        if (ref.current) {
            ref.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.2;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <group ref={ref} position={position} scale={scale}>
                {/* Head */}
                <mesh position={[0, 0.8, 0]}>
                    <boxGeometry args={[0.6, 0.5, 0.5]} />
                    <meshStandardMaterial color="#A0AEC0" />
                </mesh>
                {/* Eyes */}
                <mesh position={[0.15, 0.85, 0.26]}>
                    <sphereGeometry args={[0.05, 16, 16]} />
                    <meshStandardMaterial color="#4FD1C5" emissive="#4FD1C5" emissiveIntensity={0.5} />
                </mesh>
                <mesh position={[-0.15, 0.85, 0.26]}>
                    <sphereGeometry args={[0.05, 16, 16]} />
                    <meshStandardMaterial color="#4FD1C5" emissive="#4FD1C5" emissiveIntensity={0.5} />
                </mesh>
                {/* Antenna */}
                <mesh position={[0, 1.1, 0]}>
                    <cylinderGeometry args={[0.02, 0.02, 0.3]} />
                    <meshStandardMaterial color="#718096" />
                </mesh>
                <mesh position={[0, 1.25, 0]}>
                    <sphereGeometry args={[0.08]} />
                    <meshStandardMaterial color="#F56565" />
                </mesh>

                {/* Body */}
                <mesh position={[0, 0.1, 0]}>
                    <boxGeometry args={[0.5, 0.8, 0.4]} />
                    <meshStandardMaterial color="#4299E1" />
                </mesh>

                {/* Arms */}
                <mesh position={[0.35, 0.3, 0]} rotation={[0, 0, -0.2]}>
                    <capsuleGeometry args={[0.08, 0.4]} />
                    <meshStandardMaterial color="#A0AEC0" />
                </mesh>
                <mesh position={[-0.35, 0.3, 0]} rotation={[0, 0, 0.2]}>
                    <capsuleGeometry args={[0.08, 0.4]} />
                    <meshStandardMaterial color="#A0AEC0" />
                </mesh>
            </group>
        </Float>
    );
}

export function Car({ position, scale = 1, color = "#F56565" }: { position: [number, number, number], scale?: number, color?: string }) {
    const ref = useRef<Group>(null);

    return (
        <group ref={ref} position={position} scale={scale}>
            {/* Body */}
            <mesh position={[0, 0.3, 0]}>
                <boxGeometry args={[1, 0.4, 0.5]} />
                <meshStandardMaterial color={color} />
            </mesh>
            {/* Cabin */}
            <mesh position={[0, 0.6, 0]}>
                <boxGeometry args={[0.6, 0.3, 0.4]} />
                <meshStandardMaterial color="#E2E8F0" />
            </mesh>

            {/* Wheels */}
            <mesh position={[-0.35, 0.15, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.15, 0.15, 0.1]} />
                <meshStandardMaterial color="#2D3748" />
            </mesh>
            <mesh position={[0.35, 0.15, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.15, 0.15, 0.1]} />
                <meshStandardMaterial color="#2D3748" />
            </mesh>
            <mesh position={[-0.35, 0.15, -0.25]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.15, 0.15, 0.1]} />
                <meshStandardMaterial color="#2D3748" />
            </mesh>
            <mesh position={[0.35, 0.15, -0.25]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.15, 0.15, 0.1]} />
                <meshStandardMaterial color="#2D3748" />
            </mesh>
        </group>
    );
}

export function Star({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
    const ref = useRef<Group>(null);

    useFrame((state) => {
        if (ref.current) {
            ref.current.rotation.y += 0.01;
            ref.current.rotation.z += 0.005;
        }
    });

    return (
        <Float speed={3} rotationIntensity={1} floatIntensity={1}>
            <group ref={ref} position={position} scale={scale}>
                <mesh>
                    <dodecahedronGeometry args={[0.5, 0]} /> {/* Simplified star/sparkle shape */}
                    <meshStandardMaterial color="#F6E05E" emissive="#F6E05E" emissiveIntensity={0.4} />
                </mesh>
                <mesh scale={1.5}>
                    <dodecahedronGeometry args={[0.3, 0]} />
                    <meshStandardMaterial color="#FAF089" wireframe />
                </mesh>
            </group>
        </Float>
    );
}
