import DashboardLayout from "@/components/DashboardLayout";
import { GlassCard } from "@/components/SharedUI";
import { BookOpen, ExternalLink, Play } from "lucide-react";

const roadmapItems = [
  {
    skill: "Docker",
    resources: [
      { title: "Docker for Beginners — Full Course", platform: "YouTube", url: "#", type: "Video" },
      { title: "Introduction to Containers", platform: "Coursera", url: "#", type: "Course" },
      { title: "Docker Official Docs", platform: "Docker.com", url: "#", type: "Docs" },
    ],
  },
  {
    skill: "Python",
    resources: [
      { title: "Python for Everybody", platform: "Coursera", url: "#", type: "Course" },
      { title: "Automate the Boring Stuff", platform: "YouTube", url: "#", type: "Video" },
    ],
  },
  {
    skill: "Kubernetes",
    resources: [
      { title: "Kubernetes Crash Course", platform: "YouTube", url: "#", type: "Video" },
      { title: "CKA Certification Prep", platform: "Udemy", url: "#", type: "Course" },
    ],
  },
];

export default function LearningRoadmap() {
  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold mb-2 gradient-neon-text">Learning Roadmap</h1>
      <p className="text-muted-foreground text-sm mb-8">Curated resources to fill your skill gaps and boost your match scores.</p>

      <div className="space-y-8">
        {roadmapItems.map(item => (
          <div key={item.skill}>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-primary" />
              <h2 className="font-display text-lg font-semibold">{item.skill}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {item.resources.map(r => (
                <GlassCard key={r.title} className="flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-secondary font-medium uppercase">{r.type}</span>
                    <h3 className="text-sm font-semibold mt-1 mb-2">{r.title}</h3>
                    <p className="text-xs text-muted-foreground">{r.platform}</p>
                  </div>
                  <a href={r.url} className="inline-flex items-center gap-1 text-primary text-xs mt-3 hover:underline">
                    {r.type === "Video" ? <Play className="w-3 h-3" /> : <ExternalLink className="w-3 h-3" />}
                    Open Resource
                  </a>
                </GlassCard>
              ))}
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
