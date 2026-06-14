// client/src/pages/ProfilePage.jsx
// View any musician's profile; edit your own

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

const INSTRUMENT_EMOJI = {
  guitar: "🎸", drums: "🥁", piano: "🎹",
  bass: "🎵", vocals: "🎤", violin: "🎻", other: "🎼",
};

const SKILL_COLORS = {
  beginner: "bg-emerald-500/20 text-emerald-400",
  intermediate: "bg-cyan-500/20 text-cyan-400",
  advanced: "bg-violet-500/20 text-violet-400",
  professional: "bg-amber-500/20 text-amber-400",
};

export default function ProfilePage() {
  const { id } = useParams();
  const { user: me, logout } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [following, setFollowing] = useState(false);
  const [saving, setSaving] = useState(false);

  const isOwn = me?._id === id;

  useEffect(() => {
    Promise.all([
      api.get(`/users/${id}`),
      api.get(`/tracks/user/${id}`),
    ])
      .then(([userRes, trackRes]) => {
        setProfile(userRes.data);
        setTracks(trackRes.data);
        setFollowing(userRes.data.followers?.some((f) => f._id === me?._id));
        setEditForm({
          name: userRes.data.name,
          bio: userRes.data.bio,
          instrument: userRes.data.instrument,
          skillLevel: userRes.data.skillLevel,
        });
      })
      .catch(() => navigate("/explore"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleFollow = async () => {
    try {
      const { data } = await api.post(`/users/${id}/follow`);
      setFollowing(data.following);
      setProfile((prev) => ({
        ...prev,
        followers: data.following
          ? [...(prev.followers || []), { _id: me._id }]
          : prev.followers.filter((f) => f._id !== me._id),
      }));
    } catch (err) {
      alert(err.response?.data?.message || "Action failed");
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await api.put(`/users/${id}`, editForm);
      setProfile(data);
      setEditing(false);
    } catch (err) {
      alert(err.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleJam = () => {
    // Create a room ID from the two user IDs (deterministic)
    const roomId = [me._id, id].sort().join("-");
    navigate(`/jam/${roomId}`);
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64 text-muted">Loading profile…</div>
  );
  if (!profile) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* ── Profile Header ──────────────────────────── */}
      <div className="card mb-6">
        <div className="flex items-start gap-5">
          {/* Avatar */}
          <div className="w-20 h-20 rounded-2xl bg-primary/20 flex items-center justify-center text-4xl flex-shrink-0">
            {INSTRUMENT_EMOJI[profile.instrument] || "🎼"}
          </div>

          <div className="flex-1 min-w-0">
            {editing ? (
              <input
                value={editForm.name}
                onChange={(e) => setEditForm((p) => ({ ...p, name: e.target.value }))}
                className="input text-xl font-bold mb-2"
              />
            ) : (
              <h1 className="text-2xl font-bold text-white">{profile.name}</h1>
            )}

            <div className="flex flex-wrap items-center gap-2 mt-1">
              <span className={`badge ${SKILL_COLORS[profile.skillLevel]}`}>
                {profile.skillLevel}
              </span>
              <span className="badge bg-white/10 text-white/60 capitalize">
                {profile.instrument}
              </span>
              {profile.genre?.map((g) => (
                <span key={g} className="badge bg-accent/10 text-accent capitalize">{g}</span>
              ))}
            </div>

            {/* Bio */}
            {editing ? (
              <textarea
                value={editForm.bio}
                onChange={(e) => setEditForm((p) => ({ ...p, bio: e.target.value }))}
                placeholder="Tell musicians about yourself…"
                rows={2}
                className="input mt-3 resize-none"
              />
            ) : (
              profile.bio && (
                <p className="text-sm text-muted mt-3">{profile.bio}</p>
              )
            )}

            {/* Social counts */}
            <div className="flex gap-5 mt-4 text-sm text-muted">
              <span><strong className="text-white">{profile.followers?.length || 0}</strong> Followers</span>
              <span><strong className="text-white">{profile.following?.length || 0}</strong> Following</span>
              <span><strong className="text-white">{tracks.length}</strong> Tracks</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-5">
          {isOwn ? (
            editing ? (
              <>
                <button onClick={handleSave} disabled={saving} className="btn-primary">
                  {saving ? "Saving…" : "Save Changes"}
                </button>
                <button onClick={() => setEditing(false)} className="btn-outline">
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setEditing(true)} className="btn-outline">
                  Edit Profile
                </button>
                <button onClick={() => { logout(); navigate("/"); }} className="btn-outline text-red-400 border-red-500/30 hover:bg-red-500/10">
                  Logout
                </button>
              </>
            )
          ) : (
            <>
              <button onClick={handleFollow} className={following ? "btn-outline" : "btn-primary"}>
                {following ? "Unfollow" : "Follow"}
              </button>
              <button onClick={handleJam} className="btn-outline">
                🎸 Start Jam Session
              </button>
            </>
          )}
        </div>
      </div>

      {/* ── Music Stats ─────────────────────────────── */}
      {profile.musicStats?.bpm && (
        <div className="card mb-6">
          <h2 className="font-semibold text-white mb-4">🧠 AI Music Profile</h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { label: "BPM", value: profile.musicStats.bpm },
              { label: "Harmonic Key", value: profile.musicStats.harmonicKey },
              { label: "Complexity", value: profile.musicStats.complexity },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 rounded-xl py-3 px-2">
                <div className="text-lg font-bold text-primary capitalize">{stat.value}</div>
                <div className="text-xs text-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Uploaded Tracks ─────────────────────────── */}
      <div className="card">
        <h2 className="font-semibold text-white mb-4">🎵 Tracks</h2>
        {tracks.length === 0 ? (
          <p className="text-muted text-sm">
            {isOwn ? "Upload a clip from your dashboard to see it here." : "No tracks uploaded yet."}
          </p>
        ) : (
          <div className="space-y-3">
            {tracks.map((t) => (
              <div key={t._id} className="flex items-center justify-between bg-white/5 rounded-xl px-4 py-3">
                <div>
                  <div className="text-sm font-medium text-white">{t.title}</div>
                  <div className="text-xs text-muted mt-0.5">
                    {new Date(t.createdAt).toLocaleDateString()}
                  </div>
                </div>
                {t.analysis?.bpm && (
                  <div className="text-right text-xs text-muted">
                    <div>{t.analysis.bpm} BPM</div>
                    <div>{t.analysis.harmonicKey}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
