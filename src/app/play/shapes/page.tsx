"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { CanvasWrapper } from "@/components/three/CanvasWrapper";
import { GameButton } from "@/components/ui/GameButton";
import { Float, Instance, Instances } from "@react-three/drei";
import { motion } from "framer-motion";
import { GuideCharacter } from "@/components/character/GuideCharacter";
import { TRANSLATIONS, getTrans } from "@/lib/translations";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useGameSounds } from "@/lib/useGameSounds";
import { useLanguage } from "@/context/LanguageContext";

const SHAPES = ["Box", "Sphere", "Cone"] as const;
const COLORS = ["Red", "Blue", "Green", "Yellow"] as const;
const COLOR_HEX = {
    Red: "#FF6B6B",
    Blue: "#4ECDC4",
    Green: "#95E06C",
    Yellow: "#FFE66D",
};

type ShapeType = typeof SHAPES[number];
type ColorType = typeof COLORS[number];

interface GameObject {
    id: number;
    shape: ShapeType;
    color: ColorType;
    position: [number, number, number];
}

function ShapeMesh({
    type,
    color,
    onClick
}: {
    type: ShapeType;
    color: string;
    onClick: () => void
}) {
    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <mesh onClick={(e) => { e.stopPropagation(); onClick(); }} scale={1.2}>
                {type === "Box" && <boxGeometry />}
                {type === "Sphere" && <sphereGeometry args={[0.7, 32, 32]} />}
                {type === "Cone" && <coneGeometry args={[0.7, 1.5, 32]} />}
                <meshStandardMaterial color={color} />
            </mesh>
        </Float>
    );
}

import { ConfettiExplosion } from "@/components/three/ConfettiExplosion";

export default function ShapesPage() {
    const { language } = useLanguage();
    // ...

    const [objects, setObjects] = useState<GameObject[]>([]);
    const [target, setTarget] = useState<{ shape: ShapeType, color: ColorType } | null>(null);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState<"Correct!" | "Try Again" | null>(null);
    const [explosion, setExplosion] = useState<{ pos: [number, number, number], color: string } | null>(null);
    const { playCorrect, playWrong } = useGameSounds();

    const generateLevel = () => {
        // ... same generation logic ...
        const newObjects: GameObject[] = [];
        for (let i = 0; i < 3; i++) {
            const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
            const color = COLORS[Math.floor(Math.random() * COLORS.length)];
            newObjects.push({
                id: i,
                shape,
                color,
                position: [(i - 1) * 2.2, 0, 0]
            });
        }
        setObjects(newObjects);

        const winningObj = newObjects[Math.floor(Math.random() * newObjects.length)];
        setTarget({ shape: winningObj.shape, color: winningObj.color });
        setFeedback(null);
        setExplosion(null);
    };

    useEffect(() => {
        generateLevel();
    }, []);

    const handleObjectClick = (obj: GameObject) => {
        if (!target) return;

        if (obj.shape === target.shape && obj.color === target.color) {
            setFeedback("Correct!");
            setScore(s => s + 1);
            setExplosion({ pos: obj.position, color: COLOR_HEX[obj.color] });
            playCorrect();
            setTimeout(generateLevel, 1500);
        } else {
            setFeedback("Try Again");
            playWrong();
            setTimeout(() => setFeedback(null), 1000);
        }
    };

    // Construct Voice Text
    const getGuideText = () => {
        if (feedback === "Correct!") return { en: getTrans("CORRECT", "en"), ta: getTrans("CORRECT", "ta") };
        if (feedback === "Try Again") return { en: getTrans("TRY_AGAIN", "en"), ta: getTrans("TRY_AGAIN", "ta") };
        if (target) {
            // @ts-ignore
            const colorEn = getTrans(`COLOR_${target.color.toUpperCase()}`, "en");
            // @ts-ignore
            const shapeEn = getTrans(`SHAPE_${target.shape.toUpperCase()}`, "en");
            // @ts-ignore
            const colorTa = getTrans(`COLOR_${target.color.toUpperCase()}`, "ta");
            // @ts-ignore
            const shapeTa = getTrans(`SHAPE_${target.shape.toUpperCase()}`, "ta");

            return {
                en: `${getTrans("FIND_SHAPE", "en")} ${colorEn} ${shapeEn}`,
                ta: `${getTrans("FIND_SHAPE", "ta")} ${colorTa} ${shapeTa}`
            };
        }
        return { en: "", ta: "" };
    };

    const guideText = getGuideText();

    return (
        <motion.main
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="h-screen w-screen flex flex-col bg-amber-50 overflow-hidden relative"
        >
            {/* HUD */}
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

            {/* Instruction / FEEDBACK */}
            <div className="absolute top-[20%] w-full text-center z-10 pointer-events-none px-4">
                {feedback ? (
                    <motion.div
                        initial={{ scale: 0 }} animate={{ scale: 1.5 }}
                        className={`text-4xl md:text-6xl font-black ${feedback === "Correct!" ? "text-green-500" : "text-orange-500"}`}
                    >
                        {feedback === "Correct!"
                            ? getTrans("CORRECT", language)
                            : getTrans("TRY_AGAIN", language)}
                    </motion.div>
                ) : (
                    target && (
                        <div className="bg-white/90 inline-block px-6 py-3 md:px-8 md:py-4 rounded-3xl shadow-lg border-b-4 border-gray-200">
                            {language === "ta" ? (
                                <p className="text-xl md:text-3xl text-gray-700 font-bold">
                                    <span style={{ color: COLOR_HEX[target.color] }}>
                                        {/* @ts-ignore */}
                                        {getTrans(`COLOR_${target.color.toUpperCase()}`, "ta")}
                                    </span>
                                    {/* @ts-ignore */}
                                    {" " + getTrans(`SHAPE_${target.shape.toUpperCase()}`, "ta")}-ai kandu pidi!
                                </p>
                            ) : (
                                <p className="text-xl md:text-3xl text-gray-700 font-bold">
                                    Find <span style={{ color: COLOR_HEX[target.color] }}>{target.color}</span> {target.shape}!
                                </p>
                            )}
                        </div>
                    )
                )}
            </div>

            {/* 3D Scene */}
            <div className="flex-1">
                <CanvasWrapper cameraPosition={[0, 0, 6]}>
                    {objects.map((obj) => (
                        <group key={obj.id} position={obj.position}>
                            <ShapeMesh
                                type={obj.shape}
                                color={COLOR_HEX[obj.color]}
                                onClick={() => handleObjectClick(obj)}
                            />
                        </group>
                    ))}
                    {explosion && <ConfettiExplosion position={explosion.pos} color={explosion.color} />}
                </CanvasWrapper>
            </div>

            {/* Voice Assistant */}
            <GuideCharacter
                text={guideText.en}
                textTa={guideText.ta}
                emotion={feedback === "Correct!" ? "celebrate" : feedback === "Try Again" ? "thinking" : "happy"}
                autoSpeak={true}
            />
        </motion.main>
    );
}
