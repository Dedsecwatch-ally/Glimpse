"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Loader({ onComplete }: { onComplete: () => void }) {
    const [progress, setProgress] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLParagraphElement>(null);
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Simulate loading timeline
        const tl = gsap.timeline({
            onComplete: () => {
                // Exit animation
                gsap.to(containerRef.current, {
                    yPercent: -100,
                    duration: 1.5,
                    ease: "power4.inOut",
                    onComplete: onComplete,
                });
            },
        });

        // Progress simulation
        const updateProgress = { val: 0 };
        tl.to(updateProgress, {
            val: 100,
            duration: 3, // Minimal loading time
            ease: "power2.inOut",
            onUpdate: () => {
                setProgress(Math.round(updateProgress.val));
            },
        });

        // Text animation (breathing/pulse)
        gsap.to(textRef.current, {
            opacity: 0.5,
            duration: 0.8,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut"
        });

        return () => {
            tl.kill();
        };
    }, [onComplete]);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white"
        >
            <div className="w-64 max-w-[80vw]">
                <div className="relative h-[2px] w-full bg-white/10 overflow-hidden">
                    <div
                        ref={barRef}
                        className="absolute left-0 top-0 h-full w-full bg-white origin-left transform"
                        style={{ transform: `scaleX(${progress / 100})` }}
                    />
                </div>
                <div className="mt-4 flex justify-between text-[10px] uppercase tracking-[0.2em] font-mono opacity-80">
                    <p ref={textRef}>Initializing visual system...</p>
                    <p>{progress}%</p>
                </div>
            </div>
        </div>
    );
}
