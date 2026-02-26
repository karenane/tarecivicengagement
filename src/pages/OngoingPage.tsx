import { useState } from "react";
import { motion } from "framer-motion";
import { MOCK_PROPOSALS } from "@/data/mockData";
import { Proposal } from "@/types";
import { Check, X, Clock, Plus, ChevronRight, Shield } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const OngoingPage = () => {
  const [proposals, setProposals] = useState<Proposal[]>(MOCK_PROPOSALS);
  const [votedIds, setVotedIds] = useState<Set<string>>(new Set());

  const handleVote = (id: string, voteFor: boolean) => {
    if (votedIds.has(id)) return;
    setVotedIds((prev) => new Set(prev).add(id));
    setProposals((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              votesFor: voteFor ? p.votesFor + 1 : p.votesFor,
              votesAgainst: !voteFor ? p.votesAgainst + 1 : p.votesAgainst,
              totalVotes: p.totalVotes + 1,
            }
          : p
      )
    );
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "active": return "bg-secondary/10 text-secondary";
      case "pending": return "bg-warning/10 text-warning";
      case "closed": return "bg-muted text-muted-foreground";
      default: return "";
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold text-foreground">Ongoing</h1>
          <Button size="sm" variant="outline" className="rounded-full text-xs gap-1">
            <Plus size={14} /> Submit Proposal
          </Button>
        </div>
      </div>

      {/* Verification Banner */}
      <div className="px-4 pt-3">
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <Shield size={20} className="text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">Verification Status</p>
            <p className="text-xs text-muted-foreground">Verified citizen • Eligible to vote</p>
          </div>
          <ChevronRight size={16} className="text-muted-foreground" />
        </div>
      </div>

      {/* Proposals */}
      <div className="px-4 mt-4 space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Active Proposals</h3>
        {proposals.map((proposal, i) => {
          const forPercent = proposal.totalVotes > 0 ? (proposal.votesFor / proposal.totalVotes) * 100 : 0;
          const hasVoted = votedIds.has(proposal.id);

          return (
            <motion.div
              key={proposal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-2xl border border-border p-4"
            >
              <div className="flex items-start justify-between mb-2">
                <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${getStatusStyle(proposal.status)}`}>
                  {proposal.status}
                </span>
                <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <Clock size={10} /> {proposal.deadline}
                </span>
              </div>
              <h4 className="font-bold text-foreground text-sm mb-1">{proposal.title}</h4>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{proposal.description}</p>
              <span className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{proposal.category}</span>

              {/* Voting */}
              {proposal.status === "active" && (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-secondary font-medium">{forPercent.toFixed(0)}% For</span>
                    <span className="text-muted-foreground">{proposal.totalVotes.toLocaleString()} votes</span>
                  </div>
                  <Progress value={forPercent} className="h-2 bg-muted" />

                  {!hasVoted ? (
                    <div className="flex gap-2 mt-3">
                      <Button
                        size="sm"
                        className="flex-1 rounded-xl text-xs gap-1"
                        onClick={() => handleVote(proposal.id, true)}
                      >
                        <Check size={14} /> Vote For
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 rounded-xl text-xs gap-1"
                        onClick={() => handleVote(proposal.id, false)}
                      >
                        <X size={14} /> Vote Against
                      </Button>
                    </div>
                  ) : (
                    <p className="text-xs text-secondary font-medium mt-3 text-center">✓ Vote recorded</p>
                  )}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <BottomNav />
    </div>
  );
};

export default OngoingPage;
