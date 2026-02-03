"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CanvasWrapper } from "@/components/three/CanvasWrapper";
import { GameButton } from "@/components/ui/GameButton";
import { Float } from "@react-three/drei";
import { motion } from "framer-motion";
import { GuideCharacter } from "@/components/character/GuideCharacter";
import { TRANSLATIONS, getTrans } from "@/lib/translations";
import { useSpring, animated, config } from "@react-spring/three";
import { useGameSounds } from "@/lib/useGameSounds";
import { useLanguage } from "@/context/LanguageContext";
import { ConfettiExplosion } from "@/components/three/ConfettiExplosion";

function AnimatedMesh({ scale, position, color, geometry }: { scale: number, position: [number, number, number], color: string, geometry: "dodecahedron" | "icosahedron" }) {
    const { scaleSpring } = useSpring({
        scaleSpring: scale,
        config: config.wobbly
    });

    return (
        <animated.mesh position={position} scale={scaleSpring}>
            {geometry === "dodecahedron" ? <dodecahedronGeometry /> : <icosahedronGeometry />}
            <meshStandardMaterial color={color} />
        </animated.mesh>
    );
}

export default function ComparePage() {
    const { language } = useLanguage();
    const [question, setQuestion] = useState<"Bigger" | "Smaller">("Bigger");
    const [bigSide, setBigSide] = useState<"left" | "right">("left"); // Randomize which side is big
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState<string | null>(null);
    const { playCorrect, playWrong } = useGameSounds();

    const generateRound = () => {
        setQuestion(Math.random() > 0.5 ? "Bigger" : "Smaller");
        setBigSide(Math.random() > 0.5 ? "left" : "right");
        setFeedback(null);
    };

    useEffect(() => {
        generateRound();
    }, []);

    const handleChoice = (side: "left" | "right") => {
        const isCorrect =
            (question === "Bigger" && side === bigSide) ||
            (question === "Smaller" && side !== bigSide);

        if (isCorrect) {
            setFeedback("Yay! 🎉");
            setScore(s => s + 1);
            playCorrect();
            setTimeout(generateRound, 1500);
        } else {
            setFeedback("Oops! 🙈");
            playWrong();
            setTimeout(() => setFeedback(null), 1000);
        }
    };

    // Voice Strategy
    const getGuideText = () => {
        if (feedback === "Yay! 🎉") return { en: getTrans("CORRECT", "en"), ta: getTrans("CORRECT", "ta") };
        if (feedback === "Oops! 🙈") return { en: getTrans("TRY_AGAIN", "en"), ta: getTrans("TRY_AGAIN", "ta") };

        // "Tap the Bigger one"
        const adjEn = question === "Bigger" ? getTrans("BIGGER", "en") : getTrans("SMALLER", "en");
        const adjTa = question === "Bigger" ? getTrans("BIGGER", "ta") : getTrans("SMALLER", "ta");

        return {
            en: `${getTrans("COMPARE_INSTRUCTION", "en")} ${adjEn}${getTrans("ONE", "en")}`,
            ta: `${adjTa}${getTrans("ONE", "ta")} ${getTrans("COMPARE_INSTRUCTION", "ta")}` // Grammar adjustment for Tamil
        };
    };

    const guideText = getGuideText();

    return (
        <motion.main
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="h-screen w-screen flex flex-col bg-purple-50 overflow-hidden relative"
        >
            {/* 3D Scene (Background, Z-0) */}
            <div className="absolute inset-0 z-0 h-full w-full">
                <CanvasWrapper cameraPosition={[0, 0, 7]}> {/* Zoomed out for responsiveness */}
                    {/* Left Object */}
                    <Float>
                        <AnimatedMesh
                            position={[-2.2, 0, 0]}
                            scale={bigSide === "left" ? 2 : 1}
                            color="#4ECDC4"
                            geometry="dodecahedron"
                        />
                    </Float>

                    {/* Right Object */}
                    <Float>
                        <AnimatedMesh
                            position={[2.2, 0, 0]}
                            scale={bigSide === "right" ? 2 : 1}
                            color="#FF9F43"
                            geometry="icosahedron"
                        />
                    </Float>

                    {/* Celebration Effect */}
                    {feedback === "Yay! 🎉" && <ConfettiExplosion position={[0, 0, 0]} color="#FFD700" />}
                </CanvasWrapper>
            </div>

            {/* HUD (Z-20) */}
            <div className="absolute top-4 left-4 z-20">
                <Link href="/">
                    <GameButton color="blue" size="sm" className="text-sm px-4 py-2 md:text-lg md:px-6 md:py-2">
                        🏠 {getTrans("HOME", language)}
                    </GameButton>
                </Link>
            </div>

            <div className="absolute top-4 right-20 z-20 bg-white p-2 rounded-xl shadow-md">
                <span className="text-lg md:text-2xl font-bold text-candy-red">⭐ {score}</span>
            </div>

            {/* Question (Z-20) */}
            <div className="absolute top-[12%] w-full text-center z-20 pointer-events-none px-4">
                <div className="bg-white/90 inline-block px-6 py-4 md:px-10 md:py-6 rounded-full shadow-lg border-4 border-soft-purple">
                    <h2 className="text-2xl md:text-5xl text-gray-800 font-black">
                        {language === "ta" ? (
                            <>
                                <span className="text-candy-red underline decoration-wavy">
                                    {question === "Bigger" ? getTrans("BIGGER", "ta") : getTrans("SMALLER", "ta")}
                                </span>
                                {getTrans("ONE", "ta")} {getTrans("COMPARE_INSTRUCTION", "ta")}
                            </>
                        ) : (
                            <>
                                {getTrans("COMPARE_INSTRUCTION", "en")} <span className="text-candy-red underline decoration-wavy">{question}</span> {getTrans("ONE", "en")}
                            </>
                        )}
                    </h2>
                </div>
            </div>

            {/* Feedback Overlay (Z-30) */}
            {
                feedback && (
                    <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 2, rotate: 0 }}
                            className="text-6xl md:text-9xl font-black text-white drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)]"
                        >
                            {feedback === "Yay! 🎉"
                                ? getTrans("CORRECT", language)
                                : getTrans("TRY_AGAIN", language)}
                        </motion.div>
                    </div>
                )
            }

            {/* Interactive Click Targets (Invisible Layer, Z-10) */}
            <div className="absolute inset-0 flex z-10">
                <div className="w-1/2 h-full cursor-pointer hover:bg-white/10 transition-colors active:bg-white/20" onClick={() => handleChoice("left")}></div>
                <div className="w-1/2 h-full cursor-pointer hover:bg-white/10 transition-colors active:bg-white/20" onClick={() => handleChoice("right")}></div>
            </div>

            {/* Voice Assistant */}
            <GuideCharacter
                text={guideText.en}
                textTa={guideText.ta}
                emotion={feedback ? (feedback.includes("Yay") ? "celebrate" : "thinking") : "happy"}
                autoSpeak={true}
            />
        </motion.main >
    );
}

