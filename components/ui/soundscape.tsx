"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Soundscape() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioContextRef = useRef<AudioContext | null>(null);
    const masterGainRef = useRef<GainNode | null>(null);
    const oscillatorsRef = useRef<OscillatorNode[]>([]);
    const gainNodesRef = useRef<GainNode[]>([]);

    const initAudio = () => {
        if (audioContextRef.current) return;

        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContext();
        audioContextRef.current = ctx;

        // Master Gain (Volume Control)
        const masterGain = ctx.createGain();
        masterGain.gain.value = 0; // Start muted
        masterGain.connect(ctx.destination);
        masterGainRef.current = masterGain;

        // "Entering the Future" Sound Palette
        // We want ethereal, airy, wide, and slightly hopeful/mysterious.

        // 1. Root Drone (Mid-Low) - Provides the foundation but not "heavy"
        createLayer(ctx, masterGain, 146.83, "sine", 0.15, 0); // D3

        // 2. The "Air" Layer (The Fifth) - Adds stability
        createLayer(ctx, masterGain, 220.00, "sine", 0.1, -0.3); // A3 (Left-ish)

        // 3. The "Future" Sparkle (Major 9th) - Adds that sci-fi wonder
        // Modulated slightly to shimmer
        createLayer(ctx, masterGain, 329.63, "triangle", 0.05, 0.3); // E4 (Right-ish)

        // 4. High Ethereal Texture (High Octave)
        createLayer(ctx, masterGain, 587.33, "sine", 0.03, 0); // D5

        setIsPlaying(true);
        fadeIn();
    };

    const createLayer = (
        ctx: AudioContext,
        destination: AudioNode,
        freq: number,
        type: OscillatorType,
        vol: number,
        pan: number // -1 to 1
    ) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const panner = ctx.createStereoPanner();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // Subtle Frequency Modulation (wobble/alive feel)
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.05 + Math.random() * 0.1; // Slow breathing
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 2; // +/- 2Hz fluctuation
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start();

        gain.gain.value = vol;
        panner.pan.value = pan;

        osc.connect(gain);
        gain.connect(panner);
        panner.connect(destination);
        osc.start();

        oscillatorsRef.current.push(osc);
        oscillatorsRef.current.push(lfo); // Keep track to stop later
        gainNodesRef.current.push(gain);
        gainNodesRef.current.push(lfoGain);
    };

    const toggleSound = () => {
        if (!audioContextRef.current) {
            initAudio();
        } else {
            if (isPlaying) {
                fadeOut();
            } else {
                if (audioContextRef.current.state === "suspended") {
                    audioContextRef.current.resume();
                }
                fadeIn();
            }
        }
    };

    const fadeIn = () => {
        if (!masterGainRef.current || !audioContextRef.current) return;
        const now = audioContextRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.linearRampToValueAtTime(0.3, now + 2); // Fade to 30% volume over 2s
        setIsPlaying(true);
    };

    const fadeOut = () => {
        if (!masterGainRef.current || !audioContextRef.current) return;
        const now = audioContextRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.linearRampToValueAtTime(0, now + 1); // Fade out over 1s
        setTimeout(() => setIsPlaying(false), 1000);
    };

    return (
        <div className="fixed bottom-8 left-20 z-[100] hidden md:flex items-center gap-4">
            <button
                onClick={toggleSound}
                className="group flex items-center gap-3 px-4 py-2 rounded-full bg-black/50 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors"
                aria-label={isPlaying ? "Mute Ambient Sound" : "Play Ambient Sound"}
            >
                <div className="relative w-4 h-4 flex items-center justify-center">
                    {isPlaying ? (
                        // Animated Waveform
                        <div className="flex gap-[2px] items-center h-full">
                            {[1, 2, 3, 4].map(i => (
                                <motion.div
                                    key={i}
                                    animate={{ height: ["20%", "100%", "40%", "80%"] }}
                                    transition={{
                                        duration: 0.5 + Math.random() * 0.5,
                                        repeat: Infinity,
                                        repeatType: "mirror",
                                        delay: i * 0.1
                                    }}
                                    className="w-[2px] bg-white rounded-full"
                                />
                            ))}
                        </div>
                    ) : (
                        // Muted Icon
                        <div className="w-[2px] h-full bg-neutral-500 rotate-45" />
                    )}
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 group-hover:text-white transition-colors">
                    {isPlaying ? "Audio On" : "Audio Off"}
                </span>
            </button>
        </div>
    );
}
