// client/src/pages/RegisterPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const INSTRUMENTS = ["guitar", "drums", "piano", "bass", "vocals", "violin", "other"];
const SKILL_LEVELS = ["beginner", "intermediate", "advanced", "professional"];

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    instrument: "guitar",
    skillLevel: "beginner",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link to="/" className="text-3xl">🎵</Link>
          <h1 className="text-2xl font-bold text-white mt-3">Join HarmonyBridge</h1>
          <p className="text-muted text-sm mt-1">Free forever. No credit card needed.</p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          <div>
            <label className="text-sm text-white/60 mb-1 block">Full Name</label>
            <input name="name" value={form.name} onChange={handleChange}
              placeholder="Kartikey Srivastava" required className="input" />
          </div>

          <div>
            <label className="text-sm text-white/60 mb-1 block">Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange}
              placeholder="you@example.com" required className="input" />
          </div>

          <div>
            <label className="text-sm text-white/60 mb-1 block">Password</label>
            <input type="password" name="password" value={form.password}
              onChange={handleChange} placeholder="Min 6 characters" required minLength={6} className="input" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-white/60 mb-1 block">Instrument</label>
              <select name="instrument" value={form.instrument} onChange={handleChange} className="input capitalize">
                {INSTRUMENTS.map((i) => (
                  <option key={i} value={i} className="bg-surface capitalize">{i}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm text-white/60 mb-1 block">Skill Level</label>
              <select name="skillLevel" value={form.skillLevel} onChange={handleChange} className="input capitalize">
                {SKILL_LEVELS.map((l) => (
                  <option key={l} value={l} className="bg-surface capitalize">{l}</option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-muted mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}
