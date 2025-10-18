"use client";
import { useEffect, useRef, useState } from "react";
import { AinunClient } from "ainun-client";
import { getLivekitToken } from "@/lib/livekit";

export default function HomePage() {
  const [status, setStatus] = useState("Menyiapkan koneksi...");
  const [messages, setMessages] = useState<string[]>([]);
  const [client, setClient] = useState<AinunClient | null>(null);
  const [micActive, setMicActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function init() {
      try {
        const { token, room } = await getLivekitToken("Ainun");

        const ainun = new AinunClient({ host: "wss://ainun-62e79h64.livekit.cloud", token });
        setClient(ainun);

        await ainun.connect();
        setStatus("✅ Terhubung ke ruang: " + room);

        // Event listeners
        ainun.on("disconnected", () => setStatus("❌ Terputus"));
        ainun.on("error", (e) => setStatus("⚠️ Error: " + e.message));

        ainun.on("videoTrack", (track) => ainun.attachVideo(track, "video-container"));
        ainun.on("audioTrack", (track) => ainun.attachAudio(track));

        ainun.on("message", (msg) => {
          setMessages((prev) => [...prev, "Ainun: " + msg]);
          speak(msg);
        });
      } catch (err: any) {
        console.error(err);
        setStatus("Gagal konek: " + err.message);
      }
    }

    init();
  }, []);

  const toggleMic = async () => {
    if (!client) return;
    if (!micActive) {
      await client.enableMicrophone();
      setMicActive(true);
    } else {
      // nanti bisa implement mute di SDK
      setMicActive(false);
    }
  };

  const sendMessage = () => {
    if (!client || !inputRef.current) return;
    const msg = inputRef.current.value.trim();
    if (!msg) return;
    client.sendText(msg);
    setMessages((prev) => [...prev, "You: " + msg]);
    inputRef.current.value = "";
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  };

  return (
    <main className="flex flex-col items-center justify-start min-h-screen p-6 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
      <h1 className="text-3xl font-extrabold mb-6 text-center">🎧 Ainun Live Stream</h1>
      <p className="mb-4 text-center">{status}</p>

      <div className="w-full max-w-3xl flex flex-col md:flex-row gap-6">
        {/* Video Card */}
        <div className="flex-1 bg-gray-900 rounded-xl overflow-hidden shadow-lg">
          <div
            id="video-container"
            className="w-full h-[360px] md:h-[480px] bg-black object-cover"
            style={{ overflow: "hidden" }}
          />
        </div>

        {/* Chat & Mic Panel */}
        <div className="w-full md:w-80 flex flex-col gap-4">
          {/* Messages */}
          <div className="flex-1 h-96 overflow-y-auto bg-gray-800 rounded-lg p-4 shadow-inner">
            {messages.map((m, i) => (
              <p key={i} className="text-sm mb-1">
                {m}
              </p>
            ))}
          </div>

          {/* Input + Send */}
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              placeholder="Ketik pesan..."
              className="flex-1 p-2 rounded-lg text-black"
            />
            <button
              onClick={sendMessage}
              className="px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition-colors"
            >
              Kirim
            </button>
          </div>

          {/* Mic Toggle */}
          <button
            onClick={toggleMic}
            className={`px-4 py-2 rounded-lg font-semibold text-white ${
              micActive ? "bg-red-500" : "bg-green-600"
            } hover:opacity-90 transition-all`}
          >
            {micActive ? "Mic Aktif 🎤" : "Aktifkan Mic"}
          </button>
        </div>
      </div>
    </main>
  );
}
