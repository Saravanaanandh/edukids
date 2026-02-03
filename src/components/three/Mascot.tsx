"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Float } from "@react-three/drei";

export const Mascot = () => {
    const meshRef = useRef<THREE.Group>(null);
    const [active, setActive] = useState(false);

    useFrame((state) => {
        if (!meshRef.current) return;

        // Gentle floating is handled by <Float>, but we can add rotation
        // meshRef.current.rotation.y = Math.sin(state.clock.getElapsedTime()) * 0.2;

        if (active) {
            meshRef.current.rotation.y += 0.1;
            meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 10) * 0.5;
        }
    });

    const handleClick = () => {
        setActive(true);
        // Reset after animation
        setTimeout(() => setActive(false), 1000);
    };

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <group ref={meshRef} onClick={handleClick} position={[0, -0.5, 0]}>
                {/* Body */}
                <mesh position={[0, 0, 0]}>
                    <sphereGeometry args={[1, 32, 32]} />
                    <meshStandardMaterial color="#FFE66D" roughness={0.3} />
                </mesh>

                {/* Eyes */}
                <group position={[0, 0.3, 0.8]}>
                    {/* Left Eye */}
                    <mesh position={[-0.3, 0, 0]}>
                        <sphereGeometry args={[0.25, 32, 32]} />
                        <meshStandardMaterial color="white" />
                    </mesh>
                    <mesh position={[-0.3, 0, 0.2]}>
                        <sphereGeometry args={[0.1, 32, 32]} />
                        <meshStandardMaterial color="black" />
                    </mesh>

                    {/* Right Eye */}
                    <mesh position={[0.3, 0, 0]}>
                        <sphereGeometry args={[0.25, 32, 32]} />
                        <meshStandardMaterial color="white" />
                    </mesh>
                    <mesh position={[0.3, 0, 0.2]}>
                        <sphereGeometry args={[0.1, 32, 32]} />
                        <meshStandardMaterial color="black" />
                    </mesh>
                </group>

                {/* Smile (Torus section) */}
                <mesh position={[0, -0.2, 0.8]} rotation={[0.2, 0, 0]}>
                    <torusGeometry args={[0.3, 0.05, 16, 32, Math.PI]} />
                    <meshStandardMaterial color="#2D3436" />
                </mesh>

                {/* Hat (Cone) */}
                <mesh position={[0, 1, 0]} rotation={[0, 0, -0.2]}>
                    <coneGeometry args={[0.5, 1, 32]} />
                    <meshStandardMaterial color="#FF6B6B" />
                </mesh>
            </group>
        </Float>
    );
};
