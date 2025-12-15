"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

export default function EasterEggs() {
    const [isIdle, setIsIdle] = useState(false);
    const [showBlueprint, setShowBlueprint] = useState(false);

    useEffect(() => {
        let idleTimer: NodeJS.Timeout;

        const resetIdleTimer = () => {
            setIsIdle(false);
            clearTimeout(idleTimer);
            idleTimer = setTimeout(() => setIsIdle(true), 5000); // 5s idle
        };

        window.addEventListener("mousemove", resetIdleTimer);
        window.addEventListener("keypress", resetIdleTimer);
        window.addEventListener("scroll", resetIdleTimer);

        resetIdleTimer();

        return () => {
            window.removeEventListener("mousemove", resetIdleTimer);
            window.removeEventListener("keypress", resetIdleTimer);
            window.removeEventListener("scroll", resetIdleTimer);
            clearTimeout(idleTimer);
        };
    }, []);

    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            if (e.key === ".") {
                setShowBlueprint((prev) => !prev);
            }
        };
        window.addEventListener("keydown", handleKeyPress);
        return () => window.removeEventListener("keydown", handleKeyPress);
    }, []);

    return (
        <>
            {/* Idle Ambient Mode */}
            <div
                className="pointer-events-none fixed inset-0 z-[9000] bg-black transition-opacity duration-[2000ms]"
                style={{ opacity: isIdle ? 0.3 : 0 }}
            >
                {/* Could add floating particles or dream-like blur here */}
            </div>

            {/* Blueprint Overlay */}
            {showBlueprint && (
                <div className="pointer-events-none fixed inset-0 z-[10000] opacity-30 mix-blend-screen">
                    <div
                        className="w-full h-full"
                        style={{
                            backgroundImage: "linear-gradient(to right, rgba(0,255,255,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,255,255,0.3) 1px, transparent 1px)",
                            backgroundSize: "20px 20px"
                        }}
                    />
                    <div className="absolute top-4 left-4 font-mono text-xs text-cyan-400">
                        BLUEPRINT_MODE_ACTIVE
                    </div>
                </div>
            )}
        </>
    );
}
