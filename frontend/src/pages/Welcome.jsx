import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck, Zap } from "lucide-react";
import Logo from "../components/Logo";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative flex flex-col font-sans overflow-hidden bg-slate-900">
      {/* Background Image & Overlay */}
      <img
        src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1920&q=80"
        alt="Healthcare Professional"
        className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/95 backdrop-blur-[2px]"></div>

      {/* Header / Nav */}
      <header className="relative z-10 w-full px-8 py-8 flex justify-between items-center max-w-7xl mx-auto">
        <Logo size={32} textColor="text-white" />
        <div className="hidden sm:flex items-center gap-4">
          <button
            onClick={() => navigate("/login")}
            className="px-6 py-2.5 text-white font-medium hover:text-purple-300 transition-colors"
          >
            Log In
          </button>
          <button
            onClick={() => navigate("/register")}
            className="px-6 py-2.5 bg-white text-slate-900 font-bold rounded-full hover:bg-purple-50 transition-all shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5"
          >
            Sign Up Free
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center px-6 text-center max-w-5xl mx-auto pb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 text-purple-300 font-semibold text-sm mb-10 border border-purple-500/30 backdrop-blur-md shadow-[0_0_15px_rgba(168,85,247,0.2)]">
          <Zap size={16} className="text-purple-400" />
          Welcome to the future of healthcare
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-8 leading-[1.1]">
          <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-indigo-400 drop-shadow-sm">
            Healthcare Planning.
          </span>
        </h1>

        <p className="text-slate-300 text-lg md:text-xl max-w-2xl leading-relaxed mb-12">
          Take the guesswork out of your medical expenses with highly accurate insurance charge estimates based on your personal health metrics.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto px-4">
          <button
            onClick={() => navigate("/register")}
            className="group relative flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-full transition-all shadow-[0_0_30px_rgba(147,51,234,0.4)] hover:shadow-[0_0_40px_rgba(147,51,234,0.6)] hover:-translate-y-1 text-lg overflow-hidden"
          >
            <div className="absolute inset-0 w-1/4 h-full bg-white/20 transform skew-x-12 -ml-20 group-hover:translate-x-[500px] transition-transform duration-700 ease-out"></div>
            Create Free Account <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => navigate("/login")}
            className="flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-full transition-all backdrop-blur-md hover:-translate-y-1 text-lg"
          >
            Log In to Account
          </button>
        </div>

        <div className="mt-16 flex flex-wrap justify-center items-center gap-6 text-sm font-medium text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-emerald-400" />
            Secure & Private
          </div>
          <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-slate-600"></div>
          <div className="flex items-center gap-2">
            <Zap size={18} className="text-amber-400" />
            Instant AI Predictions
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full p-6 text-center text-slate-500 text-sm">
        By continuing, you agree to our <a href="#" className="text-purple-400 hover:text-purple-300 hover:underline transition-colors">Terms of Service</a> and <a href="#" className="text-purple-400 hover:text-purple-300 hover:underline transition-colors">Privacy Policy</a>.
      </footer>
    </div>
  );
}

export default Welcome;
