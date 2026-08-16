import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Mail, Shield, Calendar, Activity, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
function Profile() {
  const [user, setUser] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const [profileResponse, predictionsResponse] = await Promise.all([
          axios.get("http://localhost:5000/api/profile", { headers: { Authorization: `Bearer ${token}` } }),
          axios.get("http://localhost:5000/api/predictions/user", { headers: { Authorization: `Bearer ${token}` } })
        ]);
        setUser(profileResponse.data);
        setPredictions(predictionsResponse.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-slate-200 border-t-purple-600 rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium">Loading profile...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] font-sans">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {user && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 flex flex-col items-center text-center sticky top-8">
                <div className="w-32 h-32 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-full p-1 mb-6 shadow-lg">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-5xl font-bold text-slate-800">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                </div>
                <h1 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">
                  {user.name}
                </h1>
                <p className="text-sm font-medium text-purple-600 bg-purple-50 px-3 py-1 rounded-full mb-6 capitalize inline-flex items-center gap-1.5">
                  <Shield size={14} /> {user.role}
                </p>
                <div className="w-full space-y-4 text-left">
                  <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-400 shadow-sm">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Email Address</p>
                      <p className="text-sm font-semibold text-slate-700">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-400 shadow-sm">
                      <Calendar size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Member Since</p>
                      <p className="text-sm font-semibold text-slate-700">{new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                    </div>
                  </div>
                </div>
                <Link to="/predict" className="mt-8 w-full bg-slate-900 hover:bg-slate-800 text-white py-3.5 rounded-2xl font-semibold transition-colors flex items-center justify-center gap-2">
                  New Prediction <ArrowRight size={18} />
                </Link>
              </div>
            </div>
            {}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 min-h-full">
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Your Activity</h2>
                    <p className="text-slate-500 text-sm mt-1">Recent medical insurance predictions</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600">
                    <Activity size={24} />
                  </div>
                </div>
                {predictions.length === 0 ? (
                  <div className="py-16 text-center">
                    <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Clock size={32} className="text-slate-300" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-700 mb-2">It's quiet here</h3>
                    <p className="text-slate-500">You haven't made any predictions yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {predictions.map((pred) => (
                      <div key={pred.id} className="p-5 rounded-2xl border border-slate-100 hover:border-purple-200 hover:shadow-md transition-all group flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
                        <div className="flex items-center gap-5 w-full sm:w-auto">
                          <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center flex-shrink-0 text-xl font-bold text-purple-600">
                            {pred.age}
                            <span className="text-xs font-normal text-slate-400 ml-0.5">y</span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-slate-800 capitalize">{pred.sex}</span>
                              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                              <span className="text-sm text-slate-600 font-medium">BMI: {pred.bmi}</span>
                              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                              <span className="text-sm text-slate-600 capitalize">{pred.region}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                              <Clock size={12} />
                              {new Date(pred.createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
                              {pred.smoker === "yes" && (
                                <>
                                  <span className="w-1 h-1 rounded-full bg-slate-300 ml-1"></span>
                                  <span className="text-rose-500 ml-1">Smoker</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-right w-full sm:w-auto">
                          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Estimate</p>
                          <p className="text-2xl font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
                            <span className="text-base font-medium text-slate-400 mr-1">₹</span>
                            {Number(pred.prediction).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
export default Profile;
