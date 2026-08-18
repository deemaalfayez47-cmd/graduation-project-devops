import DashboardLayout from "@/components/DashboardLayout";
import { GlassCard, SkillTag } from "@/components/SharedUI";
import { useState } from "react";
import { Plus } from "lucide-react";

export default function PostProject() {
  const [skills, setSkills] = useState<string[]>(["Java", "Python"]);
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold mb-8 gradient-neon-text">Post New Project</h1>
      <GlassCard className="max-w-2xl">
        <div className="space-y-5">
          <div>
            <label className="text-sm font-medium text-muted-foreground block mb-1.5">Project Title</label>
            <input className="w-full px-4 py-2.5 rounded-lg bg-input border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring" placeholder="e.g. Mobile App Development" />
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground block mb-1.5">Description</label>
            <textarea className="w-full h-28 px-4 py-2.5 rounded-lg bg-input border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring resize-none" placeholder="Describe the project scope..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-1.5">Duration</label>
              <input className="w-full px-4 py-2.5 rounded-lg bg-input border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring" placeholder="e.g. 3 months" />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-1.5">Type</label>
              <select className="w-full px-4 py-2.5 rounded-lg bg-input border border-border text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
                <option>Internship</option>
                <option>Freelance Project</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground block mb-1.5">Required Skills (Keywords)</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {skills.map(s => (
                <SkillTag key={s} skill={s} removable onRemove={() => setSkills(skills.filter(x => x !== s))} />
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={newSkill}
                onChange={e => setNewSkill(e.target.value)}
                onKeyDown={e => e.key === "Enter" && addSkill()}
                className="flex-1 px-4 py-2 rounded-lg bg-input border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                placeholder="Add a skill..."
              />
              <button onClick={addSkill} className="px-4 py-2 rounded-lg gradient-neon text-primary-foreground text-sm neon-border">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
          <button className="w-full py-3 rounded-xl gradient-neon text-primary-foreground font-semibold neon-border">
            Publish Project
          </button>
        </div>
      </GlassCard>
    </DashboardLayout>
  );
}
