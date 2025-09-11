import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  async function logout() {
    try {
      await api.post("/api/logout");
      localStorage.removeItem('user');
      setUser(null);
      navigate('/');
      alert("Logout berhasil");
    } catch (err) {
      console.error("Logout error:", err);
      // Force logout even if API call fails
      localStorage.removeItem('user');
      setUser(null);
      navigate('/');
    }
  }

  return (
    <nav className="bg-gray-800 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center space-x-6">
            <Link to="/" className="text-xl font-bold hover:text-gray-300">
              Web Event Dinda
            </Link>
            <Link to="/" className="hover:text-gray-300 transition-colors">
              Kegiatan
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-sm">
                  Halo, <span className="font-semibold">{user.name}</span>
                </span>
                <Link to="/dashboard" className="hover:text-gray-300 transition-colors">
                  Dashboard
                </Link>
                <button 
                  onClick={logout}
                  className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-gray-300 transition-colors">
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm transition-colors"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
