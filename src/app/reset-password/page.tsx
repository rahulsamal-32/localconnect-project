"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [sessionAvailable, setSessionAvailable] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;

      if (event === "PASSWORD_RECOVERY") {
        setSessionAvailable(!!session);
        setError("");
        setChecking(false);
      }
    });

    async function checkSession() {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) {
        setError(error.message);
      }

      setSessionAvailable(!!data.session);
      setChecking(false);
    }

    checkSession();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    await supabase.auth.signOut();

    setSuccess(true);
    setLoading(false);
  }

  if (checking) {
    return (
      <main className="min-h-screen bg-[#F7F5EC] flex items-center justify-center">
        <p className="text-[#176B5B] font-semibold">
          Checking reset link...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F5EC] flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border border-[#E3E9DF] p-8">
        <div className="w-14 h-14 rounded-2xl bg-[#C9E8D8] flex items-center justify-center text-2xl">
          🔐
        </div>

        {success ? (
          <>
            <h1 className="text-3xl font-bold text-[#263B35] mt-6">
              Password Updated!
            </h1>

            <p className="text-[#64756D] mt-4 leading-6">
              Your password has been changed successfully. You can now log
              in using your new password.
            </p>

            <Link
              href="/login"
              className="block text-center mt-7 rounded-xl bg-[#176B5B] py-3.5 font-semibold text-white hover:bg-[#125548]"
            >
              Go to Login
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-[#263B35] mt-6">
              Reset Password
            </h1>

            <p className="text-[#64756D] mt-3 leading-6">
              Create a new password for your LocalConnect account.
            </p>

            {!sessionAvailable ? (
              <div className="mt-7">
                <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
                  {error ||
                    "Invalid or expired reset link. Please request a new password reset link."}
                </div>

                <Link
                  href="/forgot-password"
                  className="block text-center mt-6 rounded-xl bg-[#176B5B] py-3.5 font-semibold text-white hover:bg-[#125548]"
                >
                  Request New Reset Link
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8">
                <label className="block text-sm font-semibold text-[#263B35] mb-2">
                  New Password
                </label>

                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full rounded-xl border border-[#DCE5DC] bg-[#FAFBF8] px-4 py-3 text-[#263B35] outline-none focus:border-[#39A98E]"
                />

                <label className="block text-sm font-semibold text-[#263B35] mt-5 mb-2">
                  Confirm New Password
                </label>

                <input
                  type="password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full rounded-xl border border-[#DCE5DC] bg-[#FAFBF8] px-4 py-3 text-[#263B35] outline-none focus:border-[#39A98E]"
                />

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
                  {loading ? "Updating..." : "Update Password"}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </main>
  );
}