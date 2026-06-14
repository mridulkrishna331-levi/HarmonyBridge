// client/src/components/MusicianCard.jsx
// Reusable card to display a musician's profile summary

import { Link } from "react-router-dom";

const INSTRUMENT_EMOJI = {
  guitar: "🎸",
  drums: "🥁",
  piano: "🎹",
  bass: "🎵",
  vocals: "🎤",
  violin: "🎻",
  other: "🎼",
};

const SKILL_COLORS = {
  beginner: "bg-emerald-500/20 text-emerald-400",
  intermediate: "bg-cyan-500/20 text-cyan-400",
  advanced: "bg-violet-500/20 text-violet-400",
  professional: "bg-amber-500/20 text-amber-400",
};

export default function MusicianCard({ user }) {
  return (
    <Link to={`/profile/${user._id}`} className="card block group">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-2xl flex-shrink-0">
          {INSTRUMENT_EMOJI[user.instrument] || "🎼"}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-white truncate group-hover:text-primary transition-colors">
              {user.name}
            </h3>
            <span className={`badge ${SKILL_COLORS[user.skillLevel] || "bg-white/10 text-white/60"}`}>
              {user.skillLevel}
            </span>
          </div>

          <p className="text-sm text-muted mt-0.5 capitalize">{user.instrument}</p>

          {/* Music Stats */}
          {user.musicStats?.bpm && (
            <div className="flex gap-3 mt-2 text-xs text-white/40">
              <span>♩ {user.musicStats.bpm} BPM</span>
              <span>🎼 {user.musicStats.harmonicKey}</span>
              <span>⚡ {user.musicStats.complexity}</span>
            </div>
          )}

          {user.bio && (
            <p className="text-xs text-muted mt-2 line-clamp-2">{user.bio}</p>
          )}
        </div>
      </div>
    </Link>
  );
}
