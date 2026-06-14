// client/src/components/QuestCard.jsx
import api from "../utils/api";
import { useState } from "react";

const DIFFICULTY_COLORS = {
  easy: "bg-emerald-500/20 text-emerald-400",
  medium: "bg-amber-500/20 text-amber-400",
  hard: "bg-red-500/20 text-red-400",
};

export default function QuestCard({ quest, onJoin }) {
  const [joining, setJoining] = useState(false);

  const handleJoin = async () => {
    setJoining(true);
    try {
      await api.post(`/quests/${quest._id}/join`);
      onJoin && onJoin(quest._id);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to join quest");
    } finally {
      setJoining(false);
    }
  };

  return (
    <div className="card">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-white">{quest.title}</h3>
          <p className="text-sm text-muted mt-1">{quest.description}</p>
        </div>
        <span className={`badge flex-shrink-0 ${DIFFICULTY_COLORS[quest.difficulty]}`}>
          {quest.difficulty}
        </span>
      </div>

      {/* Meta */}
      <div className="flex flex-wrap gap-3 mt-3 text-xs text-white/40">
        {quest.genre && <span>🎵 {quest.genre}</span>}
        {quest.targetBPM && <span>♩ {quest.targetBPM} BPM</span>}
        <span>👥 {quest.participants?.length || 0} joined</span>
        {quest.creator?.name && (
          <span>by {quest.creator.name}</span>
        )}
      </div>

      {/* Action */}
      {quest.status === "open" && (
        <button
          onClick={handleJoin}
          disabled={joining}
          className="btn-primary w-full mt-4 text-sm"
        >
          {joining ? "Joining…" : "Join Quest"}
        </button>
      )}

      {quest.status !== "open" && (
        <div className="mt-4 text-center text-xs text-muted py-2 bg-white/5 rounded-lg">
          Quest {quest.status}
        </div>
      )}
    </div>
  );
}
