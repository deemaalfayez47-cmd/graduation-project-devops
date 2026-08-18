import DashboardLayout from "@/components/DashboardLayout";
import { GlassCard } from "@/components/SharedUI";
import { Star, Send } from "lucide-react";
import { useState } from "react";

const categories = ["Quality", "Communication", "Timeliness"];

export default function EmployerRating() {
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const setRating = (cat: string, val: number) => {
    setRatings({ ...ratings, [cat]: val });
  };

  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold mb-8 gradient-neon-text">End Project & Rate Student</h1>

      <GlassCard className="max-w-xl">
        {!submitted ? (
          <div className="space-y-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Project</p>
              <p className="font-semibold">E-Commerce Mobile App</p>
              <p className="text-sm text-muted-foreground mt-1">Student: Ahmad Al-Masri</p>
            </div>

            {categories.map(cat => (
              <div key={cat}>
                <p className="text-sm font-medium mb-2">{cat}</p>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(i => (
                    <button key={i} onClick={() => setRating(cat, i)}>
                      <Star className={`w-7 h-7 transition-colors ${i <= (ratings[cat] || 0) ? "fill-primary text-primary" : "text-muted-foreground/30"}`} />
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div>
              <p className="text-sm font-medium mb-2">Final Comment</p>
              <textarea
                value={comment}
                onChange={e => setComment(e.target.value)}
                className="w-full h-24 px-4 py-3 rounded-lg bg-input border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring resize-none"
                placeholder="Share your feedback..."
              />
            </div>

            <button
              onClick={() => setSubmitted(true)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl gradient-neon text-primary-foreground font-semibold neon-border"
            >
              <Send className="w-4 h-4" /> Submit Rating & Close Project
            </button>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full gradient-neon flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-primary-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Rating Submitted!</h2>
            <p className="text-muted-foreground text-sm">Project has been closed successfully.</p>
          </div>
        )}
      </GlassCard>
    </DashboardLayout>
  );
}
