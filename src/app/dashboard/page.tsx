"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";
import Link from "next/link";

type Profile = {
  id: string;
  name: string;
  role: "creator" | "business";
  city: string | null;
  state: string | null;
  bio: string | null;
  avatar_url: string | null;
};

export default function DashboardPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    let notificationChannel: ReturnType<typeof supabase.channel> | null =
      null;

    async function loadUnreadCount(userId: string) {
      const { count, error } = await supabase
        .from("notifications")
        .select("*", { count: "exact", head: true })
        .eq("user_id", userId)
        .eq("is_read", false);

      if (!error) {
        setUnreadCount(count || 0);
      }
    }

    async function loadProfile() {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        window.location.href = "/login";
        return;
      }

      const userId = authData.user.id;

      const { data, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (profileError) {
        setError(profileError.message);
      } else {
        setProfile(data as Profile);
      }

      await loadUnreadCount(userId);

      notificationChannel = supabase
        .channel(`dashboard-notifications-${userId}-${crypto.randomUUID()}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "notifications",
            filter: `user_id=eq.${userId}`,
          },
          () => {
            loadUnreadCount(userId);
          }
        )
        .subscribe();

      setLoading(false);
    }

    loadProfile();

    return () => {
      if (notificationChannel) {
        supabase.removeChannel(notificationChannel);
      }
    };
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F5EC]">
        <p className="text-lg font-semibold text-[#176B5B]">
          Loading your dashboard...
        </p>
      </main>
    );
  }

  if (error || !profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F5EC] p-6">
        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <h1 className="text-xl font-bold text-red-600">
            Unable to load profile
          </h1>

          <p className="mt-3 text-sm text-gray-600">
            {error || "Profile not found."}
          </p>

          <Link
            href="/login"
            className="mt-5 inline-block font-bold text-[#176B5B]"
          >
            Back to Login
          </Link>
        </div>
      </main>
    );
  }

  const isCreator = profile.role === "creator";

  const buttonStyle =
    "inline-flex w-fit items-center justify-center rounded-xl bg-[#176B5B] px-5 py-3 font-bold text-white transition hover:bg-[#123F36]";

  const cardStyle =
    "flex h-full min-h-[300px] flex-col rounded-3xl bg-white/90 p-7 shadow-sm backdrop-blur-[2px] transition hover:-translate-y-1 hover:shadow-md";

  return (
    <main className="min-h-screen bg-[#F7F5EC]">

      {/* Header */}
      <header className="relative z-20 flex items-center justify-between bg-white px-6 py-5 shadow-sm">

        <Link href="/" className="text-2xl font-extrabold text-[#176B5B]">
          LocalConnect
        </Link>

        <div className="flex items-center gap-4">

          {/* Notification Bell */}
          <Link
            href="/notifications"
            aria-label={`Notifications, ${unreadCount} unread`}
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-2xl transition hover:bg-[#EAF4EA]"
          >
            🔔

            {unreadCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </Link>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="rounded-xl border border-gray-200 px-5 py-2 font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Logout
          </button>

        </div>
      </header>

      {/* Dashboard Section */}
      <section className="relative isolate mx-auto min-h-[calc(100vh-76px)] max-w-6xl overflow-hidden px-5 py-12">

        

        {/* Dashboard Heading */}
        <p className="font-semibold tracking-wider text-[#39A98E]">
          {isCreator ? "CREATOR DASHBOARD" : "BUSINESS DASHBOARD"}
        </p>

        <h1 className="mt-3 text-3xl font-extrabold text-[#263B35] md:text-4xl">
          Welcome, {profile.name}!
        </h1>

        <p className="mt-3 text-gray-600">
          {isCreator
            ? "Discover businesses and grow your creator journey."
            : "Discover local creators and grow your business."}
        </p>

        {/* Dashboard Cards - 2 x 2 Layout */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:auto-rows-fr">

          {/* My Profile */}
          <div className={cardStyle}>

            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#263B35]">
                  My Profile
                </h2>

                <span className="text-3xl">👤</span>
              </div>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Manage your personal information and profile details.
              </p>

              <div className="mt-6">
                <p className="font-bold text-[#176B5B]">
                  {profile.name}
                </p>

                <p className="mt-1 text-sm capitalize text-gray-500">
                  {profile.role}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  {profile.city || "City not added"}
                  {profile.state ? `, ${profile.state}` : ""}
                </p>

                <p className="mt-3 text-sm leading-5 text-gray-600">
                  {profile.bio || "Add a bio to tell others about yourself."}
                </p>
              </div>
            </div>

            <Link
              href="/profile"
              className={`${buttonStyle} mt-auto`}
            >
              Edit Profile
            </Link>

          </div>

          {/* Explore */}
          <div className={cardStyle}>

            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#263B35]">
                  {isCreator ? "Explore Businesses" : "Explore Creators"}
                </h2>

                <span className="text-3xl">🔍</span>
              </div>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {isCreator
                  ? "Find businesses looking for creators like you. Discover new brands and exciting collaboration opportunities."
                  : "Find creators who can promote your business. Discover talented people and grow your local reach."}
              </p>

              <div className="mt-6">
                <p className="text-sm font-semibold text-[#176B5B]">
                  {isCreator
                    ? "Discover your next collaboration!"
                    : "Find the right creator for your brand!"}
                </p>
              </div>
            </div>

            <Link
              href={isCreator ? "/explore/businesses" : "/explore/creators"}
              className={`${buttonStyle} mt-auto`}
            >
              Start Exploring
            </Link>

          </div>

          {/* My Requests */}
          <div className={cardStyle}>

            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#263B35]">
                  My Requests
                </h2>

                <span className="text-3xl">🤝</span>
              </div>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {isCreator
                  ? "Track your collaboration requests and see whether businesses have accepted your proposals."
                  : "View collaboration requests from creators and manage incoming proposals."}
              </p>

              <div className="mt-6">
                <p className="text-sm font-semibold text-[#176B5B]">
                  {isCreator
                    ? "Keep track of your collaboration journey."
                    : "Manage your creator collaboration opportunities."}
                </p>
              </div>
            </div>

            <Link
              href="/requests"
              className={`${buttonStyle} mt-auto`}
            >
              {isCreator ? "View My Requests" : "View Incoming Requests"}
            </Link>

          </div>

          {/* Messages */}
          <div className={cardStyle}>

            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#263B35]">
                  Messages
                </h2>

                <span className="text-3xl">💬</span>
              </div>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Chat privately with {isCreator ? "businesses" : "creators"} and
                discuss your collaboration opportunities.
              </p>

              <div className="mt-6">
                <p className="text-sm font-semibold text-[#176B5B]">
                  Start conversations and build connections.
                </p>
              </div>
            </div>

            <Link
              href="/messages"
              className={`${buttonStyle} mt-auto`}
            >
              Open Messages →
            </Link>

          </div>

        </div>

      </section>
    </main>
  );
}