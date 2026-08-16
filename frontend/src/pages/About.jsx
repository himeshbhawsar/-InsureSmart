import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Brain, Database, Shield, Activity, Users, Lightbulb } from "lucide-react";
function About() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />
      {}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1920&q=80"
            alt="Modern Medical Healthcare"
            className="w-full h-full object-cover"
          />
          {}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50/90 via-slate-50/70 to-slate-50" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Predicting the Future of <span className="text-purple-600">Healthcare</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-700 mb-8 font-light max-w-3xl mx-auto">
            Empowering individuals with AI-driven insights for accurate medical insurance estimation.
          </p>
        </div>
      </section>
      <main className="flex-1 w-full">
        {}
        <section className="py-20 px-6 lg:px-12 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-medium text-sm">
                <Lightbulb size={16} /> Our Mission
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 leading-tight">
                Democratizing Healthcare Financial Planning
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                InsureSmart was born out of a simple idea: everyone deserves transparency when it comes to healthcare costs. We've built a platform that bridges the gap between complex medical billing and everyday financial planning.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                By leveraging state-of-the-art Machine Learning algorithms, we instantly analyze personal health factors to provide you with highly accurate estimates for medical insurance charges, ensuring you're never caught off guard.
              </p>
            </div>
            <div className="lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
                  alt="Medical Professional"
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-purple-500/10 rounded-2xl pointer-events-none"></div>
              </div>
            </div>
          </div>
        </section>
        {}
        <section className="py-20 px-6 lg:px-12 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
               <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-50">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
                  alt="Data Analysis"
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div className="lg:w-1/2 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium text-sm">
                <Brain size={16} /> Core Technology
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 leading-tight">
                Powered by Advanced Machine Learning
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Our core prediction engine isn't just a simple calculator. It's trained on vast amounts of historical medical billing data. By analyzing multiple dependent variables like Age, BMI, Smoking status, and Region, our regression model outputs an estimated insurance charge tailored specifically to your profile.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                  <div className="bg-purple-100 p-3 rounded-lg text-purple-600">
                    <Database size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">Robust Stack</h3>
                    <p className="text-sm text-slate-500">React.js, Flask, MongoDB</p>
                  </div>
                </div>
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                  <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                    <Shield size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">Data Privacy</h3>
                    <p className="text-sm text-slate-500">Secure & confidential</p>
                  </div>
                </div>
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                  <div className="bg-emerald-100 p-3 rounded-lg text-emerald-600">
                    <Activity size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">High Accuracy</h3>
                    <p className="text-sm text-slate-500">Scikit-learn ML Library</p>
                  </div>
                </div>
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                  <div className="bg-amber-100 p-3 rounded-lg text-amber-600">
                    <Users size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">User Centric</h3>
                    <p className="text-sm text-slate-500">Fast & intuitive UI</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
export default About;
