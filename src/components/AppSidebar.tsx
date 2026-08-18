import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, FileText, Target, Map, ClipboardList, Star,
  Building2, PlusCircle, Users, Eye, Activity, Award, LogOut, Home, Zap
} from "lucide-react";

const studentLinks = [
  { to: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/student/cv-analyzer", label: "CV Analyzer", icon: FileText },
  { to: "/student/matching", label: "Smart Matching", icon: Target },
  { to: "/student/roadmap", label: "Learning Roadmap", icon: Map },
  { to: "/student/applications", label: "My Applications", icon: ClipboardList },
  { to: "/student/review", label: "Rate & Review", icon: Star },
];

const employerLinks = [
  { to: "/employer/dashboard", label: "Dashboard", icon: Building2 },
  { to: "/employer/post-project", label: "Post Project", icon: PlusCircle },
  { to: "/employer/applicants", label: "Applicants", icon: Users },
  { to: "/employer/applicant-detail", label: "Applicant Detail", icon: Eye },
  { to: "/employer/tracking", label: "Active Projects", icon: Activity },
  { to: "/employer/rating", label: "Rate & Review", icon: Award },
];

export default function AppSidebar() {
  const location = useLocation();
  const isEmployer = location.pathname.startsWith("/employer");
  const links = isEmployer ? employerLinks : studentLinks;
  const role = isEmployer ? "Employer" : "Student";

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass border-r border-border flex flex-col z-50">
      <Link to="/" className="flex items-center gap-2 p-5 border-b border-border">
        <Zap className="w-6 h-6 text-primary" />
        <span className="font-display text-sm font-bold gradient-neon-text">SkillBridge</span>
      </Link>

      <div className="px-4 py-3">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">{role} Portal</span>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {links.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200",
              location.pathname === to
                ? "bg-primary/15 text-primary neon-border"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            )}
          >
            <Icon className="w-4 h-4" />
            {label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-border space-y-2">
        <Link
          to={isEmployer ? "/student/dashboard" : "/employer/dashboard"}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
        >
          <Building2 className="w-4 h-4" />
          Switch to {isEmployer ? "Student" : "Employer"}
        </Link>
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
        >
          <Home className="w-4 h-4" />
          Home
        </Link>
      </div>
    </aside>
  );
}
