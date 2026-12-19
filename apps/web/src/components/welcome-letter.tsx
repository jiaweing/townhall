"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { MagicalBackground } from "@/components/magical-background";

export function WelcomeLetter() {
  const [showEnvelope, setShowEnvelope] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);

    const checkAndShow = () => {
      const hasSeenWelcome = localStorage.getItem("townhall-welcome-seen");
      if (!hasSeenWelcome) {
        // Delay slightly to ensure smooth entry
        setTimeout(() => setShowEnvelope(true), 500);
      }
    };

    const hasSeenOnboarding = document.cookie
      .split("; ")
      .find((row) => row.trim().startsWith("townhall-onboarding-seen="));

    if (hasSeenOnboarding) {
      checkAndShow();
    } else {
      const handleOnboardingComplete = () => {
        checkAndShow();
      };
      window.addEventListener(
        "townhall-onboarding-complete",
        handleOnboardingComplete
      );
      return () => {
        window.removeEventListener(
          "townhall-onboarding-complete",
          handleOnboardingComplete
        );
      };
    }
  }, []);

  const handleOpenLetter = () => {
    setShowEnvelope(false);
    setShowLetter(true);
    localStorage.setItem("townhall-welcome-seen", "true");
  };

  const handleClose = () => {
    setShowLetter(false);
  };

  if (!hasMounted) return null;

  return (
    <div>
      <motion.div
        animate={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <MagicalBackground
          className="z-[70]"
          pulse={!showLetter}
          show={showLetter || showEnvelope}
        />
      </motion.div>

      <AnimatePresence mode="wait">
        {showEnvelope && (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/50 p-4 backdrop-blur-md"
            exit={{ opacity: 0, scale: 0.9, rotate: -5 }}
            initial={{ opacity: 0 }}
            key="envelope"
            transition={{ duration: 0.5 }}
          >
            <motion.h1
              animate={{
                y: [0, -15, 0],
                opacity: 1,
              }}
              className="mb-12 text-center font-black text-4xl text-white tracking-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] md:text-6xl"
              initial={{ y: 20, opacity: 0 }}
              transition={{
                y: {
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 0.5,
                },
                opacity: { duration: 0.8, ease: "easeOut", delay: 0.2 },
              }}
            >
              You have a mail!
            </motion.h1>

            <button
              aria-label="Open Mail"
              className="group relative transform cursor-pointer outline-none transition-all hover:scale-110 focus:outline-none active:scale-95"
              onClick={handleOpenLetter}
            >
              <motion.div
                animate={{ y: ["-25%", "0%", "-25%"] }}
                className="relative"
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                <Image
                  alt="New Mail"
                  className="h-32 w-32 object-contain drop-shadow-2xl md:h-48 md:w-48"
                  height={192}
                  priority
                  src="/assets/icons/Smilies/Love Letter.png"
                  width={192}
                />
              </motion.div>
              <div className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 text-nowrap font-bold text-shadow text-white opacity-0 transition-opacity group-hover:opacity-100">
                Click to open
              </div>
            </button>
          </motion.div>
        )}

        {showLetter && (
          <>
            <motion.div
              animate={{ opacity: 1 }}
              className="fixed inset-0 z-[65] bg-black/50 backdrop-blur-sm"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              key="letter-backdrop"
              transition={{ duration: 0.3 }}
            />
            <motion.div
              animate={{ opacity: 1 }}
              className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center p-4"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              key="letter-overlay"
              transition={{ duration: 0.3 }}
            >
              <motion.div
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: -1,
                  y: [0, -10, 0],
                }}
                className="pointer-events-auto relative w-full overflow-hidden rounded-xl bg-background shadow-2xl ring-6 ring-ring/10 sm:max-w-md"
                exit={{
                  opacity: 0,
                  y: 100,
                  rotate: 20,
                  scale: 0.5,
                  transition: { duration: 0.6, ease: "easeIn" },
                }}
                initial={{ opacity: 0, scale: 0.9, rotate: -1 }}
                key="letter"
                transition={{
                  y: {
                    duration: 6,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  },
                  opacity: { duration: 0.3 },
                  scale: { duration: 0.3 },
                  rotate: { duration: 0.3 },
                }}
              >
                <div className="relative flex min-h-[500px] w-full flex-col overflow-hidden bg-background">
                  {/* Dashed Bottom Fade Grid */}
                  <div
                    className="pointer-events-none absolute inset-0 z-0"
                    style={{
                      backgroundImage: `
                      linear-gradient(to right, var(--border) 1px, transparent 1px),
                      linear-gradient(to bottom, var(--border) 1px, transparent 1px)
                    `,
                      backgroundSize: "20px 20px",
                      backgroundPosition: "0 0, 0 0",
                      maskImage: `
                      repeating-linear-gradient(
                        to right,
                        black 0px,
                        black 3px,
                        transparent 3px,
                        transparent 8px
                      ),
                      repeating-linear-gradient(
                        to bottom,
                        black 0px,
                        black 3px,
                        transparent 3px,
                        transparent 8px
                      ),
                      radial-gradient(ellipse 100% 80% at 50% 100%, black 50%, transparent 90%)
                    `,
                      WebkitMaskImage: `
                      repeating-linear-gradient(
                        to right,
                        black 0px,
                        black 3px,
                        transparent 3px,
                        transparent 8px
                      ),
                      repeating-linear-gradient(
                        to bottom,
                        black 0px,
                        black 3px,
                        transparent 3px,
                        transparent 8px
                      ),
                      radial-gradient(ellipse 100% 80% at 50% 100%, black 50%, transparent 90%)
                    `,
                      maskComposite: "intersect",
                      WebkitMaskComposite: "source-in",
                    }}
                  />

                  <div className="relative z-10 border-b p-4 text-center text-foreground">
                    <div className="font-serif text-2xl tracking-wide">
                      A Letter from the Founders
                    </div>
                  </div>
                  <div className="relative z-10 flex-1 space-y-4 overflow-y-auto p-6 text-foreground leading-relaxed">
                    <p>Greetings, Traveler!</p>
                    <p>
                      Welcome to Townhall. We've built this space with a simple
                      dream: to bring people together in a way that feels
                      genuine, fun, and truly yours.
                    </p>
                    <p>
                      This isn't just another platform; it's a playground for
                      your community. Whether you're planning the next big
                      event, sharing your latest creation, or just hanging out,
                      we want this to feel like home.
                    </p>
                    <p>
                      So go ahead, explore, break things (gently), and let us
                      know what you think. We're just getting started, and we're
                      so glad you're here for the ride.
                    </p>
                    <p className="mt-8 rotate-[-2deg] pr-4 text-right font-bold font-signature text-3xl">
                      — Jia Wei Ng
                    </p>

                    <div
                      className="mt-8 flex animate-pulse cursor-pointer items-center justify-center gap-2 pb-2 font-serif text-lg text-muted-foreground/60 transition-colors hover:text-foreground"
                      onClick={handleClose}
                    >
                      <span>—</span>
                      <span>♦</span>
                      <span className="tracking-widest">Tap to close</span>
                      <span>♦</span>
                      <span>—</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
