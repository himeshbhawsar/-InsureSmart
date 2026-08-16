import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { BrainCircuit, Zap, ShieldCheck, ArrowRight, Activity, HeartPulse } from "lucide-react";
function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />
      {}
      <section className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1920&q=80"
            alt="Doctor and Patient"
            className="w-full h-full object-cover"
          />
          {}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-50/95 via-slate-50/80 to-transparent md:bg-gradient-to-r md:from-slate-50/95 md:via-slate-50/70 md:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent" />
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-10 flex flex-col md:flex-row items-center">
          <div className="max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-100/80 backdrop-blur-sm text-purple-700 font-semibold text-sm mb-6 border border-purple-200">
              <Activity size={16} /> AI-Powered Estimation
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
              Smarter <span className="text-purple-600">Insurance</span><br/> Predictions.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 font-light leading-relaxed max-w-xl mx-auto md:mx-0">
              Take the guesswork out of healthcare costs. Our advanced Machine Learning models analyze your health profile to give you instant, accurate insurance estimates.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <Link
                to="/predict"
                className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
              >
                Get Started Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-full shadow-sm hover:shadow-md border border-slate-200 transition-all duration-300 text-lg text-center"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
      <main className="flex-1 w-full z-10 relative">
        {}
        <section className="py-24 px-6 lg:px-12 bg-slate-50">
          <div className="max-w-7xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Why Choose InsureSmart?
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              We combine cutting-edge technology with user-centric design to deliver a seamless experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {}
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="w-14 h-14 bg-purple-50 group-hover:bg-purple-600 text-purple-600 group-hover:text-white rounded-xl flex items-center justify-center mb-6 transition-colors duration-300">
                <BrainCircuit size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3">
                Machine Learning
              </h3>
              <p className="text-slate-500 leading-relaxed">
                Intelligent insurance prediction using highly trained regression models based on real-world medical billing data.
              </p>
            </div>
            {}
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="w-14 h-14 bg-blue-50 group-hover:bg-blue-600 text-blue-600 group-hover:text-white rounded-xl flex items-center justify-center mb-6 transition-colors duration-300">
                <Zap size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3">
                Lightning Fast
              </h3>
              <p className="text-slate-500 leading-relaxed">
                Skip the long forms and waiting periods. Get your estimated insurance charges instantly with zero wait times.
              </p>
            </div>
            {}
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="w-14 h-14 bg-emerald-50 group-hover:bg-emerald-600 text-emerald-600 group-hover:text-white rounded-xl flex items-center justify-center mb-6 transition-colors duration-300">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3">
                Secure & Private
              </h3>
              <p className="text-slate-500 leading-relaxed">
                Your data privacy is our priority. Your account and medical details are protected using robust JWT authentication.
              </p>
            </div>
          </div>
        </section>
        {}
        <section className="py-20 px-6 lg:px-12 bg-purple-900 text-white relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute right-10 top-10 text-9xl"><HeartPulse size={400}/></div>
           </div>
           <div className="max-w-4xl mx-auto text-center relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to find out your estimate?</h2>
              <p className="text-lg text-purple-200 mb-10 max-w-2xl mx-auto">
                Join thousands of users who are taking control of their healthcare financial planning today.
              </p>
              <Link
                to="/predict"
                className="inline-block px-10 py-4 bg-white text-purple-900 font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-lg"
              >
                Get Started for Free
              </Link>
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
export default Home;
