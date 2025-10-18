"use client";
import { useState } from "react";
import { apiRequest } from "@/lib/api";
import { saveToken } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSendOtp() {
    try {
      setLoading(true);
      await apiRequest("/api/v1/otp/send", {
        method: "POST",
        body: JSON.stringify({ phone_number: phone }),
      });
      setStep("otp");
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin() {
    try {
      setLoading(true);
      const res = await apiRequest("/api/v1/auth/login", {
        method: "POST",
        body: JSON.stringify({
          phone_number: phone,
          code: otp,
          flag: "login",
        }),
      });

      const token = res.body.access_token;
      saveToken(token);
      router.push("/home");
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6">
      <div className="max-w-sm w-full p-6 border rounded-2xl shadow-md">
        <h1 className="text-2xl font-semibold text-center mb-4">
          Ainun Login
        </h1>

        {step === "phone" && (
          <>
            <input
              type="text"
              placeholder="Nomor HP (628xxxx)"
              className="w-full border rounded-lg px-4 py-2 mb-4"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <button
              onClick={handleSendOtp}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              {loading ? "Mengirim..." : "Kirim OTP"}
            </button>
          </>
        )}

        {step === "otp" && (
          <>
            <input
              type="text"
              placeholder="Masukkan kode OTP"
              className="w-full border rounded-lg px-4 py-2 mb-4"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
            >
              {loading ? "Masuk..." : "Login"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
