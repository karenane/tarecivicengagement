import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { COUNTRIES } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronRight, ChevronLeft, MapPin, User, Globe, Building } from "lucide-react";

const steps = ["name", "country", "state", "lga"] as const;

const Onboarding = () => {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [lga, setLga] = useState("");
  const [countrySearch, setCountrySearch] = useState("");
  const navigate = useNavigate();
  const { setUser, setIsOnboarded } = useApp();

  const selectedCountry = COUNTRIES.find((c) => c.name === country);
  const selectedState = selectedCountry?.states.find((s) => s.name === state);
  const filteredCountries = COUNTRIES.filter((c) =>
    c.name.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const canProceed = () => {
    if (step === 0) return name.trim().length >= 2;
    if (step === 1) return country !== "";
    if (step === 2) return state !== "";
    if (step === 3) return lga !== "";
    return false;
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setUser({ name, country, state, lga, joinedDate: new Date().toLocaleDateString() });
      setIsOnboarded(true);
      navigate("/home");
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const stepIcons = [User, Globe, Building, MapPin];
  const stepTitles = ["What's your name?", "Select your country", "Select your state", "Select your local government"];
  const stepSubtitles = [
    "Let's get to know you",
    "We'll show you relevant civic info",
    "Narrow down to your region",
    "Almost there! Pick your LGA",
  ];

  const CurrentIcon = stepIcons[step];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top bar with logo */}
      <div className="px-6 pt-8 pb-2 flex items-center gap-3">
        <img src="/images/tare-logo.png" alt="Taré" className="h-8 rounded-md" />
        <div>
          <h2 className="text-sm font-bold text-foreground leading-none">Taré</h2>
          <p className="text-[9px] text-muted-foreground tracking-widest uppercase">Development Reimagined</p>
        </div>
      </div>

      {/* Progress */}
      <div className="px-6 pt-4 pb-4">
        <div className="flex gap-2">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                i <= step ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Back button */}
      {step > 0 && (
        <button onClick={handleBack} className="px-6 py-2 self-start flex items-center gap-1 text-muted-foreground text-sm">
          <ChevronLeft size={16} /> Back
        </button>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3 }}
          className="flex-1 px-6 flex flex-col"
        >
          {/* Header */}
          <div className="py-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
              <CurrentIcon className="text-primary" size={28} />
            </div>
            <h1 className="text-2xl font-bold text-foreground">{stepTitles[step]}</h1>
            <p className="text-muted-foreground mt-1">{stepSubtitles[step]}</p>
          </div>

          {/* Content */}
          <div className="flex-1">
            {step === 0 && (
              <Input
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-lg h-14 bg-card"
                autoFocus
              />
            )}

            {step === 1 && (
              <div className="space-y-3">
                <Input
                  placeholder="Search country..."
                  value={countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  className="h-12 bg-card"
                  autoFocus
                />
                <div className="space-y-2 max-h-[50vh] overflow-y-auto">
                  {filteredCountries.map((c) => (
                    <button
                      key={c.code}
                      onClick={() => { setCountry(c.name); setState(""); setLga(""); }}
                      className={`w-full text-left px-4 py-3.5 rounded-xl transition-all ${
                        country === c.name ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
                      }`}
                    >
                      <span className="font-medium">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && selectedCountry && (
              <div className="space-y-2 max-h-[60vh] overflow-y-auto">
                {selectedCountry.states.map((s) => (
                  <button
                    key={s.name}
                    onClick={() => { setState(s.name); setLga(""); }}
                    className={`w-full text-left px-4 py-3.5 rounded-xl transition-all ${
                      state === s.name ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
                    }`}
                  >
                    <span className="font-medium">{s.name}</span>
                  </button>
                ))}
              </div>
            )}

            {step === 3 && selectedState && (
              <div className="space-y-2 max-h-[60vh] overflow-y-auto">
                {selectedState.lgas.map((l) => (
                  <button
                    key={l}
                    onClick={() => setLga(l)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl transition-all ${
                      lga === l ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
                    }`}
                  >
                    <span className="font-medium">{l}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* CTA */}
      <div className="px-6 pb-8 pt-4">
        <Button
          onClick={handleNext}
          disabled={!canProceed()}
          className="w-full h-14 text-base font-semibold rounded-2xl"
          size="lg"
        >
          {step === 3 ? "Get Started" : "Continue"}
          <ChevronRight size={18} className="ml-1" />
        </Button>
      </div>
    </div>
  );
};

export default Onboarding;
