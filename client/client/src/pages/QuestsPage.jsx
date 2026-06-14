// client/src/pages/QuestsPage.jsx
// Browse and create Jam Quests

import { useState, useEffect } from "react";
import api from "../utils/api";
import QuestCard from "../components/QuestCard";

const DIFFICULTIES = ["", "easy", "medium", "hard"];

export default function QuestsPage() {
  const [quests, setQuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ difficulty: "", status: "open" });
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({
    title: "", description: "", genre: "", targetBPM: "", difficulty: "medium",
  });
  const [creating, setCreating] = useState(false);

  const fetchQuests = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filter.difficulty) params.set("difficulty", filter.difficulty);
      if (filter.status) params.set("status", filter.status);
      const { data } = await api.get(`/quests?${params.toString()}`);
      setQuests(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchQuests(); }, [filter]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      const payload = { ...form };
      if (payload.targetBPM) payload.targetBPM = Number(payload.targetBPM);
      else delete payload.targetBPM;
      const { data } = await api.post("/quests", payload);
      setQuests((prev) => [data, ...prev]);
      setShowCreate(false);
      setForm({ title: "", description: "", genre: "", targetBPM: "", difficulty: "medium" });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create quest");
    } finally {
      setCreating(false);
    }
  };

  const handleJoin = (questId) => {
    setQuests((prev) =>
      prev.map((q) =>
        q._id === questId
          ? { ...q, participants: [...(q.participants || []), { _id: "me" }] }
          : q
      )
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">🏆 Jam Quests</h1>
          <p className="text-muted mt-1">Social music challenges. Join one or create your own.</p>
        </div>
        <button onClick={() => setShowCreate((p) => !p)} className="btn-primary">
          {showCreate ? "Cancel" : "+ New Quest"}
        </button>
      </div>

      {/* Create Quest Form */}
      {showCreate && (
        <form onSubmit={handleCreate} className="card mb-8 space-y-4 border border-primary/30">
          <h2 className="font-semibold text-white text-lg">Create a Quest</h2>

          <div>
            <label className="text-sm text-white/60 mb-1 block">Title *</label>
            <input
              value={form.title} required
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Blues Jam in A-Minor"
              className="input"
            />
          </div>

          <div>
            <label className="text-sm text-white/60 mb-1 block">Description</label>
            <textarea
              value={form.description} rows={2}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="What's the challenge?"
              className="input resize-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-sm text-white/60 mb-1 block">Genre</label>
              <input
                value={form.genre}
                onChange={(e) => setForm((p) => ({ ...p, genre: e.target.value }))}
                placeholder="jazz, rock…"
                className="input"
              />
            </div>
            <div>
              <label className="text-sm text-white/60 mb-1 block">Target BPM</label>
              <input
                type="number" value={form.targetBPM} min={40} max={240}
                onChange={(e) => setForm((p) => ({ ...p, targetBPM: e.target.value }))}
                placeholder="120"
                className="input"
              />
            </div>
            <div>
              <label className="text-sm text-white/60 mb-1 block">Difficulty</label>
              <select
                value={form.difficulty}
                onChange={(e) => setForm((p) => ({ ...p, difficulty: e.target.value }))}
                className="input"
              >
                {["easy", "medium", "hard"].map((d) => (
                  <option key={d} value={d} className="bg-surface capitalize">{d}</option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" disabled={creating} className="btn-primary w-full">
            {creating ? "Creating…" : "Create Quest"}
          </button>
        </form>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        {["open", "in-progress", "completed", ""].map((s) => (
          <button
            key={s || "all"}
            onClick={() => setFilter((p) => ({ ...p, status: s }))}
            className={`badge px-3 py-1.5 text-sm transition-colors ${
              filter.status === s
                ? "bg-primary text-white"
                : "bg-white/10 text-white/60 hover:bg-white/20"
            }`}
          >
            {s || "All"}
          </button>
        ))}

        <select
          value={filter.difficulty}
          onChange={(e) => setFilter((p) => ({ ...p, difficulty: e.target.value }))}
          className="input w-auto text-sm"
        >
          <option value="">All Difficulties</option>
          {DIFFICULTIES.filter(Boolean).map((d) => (
            <option key={d} value={d} className="bg-surface capitalize">{d}</option>
          ))}
        </select>
      </div>

      {/* Quest List */}
      {loading ? (
        <div className="text-center text-muted py-16">Loading quests…</div>
      ) : quests.length === 0 ? (
        <div className="card text-center py-16">
          <div className="text-4xl mb-3">🏆</div>
          <p className="text-muted">No quests found. Create one to get started!</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {quests.map((q) => (
            <QuestCard key={q._id} quest={q} onJoin={handleJoin} />
          ))}
        </div>
      )}
    </div>
  );
}
