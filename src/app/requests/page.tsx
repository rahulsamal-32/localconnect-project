
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

type Profile = {
  id: string;
  name: string;
  city: string | null;
  state: string | null;
  bio: string | null;
  avatar_url: string | null;
  social_links: {
    instagram?: string;
    youtube?: string;
    facebook?: string;
    linkedin?: string;
  } | null;
};

type CollaborationRequest = {
  id: string;
  creator_id: string;
  business_id: string;
  message: string;
  platform: string | null;
  proposal: string | null;
  status: "pending" | "accepted" | "rejected";
  created_at: string;
  otherProfile: Profile | null;
};

export default function RequestsPage() {
  const router = useRouter();

  const [requests, setRequests] = useState<CollaborationRequest[]>([]);
  const [role, setRole] = useState<"creator" | "business" | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadRequests() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (
        profileError ||
        (profile?.role !== "creator" && profile?.role !== "business")
      ) {
        router.replace("/dashboard");
        return;
      }

      const userRole = profile.role as "creator" | "business";
      setRole(userRole);

      const filterColumn =
        userRole === "business" ? "business_id" : "creator_id";

      const { data, error } = await supabase
        .from("collaboration_requests")
        .select(`
          id,
          creator_id,
          business_id,
          message,
          platform,
          proposal,
          status,
          created_at
        `)
        .eq(filterColumn, user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Request loading error:", error.message);
        setErrorMessage(error.message);
        setLoading(false);
        return;
      }

      const requestRows = data || [];

      const otherUserIds = [
        ...new Set(
          requestRows.map((request) =>
            userRole === "business"
              ? request.creator_id
              : request.business_id
          )
        ),
      ];

      let otherProfiles: Profile[] = [];

      if (otherUserIds.length > 0) {
        const { data: profiles, error: otherProfilesError } =
          await supabase
            .from("profiles")
            .select("id, name, city, state, bio, avatar_url, social_links")
            .in("id", otherUserIds);

        if (otherProfilesError) {
          console.error(otherProfilesError.message);
          setErrorMessage(otherProfilesError.message);
          setLoading(false);
          return;
        }

        otherProfiles = (profiles || []) as Profile[];
      }

      const combinedRequests = requestRows.map((request) => {
        const otherUserId =
          userRole === "business"
            ? request.creator_id
            : request.business_id;

        return {
          ...request,
          otherProfile:
            otherProfiles.find((item) => item.id === otherUserId) || null,
        };
      }) as CollaborationRequest[];

      setRequests(combinedRequests);
      setLoading(false);
    }

    loadRequests();
  }, [router]);

  async function updateRequestStatus(
    requestId: string,
    newStatus: "accepted" | "rejected"
  ) {
    setUpdatingId(requestId);
    setErrorMessage("");

    const { error } = await supabase
      .from("collaboration_requests")
      .update({
        status: newStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", requestId)
      .eq("status", "pending");

    if (error) {
      setErrorMessage(error.message);
      setUpdatingId(null);
      return;
    }

    setRequests((previous) =>
      previous.map((request) =>
        request.id === requestId
          ? { ...request, status: newStatus }
          : request
      )
    );

    setUpdatingId(null);
  }

  const pendingCount = requests.filter(
    (request) => request.status === "pending"
  ).length;

  const acceptedCount = requests.filter(
    (request) => request.status === "accepted"
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === "rejected"
  ).length;

  const isBusiness = role === "business";

  return (
    <main className="min-h-screen bg-[#F7F5EC] px-5 py-16 md:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold tracking-widest text-[#39A98E]">
            COLLABORATION MANAGEMENT
          </p>

          <h1 className="font-[family-name:var(--font-manrope)] text-4xl font-bold text-[#263B35] md:text-5xl">
            Collaboration Requests
          </h1>

          <p className="mt-5 text-lg leading-8 text-[#64746D]">
            {isBusiness
              ? "Discover creators who want to work with your business and manage your collaboration opportunities."
              : "Track the collaboration requests you have sent to local businesses."}
          </p>
        </div>

        {/* Summary */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-[#DCE8DF] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-[#718078]">
              Total Requests
            </p>
            <p className="mt-3 text-4xl font-bold text-[#263B35]">
              {requests.length}
            </p>
          </div>

          <div className="rounded-3xl border border-[#DCE8DF] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-[#718078]">
              Pending
            </p>
            <p className="mt-3 text-4xl font-bold text-amber-600">
              {pendingCount}
            </p>
          </div>

          <div className="rounded-3xl border border-[#DCE8DF] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-[#718078]">
              Accepted
            </p>
            <p className="mt-3 text-4xl font-bold text-green-700">
              {acceptedCount}
            </p>
          </div>

          <div className="rounded-3xl border border-[#DCE8DF] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-[#718078]">
              Rejected
            </p>
            <p className="mt-3 text-4xl font-bold text-red-600">
              {rejectedCount}
            </p>
          </div>
        </div>

        {/* Requests heading */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-[#263B35]">
            {isBusiness ? "Incoming Requests" : "My Sent Requests"}
          </h2>

          <p className="mt-2 text-sm text-[#718078]">
            {isBusiness
              ? "Review proposals sent by creators."
              : "Check the status of your collaboration proposals."}
          </p>
        </div>

        {/* Error */}
        {errorMessage && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {errorMessage}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center text-[#64746D]">
            Loading collaboration requests...
          </div>
        )}

        {/* Empty state */}
        {!loading && requests.length === 0 && !errorMessage && (
          <div className="mt-7 rounded-3xl border border-dashed border-[#C9D9CE] bg-white px-6 py-16 text-center">
            <div className="text-4xl">🤝</div>

            <h3 className="mt-4 text-xl font-bold text-[#263B35]">
              No requests yet
            </h3>

            <p className="mt-2 text-sm text-[#718078]">
              {isBusiness
                ? "Creator collaboration requests will appear here."
                : "The collaboration requests you send will appear here."}
            </p>

            <button
              onClick={() =>
                router.push(
                  isBusiness ? "/explore/creators" : "/explore/businesses"
                )
              }
              className="mt-6 rounded-full bg-[#176B5B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#123F36]"
            >
              Explore {isBusiness ? "Creators" : "Businesses"}
            </button>
          </div>
        )}

        {/* Request Cards */}
        {!loading && requests.length > 0 && (
          <div className="mt-7 grid gap-6 lg:grid-cols-2">
            {requests.map((request) => (
              <div
                key={request.id}
                className="rounded-3xl border border-[#DCE8DF] bg-white p-6 shadow-sm"
              >
                {/* Other user details */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    {request.otherProfile?.avatar_url ? (
                      <img
                        src={request.otherProfile.avatar_url}
                        alt={request.otherProfile.name}
                        className="h-14 w-14 rounded-2xl object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F0E6] text-xl font-bold text-[#176B5B]">
                        {request.otherProfile?.name?.charAt(0).toUpperCase() ||
                          (isBusiness ? "C" : "B")}
                      </div>
                    )}

                    <div>
                      <h3 className="text-lg font-bold text-[#263B35]">
                        {request.otherProfile?.name ||
                          (isBusiness ? "Creator" : "Business")}
                      </h3>

                      <p className="text-sm text-[#718078]">
                        {request.otherProfile?.city || "Location not added"}
                        {request.otherProfile?.state
                          ? `, ${request.otherProfile.state}`
                          : ""}
                      </p>

                      <p className="mt-1 text-xs font-semibold text-[#39A98E]">
                        {isBusiness ? "Creator" : "Business"}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${
                      request.status === "pending"
                        ? "bg-amber-100 text-amber-700"
                        : request.status === "accepted"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {request.status}
                  </span>
                </div>

                {/* Request information */}
                <div className="mt-6 space-y-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#89968F]">
                      Platform
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#263B35]">
                      {request.platform || "Not specified"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#89968F]">
                      Collaboration Proposal
                    </p>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-[#64746D]">
                      {request.proposal || "No proposal provided."}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#89968F]">
                      {isBusiness ? "Creator Message" : "Your Message"}
                    </p>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-[#64746D]">
                      {request.message}
                    </p>
                  </div>

                  <p className="text-xs text-[#89968F]">
                    {isBusiness ? "Received" : "Sent"}:{" "}
                    {new Date(request.created_at).toLocaleString()}
                  </p>
                </div>

                {/* Business actions */}
                {isBusiness && request.status === "pending" && (
                  <div className="mt-6 flex gap-3">
                    <button
                      onClick={() =>
                        updateRequestStatus(request.id, "accepted")
                      }
                      disabled={updatingId === request.id}
                      className="flex-1 rounded-full bg-[#176B5B] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#123F36] disabled:opacity-50"
                    >
                      {updatingId === request.id ? "Updating..." : "Accept"}
                    </button>

                    <button
                      onClick={() =>
                        updateRequestStatus(request.id, "rejected")
                      }
                      disabled={updatingId === request.id}
                      className="flex-1 rounded-full border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                    >
                      {updatingId === request.id ? "Updating..." : "Reject"}
                    </button>
                  </div>
                )}

                {/* Status message */}
                {request.status !== "pending" && (
                  <p className="mt-6 rounded-xl bg-[#F1F5F1] p-3 text-center text-sm font-semibold capitalize text-[#52645D]">
                    {isBusiness
                      ? `Request ${request.status}`
                      : `Business ${request.status} your request`}
                  </p>
                )}

                {!isBusiness && request.status === "pending" && (
                  <p className="mt-6 rounded-xl bg-amber-50 p-3 text-center text-sm font-semibold text-amber-700">
                    Waiting for business response
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Back to Dashboard */}
        <div className="mt-14 text-center">
          <button
            onClick={() => router.push("/dashboard")}
            className="font-semibold text-[#176B5B] hover:text-[#123F36]"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </main>
  );
}
