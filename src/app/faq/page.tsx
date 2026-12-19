
"use client";

import { useState } from "react";

const faqs = [
  {
    category: "Getting Started",
    question: "What is LocalConnect?",
    answer:
      "LocalConnect is a platform that connects local businesses with social media creators to discover collaboration opportunities and grow together.",
  },
  {
    category: "Getting Started",
    question: "Who can join LocalConnect?",
    answer:
      "Both local businesses and social media creators can join LocalConnect and create a profile based on their role.",
  },
  {
    category: "Getting Started",
    question: "Is LocalConnect free to join?",
    answer:
      "You can create an account and get started on LocalConnect. Any future premium features or pricing will be clearly communicated.",
  },
  {
    category: "For Creators",
    question: "How can creators find businesses?",
    answer:
      "Creators can explore local businesses, discover brands in their area, and reach out to businesses for potential collaborations.",
  },
  {
    category: "For Creators",
    question: "Do I need a large number of followers?",
    answer:
      "No. Creators of different sizes can join. Local businesses may value local reach, creativity, engagement, and relevant content.",
  },
  {
    category: "For Businesses",
    question: "How can businesses find creators?",
    answer:
      "Businesses can explore creator profiles and identify people whose content, audience, and location match their promotion goals.",
  },
  {
    category: "For Businesses",
    question: "Can businesses choose their preferred creators?",
    answer:
      "Yes. Businesses can explore available profiles and contact creators who match their collaboration requirements.",
  },
  {
    category: "Collaborations",
    question: "How do collaborations work?",
    answer:
      "Creators and businesses can connect, discuss promotion ideas, agree on expectations, and coordinate their collaboration directly.",
  },
  {
    category: "Collaborations",
    question: "Does LocalConnect process payments?",
    answer:
      "Currently, LocalConnect does not process collaboration payments. Businesses and creators coordinate their payment arrangements directly.",
  },
  {
    category: "Account",
    question: "Can I update my profile later?",
    answer:
      "Yes. You will be able to update your profile details as your business or creator journey grows.",
  },
];

const categories = [
  "All Questions",
  "Getting Started",
  "For Creators",
  "For Businesses",
  "Collaborations",
  "Account",
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs =
    activeCategory === "All Questions"
      ? faqs
      : faqs.filter((faq) => faq.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#F7F5EC] px-5 py-20 md:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Hero */}
        <section className="text-center">
          <p className="mb-3 font-semibold tracking-widest text-[#39A98E]">
            HELP CENTER
          </p>

          <h1 className="font-[family-name:var(--font-manrope)] text-4xl font-bold text-[#263B35] md:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#64746D]">
            Everything you need to know about LocalConnect, connecting with
            creators, and growing local businesses.
          </p>
        </section>

        {/* Category Filters */}
        <section className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setOpenIndex(null);
              }}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-[#176B5B] text-white"
                  : "border border-[#DCE8DF] bg-white text-[#52645D] hover:border-[#39A98E]"
              }`}
            >
              {category}
            </button>
          ))}
        </section>

        {/* FAQ List */}
        <section className="mx-auto mt-12 max-w-4xl space-y-4">
          {filteredFaqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-[#DCE8DF] bg-white shadow-sm"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
              >
                <span className="font-semibold text-[#263B35]">
                  {faq.question}
                </span>

                <span className="text-2xl font-medium text-[#176B5B]">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <div className="border-t border-[#EAF4EA] px-6 py-5">
                  <p className="leading-7 text-[#64746D]">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Bottom CTA */}
        <section className="mt-20 rounded-3xl bg-[#123F36] px-6 py-12 text-center md:px-12">
          <h2 className="font-[family-name:var(--font-manrope)] text-3xl font-bold text-white">
            Still Have Questions?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#D5E8DF]">
            We're here to help. Reach out to our team and let's make your
            LocalConnect experience better.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-block rounded-full bg-[#C9E8D8] px-8 py-3 font-semibold text-[#123F36] transition hover:bg-white"
          >
            Contact Us
          </a>
        </section>

      </div>
    </main>
  );
}
