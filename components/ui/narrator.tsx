"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { create } from "zustand";

// Simple global store for the narrator to allow any component to trigger thoughts
type NarratorStore = {
    message: string | null;
    say: (msg: string | null) => void;
}

export const useNarrator = create<NarratorStore>((set) => ({
    message: null,
    say: (msg) => set({ message: msg }),
}));


export default function Narrator() {
    const message = useNarrator((state) => state.message);

    return (
        <div className="fixed bottom-12 right-12 z-40 pointer-events-none mix-blend-difference hidden md:block">
            <AnimatePresence mode="wait">
                {message && (
                    <motion.div
                        key={message}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="max-w-xs text-right"
                    >
                        <p className="text-sm font-light italic text-neutral-400 leading-relaxed">
                            &quot;{message}&quot;
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// Helper hook for sections to trigger thoughts
export function useNarratorTrigger(text: string, triggerRef: React.RefObject<HTMLElement>) {
    const say = useNarrator(state => state.say);

    // Logic would go here to trigger when element is in view
    // For now, we'll implement this logic inside the components directly or a simpler IntersectionObserver
}
