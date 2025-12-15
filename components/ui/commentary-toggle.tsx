"use client";

import { motion } from "framer-motion";
import { useCommentary } from "@/components/context/commentary-context";
import { cn } from "@/lib/utils";

export default function CommentaryToggle() {
    const { isEnabled, toggle } = useCommentary();

    return (
        <div className="fixed bottom-8 left-8 z-50 flex items-center gap-4 mix-blend-difference">
            <button
                onClick={toggle}
                className={cn(
                    "flex items-center gap-3 px-4 py-2 rounded-full border transition-all duration-300 backdrop-blur-md",
                    isEnabled
                        ? "bg-white text-black border-transparent"
                        : "bg-black/20 text-white border-white/20 hover:bg-white/10"
                )}
            >
                <div className={cn(
                    "w-2 h-2 rounded-full transition-colors",
                    isEnabled ? "bg-red-500 animate-pulse" : "bg-neutral-500"
                )} />
                <span className="text-xs font-mono font-medium tracking-wide">
                    {isEnabled ? "COMMENTARY ON" : "COMMENTARY OFF"}
                </span>
            </button>

            {isEnabled && (
                <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-xs font-mono text-neutral-400 hidden md:inline-block"
                >
                    Look for the glowing bubbles.
                </motion.span>
            )}
        </div>
    );
}
