import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Logo size={16} textColor="text-slate-500" />
          <span>&copy; {new Date().getFullYear()} Machine Learning Insurance Prediction.</span>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium text-slate-500">
          <Link to="/home" className="hover:text-purple-600 transition-colors">Home</Link>
          <Link to="/about" className="hover:text-purple-600 transition-colors">About</Link>
          <Link to="/predict" className="hover:text-purple-600 transition-colors">Predict</Link>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
