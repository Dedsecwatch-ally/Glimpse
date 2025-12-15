"use client";

import { useState } from "react";
import Loader from "@/components/sections/loader";
import Hero from "@/components/sections/hero";
import Imagine from "@/components/sections/imagine";
import VisualIntelligence from "@/components/sections/visual-intelligence";
import MotionMastery from "@/components/sections/motion-mastery";
import ScrollEngineering from "@/components/sections/scroll-engineering";
import SystemsThinking from "@/components/sections/systems-thinking";
import Silence from "@/components/sections/silence";
import Playground from "@/components/sections/playground";
import Performance from "@/components/sections/performance";
import Wisdom from "@/components/sections/wisdom";
import Questions from "@/components/sections/questions";
import Marquee from "@/components/sections/marquee";
import Mascots from "@/components/sections/mascots";
import Flux from "@/components/sections/flux";
import InvisibleDetails from "@/components/sections/invisible-details";
import ThingsNotShown from "@/components/sections/things-not-shown";
import InteractionMemory from "@/components/sections/interaction-memory";
import Exit from "@/components/sections/exit";
import Noise from "@/components/ui/noise";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [startHero, setStartHero] = useState(false);

  const handleLoaderComplete = () => {
    setIsLoading(false);
    // Slight delay before hero starts or immediate?
    setTimeout(() => setStartHero(true), 100);
  };

  return (
    <main className="relative min-h-screen w-full bg-black text-white selection:bg-white selection:text-black">
      <Noise />

      {isLoading && <Loader onComplete={handleLoaderComplete} />}

      {/* 
        We keep Hero mounted but invisible or just render it always?
        If we unmount Loader, Hero is revealed. 
        Better to have Hero underneath or render after?
        If we render render after, we might lose the "reveal" effect if Loader slid up. 
        Loader slides UP (yPercent: -100), revealing content underneath.
        So content must be present.
      */}
      <div className="relative z-0">
        <Hero startAnimation={startHero} />
        <Imagine />
        <VisualIntelligence />
        <MotionMastery />
        <ScrollEngineering />
        <SystemsThinking />
        <Silence />
        <Playground />
        <Wisdom />
        <Questions />
        <Marquee />
        <Mascots />
        <Flux />
        <InvisibleDetails />
        <ThingsNotShown />
        <InteractionMemory />
        <Performance />
        <Exit />

        {/* Placeholder for future sections */}
      </div>
    </main>
  );
}
