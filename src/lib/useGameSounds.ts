"use client";

import { useCallback, useEffect, useRef } from "react";

// Web Audio API Synthesizer to avoid needing external assets immediately
export const useGameSounds = () => {
    const audioContext = useRef<AudioContext | null>(null);

    useEffect(() => {
        // Initialize AudioContext on user interaction if needed, 
        // but often browsers allow it if created in response to event.
        // We'll lazily create it.
        const Ctx = window.AudioContext || (window as any).webkitAudioContext;
        if (Ctx) {
            audioContext.current = new Ctx();
        }
    }, []);

    const playTone = useCallback((freq: number, type: OscillatorType, duration: number, startTime = 0) => {
        if (!audioContext.current) return;
        const ctx = audioContext.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime + startTime);

        gain.gain.setValueAtTime(0.1, ctx.currentTime + startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startTime + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + startTime);
        osc.stop(ctx.currentTime + startTime + duration);
    }, []);

    const playCorrect = useCallback(() => {
        // High pitched happy chord or arpeggio
        playTone(523.25, "sine", 0.3, 0); // C5
        playTone(659.25, "sine", 0.3, 0.1); // E5
        playTone(783.99, "sine", 0.4, 0.2); // G5
        playTone(1046.50, "sine", 0.6, 0.3); // C6
    }, [playTone]);

    const playWrong = useCallback(() => {
        // Low pitched error
        playTone(200, "sawtooth", 0.3);
        playTone(150, "sawtooth", 0.3, 0.1);
    }, [playTone]);

    const playPop = useCallback(() => {
        // Short pop
        playTone(800, "triangle", 0.1);
    }, [playTone]);

    const playClick = useCallback(() => {
        // Very short click
        playTone(1200, "sine", 0.05);
    }, [playTone]);

    const playSuccess = useCallback(() => {
        // Longer success fanfare
        playTone(523.25, "square", 0.2, 0);
        playTone(523.25, "square", 0.2, 0.2);
        playTone(523.25, "square", 0.2, 0.4);
        playTone(659.25, "square", 0.6, 0.6);
    }, [playTone]);

    return {
        playCorrect,
        playWrong,
        playPop,
        playClick,
        playSuccess
    };
};
