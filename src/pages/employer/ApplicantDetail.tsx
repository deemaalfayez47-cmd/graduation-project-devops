import DashboardLayout from "@/components/DashboardLayout";
import { GlassCard, SkillTag, StarRating, MatchBadge } from "@/components/SharedUI";
import { Check, X, MessageSquare, Video } from "lucide-react";

export default function ApplicantDetail() {
  const applicant = {
    name: "Ahmad Al-Masri", match: 95, rating: 4.8,
    skills: ["React", "TypeScript", "Node.js", "Git", "SQL", "Tailwind CSS"],
    reviews: [
      { company: "DataStar", rating: 5, comment: "Exceptional work ethic, delivered ahead of schedule." },
      { company: "WebCraft", rating: 4, comment: "Great communicator, solid code quality." },
    ],
  };

  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold mb-8 gradient-neon-text">Applicant Deep Dive</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <GlassCard>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full gradient-neon flex items-center justify-center font-display font-bold text-primary-foreground text-xl">
                AM
              </div>
              <div>
                <h2 className="text-xl font-semibold">{applicant.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <StarRating rating={Math.round(applicant.rating)} />
                  <span className="text-sm text-muted-foreground">({applicant.rating})</span>
                </div>
              </div>
              <div className="ml-auto text-center">
                <p className="text-xs text-muted-foreground uppercase mb-1">Match</p>
                <MatchBadge score={applicant.match} />
              </div>
            </div>

            <h3 className="text-sm font-semibold text-primary mb-3">AI-Extracted Skills</h3>
            <div className="flex flex-wrap gap-2">
              {applicant.skills.map(s => <SkillTag key={s} skill={s} />)}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-semibold text-primary mb-4">Review History</h3>
            <div className="space-y-4">
              {applicant.reviews.map((r, i) => (
                <div key={i} className="p-4 rounded-lg bg-muted/30 border border-border/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">{r.company}</span>
                    <StarRating rating={r.rating} />
                  </div>
                  <p className="text-sm text-muted-foreground">"{r.comment}"</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div>
          <GlassCard>
            <h3 className="text-sm font-semibold text-primary mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg gradient-neon text-primary-foreground text-sm font-medium neon-border">
                <Check className="w-4 h-4" /> Accept
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-destructive/15 text-destructive border border-destructive/30 text-sm font-medium">
                <X className="w-4 h-4" /> Reject
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-muted/50 transition-colors">
                <MessageSquare className="w-4 h-4" /> Message
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-secondary/40 text-secondary text-sm font-medium hover:bg-secondary/10 transition-colors">
                <Video className="w-4 h-4" /> Request Interview
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
