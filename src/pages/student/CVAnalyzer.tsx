import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Zap,
  FileText,
  LayoutDashboard,
  Target,
  Map,
  Home,
  Upload,
  Edit3,
  Plus,
  Trash2,
  Sparkles,
} from "lucide-react";

export default function CVAnalyzer() {
  const navigate = useNavigate();

  
  const [skills, setSkills] = useState([
    "React.js",
    "TypeScript",
    "Tailwind CSS",
    "Next.js",
    "Node.js",
    "JavaScript",
  ]);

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
            onClick={() => navigate("/student/dashboard")}
          />
          <SidebarItem
            icon={<FileText size={20} />}
            label="CV Analyzer"
            active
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
        </nav>

        <div className="pt-4 border-t border-white/10 space-y-2">
          <SidebarItem
            icon={<Home size={18} />}
            label="Home"
            onClick={() => navigate("/")}
          />
        </div>
      </aside>

      
      <main className="flex-1 relative p-10 overflow-y-auto">
        
        <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          
          <header className="mb-10 text-left">
            <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-purple-600 bg-clip-text text-transparent inline-block tracking-tight">
              CV Analysis Results
            </h1>
            <p className="text-white/90 mt-3 text-lg font-medium leading-relaxed">
              We've extracted your data. You can{" "}
              <span className="text-cyan-400 font-bold">edit</span> or{" "}
              <span className="text-purple-400 font-bold">add</span> more
              details below.
            </p>
          </header>

          <div className="space-y-8">
            
            <section className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:border-white/20 transition-all">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
                  <Edit3 size={18} /> Personal Info
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputGroup label="Full Name" value="Deema Fayez Alsoufi" />
                <InputGroup
                  label="Professional Title"
                  value="Junior Front-end Developer"
                />
                <InputGroup label="Email" value="deema.alsoufi@example.com" />
                <InputGroup label="Location" value="Amman, Jordan" />
              </div>
            </section>

            
            <section className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:border-white/20 transition-all">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-purple-400 flex items-center gap-2">
                  <Plus size={18} /> Skills & Expertise
                </h2>
                <button className="text-[10px] bg-white/10 px-4 py-2 rounded-lg hover:bg-cyan-500 hover:text-black transition-all font-black uppercase tracking-widest">
                  Add New Skill
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-4 py-2 bg-black/40 border border-white/10 rounded-xl group hover:border-cyan-500/50 transition-all"
                  >
                    <span className="text-sm font-bold text-gray-200">
                      {skill}
                    </span>
                    <Trash2
                      size={14}
                      className="text-gray-600 hover:text-red-500 cursor-pointer transition-colors"
                    />
                  </div>
                ))}
              </div>
            </section>

            
            <section className="bg-white/[0.02] border border-dashed border-white/20 rounded-3xl p-10 text-center hover:border-cyan-500/40 transition-all group">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Upload
                  className="text-gray-400 group-hover:text-cyan-400 transition-colors"
                  size={28}
                />
              </div>
              <h3 className="text-lg font-bold mb-2">
                Want to change your CV?
              </h3>
              <p className="text-sm text-gray-500 mb-6 italic">
                Upload a new version to re-analyze your data
              </p>
              <button className="px-8 py-3 bg-white text-black font-black rounded-xl hover:bg-cyan-400 transition-all shadow-xl">
                Upload New PDF
              </button>
            </section>

            
            <div className="flex justify-end gap-4 pb-10">
              <button
                onClick={() => navigate("/student/dashboard")}
                className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-black rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                Save Changes <Sparkles size={18} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


function SidebarItem({ icon, label, active = false, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all border ${active ? "bg-cyan-500/10 text-cyan-400 border-cyan-400/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]" : "text-gray-500 border-transparent hover:text-white hover:bg-white/5"}`}
    >
      {icon}{" "}
      <span className="font-bold text-[11px] uppercase tracking-wide">
        {label}
      </span>
    </button>
  );
}


function InputGroup({ label, value }: any) {
  return (
    <div className="space-y-2 group">
      <label className="text-[10px] font-black text-gray-500 group-hover:text-cyan-400 uppercase tracking-widest block ml-1 transition-colors">
        {label}
      </label>
      <input
        defaultValue={value}
        className="w-full bg-black/40 border border-white/5 rounded-xl py-3 px-4 text-white focus:border-cyan-400 focus:bg-black/60 outline-none transition-all font-medium"
      />
    </div>
  );
}
