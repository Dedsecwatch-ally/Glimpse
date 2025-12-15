"use client";

import { useRef, useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useNarrator } from "@/components/ui/narrator";

const ITEMS = [
    "Half-built 3D cities that distracted from the content.",
    "A sound effect on every hover (too annoying).",
    "A contact form that asked for your phone number.",
    "Clever navigation that required a tutorial.",
    "Over-animated transitions that slowed you down."
];

export default function ThingsNotShown() {
    const containerRef = useRef<HTMLDivElement>(null);
    const say = useNarrator((s) => s.say);

    useEffect(() => {
        ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top 60%",
            onEnter: () => say("Restraint is the hardest skill."),
        });
    }, [say]);

    return (
        <section ref={containerRef} className="py-24 w-full bg-black text-white flex justify-center">
            <div className="container mx-auto px-6 max-w-3xl text-center">
                <h2 className="text-3xl font-light mb-12 text-neutral-200">Things I didn&apos;t show you</h2>

                <ul className="space-y-6 text-left inline-block">
                    {ITEMS.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-neutral-500 hover:text-neutral-400 transition-colors">
                            <span className="text-red-900/50 mt-1">✕</span>
                            <span className="text-lg font-light">{item}</span>
                        </li>
                    ))}
                </ul>

                <p className="mt-16 text-sm text-neutral-600 italic">
                    "Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away."
                </p>
            </div>
        </section>
    );
}
