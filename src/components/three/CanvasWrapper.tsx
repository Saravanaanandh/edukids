"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { ReactNode, Suspense } from "react";
import { SceneDecorations } from "./SceneDecorations";

interface CanvasWrapperProps {
    children: ReactNode;
    className?: string;
    cameraPosition?: [number, number, number];
}

export const CanvasWrapper = ({
    children,
    className = "h-full w-full",
    cameraPosition = [0, 0, 5],
}: CanvasWrapperProps) => {
    return (
        <div className={className}>
            <Canvas
                camera={{ position: cameraPosition, fov: 50 }}
                shadows
                dpr={[1, 2]} // Quality scaling
            >
                <Suspense fallback={null}>
                    <ambientLight intensity={0.7} />
                    <spotLight
                        position={[10, 10, 10]}
                        angle={0.15}
                        penumbra={1}
                        shadow-mapSize={2048}
                        castShadow
                    />

                    {/* ... */}

                    <Environment preset="city" />

                    <SceneDecorations />
                    {children}

                    <OrbitControls makeDefault enableZoom={false} enablePan={false} />
                </Suspense>
            </Canvas>
        </div>
    );
};
