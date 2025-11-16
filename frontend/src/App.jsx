import React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { HiOutlineHome } from "react-icons/hi";

function Navbar() {
  const nav = useNavigate();
  const token = localStorage.getItem("token");
  const logout = () => {
    localStorage.removeItem("token");
    nav("/");
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-rose-600"
        >
          <HiOutlineHome size={26} />
          <span>Airbnb Clone</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/create"
            className="btn bg-rose-500 text-white hover:bg-rose-600"
          >
            List your property
          </Link>
          {token ? (
            <>
              <button onClick={logout} className="btn border border-slate-200">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn">
                Login
              </Link>
              <Link to="/register" className="btn bg-rose-500 text-white">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-4 py-8">
        <Outlet />
      </main>
      <footer className="bg-white border-t mt-8">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-slate-600">
          Built with ❤️ — Demo Airbnb clone
        </div>
      </footer>
    </div>
  );
}
