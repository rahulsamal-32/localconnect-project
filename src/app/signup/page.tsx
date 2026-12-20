"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { supabase } from "../../../lib/supabase";

function SignupForm() {
  const searchParams = useSearchParams();

  const initialRole =
    searchParams.get("role") === "business" ? "business" : "creator";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"creator" | "business">(initialRole);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/`,
        data: {
          name: name.trim(),
          role,
        },
      },
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage(
      "Account created! Please check your email to verify your account."
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F5EC] px-5 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <Link href="/" className="text-2xl font-extrabold text-[#176B5B]">
          LocalConnect
        </Link>

        <h1 className="mt-8 text-3xl font-extrabold text-[#263B35]">
          Create your account
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Connect Locally. Grow Together.
        </p>

        <form onSubmit={handleSignup} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#176B5B]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#176B5B]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                minLength={8}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 outline-none focus:border-[#176B5B]"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#176B5B]"
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.8}
                    stroke="currentColor"
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A11.5 11.5 0 0112 5c5.5 0 9 7 9 7a15 15 0 01-3.2 3.8M6.2 6.2C4.1 7.5 3 9.1 3 12c0 0 3.5 7 9 7 1.3 0 2.5-.4 3.5-1"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.8}
                    stroke="currentColor"
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"
                    />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold">
              Join LocalConnect as
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("creator")}
                className={`rounded-xl border p-4 font-semibold ${
                  role === "creator"
                    ? "border-[#176B5B] bg-[#EAF4EA] text-[#176B5B]"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                🎨 Creator
              </button>

              <button
                type="button"
                onClick={() => setRole("business")}
                className={`rounded-xl border p-4 font-semibold ${
                  role === "business"
                    ? "border-[#176B5B] bg-[#EAF4EA] text-[#176B5B]"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                🏪 Business
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#176B5B] py-3 font-bold text-white transition hover:bg-[#123F36] disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>

          {message && (
            <p className="rounded-xl bg-[#EAF4EA] p-3 text-center text-sm text-[#176B5B]">
              {message}
            </p>
          )}
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-[#176B5B] hover:underline"
          >
            Login
          </Link>
        </p>

        <Link
          href="/"
          className="mt-6 block text-center text-sm text-gray-500 hover:text-[#176B5B]"
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#F7F5EC]">
          <p className="text-[#176B5B]">Loading signup...</p>
        </main>
      }
    >
      <SignupForm />
    </Suspense>
  );
}