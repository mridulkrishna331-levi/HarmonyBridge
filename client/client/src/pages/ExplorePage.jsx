// client/src/pages/ExplorePage.jsx
// Browse and search all musicians on the platform

import { useState, useEffect } from "react";
import api from "../utils/api";
import MusicianCard from "../components/MusicianCard";

const INSTRUMENTS = ["", "guitar", "drums", "piano", "bass", "vocals", "violin", "other"];
const SKILL_LEVELS = ["", "beginner", "intermediate", "advanced", "professional"];

export default function ExplorePage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ q: "", instrument: "", skillLevel: "" });

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.q) params.set("q", filters.q);
      if (filters.instrument) params.set("instrument", filters.instrument);
      if (filters.skillLevel) params.set("skillLevel", filters.skillLevel);

      const { data } = await api.get(`/users?${params.toString()}`);
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchUsers, 300); // debounce search
    return () => clearTimeout(timer);
  }, [filters]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-white mb-2">Explore Musicians</h1>
      <p className="text-muted mb-8">Find your next jam partner.</p>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <input
          type="text"
          placeholder="Search by name…"
          value={filters.q}
          onChange={(e) => setFilters((p) => ({ ...p, q: e.target.value }))}
          className="input max-w-xs"
        />

        <select
          value={filters.instrument}
          onChange={(e) => setFilters((p) => ({ ...p, instrument: e.target.value }))}
          className="input w-auto"
        >
          <option value="">All Instruments</option>
          {INSTRUMENTS.filter(Boolean).map((i) => (
            <option key={i} value={i} className="bg-surface capitalize">{i}</option>
          ))}
        </select>

        <select
          value={filters.skillLevel}
          onChange={(e) => setFilters((p) => ({ ...p, skillLevel: e.target.value }))}
          className="input w-auto"
        >
          <option value="">All Levels</option>
          {SKILL_LEVELS.filter(Boolean).map((l) => (
            <option key={l} value={l} className="bg-surface capitalize">{l}</option>
          ))}
        </select>
      </div>

      {/* Results */}
      {loading ? (
        <div className="text-center text-muted py-16">Finding musicians…</div>
      ) : users.length === 0 ? (
        <div className="card text-center py-16">
          <div className="text-4xl mb-3">🔍</div>
          <p className="text-muted">No musicians found. Try different filters.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {users.map((u) => (
            <MusicianCard key={u._id} user={u} />
          ))}
        </div>
      )}
    </div>
  );
}
