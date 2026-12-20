"use client";

import { useState } from "react";

const businesses = [
  { name: "The Urban Cafe", category: "Cafe & Restaurant", location: "Hyderabad", tag: "Food & Dining" },
  { name: "Style Avenue", category: "Fashion Boutique", location: "Bengaluru", tag: "Fashion" },
  { name: "FitZone Studio", category: "Fitness Centre", location: "Hyderabad", tag: "Fitness" },
];

const benefits = [
  {
    icon: "📍",
    title: "Discover Nearby",
    desc: "Find creators and businesses around your location and build meaningful local connections.",
  },
  {
    icon: "🤝",
    title: "Meaningful Collaborations",
    desc: "Connect with the right people and create opportunities that benefit everyone.",
  },
  {
    icon: "🚀",
    title: "Grow Together",
    desc: "Build your reach, improve visibility and grow your local presence.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create Your Profile",
    desc: "Join LocalConnect as a creator or a business and showcase what you offer.",
  },
  {
    number: "02",
    title: "Discover Connections",
    desc: "Explore relevant creators and businesses in your area.",
  },
  {
    number: "03",
    title: "Connect & Collaborate",
    desc: "Reach out, discuss opportunities and grow together.",
  },
];

const faqs = [
  {
    question: "What is LocalConnect?",
    answer: "LocalConnect is a platform that connects local businesses with social media creators to discover collaboration opportunities and grow together.",
  },
  {
    question: "Who can join LocalConnect?",
    answer: "Local businesses, independent creators, influencers and content creators can join the platform.",
  },
  {
    question: "Is LocalConnect free to join?",
    answer: "You can create an account and explore the platform. Any future paid features will be clearly communicated.",
  },
  {
    question: "Can a business find creators nearby?",
    answer: "Yes. Businesses can explore creators based on location, category, social media platform and other relevant preferences.",
  },
  {
    question: "How do creators collaborate with businesses?",
    answer: "Creators can discover businesses, contact them and discuss collaboration opportunities directly.",
  },
  {
    question: "Does LocalConnect handle payments?",
    answer: "Initially, collaborations and payments are arranged directly between businesses and creators.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F5EC] pt-[73px] text-[#263B35]">

      {/* NAVIGATION */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#F7F5EC]/95 backdrop-blur-md border-b border-[#263B35]/10">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="h-20 flex items-center justify-between">

            {/* LOGO */}
            <a href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-[#176B5B] flex items-center justify-center">
                <span className="text-white text-xl font-bold">L</span>
              </div>

              <span className="text-2xl font-bold text-[#176B5B]">
                LocalConnect
              </span>
            </a>

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden lg:flex items-center gap-7 whitespace-nowrap">

              <a href="/" className="text-[#263B35] hover:text-[#176B5B] font-medium transition">
                Home
              </a>

              {/* EXPLORE DROPDOWN */}
              <div
                className="relative py-7"
                onMouseEnter={() => setExploreOpen(true)}
                onMouseLeave={() => setExploreOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setExploreOpen(!exploreOpen)}
                  aria-expanded={exploreOpen}
                  className="flex items-center gap-2 text-[#263B35] hover:text-[#176B5B] font-medium transition"
                >
                  Explore
                  <span className={`transition-transform ${exploreOpen ? "rotate-180" : ""}`}>
                    ▼
                  </span>
                </button>

                {exploreOpen && (
                  <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-[#263B35]/10 p-2">

                    <a
                      href="/explore/creators"
                      onClick={() => setExploreOpen(false)}
                      className="block p-3 rounded-lg hover:bg-[#EAF4EA] transition"
                    >
                      <p className="font-semibold text-[#263B35]">
                        Explore Creators
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Discover talented content creators
                      </p>
                    </a>

                    <a
                      href="/explore/businesses"
                      onClick={() => setExploreOpen(false)}
                      className="block p-3 rounded-lg hover:bg-[#EAF4EA] transition"
                    >
                      <p className="font-semibold text-[#263B35]">
                        Explore Businesses
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Find local businesses and brands
                      </p>
                    </a>

                  </div>
                )}
              </div>

              <a href="#how-it-works" className="text-[#263B35] hover:text-[#176B5B] font-medium transition">
                How It Works
              </a>

              <a href="#about" className="text-[#263B35] hover:text-[#176B5B] font-medium transition">
                About
              </a>

              <a href="/contact" className="text-[#263B35] hover:text-[#176B5B] font-medium transition">
                Contact
              </a>

            </nav>

            {/* DESKTOP BUTTONS */}
            <div className="hidden lg:flex items-center gap-4">

              <a
                href="/login"
                className="font-semibold text-[#263B35] hover:text-[#176B5B] transition"
              >
                Login
              </a>

              <a
                href="/signup"
                className="bg-[#176B5B] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#123F36] transition"
              >
                Get Started
              </a>

            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(!menuOpen);
                setMobileExploreOpen(false);
              }}
              className="lg:hidden text-[#263B35] text-2xl p-2"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? "✕" : "☰"}
            </button>

          </div>

          {/* MOBILE NAVIGATION */}
          {menuOpen && (
            <div className="lg:hidden border-t border-[#263B35]/10 py-5">

              <nav className="flex flex-col gap-4">

                <a
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="font-medium text-[#263B35] hover:text-[#176B5B]"
                >
                  Home
                </a>

                {/* MOBILE EXPLORE */}
                <div>

                  <button
                    type="button"
                    onClick={() => setMobileExploreOpen(!mobileExploreOpen)}
                    aria-expanded={mobileExploreOpen}
                    className="w-full flex items-center justify-between font-medium text-[#263B35] hover:text-[#176B5B]"
                  >
                    Explore

                    <span className={`transition-transform ${mobileExploreOpen ? "rotate-180" : ""}`}>
                      ▼
                    </span>
                  </button>

                  {mobileExploreOpen && (
                    <div className="mt-3 ml-3 pl-4 border-l-2 border-[#C9E8D8] flex flex-col gap-3">

                      <a
                        href="/explore/creators"
                        onClick={() => {
                          setMenuOpen(false);
                          setMobileExploreOpen(false);
                        }}
                        className="text-[#263B35] hover:text-[#176B5B]"
                      >
                        Explore Creators
                      </a>

                      <a
                        href="/explore/businesses"
                        onClick={() => {
                          setMenuOpen(false);
                          setMobileExploreOpen(false);
                        }}
                        className="text-[#263B35] hover:text-[#176B5B]"
                      >
                        Explore Businesses
                      </a>

                    </div>
                  )}

                </div>

                <a
                  href="#how-it-works"
                  onClick={() => setMenuOpen(false)}
                  className="font-medium text-[#263B35] hover:text-[#176B5B]"
                >
                  How It Works
                </a>

                <a
                  href="#about"
                  onClick={() => setMenuOpen(false)}
                  className="font-medium text-[#263B35] hover:text-[#176B5B]"
                >
                  About
                </a>

                <a
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="font-medium text-[#263B35] hover:text-[#176B5B]"
                >
                  Contact
                </a>

                <div className="flex flex-col gap-3 pt-4 border-t border-[#263B35]/10">

                  <a
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="font-semibold text-[#263B35]"
                  >
                    Login
                  </a>

                  <a
                    href="/signup"
                    onClick={() => setMenuOpen(false)}
                    className="bg-[#176B5B] text-white text-center px-5 py-3 rounded-full font-semibold"
                  >
                    Get Started
                  </a>

                </div>

              </nav>

            </div>
          )}

        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative scroll-mt-24 px-6 py-24 md:py-32">
        <div className="absolute -right-24 -top-20 h-96 w-96 rounded-full bg-[#C9E8D8]/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[#39A98E]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#39A98E]/30 bg-[#C9E8D8]/50 px-4 py-2 text-sm font-semibold text-[#176B5B]">
              <span className="h-2 w-2 rounded-full bg-[#39A98E]" />
              Your local growth community
            </div>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-tight tracking-tight text-[#176B5B] md:text-7xl">
              Great things happen when we
              <span className="text-[#39A98E]"> connect.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#52665D]">
              Bringing local businesses and talented creators together.
              Discover opportunities, build connections and grow together
              with LocalConnect.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/signup"
                className="rounded-full bg-[#176B5B] px-8 py-4 font-bold text-white shadow-lg shadow-[#176B5B]/15 transition hover:-translate-y-1 hover:bg-[#125447]"
              >
                Join LocalConnect →
              </a>

              <a
                href="#how-it-works"
                className="rounded-full border border-[#176B5B]/25 bg-white px-8 py-4 font-bold text-[#176B5B] transition hover:bg-[#C9E8D8]/40"
              >
                Discover How It Works
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-8">
              <div>
                <p className="text-2xl font-extrabold text-[#176B5B]">Local</p>
                <p className="text-sm text-[#718078]">Connections</p>
              </div>

              <div className="h-12 w-px bg-[#176B5B]/15" />

              <div>
                <p className="text-2xl font-extrabold text-[#176B5B]">Creative</p>
                <p className="text-sm text-[#718078]">Collaborations</p>
              </div>

              <div className="h-12 w-px bg-[#176B5B]/15" />

              <div>
                <p className="text-2xl font-extrabold text-[#176B5B]">Together</p>
                <p className="text-sm text-[#718078]">Growth</p>
              </div>
            </div>
          </div>

          {/* HERO ILLUSTRATION */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-8 rounded-full bg-[#C9E8D8] blur-2xl" />

            <div className="relative rounded-[3rem] border border-white bg-white/70 p-7 shadow-2xl shadow-[#176B5B]/10 backdrop-blur">
              <div className="rounded-[2rem] bg-[#EAF4EA] p-7">

                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#176B5B]">
                    LOCAL COMMUNITY
                  </span>
                  <span className="text-2xl">✦</span>
                </div>

                <div className="py-10 text-center">
                  <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#176B5B] text-6xl shadow-xl">
                    🤝
                  </div>

                  <h2 className="mt-6 text-3xl font-extrabold text-[#176B5B]">
                    Connect Locally
                  </h2>

                  <p className="mt-2 text-[#52665D]">
                    Grow Together
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
                    <div className="text-3xl">🎨</div>
                    <p className="mt-2 font-bold text-[#176B5B]">Creators</p>
                    <p className="text-xs text-[#718078]">Share your talent</p>
                  </div>

                  <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
                    <div className="text-3xl">🏪</div>
                    <p className="mt-2 font-bold text-[#176B5B]">Businesses</p>
                    <p className="text-xs text-[#718078]">Grow your brand</p>
                  </div>
                </div>

              </div>
            </div>

            <div className="absolute -left-5 top-24 rounded-2xl bg-white p-4 shadow-xl">
              <span className="text-2xl">📍</span>
              <p className="mt-1 text-xs font-bold text-[#176B5B]">Near You</p>
            </div>

            <div className="absolute -right-4 bottom-16 rounded-2xl bg-white p-4 shadow-xl">
              <span className="text-2xl">✨</span>
              <p className="mt-1 text-xs font-bold text-[#176B5B]">Grow Together</p>
            </div>

          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#39A98E]">
              Why LocalConnect
            </p>

            <h2 className="mt-4 text-4xl font-extrabold text-[#176B5B] md:text-5xl">
              Local connections. Bigger possibilities.
            </h2>

            <p className="mt-5 leading-7 text-[#718078]">
              The right connection can create amazing opportunities.
              We make discovering those connections easier.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {benefits.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-[#176B5B]/10 bg-[#F7F5EC] p-8 transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C9E8D8] text-3xl">
                  {item.icon}
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#176B5B]">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-[#718078]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FEATURED BUSINESSES */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="font-bold uppercase tracking-widest text-[#39A98E]">
                Local businesses
              </p>

              <h2 className="mt-3 text-4xl font-extrabold text-[#176B5B]">
                Discover local businesses
              </h2>

              <p className="mt-4 text-[#718078]">
                Find interesting local brands and collaboration opportunities.
              </p>
            </div>

            <a
              href="/explore/businesses"
              className="font-bold text-[#176B5B] hover:text-[#39A98E]"
            >
              View All Businesses →
            </a>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {businesses.map((business, index) => (
              <div
                key={business.name}
                className="overflow-hidden rounded-3xl border border-[#176B5B]/10 bg-white transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-48 items-center justify-center bg-[#EAF4EA]">
                  <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-white text-6xl shadow-lg">
                    {["☕", "👗", "🏋️"][index]}
                  </div>
                </div>

                <div className="p-7">
                  <span className="rounded-full bg-[#C9E8D8] px-3 py-1 text-xs font-bold text-[#176B5B]">
                    {business.tag}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-[#176B5B]">
                    {business.name}
                  </h3>

                  <p className="mt-1 text-sm text-[#718078]">
                    {business.category}
                  </p>

                  <p className="mt-5 border-t border-[#176B5B]/10 pt-4 text-sm text-[#718078]">
                    📍 {business.location}
                  </p>

                  <a
                    href="/explore/businesses"
                    className="mt-6 block rounded-full border border-[#176B5B] py-3 text-center font-bold text-[#176B5B] transition hover:bg-[#176B5B] hover:text-white"
                  >
                    View Business
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="scroll-mt-24 bg-[#176B5B] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#A8DDC4]">
              Simple process
            </p>

            <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
              How LocalConnect works
            </h2>

            <p className="mt-5 leading-7 text-white/70">
              Start connecting and growing in just three simple steps.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-white/15 bg-white/5 p-8"
              >
                <p className="text-5xl font-extrabold text-[#A8DDC4]">
                  {step.number}
                </p>

                <h3 className="mt-7 text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-white/70">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FOR BUSINESSES AND CREATORS */}
      <section id="about" className="scroll-mt-24 px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#39A98E]">
              One platform, two communities
            </p>

            <h2 className="mt-4 text-4xl font-extrabold text-[#176B5B] md:text-5xl">
              Built for both sides of growth
            </h2>

            <p className="mt-5 leading-7 text-[#718078]">
              Whether you create content or run a business,
              LocalConnect helps you find the right connections.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">

            <div className="rounded-[2rem] bg-[#E5F0E6] p-9 md:p-12">
              <div className="text-5xl">🏪</div>

              <h3 className="mt-6 text-3xl font-extrabold text-[#176B5B]">
                For Businesses
              </h3>

              <p className="mt-4 leading-7 text-[#52665D]">
                Discover local creators who can help your business
                reach new audiences and build a stronger presence.
              </p>

              <ul className="mt-7 space-y-4 text-[#344F43]">
                <li>✓ Discover local creators</li>
                <li>✓ Find relevant content creators</li>
                <li>✓ Build promotional partnerships</li>
                <li>✓ Grow your local brand</li>
              </ul>

              <a
                href="/signup?role=business"
                className="mt-9 inline-block rounded-full bg-[#176B5B] px-7 py-4 font-bold text-white hover:bg-[#125447]"
              >
                Join as a Business →
              </a>
            </div>

            <div className="rounded-[2rem] bg-[#EAF4EA] p-9 md:p-12">
              <div className="text-5xl">🎨</div>

              <h3 className="mt-6 text-3xl font-extrabold text-[#176B5B]">
                For Creators
              </h3>

              <p className="mt-4 leading-7 text-[#52665D]">
                Showcase your creativity, connect with local brands
                and discover exciting collaboration opportunities.
              </p>

              <ul className="mt-7 space-y-4 text-[#344F43]">
                <li>✓ Showcase your creator profile</li>
                <li>✓ Discover nearby businesses</li>
                <li>✓ Find collaboration opportunities</li>
                <li>✓ Grow your creator journey</li>
              </ul>

              <a
                href="/signup?role=creator"
                className="mt-9 inline-block rounded-full bg-[#176B5B] px-7 py-4 font-bold text-white hover:bg-[#125447]"
              >
                Join as a Creator →
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#39A98E]">
              Community stories
            </p>

            <h2 className="mt-4 text-4xl font-extrabold text-[#176B5B]">
              Connections that inspire growth
            </h2>

            <p className="mt-4 text-sm text-[#718078]">
              Illustrative sample testimonials — replace with real feedback when available.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {[
              {
                quote: "A great platform concept for finding local people and building meaningful partnerships.",
                name: "Aarav",
                role: "Creator community",
              },
              {
                quote: "Local businesses deserve better ways to connect with talented creators in their area.",
                name: "Priya",
                role: "Small business community",
              },
              {
                quote: "The best collaborations start with the right connections, right in your neighbourhood.",
                name: "Kiran",
                role: "Local community",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-3xl border border-[#176B5B]/10 bg-[#F7F5EC] p-8"
              >
                <div className="text-3xl text-[#39A98E]">“</div>

                <p className="mt-3 leading-7 text-[#52665D]">
                  {item.quote}
                </p>

                <div className="mt-7 border-t border-[#176B5B]/10 pt-5">
                  <p className="font-bold text-[#176B5B]">
                    {item.name}
                  </p>

                  <p className="mt-1 text-sm text-[#718078]">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">

          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-[#39A98E]">
              Need to know more?
            </p>

            <h2 className="mt-4 text-4xl font-extrabold text-[#176B5B]">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#176B5B]/10 bg-white"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="flex w-full items-center justify-between gap-5 p-6 text-left font-bold text-[#176B5B]"
                >
                  {faq.question}

                  <span className="text-2xl text-[#39A98E]">
                    {activeFaq === index ? "−" : "+"}
                  </span>
                </button>

                {activeFaq === index && (
                  <p className="px-6 pb-6 leading-7 text-[#718078]">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#176B5B] px-8 py-16 text-center text-white md:px-16">

          <div className="mx-auto max-w-3xl">
            <p className="font-bold uppercase tracking-widest text-[#A8DDC4]">
              Your next connection starts here
            </p>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl">
              Let's grow something great together.
            </h2>

            <p className="mt-6 leading-7 text-white/75">
              Join a community where local businesses and creators
              discover opportunities and support each other's growth.
            </p>

            <a
              href="/signup"
              className="mt-9 inline-block rounded-full bg-[#F7F5EC] px-9 py-4 font-bold text-[#176B5B] shadow-lg transition hover:-translate-y-1 hover:bg-white"
            >
              Get Started Today →
            </a>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="scroll-mt-24 bg-[#123F36] px-6 pb-8 pt-16 text-white">

        <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <a href="#home" className="text-2xl font-extrabold">
              Local<span className="text-[#8ED4B5]">Connect</span>
            </a>

            <p className="mt-5 max-w-xs leading-7 text-white/65">
              Connecting local businesses and creators to discover
              opportunities and grow together.
            </p>

            <p className="mt-5 font-semibold text-[#A8DDC4]">
              Connect Locally. Grow Together.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>

            <div className="mt-6 space-y-4 text-sm text-white/65">
              <a href="#home" className="block hover:text-white">Home</a>
              <a href="#about" className="block hover:text-white">About Us</a>
              <a href="#how-it-works" className="block hover:text-white">How It Works</a>
              <a href="/explore" className="block hover:text-white">Explore</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Explore</h3>

            <div className="mt-6 space-y-4 text-sm text-white/65">
              <a href="/explore/creators" className="block hover:text-white">Creators</a>
              <a href="/explore/businesses" className="block hover:text-white">Businesses</a>
              <a href="/signup?role=creator" className="block hover:text-white">Join as Creator</a>
              <a href="/signup?role=business" className="block hover:text-white">Join as Business</a>
            </div>
          </div>

          {/* GET IN TOUCH */}
          <div>
            <h3 className="font-bold">Get in Touch</h3>

            <div className="mt-6 space-y-4 text-sm text-white/65">
              <a
                href="mailto:joinlocalconnect@gmail.com"
                className="block transition hover:text-white"
              >
                joinlocalconnect@gmail.com
              </a>

              <a href="/contact" className="block hover:text-white">
                Contact Us
              </a>

              <a href="/faq" className="block hover:text-white">
                FAQs
              </a>
            </div>
          </div>

        </div>

        <div className="mx-auto mt-14 flex max-w-7xl flex-col justify-between gap-5 border-t border-white/15 pt-7 text-sm text-white/55 md:flex-row">

          <p>© 2026 LocalConnect. All rights reserved.</p>

          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-white">
              Privacy Policy
            </a>

            <a href="/terms" className="hover:text-white">
              Terms of Service
            </a>
          </div>

        </div>

      </footer>

    </main>
  );
}