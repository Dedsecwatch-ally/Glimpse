"use client";

import { useEffect, useState } from "react";

export default function Performance() {
    const [fps, setFps] = useState(0);

    useEffect(() => {
        let frameCount = 0;
        let lastTime = performance.now();
        let animationFrameId: number;

        const updateFps = (time: number) => {
            frameCount++;
            if (time - lastTime >= 1000) {
                setFps(Math.round((frameCount * 1000) / (time - lastTime)));
                frameCount = 0;
                lastTime = time;
            }
            animationFrameId = requestAnimationFrame(updateFps);
        };

        animationFrameId = requestAnimationFrame(updateFps);
        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    return (
        <section className="py-24 w-full flex justify-center bg-[#080808] text-white">
            <div className="rounded-lg border border-white/10 bg-black/50 p-6 backdrop-blur-md max-w-sm w-full">
                <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-4">
                    Performance Signal
                </h3>

                <div className="space-y-4 font-mono text-sm">
                    <div className="flex justify-between items-center">
                        <span className="text-neutral-400">FPS</span>
                        <span className="text-white">{fps}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-neutral-400">Lighthouse</span>
                        <span className="text-green-500">100</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-neutral-400">Reduced Motion</span>
                        <span className="text-white">System Default</span>
                    </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 text-center text-xs text-neutral-600">
                    Fast is part of design.
                </div>
            </div>
        </section>
    );
}
