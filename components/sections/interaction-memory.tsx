"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function InteractionMemory() {
    const [stats, setStats] = useState({
        time: "Late Night",
        scrollDepth: "Deep",
        vibe: "Curious"
    });

    useEffect(() => {
        const hour = new Date().getHours();
        let timeString = "Afternoon";
        if (hour < 5) timeString = "Late Night";
        else if (hour < 12) timeString = "Morning";
        else if (hour > 18) timeString = "Evening";

        setStats(prev => ({ ...prev, time: timeString }));
    }, []);

    return (
        <section className="py-24 w-full bg-black text-white flex justify-center border-t border-white/5">
            <div className="container mx-auto px-6 max-w-2xl bg-neutral-900/30 rounded-2xl p-8 border border-white/5 backdrop-blur-sm">
                <p className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-6">
                    Session Reflection
                </p>

                <div className="space-y-4 font-light text-neutral-300">
                    <p>
                        You visited during the <span className="text-white font-medium">{stats.time}</span>.
                        <span className="text-neutral-600 mx-2">|</span>
                        You scrolled <span className="text-white font-medium">{stats.scrollDepth}</span>.
                    </p>
                    <p>
                        Looks like you enjoy <span className="text-white font-medium">understanding how things work</span>.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-8 pt-8 border-t border-white/5"
                >
                    <p className="text-sm text-neutral-500 italic">
                        This experience is ephemeral. Refreshing clears this memory.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
