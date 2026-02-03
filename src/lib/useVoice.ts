"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";

export interface VoiceState {
    isSpeaking: boolean;
    speak: (text: string) => void;
    stop: () => void;
}

export function useVoice(): VoiceState {
    const { language } = useLanguage();
    const [isSpeaking, setIsSpeaking] = useState(false);
    const synth = useRef<SpeechSynthesis | null>(null);
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

    useEffect(() => {
        if (typeof window !== "undefined") {
            synth.current = window.speechSynthesis;

            const updateVoices = () => {
                const vs = synth.current?.getVoices() || [];
                setVoices(vs);
            };

            updateVoices();
            if (window.speechSynthesis.onvoiceschanged !== undefined) {
                window.speechSynthesis.onvoiceschanged = updateVoices;
            }
        }
    }, []);

    const stop = useCallback(() => {
        if (synth.current) {
            synth.current.cancel();
            setIsSpeaking(false);
        }
    }, []);

    const speak = useCallback((text: string) => {
        if (!synth.current) return;

        // Cancel existing to ensure fresh speech
        synth.current.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        // Attempt to select a voice based on current language
        const voices = synth.current.getVoices();

        let voice = null;
        if (language === "ta") {
            // Priority for Tamil voices
            voice = voices.find(v => v.lang.includes("ta")) || null;
            // Fallback if no Tamil voice? 
            // Browsers might default to English if Tamil unavailable, or silence.
            // Sadly we can't force a language if not installed.
        } else {
            // Priority for English voices
            voice = voices.find(v => v.name.includes("Google US English")) ||
                voices.find(v => v.lang.startsWith("en")) || null;
        }

        if (voice) utterance.voice = voice;
        // If no voice found, it uses default.

        // Adjust pitch/rate for "Child Friendly"
        utterance.pitch = 1.2; // Slightly higher
        utterance.rate = 0.9;  // Slightly slower
        utterance.lang = language === "ta" ? "ta-IN" : "en-US"; // Explicitly set lang on utterance too

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        synth.current.speak(utterance);
    }, [language]);

    return { isSpeaking, speak, stop };
}
