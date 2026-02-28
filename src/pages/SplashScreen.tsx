import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const slides = [
  {
    image: "/images/splash-1.png",
    title: "Bridge the Gap",
    subtitle: "Connecting citizens and government for transparent, accountable governance.",
  },
  {
    image: "/images/splash-2.png",
    title: "Propose & Verify",
    subtitle: "Submit development projects and verify government-led initiatives in your community.",
  },
  {
    image: "/images/splash-3.png",
    title: "Stay Informed",
    subtitle: "Access national updates, state memorandums, and real-time civic information.",
  },
];

interface Props {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: Props) => {
  const [current, setCurrent] = useState(0);

  const next = () => {
    if (current < 2) setCurrent(current + 1);
    else onComplete();
  };

  return (
    <div className="min-h-screen bg-foreground flex flex-col relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 flex flex-col"
        >
          {/* Full-bleed image with dark overlay */}
          <div className="relative h-[60vh] overflow-hidden">
            <img
              src={slides[current].image}
              alt={slides[current].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[hsl(var(--foreground))]" />
          </div>

          {/* Content over dark background */}
          <div className="flex-1 px-6 -mt-4 flex flex-col relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <img src="/images/tare-logo.png" alt="Taré" className="h-10 rounded-lg" />
                <div>
                  <h2 className="text-lg font-bold text-white leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Taré
                  </h2>
                  <p className="text-[10px] font-medium text-white/50 tracking-widest uppercase">
                    Development Reimagined
                  </p>
                </div>
              </div>
              <h1 className="text-4xl font-bold text-white leading-tight tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {slides[current].title}
              </h1>
              <p className="text-white/60 mt-3 leading-relaxed text-[15px]">
                {slides[current].subtitle}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom controls */}
      <div className="px-6 pb-10 pt-4 flex items-center justify-between relative z-20">
        {/* Dots */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-primary" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          {current < 2 && (
            <button
              onClick={onComplete}
              className="text-sm text-white/50 font-medium"
            >
              Skip
            </button>
          )}
          <Button
            onClick={next}
            className="rounded-full px-6 h-12 text-sm font-semibold gap-1"
          >
            {current === 2 ? "Get Started" : "Next"}
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
