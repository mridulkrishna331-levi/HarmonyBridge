// client/src/components/Navbar.jsx
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Hide navbar on landing page for a cleaner hero
  if (pathname === "/") return null;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navLink = (to, label) => (
    <Link
      to={to}
      className={`text-sm font-medium transition-colors ${
        pathname === to ? "text-primary" : "text-white/60 hover:text-white"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 bg-dark/80 backdrop-blur border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-2">
          <span className="text-2xl">🎵</span>
          <span className="font-bold text-white">HarmonyBridge</span>
        </Link>

        {/* Nav Links */}
        {user && (
          <div className="hidden md:flex items-center gap-6">
            {navLink("/dashboard", "Dashboard")}
            {navLink("/explore", "Explore")}
            {navLink("/quests", "Jam Quests")}
          </div>
        )}

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link to={`/profile/${user._id}`} className="flex items-center gap-2 group">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm font-bold">
                  {user.name?.[0]?.toUpperCase()}
                </div>
                <span className="text-sm text-white/70 group-hover:text-white hidden md:block">
                  {user.name}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                className="text-sm text-white/40 hover:text-white transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-white/60 hover:text-white">Log in</Link>
              <Link to="/register" className="btn-primary text-sm py-1.5 px-4">
                Join Free
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
