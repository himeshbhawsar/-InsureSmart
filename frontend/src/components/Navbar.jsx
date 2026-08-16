import { Link, useNavigate } from "react-router-dom";
import Logo from "./Logo";
function Navbar() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };
  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center hover:opacity-90 transition-opacity">
            <Link to="/home">
              <Logo size={24} textColor="text-slate-900" />
            </Link>
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/home" className="text-slate-600 hover:text-purple-600 font-medium transition-colors">
              Home
            </Link>
            <Link to="/about" className="text-slate-600 hover:text-purple-600 font-medium transition-colors">
              About
            </Link>
            <Link to="/predict" className="text-slate-600 hover:text-purple-600 font-medium transition-colors">
              Prediction
            </Link>
            <Link to="/profile" className="text-slate-600 hover:text-purple-600 font-medium transition-colors">
              Profile
            </Link>
            <button
              onClick={logout}
              className="ml-4 px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;
