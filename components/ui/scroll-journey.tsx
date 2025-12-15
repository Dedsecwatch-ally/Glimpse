"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const MILESTONES = [
    { p: 0.05, label: "Curious" },
    { p: 0.3, label: "Engaged" },
    { p: 0.6, label: "Thinking" },
    { p: 0.9, label: "Almost convinced" }
];

export default function ScrollJourney() {
    const { scrollYProgress } = useScroll();
    const [activeLabel, setActiveLabel] = useState("");

    const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    useEffect(() => {
        return scrollYProgress.on("change", (latest) => {
            const milestone = MILESTONES.findLast(m => latest >= m.p);
            if (milestone) setActiveLabel(milestone.label);
            else setActiveLabel("");
        });
    }, [scrollYProgress]);

    return (
        <div className="fixed right-6 top-1/2 -translate-y-1/2 h-[40vh] w-[2px] bg-white/5 z-40 hidden md:block">
            {/* Active Progress Bar */}
            <motion.div
                style={{ height }}
                className="w-full bg-white relative"
            >
                {/* Glowing Head */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" />
            </motion.div>

            {/* Floating Label */}
            {activeLabel && (
                <div className="absolute top-1/2 -translate-y-1/2 right-6 whitespace-nowrap pointer-events-none mix-blend-difference">
                    <motion.span
                        key={activeLabel}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="text-[10px] font-mono uppercase tracking-widest text-neutral-500"
                    >
                        {activeLabel}
                    </motion.span>
                </div>
            )}
        </div>
    );
}
