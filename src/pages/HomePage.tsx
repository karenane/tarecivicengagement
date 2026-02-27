import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Share2, Plus, Image, FileText, Video, Send, Shield, ShieldAlert, ShieldCheck, Globe, Building, MapPin, Filter } from "lucide-react";
import { MOCK_POSTS } from "@/data/mockData";
import { useApp } from "@/context/AppContext";
import { Post } from "@/types";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type FilterType = "all" | "national" | "state" | "local";

const HomePage = () => {
  const { user } = useApp();
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [showCompose, setShowCompose] = useState(false);
  const [newPost, setNewPost] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredPosts = posts.filter(
    (p) => filter === "all" || p.level === filter
  );

  const toggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handlePost = () => {
    if (!newPost.trim()) return;
    const post: Post = {
      id: Date.now().toString(),
      author: user?.name || "You",
      authorAvatar: user?.name?.split(" ").map((n) => n[0]).join("").slice(0, 2) || "U",
      content: newPost,
      likes: 0,
      comments: 0,
      shares: 0,
      timestamp: "Just now",
      isLiked: false,
      type: "regular",
      level: "local",
    };
    setPosts((prev) => [post, ...prev]);
    setNewPost("");
    setShowCompose(false);
  };

  const getVerificationBadge = (post: Post) => {
    if (post.type !== "verification") return null;
    const config = {
      verified: { icon: ShieldCheck, label: "Verified", className: "bg-primary/10 text-primary" },
      disputed: { icon: ShieldAlert, label: "Disputed", className: "bg-accent/20 text-accent-foreground" },
      pending: { icon: Shield, label: "Pending", className: "bg-muted text-muted-foreground" },
    };
    const c = config[post.verificationStatus || "pending"];
    return (
      <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${c.className}`}>
        <c.icon size={10} />
        {c.label}
      </span>
    );
  };

  const filters: { key: FilterType; label: string; icon: typeof Globe }[] = [
    { key: "all", label: "All", icon: Filter },
    { key: "national", label: "National", icon: Globe },
    { key: "state", label: "State", icon: Building },
    { key: "local", label: "Local", icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-foreground">Tare</h1>
            <p className="text-[10px] text-muted-foreground tracking-wide uppercase">Development Reimagined</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
            {user?.name?.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </div>
        </div>
        {/* Filters */}
        <div className="px-4 pb-3 flex gap-2 overflow-x-auto no-scrollbar">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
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

      {/* Compose */}
      {showCompose && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="bg-card border-b border-border"
        >
          <div className="p-4 space-y-3">
            <Textarea
              placeholder="Share your thoughts with the community..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              className="min-h-[100px] bg-background resize-none"
              autoFocus
            />
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                  <Image size={16} />
                </button>
                <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                  <Video size={16} />
                </button>
                <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                  <FileText size={16} />
                </button>
              </div>
              <Button onClick={handlePost} size="sm" className="rounded-full px-5">
                <Send size={14} className="mr-1" /> Post
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Join Conversation CTA */}
      <div className="px-4 py-3">
        <button
          onClick={() => setShowCompose(!showCompose)}
          className="w-full bg-card rounded-2xl p-4 flex items-center gap-3 border border-border"
        >
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Plus size={20} className="text-primary" />
          </div>
          <span className="text-muted-foreground text-sm">Share something with your community...</span>
        </button>
      </div>

      {/* Posts Feed */}
      <div className="px-4 space-y-3">
        {filteredPosts.map((post, i) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`bg-card rounded-2xl p-4 border ${
              post.type === "verification"
                ? "border-primary/30 ring-1 ring-primary/10"
                : "border-border"
            }`}
          >
            {/* Verification badge */}
            {post.type === "verification" && (
              <div className="flex items-center gap-2 mb-3">
                {getVerificationBadge(post)}
                <span className="text-[10px] text-muted-foreground uppercase font-medium">
                  Citizen Verification
                </span>
              </div>
            )}

            {/* Author */}
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                post.type === "verification"
                  ? "bg-primary/10 text-primary"
                  : "bg-secondary text-secondary-foreground"
              }`}>
                {post.authorAvatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm text-foreground">{post.author}</p>
                  {post.level && (
                    <span className="text-[9px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded-full uppercase font-medium">
                      {post.level}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{post.timestamp}</p>
              </div>
            </div>

            {/* Content */}
            <p className="text-sm text-foreground leading-relaxed mb-3">{post.content}</p>

            {/* Media preview for verification posts */}
            {post.type === "verification" && post.mediaUrl && (
              <div className="mb-3 rounded-xl overflow-hidden border border-border">
                <img src={post.mediaUrl} alt="Verification media" className="w-full h-48 object-cover" />
                {post.mediaType === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-foreground/50 flex items-center justify-center">
                      <Video size={20} className="text-background" />
                    </div>
                  </div>
                )}
              </div>
            )}

            {post.type === "verification" && !post.mediaUrl && post.mediaType === "video" && (
              <div className="mb-3 rounded-xl bg-muted h-48 flex items-center justify-center border border-border">
                <div className="text-center">
                  <Video size={32} className="text-muted-foreground mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Video evidence attached</p>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-6 pt-2 border-t border-border">
              <button
                onClick={() => toggleLike(post.id)}
                className="flex items-center gap-1.5 text-sm"
              >
                <Heart
                  size={18}
                  className={post.isLiked ? "fill-destructive text-destructive" : "text-muted-foreground"}
                />
                <span className={post.isLiked ? "text-destructive" : "text-muted-foreground"}>
                  {post.likes}
                </span>
              </button>
              <button className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MessageCircle size={18} />
                <span>{post.comments}</span>
              </button>
              <button className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Share2 size={18} />
                <span>{post.shares}</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
};

export default HomePage;
