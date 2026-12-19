"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { supabase } from "../../../../lib/supabase";

type Profile = {
  id: string;
  name: string;
  role: "creator" | "business";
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
  content_category: string | null;
  content_niche: string | null;
  instagram_followers: number | null;
  youtube_subscribers: number | null;
  collaboration_preferences: string | null;
  business_category: string | null;
  products_services: string | null;
  collaboration_requirements: string | null;
  business_website: string | null;
};

export default function PublicProfilePage() {
  const params = useParams();
  const id = params.id as string;

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      setLoading(true);
      setError("");

      console.log("Profile ID:", id);

      try {
        const { data: userData } = await supabase.auth.getUser();

        console.log("Logged-in user:", userData.user?.id);

        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", id)
          .maybeSingle();

        console.log("Supabase profile data:", data);
        console.log("Supabase profile error:", error);

        if (!active) return;

        if (error) {
          setError(error.message);
          setProfile(null);
        } else if (!data) {
          setError(
            "No profile data returned. Check whether you are logged in and have permission to view this profile."
          );
          setProfile(null);
        } else {
          setProfile(data as Profile);
        }
      } catch (err) {
        console.error("Unexpected profile error:", err);

        if (active) {
          setError("Something went wrong while loading this profile.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (id) {
      loadProfile();
    }

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F5EC] text-[#263B35]">
        Loading profile...
      </main>
    );
  }

  if (error || !profile) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F7F5EC] p-6">
        <h1 className="text-2xl font-bold text-[#263B35]">
          Profile Not Found
        </h1>

        <p className="mt-3 max-w-lg text-center text-gray-500">
          {error || "Unable to find this profile."}
        </p>

        <Link
          href="/dashboard"
          className="mt-5 rounded-xl bg-[#176B5B] px-5 py-3 font-semibold text-white"
        >
          Back to Dashboard
        </Link>
      </main>
    );
  }

  const isCreator = profile.role === "creator";

  const socialLinks = [
    { name: "Instagram", url: profile.social_links?.instagram },
    { name: "YouTube", url: profile.social_links?.youtube },
    { name: "Facebook", url: profile.social_links?.facebook },
    { name: "LinkedIn", url: profile.social_links?.linkedin },
  ].filter((item) => item.url);

  return (
    <main className="min-h-screen bg-[#F7F5EC] px-5 py-10">
      <div className="mx-auto max-w-4xl">

        <Link
          href="/dashboard"
          className="font-semibold text-[#176B5B] hover:underline"
        >
          ← Back to Dashboard
        </Link>

        {/* Profile Header */}
        <div className="mt-6 rounded-3xl bg-white p-8 shadow-sm">
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={profile.name}
                className="h-32 w-32 rounded-full border-4 border-[#EAF4EA] object-cover"
              />
            ) : (
              <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#EAF4EA] text-5xl font-bold text-[#176B5B]">
                {profile.name.charAt(0).toUpperCase()}
              </div>
            )}

            <div className="text-center sm:text-left">
              <span className="rounded-full bg-[#EAF4EA] px-4 py-1 text-sm font-semibold text-[#176B5B]">
                {isCreator ? "Content Creator" : "Local Business"}
              </span>

              <h1 className="mt-3 text-3xl font-extrabold text-[#263B35]">
                {profile.name}
              </h1>

              <p className="mt-2 text-gray-500">
                {profile.city || "Location not added"}
                {profile.state ? `, ${profile.state}` : ""}
              </p>
            </div>
          </div>

          {profile.bio && (
            <div className="mt-7 border-t border-gray-100 pt-6">
              <h2 className="text-lg font-bold text-[#263B35]">
                {isCreator ? "About Me" : "About Our Business"}
              </h2>

              <p className="mt-3 whitespace-pre-wrap leading-7 text-gray-600">
                {profile.bio}
              </p>
            </div>
          )}
        </div>

        {/* Creator Details */}
        {isCreator && (
          <div className="mt-6 rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#263B35]">
              Creator Details
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#F8FBF7] p-5">
                <p className="text-sm text-gray-500">Content Category</p>
                <p className="mt-2 font-bold text-[#176B5B]">
                  {profile.content_category || "Not added"}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FBF7] p-5">
                <p className="text-sm text-gray-500">Content Niche</p>
                <p className="mt-2 font-bold text-[#263B35]">
                  {profile.content_niche || "Not added"}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FBF7] p-5">
                <p className="text-sm text-gray-500">Instagram Followers</p>
                <p className="mt-2 text-2xl font-bold text-[#176B5B]">
                  {(profile.instagram_followers || 0).toLocaleString("en-IN")}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FBF7] p-5">
                <p className="text-sm text-gray-500">YouTube Subscribers</p>
                <p className="mt-2 text-2xl font-bold text-[#176B5B]">
                  {(profile.youtube_subscribers || 0).toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="font-bold text-[#263B35]">
                Collaboration Preferences
              </h3>

              <p className="mt-2 whitespace-pre-wrap text-gray-600">
                {profile.collaboration_preferences || "Not added"}
              </p>
            </div>
          </div>
        )}

        {/* Business Details */}
        {!isCreator && (
          <div className="mt-6 rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#263B35]">
              Business Details
            </h2>

            <div className="mt-6">
              <div className="rounded-2xl bg-[#F8FBF7] p-5">
                <p className="text-sm text-gray-500">Business Category</p>
                <p className="mt-2 font-bold text-[#176B5B]">
                  {profile.business_category || "Not added"}
                </p>
              </div>

              <div className="mt-5 rounded-2xl bg-[#F8FBF7] p-5">
                <p className="font-bold text-[#263B35]">
                  Products or Services
                </p>
                <p className="mt-2 whitespace-pre-wrap text-gray-600">
                  {profile.products_services || "Not added"}
                </p>
              </div>

              <div className="mt-5 rounded-2xl bg-[#F8FBF7] p-5">
                <p className="font-bold text-[#263B35]">
                  Collaboration Requirements
                </p>
                <p className="mt-2 whitespace-pre-wrap text-gray-600">
                  {profile.collaboration_requirements || "Not added"}
                </p>
              </div>

              {profile.business_website && (
                <div className="mt-5">
                  <a
                    href={profile.business_website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#176B5B] hover:underline"
                  >
                    Visit Business Website ↗
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Social Media */}
        <div className="mt-6 rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-[#263B35]">
            Social Media Platforms
          </h2>

          {socialLinks.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[#EAF4EA] px-5 py-3 font-semibold text-[#176B5B] hover:bg-[#C9E8D8]"
                >
                  {item.name} ↗
                </a>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-gray-500">
              No social media links added yet.
            </p>
          )}
        </div>

      </div>
    </main>
  );
}