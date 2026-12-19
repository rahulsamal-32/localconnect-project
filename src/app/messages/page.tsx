"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";

type Conversation = {
  id: string;
  creator_id: string;
  business_id: string;
  created_at: string;
};

type Profile = {
  id: string;
  name: string;
  role: "creator" | "business";
  avatar_url: string | null;
};

type ChatItem = {
  conversation: Conversation;
  person: Profile | null;
};

export default function MessagesPage() {
  const router = useRouter();

  const [chats, setChats] = useState<ChatItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState("");

  useEffect(() => {
    loadConversations();
  }, []);

  async function loadConversations() {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    setUserId(user.id);

    const { data: conversations, error } = await supabase
      .from("conversations")
      .select("*")
      .or(`creator_id.eq.${user.id},business_id.eq.${user.id}`)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Conversation error:", error.message);
      setLoading(false);
      return;
    }

    const items: ChatItem[] = [];

    for (const conversation of conversations || []) {
      const otherUserId =
        conversation.creator_id === user.id
          ? conversation.business_id
          : conversation.creator_id;

      const { data: profile } = await supabase
        .from("profiles")
        .select("id, name, role, avatar_url")
        .eq("id", otherUserId)
        .single();

      items.push({
        conversation,
        person: profile,
      });
    }

    setChats(items);
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#F7F5EC] px-5 py-12 text-[#263B35]">
      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <p className="font-bold uppercase tracking-widest text-[#39A98E]">
              Stay Connected
            </p>

            <h1 className="mt-2 text-4xl font-extrabold text-[#176B5B]">
              Messages
            </h1>

            <p className="mt-3 text-[#718078]">
              Connect with creators and local businesses.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="rounded-full border border-[#176B5B]/20 px-5 py-3 font-semibold text-[#176B5B] transition hover:bg-[#EAF4EA]"
          >
            Dashboard
          </Link>
        </div>

        {/* CHAT CONTAINER */}
        <div className="overflow-hidden rounded-3xl border border-[#176B5B]/10 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-[#176B5B]/10 p-6">
            <h2 className="text-xl font-bold text-[#176B5B]">
              Your Conversations
            </h2>

            <span className="rounded-full bg-[#C9E8D8] px-4 py-2 text-sm font-bold text-[#176B5B]">
              {chats.length} Chats
            </span>
          </div>

          {loading ? (
            <div className="p-16 text-center text-[#718078]">
              Loading conversations...
            </div>
          ) : chats.length === 0 ? (
            <div className="px-6 py-20 text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF4EA] text-4xl">
                💬
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#176B5B]">
                No conversations yet
              </h3>

              <p className="mx-auto mt-3 max-w-md leading-7 text-[#718078]">
                Your conversations with creators and businesses
                will appear here. Start collaborating and build
                meaningful connections!
              </p>

              <Link
                href="/requests"
                className="mt-8 inline-block rounded-full bg-[#176B5B] px-8 py-4 font-bold text-white transition hover:bg-[#125447]"
              >
                View Collaboration Requests →
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#176B5B]/10">

              {chats.map((chat) => (
                <Link
                  key={chat.conversation.id}
                  href={`/messages/${chat.conversation.id}`}
                  className="flex items-center gap-5 p-6 transition hover:bg-[#F7F5EC]"
                >

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#EAF4EA] text-2xl font-bold text-[#176B5B]">

                    {chat.person?.avatar_url ? (
                      <img
                        src={chat.person.avatar_url}
                        alt={chat.person.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      chat.person?.name?.charAt(0).toUpperCase() || "?"
                    )}

                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="truncate text-lg font-bold text-[#176B5B]">
                      {chat.person?.name || "LocalConnect Member"}
                    </h3>

                    <p className="mt-1 text-sm capitalize text-[#718078]">
                      {chat.person?.role || "Member"}
                    </p>

                    <p className="mt-2 text-sm text-[#52665D]">
                      Start your conversation
                    </p>

                  </div>

                  <div className="text-2xl text-[#39A98E]">
                    →
                  </div>

                </Link>
              ))}

            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-[#718078]">
          LocalConnect — Connect Locally. Grow Together.
        </p>

      </div>
    </main>
  );
}