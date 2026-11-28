"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { getIntroProgress, subscribeFrames } from "@/lib/scroll-frames";

export default function Preloader() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let delay: ReturnType<typeof setTimeout> | undefined;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const restoreOverflow = () => { document.body.style.overflow = oldOverflow; };
    const finish = () => {
      unsubscribe();
      clearTimeout(timeLimit);
      if (delay !== undefined) clearTimeout(delay);
      restoreOverflow();
      setLoadingComplete(true);
    };
    const unsubscribe = subscribeFrames(() => {
      const nextProgress = getIntroProgress();
      setProgress(nextProgress);
      if (nextProgress === 100 && delay === undefined) {
        delay = setTimeout(finish, 250);
      }
    });
    const timeLimit = setTimeout(finish, 1750);

    return () => {
      unsubscribe();
      clearTimeout(timeLimit);
      if (delay !== undefined) clearTimeout(delay);
      if (document.body.style.overflow === "hidden") restoreOverflow();
    };
  }, []);

  return (
    <AnimatePresence>
      {!loadingComplete && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-[#0a0a0a]"
        >
          <div className="flex flex-col items-center">
            <h1 className="text-zinc-500 text-xs md:text-sm font-bold tracking-[0.4em] uppercase mb-4 animate-pulse">
              Initializing Environment
            </h1>
            <div className="text-[15vw] md:text-[10rem] font-black tracking-tighter text-white leading-none tabular-nums">
              {progress}<span className="text-zinc-700 text-[8vw] md:text-[6rem]">%</span>
            </div>
            
            {/* Visual loader bar */}
            <div className="w-64 md:w-96 h-1 bg-zinc-900 mt-10 rounded-full overflow-hidden">
                <motion.div 
                    className="h-full bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                    animate={{ width: `${progress}%` }}
                    transition={{ ease: "linear", duration: 0.1 }}
                />
            </div>
          </div>
          
          <div className="absolute bottom-12 text-zinc-600 text-[10px] tracking-widest uppercase font-bold">
            Dhruvinkumar Patel © {new Date().getFullYear()}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
