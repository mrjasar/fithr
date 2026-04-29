"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MoonyLogo } from "@/components/logo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await signIn("credentials", { email, password, redirect: false });
    setLoading(false);
    if (res?.ok) router.push("/admin");
    else setError("Napačen email ali geslo.");
  }

  return (
    <div className="flex min-h-screen flex-col items-center bg-body">
      <div className="flex flex-col items-center pt-[18vh] pb-6">
        <MoonyLogo size={140} />
      </div>

      <div className="login-card-wrap">
        <div className="login-title">Prijava</div>
        <form onSubmit={handleSubmit} className="login-card-body">
          <label className="block pb-3 text-xs font-semibold text-ink">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="login-input mt-1"
            />
          </label>

          <label className="block pb-5 text-xs font-semibold text-ink">
            Geslo
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="login-input mt-1"
            />
          </label>

          {error && (
            <div className="mb-4 rounded-md bg-statusAbsentBg px-3 py-2 text-sm text-statusAbsent">
              {error}
            </div>
          )}

          <div className="flex justify-center pt-2">
            <button type="submit" disabled={loading} className="btn-pill-primary">
              {loading ? "..." : "PRIJAVA"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
