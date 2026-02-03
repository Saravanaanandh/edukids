"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useVoice } from "@/lib/useVoice";
import { useLanguage } from "@/context/LanguageContext";

interface GuideCharacterProps {
    text: string;           // English text
    textTa?: string;        // Tamil text
    emotion?: "happy" | "thinking" | "celebrate";
    onRepeat?: () => void;
    autoSpeak?: boolean;
}

export function GuideCharacter({
    text,
    textTa,
    emotion = "happy",
    onRepeat,
    autoSpeak = true
}: GuideCharacterProps) {
    const { speak, isSpeaking, stop } = useVoice();
    const { language } = useLanguage();
    const [showBubble, setShowBubble] = useState(true);

    const currentText = language === "ta" && textTa ? textTa : text;

    // Trigger speech when text or language changes
    useEffect(() => {
        if (autoSpeak) {
            handleSpeak();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [text, textTa, autoSpeak, language]);

    const handleSpeak = () => {
        stop();
        speak(currentText);
    };

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end pointer-events-none">
            {/* Speech Bubble */}
            <AnimatePresence>
                {showBubble && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="bg-white border-4 border-black p-4 rounded-2xl mb-4 shadow-xl max-w-[250px] relative pointer-events-auto cursor-pointer"
                        onClick={handleSpeak}
                    >
                        {/* Text Content */}
                        <p className="text-lg font-bold text-gray-800">{text}</p>
                        {textTa && <p className="text-sm font-medium text-purple-600 mt-1">{textTa}</p>}

                        {/* Speak Icon */}
                        <div className="absolute -top-3 -right-3 bg-yellow-400 p-2 rounded-full border-2 border-black">
                            {isSpeaking ? "🔊" : "🔈"}
                        </div>

                        {/* Triangle pointer */}
                        <div className="absolute bottom-[-16px] right-12 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[16px] border-t-black"></div>
                        <div className="absolute bottom-[-10px] right-[50px] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[14px] border-t-white"></div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Character SVG/Div */}
            {/* Using a simple CSS/SVG implementation for a "Bunny" to avoid heavy 3D overhead in this overlay layer */}
            {/* Character SVG/Div */}
            {/* Using a simple CSS/SVG implementation for a "Bunny" to avoid heavy 3D overhead in this overlay layer */}
            <div
                className="w-32 h-32 relative pointer-events-auto cursor-pointer hover:scale-110 transition-transform"
                onClick={handleSpeak}
            >
                <motion.div
                    animate={emotion === "celebrate" ? { y: [0, -20, 0] } : {}}
                    transition={{ repeat: Infinity, duration: 0.5 }}
                >
                    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
                        {/* Ears */}
                        <motion.path
                            d="M50 100 Q30 20 60 10 T90 100"
                            fill="#FFB7B2" stroke="black" strokeWidth="4"
                            animate={{
                                rotate: isSpeaking ? [0, 5, -5, 0] : (emotion === "thinking" ? 15 : 0)
                            }}
                        />
                        <motion.path
                            d="M150 100 Q170 20 140 10 T110 100"
                            fill="#FFB7B2" stroke="black" strokeWidth="4"
                            animate={{
                                rotate: isSpeaking ? [0, -5, 5, 0] : 0
                            }}
                        />

                        {/* Head */}
                        <circle cx="100" cy="130" r="60" fill="white" stroke="black" strokeWidth="4" />

                        {/* Eyes */}
                        {emotion === "thinking" ? (
                            <>
                                <circle cx="80" cy="115" r="5" fill="black" />
                                <circle cx="120" cy="120" r="6" fill="black" />
                            </>
                        ) : (
                            <>
                                <circle cx="80" cy="120" r="5" fill="black" />
                                <circle cx="120" cy="120" r="5" fill="black" />
                            </>
                        )}


                        {/* Mouth/Nose */}
                        <circle cx="100" cy="140" r="4" fill="pink" />

                        {emotion === "happy" && <path d="M90 150 Q100 160 110 150" fill="none" stroke="black" strokeWidth="3" />}
                        {emotion === "celebrate" && <path d="M90 150 Q100 170 110 150" fill="none" stroke="black" strokeWidth="3" />}
                        {emotion === "thinking" && <path d="M95 150 L105 150" fill="none" stroke="black" strokeWidth="3" />}

                        {/* Cheeks (Emotion) */}
                        {(emotion === "happy" || emotion === "celebrate") && (
                            <>
                                <circle cx="70" cy="140" r="5" fill="#FFB7B2" opacity="0.6" />
                                <circle cx="130" cy="140" r="5" fill="#FFB7B2" opacity="0.6" />
                            </>
                        )}

                        {emotion === "thinking" && (
                            <text x="140" y="80" fontSize="40">🤔</text>
                        )}
                    </svg>
                </motion.div>
            </div>
        </div>
    );
}
