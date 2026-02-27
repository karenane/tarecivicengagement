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
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 flex flex-col"
        >
          {/* Image */}
          <div className="relative h-[55vh] overflow-hidden">
            <img
              src={slides[current].image}
              alt={slides[current].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          </div>

          {/* Content */}
          <div className="flex-1 px-6 pt-6 flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <img src="/images/tare-logo.png" alt="Taré" className="h-10 mb-1" />
              <p className="text-xs font-medium text-muted-foreground tracking-wide">
                Development Reimagined
              </p>
              <h1 className="text-3xl font-bold text-foreground leading-tight">
                {slides[current].title}
              </h1>
              <p className="text-muted-foreground mt-3 leading-relaxed">
                {slides[current].subtitle}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom controls */}
      <div className="px-6 pb-10 pt-4 flex items-center justify-between">
        {/* Dots */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-primary" : "w-2 bg-muted"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          {current < 2 && (
            <button
              onClick={onComplete}
              className="text-sm text-muted-foreground font-medium"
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
