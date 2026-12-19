"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";

type SocialLinks = {
  instagram?: string;
  youtube?: string;
  facebook?: string;
  linkedin?: string;
};

type Profile = {
  id: string;
  name: string;
  role: "creator" | "business";
  city: string | null;
  state: string | null;
  bio: string | null;
  avatar_url: string | null;
  social_links: SocialLinks | null;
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

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);

  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Telangana");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");

  const [instagram, setInstagram] = useState("");
  const [youtube, setYoutube] = useState("");
  const [facebook, setFacebook] = useState("");
  const [linkedin, setLinkedin] = useState("");

  // Creator details
  const [contentCategory, setContentCategory] = useState("");
  const [contentNiche, setContentNiche] = useState("");
  const [instagramFollowers, setInstagramFollowers] = useState("0");
  const [youtubeSubscribers, setYoutubeSubscribers] = useState("0");
  const [collaborationPreferences, setCollaborationPreferences] =
    useState("");

  // Business details
  const [businessCategory, setBusinessCategory] = useState("");
  const [productsServices, setProductsServices] = useState("");
  const [collaborationRequirements, setCollaborationRequirements] =
    useState("");
  const [businessWebsite, setBusinessWebsite] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadProfile() {
      const { data: authData } = await supabase.auth.getUser();

      if (!authData.user) {
        window.location.href = "/login";
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", authData.user.id)
        .single();

      if (error) {
        setMessage(error.message);
        setLoading(false);
        return;
      }

      setProfile(data);
      setName(data.name || "");
      setCity(data.city || "");
      setState(data.state || "Telangana");
      setBio(data.bio || "");
      setAvatarUrl(data.avatar_url || "");

      const links = data.social_links || {};

      setInstagram(links.instagram || "");
      setYoutube(links.youtube || "");
      setFacebook(links.facebook || "");
      setLinkedin(links.linkedin || "");

      setContentCategory(data.content_category || "");
      setContentNiche(data.content_niche || "");
      setInstagramFollowers(String(data.instagram_followers ?? 0));
      setYoutubeSubscribers(String(data.youtube_subscribers ?? 0));
      setCollaborationPreferences(
        data.collaboration_preferences || ""
      );

      setBusinessCategory(data.business_category || "");
      setProductsServices(data.products_services || "");
      setCollaborationRequirements(
        data.collaboration_requirements || ""
      );
      setBusinessWebsite(data.business_website || "");

      setLoading(false);
    }

    loadProfile();
  }, []);

  // Upload profile photo
  async function handlePhotoUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file || !profile) return;

    setMessage("");

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
      setMessage("Please select a JPG or PNG image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Image size must be less than 2 MB.");
      e.target.value = "";
      return;
    }

    setUploading(true);

    const fileExtension =
      file.type === "image/png" ? "png" : "jpg";

    const filePath = `${profile.id}/${Date.now()}.${fileExtension}`;

    const { error } = await supabase.storage
      .from("profile-photos")
      .upload(filePath, file);

    if (error) {
      setMessage("Photo upload failed: " + error.message);
      setUploading(false);
      e.target.value = "";
      return;
    }

    const { data } = supabase.storage
      .from("profile-photos")
      .getPublicUrl(filePath);

    setAvatarUrl(data.publicUrl);

    setMessage(
      "Photo uploaded successfully! Click Save Profile to finish."
    );

    setUploading(false);
    e.target.value = "";
  }

  // Save profile details
  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!profile) return;

    const instagramCount = Number(instagramFollowers);
    const youtubeCount = Number(youtubeSubscribers);

    if (
      profile.role === "creator" &&
      (
        !Number.isSafeInteger(instagramCount) ||
        !Number.isSafeInteger(youtubeCount) ||
        instagramCount < 0 ||
        youtubeCount < 0
      )
    ) {
      setMessage(
        "Follower and subscriber counts must be valid non-negative whole numbers."
      );
      return;
    }

    setSaving(true);
    setMessage("");

    const updatedSocialLinks = {
      instagram: instagram.trim(),
      youtube: youtube.trim(),
      facebook: facebook.trim(),
      linkedin: linkedin.trim(),
    };

    const updateData = {
      name: name.trim(),
      city: city.trim(),
      state: state.trim(),
      bio: bio.trim(),
      avatar_url: avatarUrl.trim() || null,
      updated_at: new Date().toISOString(),

      ...(profile.role === "creator"
        ? {
            social_links: updatedSocialLinks,
            content_category: contentCategory || null,
            content_niche: contentNiche.trim() || null,
            instagram_followers: instagramCount,
            youtube_subscribers: youtubeCount,
            collaboration_preferences:
              collaborationPreferences.trim() || null,
          }
        : {
            business_category: businessCategory || null,
            products_services: productsServices.trim() || null,
            collaboration_requirements:
              collaborationRequirements.trim() || null,
            business_website: businessWebsite.trim() || null,
          }),
    };

    const { error } = await supabase
      .from("profiles")
      .update(updateData)
      .eq("id", profile.id);

    setSaving(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setProfile({
      ...profile,
      name: name.trim(),
      city: city.trim(),
      state: state.trim(),
      bio: bio.trim(),
      avatar_url: avatarUrl.trim() || null,

      ...(profile.role === "creator"
        ? {
            social_links: updatedSocialLinks,
            content_category: contentCategory || null,
            content_niche: contentNiche.trim() || null,
            instagram_followers: instagramCount,
            youtube_subscribers: youtubeCount,
            collaboration_preferences:
              collaborationPreferences.trim() || null,
          }
        : {
            business_category: businessCategory || null,
            products_services: productsServices.trim() || null,
            collaboration_requirements:
              collaborationRequirements.trim() || null,
            business_website: businessWebsite.trim() || null,
          }),
    });

    setMessage("Your profile has been updated successfully!");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F5EC]">
        Loading your profile...
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F5EC] p-6">
        <div className="rounded-2xl bg-white p-8">
          <p>{message || "Profile not found."}</p>

          <Link
            href="/login"
            className="mt-4 inline-block text-[#176B5B]"
          >
            Back to Login
          </Link>
        </div>
      </main>
    );
  }

  const isCreator = profile.role === "creator";

  return (
    <main className="min-h-screen bg-[#F7F5EC] px-5 py-10">
      <div className="mx-auto max-w-3xl">

        <Link
          href="/dashboard"
          className="font-semibold text-[#176B5B] hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-6 rounded-3xl bg-white p-7 shadow-sm md:p-10">

          <p className="font-bold uppercase tracking-wide text-[#39A98E]">
            {isCreator ? "Creator Profile" : "Business Profile"}
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-[#263B35]">
            My Profile
          </h1>

          <p className="mt-2 text-gray-500">
            Add your information so others can know more about you.
          </p>

          <form onSubmit={handleSave} className="mt-8 space-y-5">

            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                {isCreator ? "Full Name" : "Business Name"}
              </label>

              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#176B5B]"
                placeholder="Enter your name"
              />
            </div>

            {/* Profile Photo Upload */}
            <div className="border-t border-gray-100 pt-6">

              <label className="mb-3 block text-sm font-semibold">
                {isCreator ? "Profile Photo" : "Business Logo"}
              </label>

              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">

                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt="Profile preview"
                    className="h-28 w-28 rounded-full border-4 border-[#EAF4EA] object-cover"
                  />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#EAF4EA] text-4xl text-[#176B5B]">
                    {name ? name.charAt(0).toUpperCase() : "?"}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="profile-photo"
                    className="inline-block cursor-pointer rounded-xl bg-[#176B5B] px-5 py-3 font-semibold text-white hover:bg-[#123F36]"
                  >
                    {uploading ? "Uploading..." : "Choose Photo"}
                  </label>

                  <input
                    id="profile-photo"
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handlePhotoUpload}
                    disabled={uploading}
                    className="hidden"
                  />

                  <p className="mt-2 text-sm text-gray-500">
                    JPG or PNG. Maximum size: 2 MB.
                  </p>
                </div>
              </div>
            </div>

            {/* Business Details */}
            {!isCreator && (
              <div className="space-y-5 rounded-2xl border border-[#D8E9DF] bg-[#F8FBF7] p-5">

                <div>
                  <h2 className="text-xl font-bold text-[#263B35]">
                    Business Details
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Help creators understand your business and collaboration opportunities.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Business Category
                  </label>

                  <select
                    value={businessCategory}
                    onChange={(e) => setBusinessCategory(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#176B5B]"
                  >
                    <option value="">Select your business category</option>
                    <option value="Food & Restaurants">Food & Restaurants</option>
                    <option value="Fashion & Clothing">Fashion & Clothing</option>
                    <option value="Beauty & Personal Care">Beauty & Personal Care</option>
                    <option value="Travel & Hospitality">Travel & Hospitality</option>
                    <option value="Health & Fitness">Health & Fitness</option>
                    <option value="Technology">Technology</option>
                    <option value="Education">Education</option>
                    <option value="Shopping & Retail">Shopping & Retail</option>
                    <option value="Home & Lifestyle">Home & Lifestyle</option>
                    <option value="Entertainment & Events">Entertainment & Events</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Products or Services
                  </label>

                  <textarea
                    value={productsServices}
                    onChange={(e) => setProductsServices(e.target.value)}
                    rows={3}
                    maxLength={500}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#176B5B]"
                    placeholder="Describe the products or services your business offers..."
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Collaboration Requirements
                  </label>

                  <textarea
                    value={collaborationRequirements}
                    onChange={(e) =>
                      setCollaborationRequirements(e.target.value)
                    }
                    rows={3}
                    maxLength={500}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#176B5B]"
                    placeholder="Example: Instagram reels, product reviews, store visits, event promotions..."
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Business Website (Optional)
                  </label>

                  <input
                    type="url"
                    value={businessWebsite}
                    onChange={(e) => setBusinessWebsite(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#176B5B]"
                    placeholder="https://www.yourbusiness.com"
                  />
                </div>

              </div>
            )}

            {/* Creator Details */}
            {isCreator && (
              <div className="space-y-5 rounded-2xl border border-[#D8E9DF] bg-[#F8FBF7] p-5">

                <div>
                  <h2 className="text-xl font-bold text-[#263B35]">
                    Creator Details
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Help businesses understand your content and audience.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Content Category
                  </label>

                  <select
                    value={contentCategory}
                    onChange={(e) => setContentCategory(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#176B5B]"
                  >
                    <option value="">Select your main category</option>
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Technology">Technology</option>
                    <option value="Beauty">Beauty</option>
                    <option value="Fitness">Fitness</option>
                    <option value="Education">Education</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Photography">Photography</option>
                    <option value="Gaming">Gaming</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Content Niche
                  </label>

                  <textarea
                    value={contentNiche}
                    onChange={(e) => setContentNiche(e.target.value)}
                    rows={3}
                    maxLength={300}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#176B5B]"
                    placeholder="Example: Hyderabad food reviews, street food and restaurant videos"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Instagram Followers
                  </label>

                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={instagramFollowers}
                    onChange={(e) => setInstagramFollowers(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#176B5B]"
                    placeholder="Enter follower count"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    YouTube Subscribers
                  </label>

                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={youtubeSubscribers}
                    onChange={(e) => setYoutubeSubscribers(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#176B5B]"
                    placeholder="Enter subscriber count"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Collaboration Preferences
                  </label>

                  <textarea
                    value={collaborationPreferences}
                    onChange={(e) =>
                      setCollaborationPreferences(e.target.value)
                    }
                    rows={3}
                    maxLength={500}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#176B5B]"
                    placeholder="Example: Paid promotions, product reviews, restaurant visits, event promotions..."
                  />
                </div>

              </div>
            )}

            {/* City */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                City
              </label>

              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#176B5B]"
                placeholder="Enter your city"
              />
            </div>

            {/* State */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                State
              </label>

              <input
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#176B5B]"
                placeholder="Enter your state"
              />
            </div>

            {/* Bio */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                {isCreator ? "About You" : "About Your Business"}
              </label>

              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={5}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#176B5B]"
                placeholder={
                  isCreator
                    ? "Tell businesses about your content and interests..."
                    : "Describe your business and services..."
                }
              />
            </div>

            {/* Social Media Links - Creators Only */}
            {isCreator && (
              <div className="border-t border-gray-100 pt-6">

                <h2 className="text-xl font-bold text-[#263B35]">
                  Social Media Platforms
                </h2>

                <p className="mb-5 mt-1 text-sm text-gray-500">
                  Add your social media profile links (all optional).
                </p>

                <div className="mb-4">
                  <label className="mb-2 block text-sm font-semibold">
                    Instagram
                  </label>

                  <input
                    type="url"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#176B5B]"
                    placeholder="https://www.instagram.com/yourusername"
                  />
                </div>

                <div className="mb-4">
                  <label className="mb-2 block text-sm font-semibold">
                    YouTube
                  </label>

                  <input
                    type="url"
                    value={youtube}
                    onChange={(e) => setYoutube(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#176B5B]"
                    placeholder="https://www.youtube.com/@yourchannel"
                  />
                </div>

                <div className="mb-4">
                  <label className="mb-2 block text-sm font-semibold">
                    Facebook
                  </label>

                  <input
                    type="url"
                    value={facebook}
                    onChange={(e) => setFacebook(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#176B5B]"
                    placeholder="https://www.facebook.com/yourprofile"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    LinkedIn
                  </label>

                  <input
                    type="url"
                    value={linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#176B5B]"
                    placeholder="https://www.linkedin.com/in/yourprofile"
                  />
                </div>

              </div>
            )}

            {/* Save Button */}
            <button
              type="submit"
              disabled={saving || uploading}
              className="w-full rounded-xl bg-[#176B5B] py-3 font-bold text-white hover:bg-[#123F36] disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Profile"}
            </button>

            {message && (
              <p className="rounded-xl bg-[#EAF4EA] p-4 text-center text-sm text-[#176B5B]">
                {message}
              </p>
            )}

          </form>
        </div>
      </div>
    </main>
  );
}