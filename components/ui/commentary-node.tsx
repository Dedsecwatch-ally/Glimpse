"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCommentary } from "@/components/context/commentary-context";
import { cn } from "@/lib/utils";

export default function CommentaryNode({
    text,
    className
}: {
    text: string;
    className?: string;
}) {
    const { isEnabled } = useCommentary();
    const [isOpen, setIsOpen] = useState(false);

    if (!isEnabled) return null;

    return (
        <div className={cn("absolute z-40 pointer-events-auto", className)}>
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-6 h-6 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)] border border-white/50 flex items-center justify-center relative group"
            >
                <span className="sr-only">View Note</span>
                <div className="w-2 h-2 bg-white rounded-full animate-ping absolute opacity-75" />
                <div className="w-1.5 h-1.5 bg-white rounded-full relative z-10" />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.95 }}
                        className="absolute top-8 left-0 w-64 bg-black/90 backdrop-blur-xl border border-blue-500/30 p-4 rounded-xl shadow-2xl z-50 origin-top-left"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400">
                                Designer Note
                            </span>
                            <button onClick={() => setIsOpen(false)} className="text-neutral-500 hover:text-white">✕</button>
                        </div>
                        <p className="text-sm text-neutral-200 font-light leading-relaxed">
                            &quot;{text}&quot;
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
