import DashboardLayout from "@/components/DashboardLayout";
import { StatCard, GlassCard } from "@/components/SharedUI";
import { Briefcase, Users, CheckCircle, Bell, PlusCircle, Search } from "lucide-react";
import { Link } from "react-router-dom";

const notifications = [
  "5 new students match your last project by 90%!",
  "Ahmad submitted a final deliverable for 'Mobile App'.",
  "New applicant for 'Dashboard Analytics' — 88% match.",
  "Project 'Landing Page Redesign' deadline in 3 days.",
];

export default function EmployerDashboard() {
  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold mb-8 gradient-neon-text">Employer Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard label="Active Projects" value={4} icon={<Briefcase className="w-8 h-8" />} />
        <StatCard label="New Applicants" value={12} icon={<Users className="w-8 h-8" />} />
        <StatCard label="Completed Projects" value={18} icon={<CheckCircle className="w-8 h-8" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <GlassCard>
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" /> Smart Notifications
          </h2>
          <div className="space-y-3">
            {notifications.map((n, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 border border-border/50">
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 animate-pulse-glow" />
                <p className="text-sm text-muted-foreground">{n}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col items-center justify-center gap-4 py-12">
          <h2 className="font-semibold">Quick Actions</h2>
          <div className="flex gap-4">
            <Link
              to="/employer/post-project"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-neon text-primary-foreground font-medium text-sm neon-border"
            >
              <PlusCircle className="w-4 h-4" /> Post New Project
            </Link>
            <Link
              to="/employer/applicants"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-secondary/40 text-secondary font-medium text-sm hover:bg-secondary/10 transition-colors"
            >
              <Search className="w-4 h-4" /> Browse Applicants
            </Link>
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
