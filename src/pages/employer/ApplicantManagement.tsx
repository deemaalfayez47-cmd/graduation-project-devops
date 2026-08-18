import DashboardLayout from "@/components/DashboardLayout";
import { GlassCard, MatchBadge, SkillTag, StarRating } from "@/components/SharedUI";
import { Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const applicants = [
  { id: 1, name: "Ahmad Al-Masri", match: 95, skills: ["React", "TypeScript", "Node.js"], rating: 4.8 },
  { id: 2, name: "Sara Khalil", match: 88, skills: ["React", "Python", "SQL"], rating: 4.5 },
  { id: 3, name: "Omar Haddad", match: 75, skills: ["Java", "Git", "Docker"], rating: 4.2 },
  { id: 4, name: "Lina Nasser", match: 62, skills: ["React", "CSS", "Figma"], rating: 3.8 },
  { id: 5, name: "Khaled Zain", match: 50, skills: ["Python", "SQL"], rating: 4.0 },
];

export default function ApplicantManagement() {
  const [filterRating, setFilterRating] = useState(false);
  const filtered = filterRating ? applicants.filter(a => a.rating >= 4) : applicants;

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl font-bold gradient-neon-text">Applicant Management — AI Ranked</h1>
        <button
          onClick={() => setFilterRating(!filterRating)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
            filterRating ? "bg-primary/15 text-primary border-primary/40" : "border-border text-muted-foreground hover:text-foreground"
          }`}
        >
          <Filter className="w-4 h-4" /> Rating &gt; 4 Stars
        </button>
      </div>

      <div className="space-y-4">
        {filtered.sort((a, b) => b.match - a.match).map(a => (
          <Link to="/employer/applicant-detail" key={a.id}>
            <GlassCard className="flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full gradient-neon flex items-center justify-center font-display font-bold text-primary-foreground text-sm">
                  {a.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h3 className="font-semibold">{a.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <StarRating rating={Math.round(a.rating)} />
                    <span className="text-xs text-muted-foreground">({a.rating})</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {a.skills.map(s => <SkillTag key={s} skill={s} />)}
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Match</p>
                <MatchBadge score={a.match} />
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>
    </DashboardLayout>
  );
}
