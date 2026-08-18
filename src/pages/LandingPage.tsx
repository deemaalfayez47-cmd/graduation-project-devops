import { Link } from "react-router-dom";
import { Zap, ArrowRight } from "lucide-react";
import bridgeBg from "@/assets/bridge-bg.jpg";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black font-sans">
      
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000"
        style={{ backgroundImage: `url(${bridgeBg})` }}
      />
      
      <div className="absolute inset-0 bg-black/10" />

     
      <div className="absolute top-6 left-8 z-30 flex items-center gap-2">
        <Zap className="w-5 h-5 text-cyan-400 fill-cyan-400 animate-pulse" />
        <span className="font-display text-lg font-black leading-tight">
          <span className="text-purple-500">Skill</span>
          <span className="text-cyan-400">Bridge</span>
        </span>
      </div>

      
      <div className="absolute top-24 left-8 z-20 max-w-2xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold leading-tight drop-shadow-lg">
          <span className="text-white">Your </span>
          <span className="text-cyan-400">AI Pathway</span>

          <br />

          <span className="text-white mt-1 inline-block">to</span>
          <span className="text-cyan-400"> Professional Success</span>
        </h1>
      </div>

      
      <div className="absolute bottom-10 right-10 z-20">
        <div className="relative group">
         
          <div className="absolute -inset-1 rounded-full bg-purple-600 opacity-60 blur-lg group-hover:opacity-100 group-hover:blur-xl transition-all duration-300" />

         
          <Link
            to="/auth"
            className="relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-lg shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all transform hover:scale-105"
          >
            Start now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            
            <span className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-10"></span>
          </Link>
        </div>
      </div>
    </div>
  );
}
