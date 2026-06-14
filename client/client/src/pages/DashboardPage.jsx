// client/src/pages/DashboardPage.jsx
// Main hub: upload track, view AI analysis, see jam matches

import { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import MusicianCard from "../components/MusicianCard";

export default function DashboardPage() {
  const { user } = useAuth();
  const [matches, setMatches] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [tracks, setTracks] = useState([]);
  const fileRef = useRef(null);

  useEffect(() => {
    // Fetch jam matches and user's tracks on load
    if (user?._id) {
      api.get(`/tracks/matches/${user._id}`).then((r) => setMatches(r.data)).catch(() => {});
      api.get(`/tracks/user/${user._id}`).then((r) => setTracks(r.data)).catch(() => {});
    }
  }, [user]);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    setAnalysis(null);

    const formData = new FormData();
    formData.append("audio", file);
    formData.append("title", file.name.replace(/\.[^/.]+$/, ""));

    try {
      const { data } = await api.post("/tracks/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setAnalysis(data.analysis);
      setTracks((prev) => [data.track, ...prev]);
      // Refresh matches after new analysis
      const matchRes = await api.get(`/tracks/matches/${user._id}`);
      setMatches(matchRes.data);
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">
          Hey, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-muted mt-1">
          Upload a clip to find your perfect jam partners.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* ── Left Column: Upload + Stats ──────────────── */}
        <div className="md:col-span-1 space-y-5">
          {/* Upload Card */}
          <div className="card text-center">
            <div className="text-4xl mb-3">🎙️</div>
            <h2 className="font-semibold text-white mb-1">Analyze Your Playing</h2>
            <p className="text-xs text-muted mb-4">
              Upload a 30-second audio clip (.mp3, .wav, .ogg)
            </p>

            <input
              ref={fileRef}
              type="file"
              accept=".mp3,.wav,.ogg,.m4a"
              onChange={handleUpload}
              className="hidden"
            />
            <button
              onClick={() => fileRef.current.click()}
              disabled={uploading}
              className="btn-primary w-full"
            >
              {uploading ? "Analyzing… 🎵" : "Upload Clip"}
            </button>
          </div>

          {/* AI Analysis Result */}
          {analysis && (
            <div className="card border border-primary/30 bg-primary/5">
              <h3 className="font-semibold text-primary mb-3">🧠 AI Analysis</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">BPM</span>
                  <span className="text-white font-medium">{analysis.bpm}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Harmonic Key</span>
                  <span className="text-white font-medium">{analysis.harmonicKey}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Complexity</span>
                  <span className="text-white font-medium capitalize">{analysis.complexity}</span>
                </div>
              </div>
            </div>
          )}

          {/* User's Music Stats */}
          {user?.musicStats?.bpm && !analysis && (
            <div className="card">
              <h3 className="font-semibold text-white mb-3">Your Music Profile</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">BPM</span>
                  <span className="text-white">{user.musicStats.bpm}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Key</span>
                  <span className="text-white">{user.musicStats.harmonicKey}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Complexity</span>
                  <span className="text-white capitalize">{user.musicStats.complexity}</span>
                </div>
              </div>
            </div>
          )}

          {/* Recent Tracks */}
          {tracks.length > 0 && (
            <div className="card">
              <h3 className="font-semibold text-white mb-3">Recent Uploads</h3>
              <div className="space-y-2">
                {tracks.slice(0, 4).map((t) => (
                  <div key={t._id} className="flex justify-between text-sm">
                    <span className="text-white/70 truncate">{t.title}</span>
                    {t.analysis?.bpm && (
                      <span className="text-muted flex-shrink-0 ml-2">{t.analysis.bpm} BPM</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── Right Column: Jam Matches ─────────────────── */}
        <div className="md:col-span-2">
          <h2 className="text-xl font-bold text-white mb-4">
            🤝 Your Jam Matches
          </h2>

          {matches.length === 0 ? (
            <div className="card text-center py-12">
              <div className="text-4xl mb-3">🎸</div>
              <p className="text-muted text-sm">
                Upload an audio clip to get matched with complementary musicians.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {matches.map((m) => (
                <MusicianCard key={m._id} user={m} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
