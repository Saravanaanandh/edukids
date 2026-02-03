"use client";

import { useLanguage } from "@/context/LanguageContext";
import { GameButton } from "@/components/ui/GameButton";
import { motion } from "framer-motion";

export function LanguageToggle() {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="fixed top-4 right-20 z-50">
            <div className="bg-white/90 backdrop-blur-sm p-1 rounded-full shadow-lg border-2 border-purple-200 flex">
                <button
                    onClick={() => setLanguage("en")}
                    className={`px-3 py-1 rounded-full text-sm md:text-base font-bold transition-all ${language === "en"
                            ? "bg-candy-red text-white shadow-md transform scale-105"
                            : "text-gray-500 hover:bg-gray-100"
                        }`}
                >
                    🇺🇸 English
                </button>
                <button
                    onClick={() => setLanguage("ta")}
                    className={`px-3 py-1 rounded-full text-sm md:text-base font-bold transition-all ${language === "ta"
                            ? "bg-candy-red text-white shadow-md transform scale-105"
                            : "text-gray-500 hover:bg-gray-100"
                        }`}
                >
                    🇮🇳 தமிழ்
                </button>
            </div>
        </div>
    );
}
