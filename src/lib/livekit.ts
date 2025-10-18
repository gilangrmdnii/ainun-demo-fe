import { apiRequest } from "./api";

/**
 * Ambil token LiveKit dari backend
 * Body wajib kirim { character_name: "Ainun" }
 * dan sudah login (punya access_token di localStorage)
 */
export async function getLivekitToken(characterName = "Ainun") {
  const res = await apiRequest("/api/v1/usage/start", {
    method: "POST",
    body: JSON.stringify({ character_name: characterName }),
  });

  if (!res.body?.token) throw new Error("Gagal mendapatkan LiveKit token");
  return res.body; // { token, room, identity }
}