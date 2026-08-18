import DashboardLayout from "@/components/DashboardLayout";
import { GlassCard } from "@/components/SharedUI";

const applications = [
  { id: 1, project: "E-Commerce Mobile App", company: "TechJo", date: "2026-03-20", status: "Accepted" },
  { id: 2, project: "Data Analytics Dashboard", company: "DataStar", date: "2026-03-25", status: "Pending" },
  { id: 3, project: "DevOps Pipeline Setup", company: "CloudBase", date: "2026-03-28", status: "Rejected" },
  { id: 4, project: "Landing Page Redesign", company: "BrandJO", date: "2026-04-01", status: "Pending" },
];

const statusColors: Record<string, string> = {
  Accepted: "text-green-400 bg-green-400/10 border-green-400/30",
  Pending: "text-primary bg-primary/10 border-primary/30",
  Rejected: "text-destructive bg-destructive/10 border-destructive/30",
};

export default function MyApplications() {
  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold mb-8 gradient-neon-text">My Applications</h1>
      <GlassCard className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="text-left py-3 px-4 font-medium">Project</th>
              <th className="text-left py-3 px-4 font-medium">Company</th>
              <th className="text-left py-3 px-4 font-medium">Date</th>
              <th className="text-left py-3 px-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {applications.map(a => (
              <tr key={a.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                <td className="py-3 px-4 font-medium">{a.project}</td>
                <td className="py-3 px-4 text-muted-foreground">{a.company}</td>
                <td className="py-3 px-4 text-muted-foreground">{a.date}</td>
                <td className="py-3 px-4">
                  <span className={`text-xs px-3 py-1 rounded-full border ${statusColors[a.status]}`}>
                    {a.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </DashboardLayout>
  );
}
