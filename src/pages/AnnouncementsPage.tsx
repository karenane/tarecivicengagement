import { useState } from "react";
import { motion } from "framer-motion";
import { MOCK_ANNOUNCEMENTS } from "@/data/mockData";
import { Bell, Building, Globe } from "lucide-react";
import BottomNav from "@/components/BottomNav";

const AnnouncementsPage = () => {
  const [filter, setFilter] = useState<"all" | "national" | "state">("all");
  const announcements = MOCK_ANNOUNCEMENTS.filter(
    (a) => filter === "all" || a.level === filter
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="px-5 pt-12 pb-2">
          <div className="flex items-center gap-3">
            <img src="/images/tare-logo.png" alt="Taré" className="h-7 rounded-md" />
            <div>
              <h1 className="text-lg font-bold text-foreground">Announcements</h1>
              <p className="text-[10px] text-muted-foreground tracking-wide uppercase">Official memorandums & updates</p>
            </div>
          </div>
        </div>
        <div className="px-5 py-3 flex gap-2">
          {[
            { key: "all", label: "All", icon: Bell },
            { key: "national", label: "National", icon: Globe },
            { key: "state", label: "State", icon: Building },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as typeof filter)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                filter === f.key
                  ? "bg-primary text-primary-foreground border-primary"
                  : "glass-card text-muted-foreground border-border"
              }`}
            >
              <f.icon size={12} />
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 mt-3 space-y-3">
        {announcements.map((ann, i) => (
          <motion.div
            key={ann.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={`glass-card-strong rounded-2xl p-4 ${
              !ann.isRead ? "ring-1 ring-primary/20" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              {!ann.isRead && (
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
              )}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                    ann.level === "national"
                      ? "bg-primary/10 text-primary"
                      : "bg-accent/20 text-accent-foreground"
                  }`}>
                    {ann.level}
                  </span>
                  <span className="text-[10px] text-muted-foreground">{ann.date}</span>
                </div>
                <h4 className="font-bold text-sm text-foreground mb-1">{ann.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{ann.content}</p>
                <p className="text-[10px] text-muted-foreground mt-2 font-medium">— {ann.source}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
};

export default AnnouncementsPage;
