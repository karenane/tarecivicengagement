import { useState } from "react";
import { motion } from "framer-motion";
import { MOCK_PROPOSALS } from "@/data/mockData";
import { Proposal } from "@/types";
import { Check, X, Clock, Plus, ChevronRight, Shield, AlertTriangle } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const OngoingPage = () => {
  const [proposals, setProposals] = useState<Proposal[]>(MOCK_PROPOSALS);
  const [votedIds, setVotedIds] = useState<Set<string>>(new Set());
  const [confirmAgainst, setConfirmAgainst] = useState<string | null>(null);
  const [reason, setReason] = useState("");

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

  const handleVoteAgainstClick = (id: string) => {
    setReason("");
    setConfirmAgainst(id);
  };

  const handleConfirmAgainst = () => {
    if (confirmAgainst && reason.trim().length >= 10) {
      handleVote(confirmAgainst, false);
      setConfirmAgainst(null);
      setReason("");
    }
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
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold text-foreground">Ongoing</h1>
          <Button size="sm" variant="outline" className="rounded-full text-xs gap-1">
            <Plus size={14} /> Submit Proposal
          </Button>
        </div>
      </div>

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
                        onClick={() => handleVoteAgainstClick(proposal.id)}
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

      {/* Vote Against Confirmation Dialog */}
      <AlertDialog open={!!confirmAgainst} onOpenChange={(open) => !open && setConfirmAgainst(null)}>
        <AlertDialogContent className="max-w-[90vw] rounded-2xl">
          <AlertDialogHeader>
            <div className="mx-auto w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-2">
              <AlertTriangle size={24} className="text-destructive" />
            </div>
            <AlertDialogTitle className="text-center">Vote Against This Project?</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              Voting against a development project affects your community. Please provide a valid reason (at least 10 characters) so your feedback can be reviewed constructively.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="mt-2">
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Why are you voting against this project? (e.g., budget concerns, environmental impact, better alternatives exist...)"
              className="w-full min-h-[100px] rounded-xl border border-border bg-muted/50 p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
            />
            <p className={`text-[10px] mt-1 ${reason.trim().length >= 10 ? 'text-secondary' : 'text-muted-foreground'}`}>
              {reason.trim().length}/10 characters minimum
            </p>
          </div>
          <AlertDialogFooter className="flex-row gap-2">
            <AlertDialogCancel className="flex-1 rounded-xl mt-0">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmAgainst}
              disabled={reason.trim().length < 10}
              className="flex-1 rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:opacity-50"
            >
              Submit Vote Against
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <BottomNav />
    </div>
  );
};

export default OngoingPage;