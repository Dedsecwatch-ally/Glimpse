"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// Visual: Simple geometric face (Circle with eyes)
// Animation: Floating bob

export default function Axel({
    message,
    isVisible = true,
    emotion = "neutral", // neutral, happy, wink, confused
    verticalPos = "center",
    className
}: {
    message?: string | null;
    isVisible?: boolean;
    emotion?: "neutral" | "happy" | "wink" | "confused" | "waiting";
    verticalPos?: "top" | "center" | "bottom";
    className?: string;
}) {

    // Map position to Y-axis offset or class
    const positionVariants = {
        top: { y: "-25vh" },
        center: { y: "-50%" }, // Centered relative to viewport height if parent is fixed top-1/2? No, let's rely on absolute screen coords
        bottom: { y: "25vh" }
    };

    // Actually, simplest way is to change the top class or translateY
    // Default was top-1/2 -translate-y-1/2.
    // Top: top-[20%]
    // Bottom: top-[80%]
    // Center: top-[50%]

    let positionClass = "top-1/2";
    if (verticalPos === "top") positionClass = "top-[25%]";
    if (verticalPos === "bottom") positionClass = "top-[75%]";

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    layout // Enable smooth layout transitions between positions
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ type: "spring", stiffness: 50, damping: 20 }}
                    className={cn(`fixed left-12 ${positionClass} -translate-y-1/2 z-50 pointer-events-none transition-[top] duration-1000 ease-in-out`, className)}
                >
                    <div className="relative">
                        {/* Speech Bubble */}
                        <AnimatePresence mode="wait">
                            {message && (
                                <motion.div
                                    key={message}
                                    initial={{ opacity: 0, y: 10, scale: 0.9, x: -10 }}
                                    animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
                                    exit={{ opacity: 0, y: 5, scale: 0.9 }}
                                    className="absolute left-full top-0 ml-6 w-64 p-4 rounded-xl border border-white/10 bg-neutral-900/30 backdrop-blur-md shadow-2xl text-neutral-200"
                                >
                                    <p className="text-sm font-light leading-relaxed tracking-wide">
                                        {message}
                                    </p>
                                    {/* Little connector line */}
                                    <div className="absolute top-6 -left-4 w-4 h-[1px] bg-white/20" />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Character Body with Organic Drift */}
                        <motion.div
                            animate={{
                                y: [0, -15, 5, -8, 0],
                                x: [0, 10, -5, 8, 0],
                                rotate: [0, 5, -5, 2, 0]
                            }}
                            transition={{
                                duration: 12,
                                repeat: Infinity,
                                ease: "easeInOut",
                                times: [0, 0.2, 0.5, 0.8, 1]
                            }}
                            className="w-16 h-16 bg-black/40 border border-white/10 rounded-full flex items-center justify-center relative shadow-[0_0_30px_rgba(255,255,255,0.05)] backdrop-blur-md"
                        >
                            {/* Face Container */}
                            <div className="relative w-8 h-4 flex gap-2 justify-center items-center">
                                {/* Left Eye */}
                                <motion.div
                                    animate={emotion === "wink" ? { scaleY: 0.1 } : { scaleY: 1 }}
                                    className="w-1.5 h-1.5 bg-white rounded-full"
                                />

                                {/* Right Eye */}
                                <motion.div
                                    className="w-1.5 h-1.5 bg-white rounded-full"
                                />

                                {/* Mouth (Optional based on emotion) */}
                                {emotion === "happy" && (
                                    <motion.div
                                        className="absolute bottom-[-1px] w-4 h-2 border-b-2 border-white/50 rounded-full"
                                    />
                                )}
                            </div>

                            {/* Pulse Glow for "Processing" or "Waiting" */}
                            {emotion === "waiting" && (
                                <div className="absolute inset-0 rounded-full border border-white/30 animate-ping opacity-20" />
                            )}
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
