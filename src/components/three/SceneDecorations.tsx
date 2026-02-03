"use client";

import { Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Robot({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <group position={position} scale={scale}>
                {/* Head */}
                <mesh position={[0, 1, 0]}>
                    <boxGeometry args={[0.5, 0.5, 0.5]} />
                    <meshStandardMaterial color="#A0A0A0" />
                </mesh>
                {/* Eyes */}
                <mesh position={[-0.1, 1, 0.26]}>
                    <sphereGeometry args={[0.05]} />
                    <meshStandardMaterial color="#00FF00" emissive="#00FF00" emissiveIntensity={2} />
                </mesh>
                <mesh position={[0.1, 1, 0.26]}>
                    <sphereGeometry args={[0.05]} />
                    <meshStandardMaterial color="#00FF00" emissive="#00FF00" emissiveIntensity={2} />
                </mesh>
                {/* Body */}
                <mesh position={[0, 0.3, 0]}>
                    <boxGeometry args={[0.6, 0.7, 0.4]} />
                    <meshStandardMaterial color="#4A90E2" />
                </mesh>
                {/* Arms */}
                <mesh position={[-0.4, 0.5, 0]} rotation={[0, 0, 0.5]}>
                    <boxGeometry args={[0.15, 0.5, 0.15]} />
                    <meshStandardMaterial color="#A0A0A0" />
                </mesh>
                <mesh position={[0.4, 0.5, 0]} rotation={[0, 0, -0.5]}>
                    <boxGeometry args={[0.15, 0.5, 0.15]} />
                    <meshStandardMaterial color="#A0A0A0" />
                </mesh>
            </group>
        </Float>
    );
}

function Rocket({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
    return (
        <Float speed={3} rotationIntensity={0.2} floatIntensity={1}>
            <group position={position} scale={scale} rotation={[0, 0, -Math.PI / 4]}>
                {/* Body */}
                <mesh>
                    <cylinderGeometry args={[0.2, 0.2, 0.8, 16]} />
                    <meshStandardMaterial color="white" />
                </mesh>
                {/* Nose */}
                <mesh position={[0, 0.55, 0]}>
                    <coneGeometry args={[0.2, 0.3, 16]} />
                    <meshStandardMaterial color="red" />
                </mesh>
                {/* Fins */}
                <mesh position={[0, -0.3, 0]}>
                    <cylinderGeometry args={[0.25, 0.3, 0.1, 16]} />
                    <meshStandardMaterial color="red" />
                </mesh>
                {/* Window */}
                <mesh position={[0, 0.1, 0.15]}>
                    <sphereGeometry args={[0.1]} />
                    <meshStandardMaterial color="#00CCFF" />
                </mesh>
            </group>
        </Float>
    );
}

function Star({ position, scale = 1, color = "gold" }: { position: [number, number, number], scale?: number, color?: string }) {
    return (
        <Float speed={1} rotationIntensity={2} floatIntensity={0.5}>
            <mesh position={position} scale={scale}>
                <dodecahedronGeometry args={[0.3, 0]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
            </mesh>
        </Float>
    );
}

export function SceneDecorations() {
    return (
        <group>
            {/* Background Toys - Far away to not obstruct play */}
            <Robot position={[-5, 2, -5]} scale={1.5} />
            <Robot position={[5, -1, -8]} scale={1.2} />

            <Rocket position={[4, 3, -6]} scale={1.5} />
            <Rocket position={[-4, -2, -6]} scale={1.0} />

            <Star position={[0, 3, -5]} color="#FFD700" />
            <Star position={[-2, -3, -4]} color="#FF6B6B" />
            <Star position={[2, 2, -9]} color="#4ECDC4" />

            {/* Some floating particles maybe? */}
            {/* Using scattered small stars */}
            {Array.from({ length: 10 }).map((_, i) => (
                <Star
                    key={i}
                    position={[
                        (Math.random() - 0.5) * 15, // Spread wide
                        (Math.random() - 0.5) * 10,
                        -5 - Math.random() * 5 // Behind
                    ]}
                    scale={0.3 + Math.random() * 0.3}
                    color={i % 2 === 0 ? "#FFD700" : "#FFF"}
                />
            ))}
        </group>
    );
}
