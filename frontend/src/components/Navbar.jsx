import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl shadow-xl">
      <div className="site-container flex flex-col gap-4 md:flex-row md:justify-between md:items-center py-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="rounded-3xl bg-emerald-100 px-4 py-2 text-emerald-800 font-semibold shadow-sm">
            HealthCare+
          </div>
          {auth.isAuthenticated && (
            <span className="text-sm text-slate-600">Welcome, {auth.user?.name}</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-slate-700 font-medium">
          <Link to="/" className="transition duration-300 hover:text-emerald-600 hover:underline">Home</Link>
          <Link to="/doctors" className="transition duration-300 hover:text-emerald-600 hover:underline">Doctors</Link>
          <Link to="/symptom" className="transition duration-300 hover:text-emerald-600 hover:underline">Symptom Checker</Link>
          {auth.isAuthenticated ? (
            <>
              <Link to="/dashboard" className="transition duration-300 hover:text-emerald-600 hover:underline">Dashboard</Link>
              <button
                onClick={handleLogout}
                className="rounded-full bg-red-500 px-4 py-2 text-white transition duration-300 hover:bg-red-600 hover:-translate-y-0.5"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="transition duration-300 hover:text-emerald-600 hover:underline">Login</Link>
              <Link
                to="/signup"
                className="btn-primary hover:shadow-2xl"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;