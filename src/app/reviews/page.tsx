
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";

type Collaboration = {
  id: string;
  creator_id: string;
  business_id: string;
  status: string;
};

type Profile = {
  id: string;
  name: string;
  role: string;
  avatar_url: string | null;
  city: string | null;
};

type Review = {
  id: string;
  collaboration_request_id: string;
  reviewer_id: string;
  reviewee_id: string;
  rating: number;
  review: string | null;
};

export default function ReviewsPage() {
  const [userId, setUserId] = useState("");
  const [collaborations, setCollaborations] = useState<Collaboration[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [comments, setComments] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadReviewsPage();
  }, []);

  async function loadReviewsPage() {
    setLoading(true);
    setMessage("");

    const { data: authData, error: authError } =
      await supabase.auth.getUser();

    if (authError || !authData.user) {
      setMessage("Please log in to view your reviews.");
      setLoading(false);
      return;
    }

    const currentUserId = authData.user.id;
    setUserId(currentUserId);

    const { data: collaborationData, error: collaborationError } =
      await supabase
        .from("collaboration_requests")
        .select("*")
        .eq("status", "accepted")
        .or(
          `creator_id.eq.${currentUserId},business_id.eq.${currentUserId}`
        )
        .order("created_at", { ascending: false });

    if (collaborationError) {
      console.error(collaborationError);
      setMessage("Could not load your collaborations.");
      setLoading(false);
      return;
    }

    const accepted = (collaborationData || []) as Collaboration[];
    setCollaborations(accepted);

    if (accepted.length === 0) {
      setProfiles([]);
      setReviews([]);
      setLoading(false);
      return;
    }

    const otherUserIds = [
      ...new Set(
        accepted.map((item) =>
          item.creator_id === currentUserId
            ? item.business_id
            : item.creator_id
        )
      ),
    ];

    const collaborationIds = accepted.map((item) => item.id);

    const [profileResult, reviewResult] = await Promise.all([
      supabase
        .from("profiles")
        .select("id, name, role, avatar_url, city")
        .in("id", otherUserIds),

      supabase
        .from("reviews")
        .select("*")
        .in("collaboration_request_id", collaborationIds),
    ]);

    if (profileResult.error) {
      console.error(profileResult.error);
      setMessage("Could not load profile details.");
      setLoading(false);
      return;
    }

    if (reviewResult.error) {
      console.error(reviewResult.error);
      setMessage("Could not load existing reviews.");
      setLoading(false);
      return;
    }

    setProfiles((profileResult.data || []) as Profile[]);
    setReviews((reviewResult.data || []) as Review[]);
    setLoading(false);
  }

  async function submitReview(collaboration: Collaboration) {
    setMessage("");

    const rating = ratings[collaboration.id] || 0;
    const comment = comments[collaboration.id] || "";

    if (rating < 1 || rating > 5) {
      setMessage("Please select a rating before submitting.");
      return;
    }

    const revieweeId =
      collaboration.creator_id === userId
        ? collaboration.business_id
        : collaboration.creator_id;

    setSubmitting(collaboration.id);

    const { error } = await supabase.from("reviews").insert({
      collaboration_request_id: collaboration.id,
      reviewer_id: userId,
      reviewee_id: revieweeId,
      rating,
      review: comment.trim() || null,
    });

    if (error) {
      console.error(error);

      if (error.code === "23505") {
        setMessage("You have already reviewed this collaboration.");
      } else {
        setMessage("Could not submit your review. Please try again.");
      }

      setSubmitting(null);
      return;
    }

    setMessage("Your review was submitted successfully!");

    await loadReviewsPage();
    setSubmitting(null);
  }

  function getProfile(profileId: string) {
    return profiles.find((profile) => profile.id === profileId);
  }

  function getMyReview(collaborationId: string) {
    return reviews.find(
      (review) =>
        review.collaboration_request_id === collaborationId &&
        review.reviewer_id === userId
    );
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F7F5EC] flex items-center justify-center">
        <p className="text-[#176B5B] font-semibold">
          Loading your reviews...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F5EC] px-5 py-10">
      <div className="max-w-4xl mx-auto">

        <Link
          href="/dashboard"
          className="text-sm font-semibold text-[#176B5B] hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-8 mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#39A98E]">
            LocalConnect Community
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#263B35] mt-2">
            Reviews & Ratings
          </h1>

          <p className="text-[#64756D] mt-3">
            Share your collaboration experience and help build trust in our
            community.
          </p>
        </div>

        {message && (
          <div className="mb-6 rounded-xl bg-white border border-[#C9E8D8] p-4 text-sm text-[#176B5B]">
            {message}
          </div>
        )}

        <div className="bg-white rounded-2xl p-5 mb-7 border border-[#E3E9DF]">
          <p className="text-sm text-[#64756D]">
            Accepted collaborations
          </p>
          <p className="text-3xl font-bold text-[#176B5B] mt-1">
            {collaborations.length}
          </p>
        </div>

        {collaborations.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-[#E3E9DF]">
            <div className="text-4xl mb-4">⭐</div>

            <h2 className="text-xl font-bold text-[#263B35]">
              No accepted collaborations yet
            </h2>

            <p className="text-[#64756D] mt-2">
              Once a collaboration is accepted, you can share your experience
              here.
            </p>

            <Link
              href="/requests"
              className="inline-block mt-6 rounded-xl bg-[#176B5B] px-6 py-3 text-white font-semibold hover:bg-[#125548]"
            >
              View Requests
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {collaborations.map((collaboration) => {
              const otherUserId =
                collaboration.creator_id === userId
                  ? collaboration.business_id
                  : collaboration.creator_id;

              const otherUser = getProfile(otherUserId);
              const existingReview = getMyReview(collaboration.id);

              return (
                <div
                  key={collaboration.id}
                  className="bg-white rounded-2xl border border-[#E3E9DF] p-6"
                >
                  <div className="flex items-center gap-4">
                    {otherUser?.avatar_url ? (
                      <img
                        src={otherUser.avatar_url}
                        alt={otherUser.name}
                        className="w-14 h-14 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-[#C9E8D8] flex items-center justify-center text-xl font-bold text-[#176B5B]">
                        {otherUser?.name?.charAt(0).toUpperCase() || "U"}
                      </div>
                    )}

                    <div>
                      <h2 className="font-bold text-lg text-[#263B35]">
                        {otherUser?.name || "Community Member"}
                      </h2>

                      <p className="text-sm text-[#64756D] capitalize">
                        {otherUser?.role || "Member"}
                        {otherUser?.city
                          ? ` • ${otherUser.city}`
                          : ""}
                      </p>

                      <span className="inline-block mt-2 text-xs font-semibold text-[#176B5B] bg-[#EAF4EA] px-3 py-1 rounded-full">
                        Collaboration Accepted
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-[#E9EEE7] my-5" />

                  {existingReview ? (
                    <div>
                      <p className="font-semibold text-[#263B35]">
                        Your review
                      </p>

                      <p className="text-2xl text-yellow-500 mt-2">
                        {"★".repeat(existingReview.rating)}
                        <span className="text-gray-300">
                          {"★".repeat(5 - existingReview.rating)}
                        </span>
                      </p>

                      <p className="text-sm text-[#64756D] mt-3">
                        {existingReview.review || "No written comment."}
                      </p>

                      <p className="text-sm font-semibold text-[#176B5B] mt-4">
                        ✓ Review submitted
                      </p>
                    </div>
                  ) : (
                    <div>
                      <h3 className="font-bold text-[#263B35]">
                        Rate your experience
                      </h3>

                      <p className="text-sm text-[#64756D] mt-1">
                        How was your collaboration with this member?
                      </p>

                      <div className="flex gap-2 mt-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() =>
                              setRatings((previous) => ({
                                ...previous,
                                [collaboration.id]: star,
                              }))
                            }
                            className={`text-3xl ${
                              star <= (ratings[collaboration.id] || 0)
                                ? "text-yellow-500"
                                : "text-gray-300"
                            }`}
                          >
                            ★
                          </button>
                        ))}
                      </div>

                      <textarea
                        value={comments[collaboration.id] || ""}
                        onChange={(event) =>
                          setComments((previous) => ({
                            ...previous,
                            [collaboration.id]: event.target.value,
                          }))
                        }
                        placeholder="Write about your collaboration experience (optional)..."
                        rows={4}
                        className="w-full mt-5 rounded-xl border border-[#DCE5DC] bg-[#FAFBF8] p-4 text-sm text-[#263B35] outline-none focus:border-[#39A98E] resize-none"
                      />

                      <button
                        type="button"
                        onClick={() => submitReview(collaboration)}
                        disabled={submitting === collaboration.id}
                        className="mt-4 rounded-xl bg-[#176B5B] px-6 py-3 text-white font-semibold hover:bg-[#125548] disabled:opacity-50"
                      >
                        {submitting === collaboration.id
                          ? "Submitting..."
                          : "Submit Review"}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
