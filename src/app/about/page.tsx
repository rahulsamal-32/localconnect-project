
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F7F5EC] text-[#263B35]">

      {/* HERO */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-[#39A98E]">
              About LocalConnect
            </p>

            <h1 className="mt-5 text-5xl font-extrabold leading-tight text-[#176B5B] md:text-6xl">
              Bringing local communities closer.
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#52665D]">
              LocalConnect is a platform designed to bring local businesses
              and talented content creators together. We make discovering
              meaningful connections and collaboration opportunities easier.
            </p>

            <a
              href="/signup"
              className="mt-9 inline-block rounded-full bg-[#176B5B] px-8 py-4 font-bold text-white transition hover:bg-[#125447]"
            >
              Join Our Community →
            </a>
          </div>

          <div className="rounded-[3rem] bg-[#E5F0E6] p-8 md:p-12">
            <div className="rounded-[2rem] bg-white p-10 text-center shadow-lg">
              <div className="text-7xl">🤝</div>
              <h2 className="mt-7 text-3xl font-extrabold text-[#176B5B]">
                Connect Locally
              </h2>
              <p className="mt-3 text-[#718078]">
                Grow Together
              </p>

              <div className="mt-9 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#EAF4EA] p-5">
                  <div className="text-4xl">🎨</div>
                  <p className="mt-3 font-bold text-[#176B5B]">Creators</p>
                </div>

                <div className="rounded-2xl bg-[#EAF4EA] p-5">
                  <div className="text-4xl">🏪</div>
                  <p className="mt-3 font-bold text-[#176B5B]">Businesses</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-bold uppercase tracking-widest text-[#39A98E]">
            Our Story
          </p>

          <h2 className="mt-4 text-4xl font-extrabold text-[#176B5B] md:text-5xl">
            Every great connection starts somewhere.
          </h2>

          <p className="mt-7 text-lg leading-8 text-[#718078]">
            Local businesses have great products and services. Creators
            have creativity, talent and audiences. But finding the right
            people to work together is not always easy.
          </p>

          <p className="mt-5 text-lg leading-8 text-[#718078]">
            LocalConnect aims to bridge that gap by creating one platform
            where businesses and creators can discover each other,
            communicate and build meaningful collaborations.
          </p>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#39A98E]">
              What Drives Us
            </p>

            <h2 className="mt-4 text-4xl font-extrabold text-[#176B5B]">
              Our Mission & Vision
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-[2rem] bg-[#E5F0E6] p-9 md:p-12">
              <div className="text-5xl">🎯</div>
              <h3 className="mt-6 text-3xl font-extrabold text-[#176B5B]">
                Our Mission
              </h3>
              <p className="mt-5 leading-8 text-[#52665D]">
                To make local collaboration easier by connecting businesses
                with relevant creators and helping both communities discover
                opportunities to grow together.
              </p>
            </div>

            <div className="rounded-[2rem] bg-[#EAF4EA] p-9 md:p-12">
              <div className="text-5xl">🌱</div>
              <h3 className="mt-6 text-3xl font-extrabold text-[#176B5B]">
                Our Vision
              </h3>
              <p className="mt-5 leading-8 text-[#52665D]">
                To build a connected local ecosystem where every business
                can discover creative talent and every creator can find
                meaningful opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#39A98E]">
              What We Believe
            </p>

            <h2 className="mt-4 text-4xl font-extrabold text-[#176B5B]">
              Values that bring us together
            </h2>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "🤝",
                title: "Connection",
                desc: "Building meaningful relationships between local communities.",
              },
              {
                icon: "💡",
                title: "Creativity",
                desc: "Encouraging new ideas, content and collaborations.",
              },
              {
                icon: "🌍",
                title: "Community",
                desc: "Supporting local businesses and independent creators.",
              },
              {
                icon: "🚀",
                title: "Growth",
                desc: "Creating opportunities for everyone to move forward.",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="rounded-3xl border border-[#176B5B]/10 bg-[#F7F5EC] p-7 transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="text-4xl">{value.icon}</div>
                <h3 className="mt-5 text-xl font-bold text-[#176B5B]">
                  {value.title}
                </h3>
                <p className="mt-3 leading-7 text-[#718078]">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-[2.5rem] bg-[#176B5B] px-8 py-16 text-center text-white md:px-16">
          <h2 className="text-4xl font-extrabold md:text-5xl">
            Be part of something local.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/75">
            Join LocalConnect and discover how the right connections
            can create new opportunities.
          </p>

          <a
            href="/signup"
            className="mt-9 inline-block rounded-full bg-[#F7F5EC] px-9 py-4 font-bold text-[#176B5B] transition hover:bg-white"
          >
            Get Started Today →
          </a>
        </div>
      </section>

    </main>
  );
}
