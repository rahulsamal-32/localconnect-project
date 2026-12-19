"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";

type Notification = {
  id: string;
  title: string;
  message: string;
  type: string;
  is_read: boolean;
  created_at: string;
  related_request_id: string | null;
};

export default function NotificationsPage() {
  const router = useRouter();

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    loadNotifications();
  }, []);

  async function loadNotifications() {
    setLoading(true);
    setErrorMessage("");

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      router.push("/login");
      return;
    }

    const { data, error } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      setErrorMessage(error.message);
      setLoading(false);
      return;
    }

    setNotifications(data || []);
    setLoading(false);
  }

  async function markAsRead(notificationId: string) {
    setUpdatingId(notificationId);

    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("id", notificationId);

    if (error) {
      setErrorMessage(error.message);
    } else {
      setNotifications((previous) =>
        previous.map((notification) =>
          notification.id === notificationId
            ? { ...notification, is_read: true }
            : notification
        )
      );
    }

    setUpdatingId(null);
  }

  async function markAllAsRead() {
    const unreadIds = notifications
      .filter((notification) => !notification.is_read)
      .map((notification) => notification.id);

    if (unreadIds.length === 0) return;

    setUpdatingId("all");

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("user_id", user.id)
      .eq("is_read", false);

    if (error) {
      setErrorMessage(error.message);
    } else {
      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          is_read: true,
        }))
      );
    }

    setUpdatingId(null);
  }

  const unreadCount = notifications.filter(
    (notification) => !notification.is_read
  ).length;

  function formatDate(date: string) {
    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function getIcon(type: string) {
    if (type === "new_request") return "🤝";
    if (type === "request_accepted") return "🎉";
    if (type === "request_rejected") return "📩";
    return "🔔";
  }

  return (
    <main className="min-h-screen bg-[#F7F5EC] px-5 py-12 text-[#263B35]">
      <div className="mx-auto max-w-4xl">

        <Link
          href="/dashboard"
          className="text-sm font-semibold text-[#176B5B] hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#39A98E]">
              Stay Updated
            </p>

            <h1 className="mt-2 text-3xl font-bold">
              Notifications 🔔
            </h1>

            <p className="mt-2 text-sm text-[#64736D]">
              Keep track of your latest collaboration activities.
            </p>
          </div>

          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0 || updatingId === "all"}
            className="rounded-xl bg-[#176B5B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123F36] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {updatingId === "all" ? "Updating..." : "Mark all as read"}
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#DCE9DE] bg-white p-5">
            <p className="text-sm text-[#64736D]">Total Notifications</p>
            <p className="mt-2 text-3xl font-bold">{notifications.length}</p>
          </div>

          <div className="rounded-2xl border border-[#DCE9DE] bg-white p-5">
            <p className="text-sm text-[#64736D]">Unread</p>
            <p className="mt-2 text-3xl font-bold text-[#176B5B]">
              {unreadCount}
            </p>
          </div>
        </div>

        {errorMessage && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {errorMessage}
          </div>
        )}

        {loading ? (
          <div className="mt-10 rounded-2xl bg-white p-10 text-center">
            Loading notifications...
          </div>
        ) : notifications.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#DCE9DE] bg-white px-6 py-16 text-center">
            <div className="text-5xl">🔔</div>

            <h2 className="mt-5 text-xl font-bold">
              No notifications yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm text-[#64736D]">
              When you receive collaboration requests or updates, they will
              appear here.
            </p>

            <Link
              href="/requests"
              className="mt-6 inline-block rounded-xl bg-[#176B5B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#123F36]"
            >
              View My Requests
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`flex flex-col gap-4 rounded-2xl border p-5 transition sm:flex-row sm:items-start ${
                  notification.is_read
                    ? "border-[#DCE9DE] bg-white"
                    : "border-[#A9D9C4] bg-[#EAF4EA]"
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl shadow-sm">
                  {getIcon(notification.type)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold">{notification.title}</h3>

                    {!notification.is_read && (
                      <span className="rounded-full bg-[#39A98E] px-2.5 py-1 text-xs font-semibold text-white">
                        New
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm leading-6 text-[#64736D]">
                    {notification.message}
                  </p>

                  <p className="mt-3 text-xs text-[#87958E]">
                    {formatDate(notification.created_at)}
                  </p>

                  {notification.related_request_id && (
                    <Link
                      href="/requests"
                      className="mt-3 inline-block text-sm font-semibold text-[#176B5B] hover:underline"
                    >
                      View Request →
                    </Link>
                  )}
                </div>

                {!notification.is_read && (
                  <button
                    onClick={() => markAsRead(notification.id)}
                    disabled={updatingId === notification.id}
                    className="shrink-0 self-start rounded-lg border border-[#176B5B] px-4 py-2 text-xs font-semibold text-[#176B5B] transition hover:bg-[#176B5B] hover:text-white disabled:opacity-50"
                  >
                    {updatingId === notification.id
                      ? "Updating..."
                      : "Mark as read"}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}