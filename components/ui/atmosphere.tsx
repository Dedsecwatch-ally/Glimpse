"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Atmosphere() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Slow floating orbs
            gsap.to(".orb", {
                y: "random(-100, 100)",
                x: "random(-50, 50)",
                duration: "random(10, 20)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: 2,
            });

            // Opacity pulse
            gsap.to(".orb", {
                opacity: "random(0.05, 0.15)",
                duration: "random(5, 10)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
            {/* Subtle gradients */}
            <div className="orb absolute top-0 left-0 w-[50vw] h-[50vh] bg-purple-900/10 blur-[120px] rounded-full mix-blend-screen" />
            <div className="orb absolute bottom-0 right-0 w-[50vw] h-[50vh] bg-blue-900/10 blur-[120px] rounded-full mix-blend-screen" />
            <div className="orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vh] bg-neutral-800/20 blur-[100px] rounded-full mix-blend-screen" />
        </div>
    );
}
