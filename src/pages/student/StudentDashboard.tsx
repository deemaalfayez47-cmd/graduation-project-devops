import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Target,
  Map,
  Briefcase,
  Star,
  TrendingUp,
  Zap,
  Clock,
  Sparkles,
  ClipboardList,
  Home,
  ArrowRightLeft,
  Bell,
  Search,
} from "lucide-react";

export default function StudentDashboard() {
  const navigate = useNavigate();

  const skills = [
    {
      name: "Front-end (React/Next.js)",
      progress: 80,
      color: "from-cyan-400 to-blue-600",
    },
    {
      name: "Back-end (Node.js/Python)",
      progress: 40,
      color: "from-purple-500 to-pink-500",
    },
    { name: "UI/UX Design", progress: 65, color: "from-amber-400 to-red-500" },
  ];

  return (
    <div className="flex min-h-screen bg-[#030303] text-white font-sans overflow-hidden text-left">
      
      <aside className="w-fit min-w-[220px] border-r border-white/5 bg-black/40 backdrop-blur-3xl flex flex-col p-6 shrink-0 z-50">
        <div
          className="flex items-center gap-3 mb-10 px-2 cursor-pointer group"
          onClick={() => navigate("/")}
        >
          <Zap className="w-5 h-5 text-cyan-400 fill-cyan-400" />
          <span className="text-xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent italic tracking-tighter">
            SkillBridge
          </span>
        </div>

        <nav className="space-y-2 flex-1">
          <SidebarItem
            icon={<LayoutDashboard size={20} />}
            label="Dashboard"
            active
            onClick={() => navigate("/student/dashboard")}
          />
          <SidebarItem
            icon={<FileText size={20} />}
            label="CV Analyzer"
            onClick={() => navigate("/student/cv-analyzer")}
          />
          <SidebarItem
            icon={<Target size={20} />}
            label="Smart Matching"
            onClick={() => navigate("/student/matching")}
          />
          <SidebarItem
            icon={<Map size={20} />}
            label="Learning Roadmap"
            onClick={() => navigate("/student/roadmap")}
          />
          <SidebarItem
            icon={<ClipboardList size={20} />}
            label="My Applications"
            onClick={() => navigate("/student/applications")}
          />
        </nav>

        <div className="pt-4 border-t border-white/10 space-y-2">
          <SidebarItem
            icon={<ArrowRightLeft size={18} />}
            label="Switch"
            onClick={() => navigate("/employer/dashboard")}
          />
          <SidebarItem
            icon={<Home size={18} />}
            label="Home"
            onClick={() => navigate("/")}
          />
        </div>
      </aside>

      
      <main className="flex-1 relative p-10 overflow-y-auto">
        
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-cyan-600/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto">
          
          <header className="mb-12 flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-purple-600 bg-clip-text text-transparent inline-block tracking-tight">
                Student Dashboard
              </h1>
              <p className="text-gray-400 mt-2 font-medium">
                Welcome back,{" "}
                <span className="text-cyan-400 font-bold">Deema</span>
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/student/cv-analyzer")}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-black rounded-xl shadow-[0_10px_30px_rgba(6,182,212,0.3)] hover:scale-105 transition-all flex items-center gap-2"
              >
                Update CV <Zap className="w-4 h-4 fill-current" />
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <StatCard
              icon={<Briefcase className="text-cyan-400" />}
              label="Applied"
              value="12"
            />
            <StatCard
              icon={<Star className="text-purple-400" />}
              label="Score"
              value="A+"
            />
            <StatCard
              icon={<TrendingUp className="text-pink-400" />}
              label="Views"
              value="128"
            />
            <StatCard
              icon={<Search className="text-emerald-400" />}
              label="Matches"
              value="24"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <section className="bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-sm">
                <h2 className="text-xl font-bold mb-8 flex items-center gap-2 text-cyan-400">
                  <Zap size={20} /> Skill Analysis
                </h2>
                <div className="space-y-8">
                  {skills.map((skill) => (
                    <div key={skill.name} className="space-y-3">
                      <div className="flex justify-between text-sm font-bold uppercase tracking-wider">
                        <span className="text-gray-400">{skill.name}</span>
                        <span className="text-white">{skill.progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${skill.color}`}
                          style={{ width: `${skill.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
            <div className="bg-[#080808] border border-white/10 rounded-[2.5rem] p-8 shadow-xl">
              <h2 className="text-lg font-bold mb-8 text-purple-400 flex items-center gap-2">
                <Clock size={18} /> Activity
              </h2>
              <div className="space-y-6">
                <ActivityItem text="CV Analyzed" time="2h ago" active />
                <ActivityItem text="Job Applied" time="1d ago" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Components Helper
function SidebarItem({ icon, label, active = false, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all border ${
        active
          ? "bg-cyan-500/10 text-cyan-400 border-cyan-400/20"
          : "text-gray-500 border-transparent hover:text-white hover:bg-white/5"
      }`}
    >
      {icon}{" "}
      <span className="font-bold text-xs uppercase tracking-wide">{label}</span>
    </button>
  );
}

function StatCard({ icon, label, value }: any) {
  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-3xl flex items-center justify-between hover:border-white/20 transition-all group">
      <div>
        <p className="text-gray-500 text-[9px] font-black uppercase mb-1 tracking-widest">
          {label}
        </p>
        <h3 className="text-2xl font-black">{value}</h3>
      </div>
      <div className="p-3 bg-black/40 rounded-xl border border-white/5">
        {icon}
      </div>
    </div>
  );
}

function ActivityItem({ text, time, active = false }: any) {
  return (
    <div className="flex gap-4 items-start">
      <div
        className={`w-2 h-2 mt-1.5 rounded-full ${
          active ? "bg-cyan-400 shadow-[0_0_10px_cyan]" : "bg-gray-800"
        }`}
      />
      <div>
        <p
          className={`text-sm ${active ? "text-white font-bold" : "text-gray-500 font-medium"}`}
        >
          {text}
        </p>
        <span className="text-[9px] text-gray-700 font-black block mt-1 uppercase">
          {time}
        </span>
      </div>
    </div>
  );
}
