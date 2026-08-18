import { Star } from "lucide-react";

export function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? "fill-primary text-primary" : "text-muted-foreground/30"}`}
        />
      ))}
    </div>
  );
}

export function MatchBadge({ score }: { score: number }) {
  const cls = score >= 80 ? "match-score-high" : score >= 60 ? "match-score-medium" : "match-score-low";
  return (
    <span className={`font-display text-lg font-bold ${cls}`}>{score}%</span>
  );
}

export function SkillTag({ skill, removable, onRemove }: { skill: string; removable?: boolean; onRemove?: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-primary/15 text-primary border border-primary/30">
      {skill}
      {removable && (
        <button onClick={onRemove} className="ml-1 hover:text-destructive">×</button>
      )}
    </span>
  );
}

export function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`glass-hover p-6 ${className}`}>{children}</div>;
}

export function StatCard({ label, value, icon }: { label: string; value: string | number; icon: React.ReactNode }) {
  return (
    <GlassCard>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold font-display gradient-neon-text mt-1">{value}</p>
        </div>
        <div className="text-primary/60">{icon}</div>
      </div>
    </GlassCard>
  );
}
