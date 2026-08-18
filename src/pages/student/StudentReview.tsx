import DashboardLayout from "@/components/DashboardLayout";
import { GlassCard } from "@/components/SharedUI";
import { Star, MessageSquare, Award } from "lucide-react";
import { useState } from "react";

export default function StudentReview() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold mb-8 gradient-neon-text">Project Completion & Review</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-primary" /> Rate the Company
          </h2>
          {!submitted ? (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">How was your experience working with <strong>TechJo</strong>?</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(i => (
                  <button key={i} onClick={() => setRating(i)}>
                    <Star className={`w-8 h-8 transition-colors ${i <= rating ? "fill-primary text-primary" : "text-muted-foreground/30"}`} />
                  </button>
                ))}
              </div>
              <textarea
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="Leave a comment..."
                className="w-full h-24 px-4 py-3 rounded-lg bg-input border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring resize-none"
              />
              <button
                onClick={() => setSubmitted(true)}
                className="px-6 py-2.5 rounded-lg gradient-neon text-primary-foreground text-sm font-medium neon-border"
              >
                Submit Review
              </button>
            </div>
          ) : (
            <div className="text-center py-8">
              <MessageSquare className="w-10 h-10 text-green-400 mx-auto mb-3" />
              <p className="font-semibold">Thank you for your review!</p>
            </div>
          )}
        </GlassCard>

        <GlassCard>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-secondary" /> Employer Rating Received
          </h2>
          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground mb-3">TechJo rated your work:</p>
            <div className="flex justify-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className={`w-7 h-7 ${i <= 4 ? "fill-secondary text-secondary" : "text-muted-foreground/30"}`} />
              ))}
            </div>
            <p className="text-lg font-display font-bold gradient-neon-text">4.0 / 5.0</p>
            <p className="text-sm text-muted-foreground mt-2">"Great work, delivered on time. Would hire again!"</p>
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
