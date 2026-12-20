
"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    const redirectUrl = `${window.location.origin}/reset-password`;

    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo: redirectUrl,
      }
    );

    if (error) {
      setError(error.message);
    } else {
      setMessage(
        "If an account exists with this email, you will receive a password reset link."
      );
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#F7F5EC] flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border border-[#E3E9DF] p-8">
        <Link
          href="/login"
          className="text-sm font-semibold text-[#176B5B] hover:underline"
        >
          ← Back to Login
        </Link>

        <div className="mt-9">
          <div className="w-14 h-14 rounded-2xl bg-[#C9E8D8] flex items-center justify-center text-2xl">
            🔐
          </div>

          <h1 className="text-3xl font-bold text-[#263B35] mt-6">
            Forgot Password?
          </h1>

          <p className="text-[#64756D] mt-3 leading-6">
            Don't worry! Enter your registered email address and we'll send
            you a link to reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8">
          <label className="block text-sm font-semibold text-[#263B35] mb-2">
            Email Address
          </label>

          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your registered email"
            className="w-full rounded-xl border border-[#DCE5DC] bg-[#FAFBF8] px-4 py-3 text-[#263B35] outline-none focus:border-[#39A98E]"
          />

          {message && (
            <div className="mt-5 rounded-xl bg-[#EAF4EA] p-4 text-sm text-[#176B5B]">
              {message}
            </div>
          )}

          {error && (
            <div className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 rounded-xl bg-[#176B5B] py-3.5 font-semibold text-white hover:bg-[#125548] disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <p className="text-center text-sm text-[#64756D] mt-7">
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#176B5B] hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}