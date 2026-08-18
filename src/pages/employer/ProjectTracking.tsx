import DashboardLayout from "@/components/DashboardLayout";
import { GlassCard } from "@/components/SharedUI";
import { Activity, Clock, Upload } from "lucide-react";

const activeProjects = [
  { id: 1, title: "E-Commerce Mobile App", student: "Ahmad Al-Masri", status: "Execution", progress: 65 },
  { id: 2, title: "Data Analytics Dashboard", student: "Sara Khalil", status: "Nearing Completion", progress: 90 },
  { id: 3, title: "API Integration Service", student: "Omar Haddad", status: "Execution", progress: 40 },
];

export default function ProjectTracking() {
  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold mb-8 gradient-neon-text">Active Projects Tracking</h1>

      <div className="space-y-4">
        {activeProjects.map(p => (
          <GlassCard key={p.id}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{p.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">Assigned to: {p.student}</p>
              </div>
              <div className="flex items-center gap-2">
                {p.status === "Nearing Completion" ? (
                  <Clock className="w-4 h-4 text-secondary" />
                ) : (
                  <Activity className="w-4 h-4 text-primary" />
                )}
                <span className={`text-xs px-3 py-1 rounded-full border ${
                  p.status === "Nearing Completion"
                    ? "text-secondary bg-secondary/10 border-secondary/30"
                    : "text-primary bg-primary/10 border-primary/30"
                }`}>
                  {p.status}
                </span>
              </div>
              <div className="w-48">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-display font-bold text-primary">{p.progress}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full gradient-neon" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
              <button className="flex items-center gap-1 px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors">
                <Upload className="w-4 h-4" /> Final Submission
              </button>
            </div>
          </GlassCard>
        ))}
      </div>
    </DashboardLayout>
  );
}
