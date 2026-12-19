"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../../../lib/supabase";

type Message = {
  id: string;
  conversation_id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
};

type Profile = {
  id: string;
  name: string;
  role: "creator" | "business";
  avatar_url: string | null;
};

export default function ChatPage() {
  const params = useParams<{ conversationId: string }>();
  const conversationId = params.conversationId;

  const router = useRouter();
  const bottomRef = useRef<HTMLDivElement>(null);

  const [userId, setUserId] = useState("");
  const [receiverId, setReceiverId] = useState("");
  const [person, setPerson] = useState<Profile | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let channel: ReturnType<typeof supabase.channel> | null = null;
    let active = true;

    async function loadChat() {
      setLoading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!active) return;

      if (!user) {
        router.push("/login");
        return;
      }

      setUserId(user.id);

      // Verify that the logged-in user belongs to this conversation.
      const { data: conversation, error: conversationError } =
        await supabase
          .from("conversations")
          .select("*")
          .eq("id", conversationId)
          .maybeSingle();

      if (!active) return;

      if (
        conversationError ||
        !conversation ||
        (conversation.creator_id !== user.id &&
          conversation.business_id !== user.id)
      ) {
        router.push("/messages");
        return;
      }

      const otherUserId =
        conversation.creator_id === user.id
          ? conversation.business_id
          : conversation.creator_id;

      setReceiverId(otherUserId);

      // Load the other participant's profile.
      const { data: profile } = await supabase
        .from("profiles")
        .select("id, name, role, avatar_url")
        .eq("id", otherUserId)
        .maybeSingle();

      if (!active) return;

      setPerson(profile);

      // Load conversation messages.
      const { data: messageData, error: messageError } =
        await supabase
          .from("messages")
          .select("*")
          .eq("conversation_id", conversationId)
          .order("created_at", { ascending: true });

      if (!active) return;

      if (messageError) {
        setErrorMessage(messageError.message);
        setLoading(false);
        return;
      }

      setMessages(messageData || []);

      // Mark incoming unread messages as read.
      await supabase
        .from("messages")
        .update({ is_read: true })
        .eq("conversation_id", conversationId)
        .eq("receiver_id", user.id)
        .eq("is_read", false);

      // Listen for new messages in this conversation.
      channel = supabase
        .channel(`chat-${conversationId}-${crypto.randomUUID()}`)
        .on(
          "postgres_changes",
          {
            event: "INSERT",
            schema: "public",
            table: "messages",
            filter: `conversation_id=eq.${conversationId}`,
          },
          (payload) => {
            const incoming = payload.new as Message;

            setMessages((current) => {
              if (current.some((message) => message.id === incoming.id)) {
                return current;
              }

              return [...current, incoming];
            });

            // Mark a newly received message as read.
            if (incoming.receiver_id === user.id) {
              supabase
                .from("messages")
                .update({ is_read: true })
                .eq("id", incoming.id)
                .eq("receiver_id", user.id);
            }
          }
        )
        .subscribe();

      setLoading(false);
    }

    loadChat();

    return () => {
      active = false;

      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [conversationId, router]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage() {
    const content = newMessage.trim();

    if (!content || !userId || !receiverId || sending) return;

    setSending(true);
    setErrorMessage("");

    const { data, error } = await supabase
      .from("messages")
      .insert({
        conversation_id: conversationId,
        sender_id: userId,
        receiver_id: receiverId,
        content,
      })
      .select()
      .single();

    if (error) {
      console.error("Message error:", error.message);
      setErrorMessage(error.message);
      setSending(false);
      return;
    }

    if (data) {
      setMessages((current) => {
        if (current.some((message) => message.id === data.id)) {
          return current;
        }

        return [...current, data];
      });
    }

    setNewMessage("");
    setSending(false);
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  function formatTime(date: string) {
    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <main className="min-h-screen bg-[#F7F5EC] px-4 py-8 text-[#263B35]">
      <div className="mx-auto max-w-4xl">

        {/* HEADER */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="font-bold uppercase tracking-widest text-[#39A98E]">
              Stay Connected
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-[#176B5B]">
              Messages
            </h1>
          </div>

          <Link
            href="/messages"
            className="rounded-full border border-[#176B5B]/20 px-5 py-3 font-semibold text-[#176B5B] transition hover:bg-[#EAF4EA]"
          >
            ← All Chats
          </Link>
        </div>

        {/* CHAT BOX */}
        <div className="flex h-[75vh] min-h-[500px] flex-col overflow-hidden rounded-3xl border border-[#176B5B]/10 bg-white shadow-sm">

          {/* PERSON HEADER */}
          <div className="flex items-center gap-4 border-b border-[#176B5B]/10 bg-white p-5">
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#EAF4EA] text-xl font-bold text-[#176B5B]">
              {person?.avatar_url ? (
                <img
                  src={person.avatar_url}
                  alt={person.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                person?.name?.charAt(0).toUpperCase() || "?"
              )}
            </div>

            <div>
              <h2 className="font-bold text-[#176B5B]">
                {person?.name || "Loading..."}
              </h2>
              <p className="text-sm capitalize text-[#718078]">
                {person?.role || "Member"}
              </p>
            </div>
          </div>

          {/* MESSAGES */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#F7F5EC] p-5">

            {loading ? (
              <div className="py-20 text-center text-[#718078]">
                Loading conversation...
              </div>
            ) : messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF4EA] text-4xl">
                  💬
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#176B5B]">
                  Start your conversation
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-[#718078]">
                  Say hello and start building a meaningful
                  collaboration!
                </p>
              </div>
            ) : (
              messages.map((message) => {
                const isMine = message.sender_id === userId;

                return (
                  <div
                    key={message.id}
                    className={`flex ${
                      isMine ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                        isMine
                          ? "rounded-br-sm bg-[#176B5B] text-white"
                          : "rounded-bl-sm border border-[#176B5B]/10 bg-white text-[#263B35]"
                      }`}
                    >
                      <p className="whitespace-pre-wrap break-words text-sm leading-6">
                        {message.content}
                      </p>

                      <p
                        className={`mt-2 text-right text-[11px] ${
                          isMine
                            ? "text-white/70"
                            : "text-[#718078]"
                        }`}
                      >
                        {formatTime(message.created_at)}
                        {isMine && (
                          <span className="ml-2">
                            {message.is_read ? "✓✓" : "✓"}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                );
              })
            )}

            <div ref={bottomRef} />
          </div>

          {/* ERROR MESSAGE */}
          {errorMessage && (
            <div className="border-t border-red-100 bg-red-50 px-5 py-3 text-sm text-red-600">
              {errorMessage}
            </div>
          )}

          {/* MESSAGE INPUT */}
          <div className="border-t border-[#176B5B]/10 bg-white p-4">
            <div className="flex items-end gap-3">
              <textarea
                value={newMessage}
                onChange={(event) => setNewMessage(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Write your message..."
                rows={2}
                className="max-h-32 min-h-12 flex-1 resize-none rounded-2xl border border-[#176B5B]/20 bg-[#F7F5EC] px-4 py-3 text-sm outline-none transition focus:border-[#39A98E] focus:ring-2 focus:ring-[#39A98E]/20"
              />

              <button
                onClick={sendMessage}
                disabled={!newMessage.trim() || sending || loading}
                className="rounded-2xl bg-[#176B5B] px-6 py-4 font-bold text-white transition hover:bg-[#125447] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {sending ? "Sending..." : "Send"}
              </button>
            </div>

            <p className="mt-2 text-xs text-[#718078]">
              Press Enter to send · Shift + Enter for a new line
            </p>
          </div>
        </div>

        <p className="mt-5 text-center text-sm text-[#718078]">
          LocalConnect — Connect Locally. Grow Together.
        </p>
      </div>
    </main>
  );
}