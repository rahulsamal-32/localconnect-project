
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../../lib/supabase";

type SocialLinks = {
  instagram?: string;
  youtube?: string;
  facebook?: string;
  linkedin?: string;
};

type Business = {
  id: string;
  name: string;
  city: string | null;
  state: string | null;
  bio: string | null;
  avatar_url: string | null;
  social_links: SocialLinks | null;
};

const platforms = [
  "All Platforms",
  "Instagram",
  "YouTube",
  "Facebook",
  "LinkedIn",
];

export default function ExploreBusinessesPage() {
  const router = useRouter();

  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [cityFilter, setCityFilter] = useState("");
  const [platformFilter, setPlatformFilter] = useState("All Platforms");

  const [selectedBusiness, setSelectedBusiness] =
    useState<Business | null>(null);

  const [platform, setPlatform] = useState("Instagram");
  const [proposal, setProposal] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [requestMessage, setRequestMessage] = useState("");

  useEffect(() => {
    async function loadBusinesses() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }

      const { data: myProfile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profileError || myProfile?.role !== "creator") {
        router.replace("/dashboard");
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select(
          "id, name, city, state, bio, avatar_url, social_links"
        )
        .eq("role", "business")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error loading businesses:", error.message);
        setBusinesses([]);
      } else {
        setBusinesses((data || []) as Business[]);
      }

      setLoading(false);
    }

    loadBusinesses();
  }, [router]);

  const cities = useMemo(() => {
    return Array.from(
      new Set(
        businesses
          .map((business) => business.city?.trim())
          .filter((city): city is string => Boolean(city))
      )
    ).sort();
  }, [businesses]);

  const filteredBusinesses = useMemo(() => {
    return businesses.filter((business) => {
      const matchesCity =
        !cityFilter || business.city === cityFilter;

      const links = business.social_links || {};

      const matchesPlatform =
        platformFilter === "All Platforms" ||
        Boolean(
          links[platformFilter.toLowerCase() as keyof SocialLinks]
        );

      return matchesCity && matchesPlatform;
    });
  }, [businesses, cityFilter, platformFilter]);

  async function handleSendRequest() {
    if (!selectedBusiness || !proposal.trim() || !message.trim()) {
      setRequestMessage("Please complete all required fields.");
      return;
    }

    if (message.trim().length < 10) {
      setRequestMessage("Message must contain at least 10 characters.");
      return;
    }

    setSending(true);
    setRequestMessage("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.replace("/login");
      return;
    }

    const { error } = await supabase
      .from("collaboration_requests")
      .insert({
        creator_id: user.id,
        business_id: selectedBusiness.id,
        message: message.trim(),
        platform,
        proposal: proposal.trim(),
      });

    if (error) {
      console.error("Request error:", error.message);
      setRequestMessage(error.message);
      setSending(false);
      return;
    }

    setRequestMessage("Collaboration request sent successfully!");
    setSending(false);

    setTimeout(() => {
      setSelectedBusiness(null);
      setProposal("");
      setMessage("");
      setPlatform("Instagram");
      setRequestMessage("");
    }, 1500);
  }

  return (
    <main className="min-h-screen bg-[#F7F5EC] px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold tracking-widest text-[#39A98E]">
            BUSINESS DISCOVERY
          </p>

          <h1 className="font-[family-name:var(--font-manrope)] text-4xl font-bold text-[#263B35] md:text-5xl">
            Discover Local Businesses
          </h1>

          <p className="mt-5 text-base leading-8 text-[#64746D] md:text-lg">
            Find amazing businesses around you, discover new brands
            and build meaningful collaboration opportunities.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-12 rounded-3xl border border-[#DCE8DF] bg-white p-5 shadow-sm md:p-7">
          <div className="grid gap-4 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#263B35]">
                Filter by City
              </label>

              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="w-full rounded-xl border border-[#DCE8DF] bg-[#FAFCF9] px-4 py-3 text-sm text-[#263B35] outline-none focus:border-[#39A98E]"
              >
                <option value="">All Cities</option>

                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#263B35]">
                Social Media Platform
              </label>

              <select
                value={platformFilter}
                onChange={(e) => setPlatformFilter(e.target.value)}
                className="w-full rounded-xl border border-[#DCE8DF] bg-[#FAFCF9] px-4 py-3 text-sm text-[#263B35] outline-none focus:border-[#39A98E]"
              >
                {platforms.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>

        {/* Results heading */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-[family-name:var(--font-manrope)] text-2xl font-bold text-[#263B35]">
              Businesses to Explore
            </h2>

            <p className="mt-1 text-sm text-[#718078]">
              Discover registered LocalConnect businesses.
            </p>
          </div>

          <span className="rounded-full bg-[#E5F0E6] px-4 py-2 text-sm font-semibold text-[#176B5B]">
            {filteredBusinesses.length} Businesses
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#DCE8DF] border-t-[#176B5B]" />

            <p className="mt-4 text-[#64746D]">
              Finding businesses...
            </p>
          </div>
        )}

        {/* Business Cards */}
        {!loading && filteredBusinesses.length > 0 && (
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBusinesses.map((business) => {
              const links = business.social_links || {};

              return (
                <div
                  key={business.id}
                  className="flex flex-col rounded-3xl border border-[#DCE8DF] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    {business.avatar_url ? (
                      <img
                        src={business.avatar_url}
                        alt={business.name}
                        className="h-16 w-16 rounded-2xl border border-[#DCE8DF] object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E5F0E6] text-2xl font-bold text-[#176B5B]">
                        {business.name.charAt(0).toUpperCase()}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-bold text-[#263B35]">
                        {business.name}
                      </h3>

                      <p className="mt-1 text-sm text-[#718078]">
                        {business.city || "Location not added"}
                        {business.state ? `, ${business.state}` : ""}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 min-h-16 text-sm leading-7 text-[#64746D]">
                    {business.bio || "This business hasn't added a description yet."}
                  </p>

                  <div className="mt-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#718078]">
                      Social Platforms
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {Object.entries(links).map(([key, value]) =>
                        value ? (
                          <a
                            key={key}
                            href={
                              value.startsWith("http")
                                ? value
                                : `https://${value}`
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full bg-[#EAF4EA] px-3 py-1.5 text-xs font-semibold capitalize text-[#176B5B] transition hover:bg-[#C9E8D8]"
                          >
                            {key}
                          </a>
                        ) : null
                      )}

                      {!Object.values(links).some(Boolean) && (
                        <span className="text-sm text-[#89968F]">
                          No social links added
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedBusiness(business);
                      setRequestMessage("");
                    }}
                    className="mt-7 w-full rounded-full bg-[#176B5B] px-5 py-3 font-semibold text-white transition hover:bg-[#123F36]"
                  >
                    Collaborate
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty state */}
        {!loading && filteredBusinesses.length === 0 && (
          <div className="mt-8 rounded-3xl border border-dashed border-[#C9D9CE] bg-white px-6 py-16 text-center">
            <div className="text-4xl">🔎</div>

            <h3 className="mt-4 text-xl font-bold text-[#263B35]">
              No businesses found
            </h3>

            <p className="mt-2 text-sm text-[#718078]">
              Try changing your filters.
            </p>

            <button
              onClick={() => {
                setCityFilter("");
                setPlatformFilter("All Platforms");
              }}
              className="mt-5 font-semibold text-[#176B5B] hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Back to Dashboard */}
        <div className="mt-16 text-center">
          <button
            onClick={() => router.push("/dashboard")}
            className="font-semibold text-[#176B5B] transition hover:text-[#123F36]"
          >
            ← Back to Dashboard
          </button>
        </div>

      </div>

      {/* Collaboration Modal */}
      {selectedBusiness && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#123F36]/60 p-4 backdrop-blur-sm"
          onClick={() => {
            if (!sending) setSelectedBusiness(null);
          }}
        >
          <div
            className="my-auto w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold tracking-wider text-[#39A98E]">
                  COLLABORATION REQUEST
                </p>

                <h2 className="mt-2 text-2xl font-bold text-[#263B35]">
                  Connect with {selectedBusiness.name}
                </h2>
              </div>

              <button
                onClick={() => setSelectedBusiness(null)}
                disabled={sending}
                className="rounded-full bg-[#F1F5F1] px-3 py-1 text-xl text-[#52645D] hover:bg-[#E5F0E6]"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-sm font-semibold text-[#263B35]">
                Preferred platform
              </label>

              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full rounded-xl border border-[#DCE8DF] px-4 py-3 text-sm text-[#263B35] outline-none focus:border-[#39A98E]"
              >
                <option>Instagram</option>
                <option>YouTube</option>
                <option>Facebook</option>
                <option>LinkedIn</option>
                <option>Multiple Platforms</option>
                <option>Other</option>
              </select>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold text-[#263B35]">
                Collaboration proposal *
              </label>

              <textarea
                value={proposal}
                onChange={(e) => setProposal(e.target.value)}
                placeholder="Describe the collaboration you have in mind..."
                rows={3}
                maxLength={1000}
                className="w-full resize-none rounded-xl border border-[#DCE8DF] px-4 py-3 text-sm text-[#263B35] outline-none focus:border-[#39A98E]"
              />
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold text-[#263B35]">
                Message to business *
              </label>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Introduce yourself and explain why you want to collaborate..."
                rows={4}
                maxLength={1000}
                className="w-full resize-none rounded-xl border border-[#DCE8DF] px-4 py-3 text-sm text-[#263B35] outline-none focus:border-[#39A98E]"
              />
            </div>

            {requestMessage && (
              <p
                className={`mt-4 text-sm ${
                  requestMessage.includes("successfully")
                    ? "text-green-700"
                    : "text-red-600"
                }`}
              >
                {requestMessage}
              </p>
            )}

            <button
              onClick={handleSendRequest}
              disabled={sending}
              className="mt-6 w-full rounded-full bg-[#176B5B] px-6 py-3 font-semibold text-white transition hover:bg-[#123F36] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? "Sending Request..." : "Send Collaboration Request"}
            </button>

            <p className="mt-4 text-center text-xs text-[#89968F]">
              Your request will be sent directly to this business.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
