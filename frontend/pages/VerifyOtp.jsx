import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api, { getCsrf } from "../api";

export default function VerifyOtp() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    
    try {
      await getCsrf();
      const res = await api.post("/api/verify-email", { email, otp });
      alert(res.data.message);
      navigate('/login');
    } catch (err) {
      if (err.response) {
        alert("Error: " + err.response.data.message);
      } else {
        alert("Network error");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold mb-4">Verifikasi OTP</h1>
      <div className="mb-4 text-sm text-gray-600">
        <p>Masukkan kode OTP 6 digit yang telah dikirim ke email Anda.</p>
      </div>
      
      <form onSubmit={submit} className="flex flex-col gap-3 w-80">
        <input 
          className="border p-2 rounded" 
          type="email"
          placeholder="Email" 
          value={email} 
          onChange={e=>setEmail(e.target.value)}
          required
        />
        <input 
          className="border p-2 rounded text-center text-lg tracking-widest" 
          placeholder="000000" 
          value={otp} 
          onChange={e=>setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
          maxLength="6"
          required
        />
        <button 
          className="bg-green-600 text-white p-2 rounded hover:bg-green-700 disabled:bg-gray-400"
          disabled={loading}
        >
          {loading ? "Memverifikasi..." : "Verifikasi"}
        </button>
      </form>
      
      <div className="mt-4 text-sm">
        <p>Belum menerima OTP? <Link to="/register" className="text-blue-600 hover:underline">Daftar ulang</Link></p>
        <p>Sudah verifikasi? <Link to="/login" className="text-blue-600 hover:underline">Login di sini</Link></p>
      </div>
    </div>
  );
}
