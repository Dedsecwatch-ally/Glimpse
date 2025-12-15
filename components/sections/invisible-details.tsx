"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useNarrator } from "@/components/ui/narrator";

export default function InvisibleDetails() {
    const containerRef = useRef<HTMLDivElement>(null);
    const say = useNarrator((s) => s.say);

    useEffect(() => {
        ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 40%",
            onEnter: () => say("Comfort is designed, not accidental."),
            onLeave: () => say(null),
            onEnterBack: () => say("Silence in UI is a decision."),
            onLeaveBack: () => say(null),
        });
    }, [say]);

    return (
        <section ref={containerRef} className="py-32 w-full bg-[#030303] text-white flex flex-col items-center relative">
            <div className="container mx-auto px-6 max-w-4xl relative">

                <p className="mb-16 text-center text-xs font-mono uppercase tracking-widest text-neutral-600">
                    Invisible Details
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div className="space-y-4">
                        <h3 className="text-xl font-medium text-neutral-200">Spacing that breathes</h3>
                        <p className="text-neutral-500 leading-relaxed font-light">
                            Tight spacing creates tension. Wide spacing creates luxury.
                            Every margin here is calculated to reduce cognitive load.
                            If you don&apos;t notice it, it worked.
                        </p>
                    </div>

                    <div className="space-y-4 relative">
                        <h3 className="text-xl font-medium text-neutral-200">Muted by default</h3>
                        <p className="text-neutral-500 leading-relaxed font-light">
                            Pure white (#FFFFFF) on pure black (#000000) causes eye strain (halation).
                            I use off-white (#EDEDED) and dark grey (#0A0A0A) to soften the contrast
                            without losing the edge.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-medium text-neutral-200">Motion that stops early</h3>
                        <p className="text-neutral-500 leading-relaxed font-light">
                            Animation should feel like a thought, not a firework.
                            Using custom bezier curves (0.76, 0, 0.24, 1), elements snap into place
                            with a friction that mimics physical objects.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-medium text-neutral-200">The "Uncomfortable" Pause</h3>
                        <p className="text-neutral-500 leading-relaxed font-light">
                            I pinned the scroll in the "Silence" section for 1.5 seconds.
                            It forces a break in your serotonin loop.
                            It’s risky, but it makes you pay attention.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
