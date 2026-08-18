import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Zap,
  Mail,
  Lock,
  User,
  GraduationCap,
  Building2,
  Sparkles,
} from "lucide-react";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<"student" | "employer">("student");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "student") {
      navigate("/student/dashboard");
    } else {
      navigate("/employer/dashboard");
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-600/20 blur-[140px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-600/20 blur-[140px] rounded-full animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-indigo-500/10 blur-[100px] rounded-full" />

      
      <div
        className="absolute top-8 left-10 z-50 flex items-center gap-2 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <div className="p-2 bg-white/5 border border-white/10 rounded-xl backdrop-blur-md">
          <Zap className="w-6 h-6 text-cyan-400 fill-cyan-400" />
        </div>
        <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
          <span className="text-cyan-400">Skill</span>Bridge
        </span>
      </div>

      <div className="w-full max-w-md z-10">
        <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-10 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <header className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
              <Sparkles size={12} className="text-yellow-500" /> AI-Powered
              Marketplace
            </div>
            <h2 className="text-4xl font-black bg-gradient-to-br from-white via-white to-white/40 bg-clip-text text-transparent">
              {isLogin ? "Welcome Back" : "Join the Future"}
            </h2>
          </header>

          
          <div className="flex gap-3 p-1.5 bg-black/40 rounded-2xl mb-8 border border-white/5 shadow-inner">
            <button
              onClick={() => setRole("student")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all duration-500 font-bold text-sm ${
                role === "student"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <GraduationCap size={18} /> Student
            </button>
            <button
              onClick={() => setRole("employer")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all duration-500 font-bold text-sm ${
                role === "employer"
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(147,51,234,0.3)]"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <Building2 size={18} /> Company
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="group relative">
                <User className="absolute left-4 top-4 w-5 h-5 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                <input
                  required
                  type="text"
                  placeholder={
                    role === "student" ? "Your Full Name" : "Company Legal Name"
                  }
                  className="w-full bg-white/[0.05] border border-white/10 rounded-2xl py-4 px-12 text-white focus:border-cyan-400/50 focus:bg-white/[0.08] outline-none transition-all placeholder:text-gray-600"
                />
              </div>
            )}

            <div className="group relative">
              <Mail className="absolute left-4 top-4 w-5 h-5 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
              <input
                required
                type="email"
                placeholder="Work Email Address"
                className="w-full bg-white/[0.05] border border-white/10 rounded-2xl py-4 px-12 text-white focus:border-cyan-400/50 focus:bg-white/[0.08] outline-none transition-all placeholder:text-gray-600"
              />
            </div>

            <div className="group relative text-left">
              <Lock className="absolute left-4 top-4 w-5 h-5 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
              <input
                required
                type="password"
                placeholder="Secure Password"
                className="w-full bg-white/[0.05] border border-white/10 rounded-2xl py-4 px-12 text-white focus:border-cyan-400/50 focus:bg-white/[0.08] outline-none transition-all placeholder:text-gray-600"
              />
            </div>

            <button
              type="submit"
              className={`w-full py-4 mt-4 font-black text-sm uppercase tracking-widest rounded-2xl transition-all hover:scale-[1.03] active:scale-[0.98] shadow-2xl ${
                role === "student"
                  ? "bg-white text-black hover:bg-cyan-400"
                  : "bg-purple-600 text-white hover:bg-purple-500"
              }`}
            >
              {isLogin ? `Enter Workspace` : `Get Started`}
            </button>
          </form>

          <div className="mt-10 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-gray-500 hover:text-white text-[13px] transition-all font-semibold"
            >
              {isLogin ? (
                <span>
                  New here?{" "}
                  <span className="text-cyan-400 underline underline-offset-4 ml-1">
                    Create an account
                  </span>
                </span>
              ) : (
                <span>
                  Already a member?{" "}
                  <span className="text-purple-400 underline underline-offset-4 ml-1">
                    Log in now
                  </span>
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
