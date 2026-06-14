// client/src/pages/JamRoomPage.jsx
// Real-time jam session room with live chat and metronome

import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { connectSocket, disconnectSocket } from "../utils/socket";

export default function JamRoomPage() {
  const { roomId } = useParams();
  const { user } = useAuth();

  const [messages, setMessages] = useState([]);
  const [msgInput, setMsgInput] = useState("");
  const [participants, setParticipants] = useState([user?.name]);
  const [bpm, setBpm] = useState(90);
  const [metronomeOn, setMetronomeOn] = useState(false);

  const chatEndRef = useRef(null);
  const metronomeRef = useRef(null);
  const audioCtxRef = useRef(null);

  // ── Socket Connection ─────────────────────────────
  useEffect(() => {
    const socket = connectSocket();
    socket.emit("join-room", { roomId, userId: user?._id });

    socket.on("user-joined", ({ userId }) => {
      setParticipants((prev) => [...new Set([...prev, userId])]);
      setMessages((prev) => [
        ...prev,
        { sender: "System", text: `${userId} joined the room 🎵`, system: true },
      ]);
    });

    socket.on("jam-message", ({ message, sender }) => {
      setMessages((prev) => [...prev, { sender, text: message }]);
    });

    return () => disconnectSocket();
  }, [roomId]);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ── Send Chat Message ─────────────────────────────
  const sendMessage = () => {
    if (!msgInput.trim()) return;
    const socket = connectSocket();
    socket.emit("jam-message", {
      roomId,
      message: msgInput.trim(),
      sender: user?.name,
    });
    setMessages((prev) => [
      ...prev,
      { sender: user?.name, text: msgInput.trim(), own: true },
    ]);
    setMsgInput("");
  };

  // ── Web Audio Metronome ───────────────────────────
  const startMetronome = () => {
    audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    const interval = (60 / bpm) * 1000;

    const tick = () => {
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.08);
    };

    tick();
    metronomeRef.current = setInterval(tick, interval);
    setMetronomeOn(true);
  };

  const stopMetronome = () => {
    clearInterval(metronomeRef.current);
    audioCtxRef.current?.close();
    setMetronomeOn(false);
  };

  const toggleMetronome = () => (metronomeOn ? stopMetronome() : startMetronome());

  // Update metronome BPM on the fly
  useEffect(() => {
    if (metronomeOn) {
      stopMetronome();
      startMetronome();
    }
  }, [bpm]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">🎸 Jam Room</h1>
        <p className="text-muted text-sm mt-1 font-mono break-all">Room: {roomId}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* ── Left: Controls ────────────────────────── */}
        <div className="space-y-5">
          {/* Participants */}
          <div className="card">
            <h3 className="font-semibold text-white mb-3">👥 In the Room</h3>
            <div className="space-y-2">
              {participants.map((p, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span className="text-white/80">{p}</span>
                  {p === user?.name && (
                    <span className="text-xs text-muted">(you)</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Metronome */}
          <div className="card">
            <h3 className="font-semibold text-white mb-4">🥁 Metronome</h3>

            <div className="text-center mb-4">
              <div className={`text-5xl font-bold transition-colors ${metronomeOn ? "text-primary" : "text-white/30"}`}>
                {bpm}
              </div>
              <div className="text-xs text-muted mt-1">BPM</div>
            </div>

            <input
              type="range"
              min={40} max={240} value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="w-full accent-primary mb-4"
            />

            <div className="flex gap-2 text-xs text-muted justify-between mb-4">
              {[60, 90, 120, 140, 180].map((b) => (
                <button key={b} onClick={() => setBpm(b)}
                  className={`px-2 py-1 rounded-lg transition-colors ${bpm === b ? "bg-primary text-white" : "bg-white/5 hover:bg-white/10"}`}>
                  {b}
                </button>
              ))}
            </div>

            <button
              onClick={toggleMetronome}
              className={`w-full py-2.5 rounded-xl font-semibold transition-all ${
                metronomeOn
                  ? "bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30"
                  : "btn-primary"
              }`}
            >
              {metronomeOn ? "⏹ Stop" : "▶ Start"}
            </button>
          </div>
        </div>

        {/* ── Right: Chat ───────────────────────────── */}
        <div className="md:col-span-2 card flex flex-col" style={{ height: "500px" }}>
          <h3 className="font-semibold text-white mb-4">💬 Room Chat</h3>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {messages.length === 0 && (
              <div className="text-center text-muted text-sm py-8">
                Say hello to your jam partner! 👋
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.own ? "justify-end" : "justify-start"}`}>
                {m.system ? (
                  <div className="text-xs text-muted italic text-center w-full py-1">
                    {m.text}
                  </div>
                ) : (
                  <div className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${
                    m.own
                      ? "bg-primary text-white rounded-tr-sm"
                      : "bg-white/10 text-white/80 rounded-tl-sm"
                  }`}>
                    {!m.own && (
                      <div className="text-xs text-white/40 mb-1">{m.sender}</div>
                    )}
                    {m.text}
                  </div>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div className="flex gap-2 mt-4">
            <input
              value={msgInput}
              onChange={(e) => setMsgInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message…"
              className="input flex-1"
            />
            <button onClick={sendMessage} className="btn-primary px-4">
              Send
            </button>
          </div>
        </div>
      </div>

      {/* WebRTC Note */}
      <div className="mt-6 card border border-accent/20 bg-accent/5 text-sm text-accent/80">
        <strong className="text-accent">🎙️ Audio Tip:</strong> For real-time audio,
        connect via a low-latency tool like JamKazam or Jammr alongside this session,
        or extend this room with the WebRTC peer connection in{" "}
        <code className="bg-white/10 px-1 rounded">server/config/socket.js</code>.
      </div>
    </div>
  );
}
