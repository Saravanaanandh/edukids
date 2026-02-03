"use client";

import { useState, useRef, useMemo } from "react";
import Link from "next/link";
import { CanvasWrapper } from "@/components/three/CanvasWrapper";
import { GameButton } from "@/components/ui/GameButton";
import { Float, Text } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { GuideCharacter } from "@/components/character/GuideCharacter";
import { TRANSLATIONS, getTrans } from "@/lib/translations";
import { useFrame } from "@react-three/fiber";
import { Group } from "three";
import { useLanguage } from "@/context/LanguageContext";
import { useVoice } from "@/lib/useVoice";
import { Star, Robot } from "@/components/three/Toys";
import { ConfettiExplosion } from "@/components/three/ConfettiExplosion";

function Apple({ targetPosition }: { targetPosition: [number, number, number] }) {
    const ref = useRef<Group>(null);
    const [started, setStarted] = useState(false);

    // Initial position (high up)
    const startY = 10;
    const [pos, setPos] = useState<[number, number, number]>([targetPosition[0], startY, targetPosition[2]]);
    const velocity = useRef(0);
    const bounce = useRef(0);

    useFrame((state, delta) => {
        if (!ref.current) return;

        // Simple gravity simulation
        const gravity = 15;
        const groundY = targetPosition[1];
        const bounceFactor = 0.5;

        // If we haven't reached the ground yet or are bouncing
        if (pos[1] > groundY || velocity.current !== 0) {
            velocity.current -= gravity * delta;
            let newY = pos[1] + velocity.current * delta;

            if (newY <= groundY) {
                newY = groundY;
                if (Math.abs(velocity.current) > 2) {
                    // Bounce
                    velocity.current = -velocity.current * bounceFactor;
                } else {
                    velocity.current = 0;
                }
            }

            setPos([pos[0], newY, pos[2]]);
        }
    });

    return (
        <group ref={ref} position={pos}>
            <mesh>
                <sphereGeometry args={[0.3, 32, 32]} />
                <meshStandardMaterial color="#FF6B6B" />
            </mesh>
            <mesh position={[0, 0.3, 0]}>
                <cylinderGeometry args={[0.02, 0.02, 0.2]} />
                <meshStandardMaterial color="#5D4037" />
            </mesh>
            <mesh position={[0.1, 0.3, 0]} rotation={[0, 0, -0.5]}>
                <sphereGeometry args={[0.1, 32, 16]} scale={[1, 0.3, 1]} />
                <meshStandardMaterial color="green" />
            </mesh>
        </group>
    );
}

export default function CountingPage() {
    const { language } = useLanguage();
    const { speak } = useVoice();
    const [count, setCount] = useState(0);
    const [items, setItems] = useState<{ id: number; pos: [number, number, number] }[]>([]);
    const [showConfetti, setShowConfetti] = useState(false);

    const handleAdd = () => {
        if (count >= 10) return; // Cap at 10 for simplicity

        const newCount = count + 1;
        setCount(newCount);

        // Speak Number
        // @ts-ignore
        const numWord = TRANSLATIONS.NUMBERS[newCount]?.[language] || newCount.toString();
        speak(numWord);

        // Random position on the "floor"
        const x = (Math.random() - 0.5) * 4;
        const y = (Math.random() - 0.5) * 2 - 1; // Lower it a bit
        const z = (Math.random() - 0.5) * 2;

        setItems([...items, { id: Date.now(), pos: [x, y, z] }]);

        if (newCount === 10) {
            setShowConfetti(true);
        }
    };

    const handleReset = () => {
        setCount(0);
        setItems([]);
        setShowConfetti(false);
    };

    // Voice Strategy
    const getGuideText = () => {
        if (count === 10) return { en: getTrans("COUNT_SUCCESS", "en"), ta: getTrans("COUNT_SUCCESS", "ta") };
        return { en: getTrans("COUNT_INSTRUCTION", "en"), ta: getTrans("COUNT_INSTRUCTION", "ta") };
    };

    const guideText = getGuideText();

    return (
        <motion.main
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="h-screen w-screen flex flex-col bg-sky-50 overflow-hidden relative"
        >
            {/* HUD */}
            <div className="absolute top-4 left-4 z-20">
                <Link href="/">
                    <GameButton color="blue" size="sm" className="text-sm px-4 py-2 md:text-lg md:px-6 md:py-2">
                        🏠 {getTrans("HOME", language)}
                    </GameButton>
                </Link>
            </div>

            <div className="absolute top-4 right-20 z-20 flex gap-4">
                <GameButton color="red" size="sm" onClick={handleReset} className="text-sm px-4 py-2 md:text-lg md:px-6 md:py-2">
                    🔄 {getTrans("RESET", language)}
                </GameButton>
            </div>

            {/* Big Counter Display */}
            <div className="absolute top-[15%] w-full text-center z-10 pointer-events-none">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={count}
                        initial={{ scale: 0, rotate: -10 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 10 }}
                        className="text-6xl md:text-9xl font-black text-candy-red drop-shadow-xl"
                    >
                        {count}
                    </motion.div>
                </AnimatePresence>
                <div className="text-xl md:text-2xl text-gray-500 mt-2 font-bold">
                    {getTrans("APPLES", language)}
                </div>
            </div>

            {/* 3D Scene */}
            <div className="flex-1 cursor-pointer h-full w-full" onClick={handleAdd}>
                <CanvasWrapper>
                    <group position={[0, 0, -5]}>
                        <Star position={[-3, 4, 0]} scale={0.5} />
                        <Star position={[3, 2, -2]} scale={0.4} />
                        <Robot position={[3.5, -2, 1]} scale={0.6} />
                    </group>

                    {items.map((item) => (
                        <Apple key={item.id} targetPosition={item.pos} />
                    ))}
                    {items.length === 0 && (
                        <Text position={[0, -1, 0]} fontSize={0.5} color="#555">
                            {getTrans("COUNT_INSTRUCTION", language)}
                        </Text>
                    )}
                    {showConfetti && <ConfettiExplosion position={[0, 0, 0]} color="#FFD700" />}
                </CanvasWrapper>
            </div>

            {/* Bottom Controls (for guidance) */}
            <div className="absolute bottom-8 w-full flex justify-center z-20 pointer-events-none px-4">
                {count < 10 ? (
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="bg-white/80 p-3 md:p-4 rounded-xl shadow-lg backdrop-blur-sm"
                    >
                        <p className="text-lg md:text-xl font-bold text-bubble-blue text-center">
                            👆 {getTrans("COUNT_INSTRUCTION", language)}
                        </p>
                    </motion.div>
                ) : (
                    <div className="bg-yellow-100 p-4 md:p-6 rounded-2xl shadow-xl border-4 border-yellow-400 animate-bounce">
                        <p className="text-xl md:text-3xl font-bold text-orange-600 text-center">
                            🎉 {getTrans("COUNT_SUCCESS", language)} 🎉
                        </p>
                    </div>
                )}
            </div>

            {/* Voice Assistant */}
            <GuideCharacter
                text={guideText.en}
                textTa={guideText.ta}
                emotion={count === 10 ? "celebrate" : "happy"}
                autoSpeak={true}
            />
        </motion.main>
    );
}
