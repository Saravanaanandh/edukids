"use client";

import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function ConfettiExplosion({ position, color }: { position: [number, number, number], color: string }) {
    const count = 20;
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const [dummy] = useState(() => new THREE.Object3D());

    // Store velocity for each particle
    const particles = useRef<{ velocity: THREE.Vector3, position: THREE.Vector3, scale: number }[]>([]);

    useEffect(() => {
        particles.current = new Array(count).fill(0).map(() => ({
            velocity: new THREE.Vector3(
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 10
            ),
            position: new THREE.Vector3(0, 0, 0),
            scale: 1
        }));
    }, []);

    useFrame((state, delta) => {
        if (!meshRef.current) return;

        particles.current.forEach((particle, i) => {
            particle.position.addScaledVector(particle.velocity, delta);
            particle.scale = Math.max(0, particle.scale - delta * 2); // Fade out size

            dummy.position.copy(particle.position);
            dummy.scale.setScalar(particle.scale);
            dummy.updateMatrix();
            meshRef.current!.setMatrixAt(i, dummy.matrix);
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <group position={position}>
            <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
                <boxGeometry args={[0.1, 0.1, 0.1]} />
                <meshBasicMaterial color={color} />
            </instancedMesh>
        </group>
    );
}
