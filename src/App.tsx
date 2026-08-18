import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";


import LandingPage from "./pages/LandingPage";
import Auth from "./pages/Auth";
import StudentDashboard from "./pages/student/StudentDashboard";
import CVAnalyzer from "./pages/student/CVAnalyzer";
import SmartMatching from "./pages/student/SmartMatching";
import LearningRoadmap from "./pages/student/LearningRoadmap";
import MyApplications from "./pages/student/MyApplications";
import StudentReview from "./pages/student/StudentReview";


import EmployerDashboard from "./pages/employer/EmployerDashboard";
import PostProject from "./pages/employer/PostProject";
import ApplicantManagement from "./pages/employer/ApplicantManagement";
import ApplicantDetail from "./pages/employer/ApplicantDetail";
import ProjectTracking from "./pages/employer/ProjectTracking";
import EmployerRating from "./pages/employer/EmployerRating";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<Auth />} />

          
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/cv-analyzer" element={<CVAnalyzer />} />
          <Route path="/student/matching" element={<SmartMatching />} />
          <Route path="/student/roadmap" element={<LearningRoadmap />} />
          <Route path="/student/applications" element={<MyApplications />} />
          <Route path="/student/review" element={<StudentReview />} />

         
          <Route path="/employer/dashboard" element={<EmployerDashboard />} />
          <Route path="/employer/post-project" element={<PostProject />} />
          <Route
            path="/employer/applicants"
            element={<ApplicantManagement />}
          />
          <Route
            path="/employer/applicant-detail"
            element={<ApplicantDetail />}
          />
          <Route path="/employer/tracking" element={<ProjectTracking />} />
          <Route path="/employer/rating" element={<EmployerRating />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
