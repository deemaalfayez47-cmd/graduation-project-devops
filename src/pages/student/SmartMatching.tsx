import DashboardLayout from "@/components/DashboardLayout";
import { GlassCard, MatchBadge, SkillTag } from "@/components/SharedUI";
import { StarRating } from "@/components/SharedUI";
import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    id: 1, title: "E-Commerce Mobile App", company: "TechJo", companyRating: 4,
    match: 92, skills: ["React", "TypeScript", "Node.js"], missing: [],
    type: "Freelance",
  },
  {
    id: 2, title: "Data Analytics Dashboard", company: "DataStar", companyRating: 5,
    match: 85, skills: ["React", "SQL", "Python"], missing: ["Python"],
    type: "Internship",
  },
  {
    id: 3, title: "DevOps Pipeline Setup", company: "CloudBase", companyRating: 3,
    match: 60, skills: ["Docker", "Kubernetes", "Git"], missing: ["Docker", "Kubernetes"],
    type: "Freelance",
  },
  {
    id: 4, title: "Landing Page Redesign", company: "BrandJO", companyRating: 4,
    match: 95, skills: ["React", "TypeScript", "CSS"], missing: [],
    type: "Freelance",
  },
];

export default function SmartMatching() {
  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold mb-8 gradient-neon-text">Smart Matching — Projects</h1>
      <div className="space-y-4">
        {projects.sort((a, b) => b.match - a.match).map(p => (
          <GlassCard key={p.id}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-secondary/20 text-secondary border border-secondary/30">
                    {p.type}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm text-muted-foreground">{p.company}</span>
                  <StarRating rating={p.companyRating} />
                </div>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {p.skills.map(s => <SkillTag key={s} skill={s} />)}
                </div>
                {p.missing.length > 0 && (
                  <div className="flex items-center gap-2 mt-2 text-sm">
                    <AlertTriangle className="w-4 h-4 text-neon-pink" />
                    <span className="text-muted-foreground">
                      You have {p.skills.length - p.missing.length} required skills, but missing{" "}
                      <span className="text-neon-pink font-medium">{p.missing.length} skill{p.missing.length > 1 ? "s" : ""} ({p.missing.join(", ")})</span>
                    </span>
                    <Link to="/student/roadmap" className="text-primary text-xs hover:underline ml-1">
                      Learn →
                    </Link>
                  </div>
                )}
              </div>
              <div className="flex flex-col items-center gap-2">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Match Score</p>
                <MatchBadge score={p.match} />
                <button className="mt-2 px-5 py-2 rounded-lg gradient-neon text-primary-foreground text-sm font-medium neon-border">
                  Apply
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </DashboardLayout>
  );
}
