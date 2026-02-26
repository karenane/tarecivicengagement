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
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="px-4 py-3">
          <h1 className="text-lg font-bold text-foreground">Announcements</h1>
          <p className="text-xs text-muted-foreground">Official memorandums & updates</p>
        </div>
        {/* Filter */}
        <div className="px-4 pb-3 flex gap-2">
          {[
            { key: "all", label: "All", icon: Bell },
            { key: "national", label: "National", icon: Globe },
            { key: "state", label: "State", icon: Building },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as typeof filter)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all ${
                filter === f.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              <f.icon size={12} />
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Announcements List */}
      <div className="px-4 mt-3 space-y-3">
        {announcements.map((ann, i) => (
          <motion.div
            key={ann.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={`bg-card rounded-2xl border p-4 ${
              !ann.isRead ? "border-primary/30" : "border-border"
            }`}
          >
            <div className="flex items-start gap-3">
              {!ann.isRead && (
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
              )}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                    ann.level === "national"
                      ? "bg-primary/10 text-primary"
                      : "bg-secondary/10 text-secondary"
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
