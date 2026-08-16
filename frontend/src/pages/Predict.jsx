import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
function Predict() {
  const [form, setForm] = useState({
    age: "",
    sex: "male",
    bmi: "",
    children: "",
    smoker: "no",
    region: "southwest"
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  const predict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post("http://localhost:5000/api/predict", form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setResult(response.data.prediction);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Prediction failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight mb-4">
            Insurance Prediction
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Enter your details below to get an estimated health insurance charge using our AI model.
          </p>
        </div>
        <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-slate-200">
          <form onSubmit={predict} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Age</label>
                <input
                  type="number"
                  name="age"
                  placeholder="e.g. 35"
                  value={form.age}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Sex</label>
                <div className="relative">
                  <select
                    name="sex"
                    value={form.sex}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all appearance-none"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">BMI</label>
                <input
                  type="number"
                  step="0.1"
                  name="bmi"
                  placeholder="e.g. 25.5"
                  value={form.bmi}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Number of Children</label>
                <input
                  type="number"
                  name="children"
                  placeholder="e.g. 2"
                  value={form.children}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Smoker</label>
                <div className="relative">
                  <select
                    name="smoker"
                    value={form.smoker}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all appearance-none"
                  >
                    <option value="no">Non-Smoker</option>
                    <option value="yes">Smoker</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Region</label>
                <div className="relative">
                  <select
                    name="region"
                    value={form.region}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all appearance-none"
                  >
                    <option value="southwest">Southwest</option>
                    <option value="southeast">Southeast</option>
                    <option value="northwest">Northwest</option>
                    <option value="northeast">Northeast</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-6 bg-purple-600 hover:bg-purple-700 text-white text-lg font-bold rounded-xl shadow-md shadow-purple-600/20 transition-all disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-0.5"
              >
                {loading ? "Analyzing Profile..." : "Calculate Premium"}
              </button>
            </div>
          </form>
        </div>
        {result !== null && (
          <div className="mt-8 bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl p-1 shadow-lg shadow-purple-900/20 transform transition-all duration-500 animate-in fade-in slide-in-from-bottom-8">
            <div className="bg-white/10 backdrop-blur-xl rounded-[23px] p-8 sm:p-12 text-center text-white border border-white/20">
              <h2 className="text-xl sm:text-2xl font-medium text-purple-100 mb-4">
                Estimated Annual Premium
              </h2>
              <div className="text-5xl sm:text-7xl font-black tracking-tight drop-shadow-sm">
                <span className="text-purple-300 font-medium mr-2">₹</span>
                {result}
              </div>
              <p className="mt-6 text-purple-100/80 text-sm max-w-md mx-auto">
                This is an AI-generated estimate based on the details provided. Actual premiums may vary.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
export default Predict;
