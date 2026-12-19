"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to send message.");
      }

      setStatus("success");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F5EC] px-6 py-20">
      <div className="mx-auto max-w-6xl">

        {/* Hero Section */}
        <div className="text-center">
          <p className="mb-3 font-semibold tracking-wider text-[#39A98E]">
            GET IN TOUCH
          </p>

          <h1 className="font-[family-name:var(--font-manrope)] text-4xl font-bold text-[#263B35] md:text-5xl">
            We'd Love to Hear From You
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#64746D]">
            Have a question, an idea, or need help? We're here to help you
            connect, collaborate, and grow together.
          </p>
        </div>

        {/* Contact Content */}
        <div className="mt-16 grid gap-10 md:grid-cols-2">

          {/* Contact Information */}
          <div className="rounded-3xl bg-[#123F36] p-8 text-white md:p-10">
            <h2 className="text-2xl font-bold">Let's Connect</h2>

            <p className="mt-4 leading-7 text-[#D5E8DF]">
              Whether you're a creator or a business, we'd love to help you
              get started with LocalConnect.
            </p>

            <div className="mt-10 space-y-8">
              <div>
                <h3 className="font-semibold text-[#C9E8D8]">Email</h3>

                <a
                  href="mailto:joinlocalconnect@gmail.com"
                  className="mt-2 inline-block text-[#EAF4EA] hover:underline"
                >
                  joinlocalconnect@gmail.com
                </a>
              </div>

              <div>
                <h3 className="font-semibold text-[#C9E8D8]">
                  Our Platform
                </h3>
                <p className="mt-2 text-[#EAF4EA]">
                  Connecting local businesses and creators.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#C9E8D8]">
                  Our Tagline
                </h3>
                <p className="mt-2 text-[#EAF4EA]">
                  Connect Locally. Grow Together.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-[#DCE8DF] bg-white p-8 shadow-sm md:p-10">
            <h2 className="text-2xl font-bold text-[#263B35]">
              Send Us a Message
            </h2>

            <p className="mt-2 text-[#64746D]">
              Fill in the details below.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#263B35]">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#DCE8DF] px-4 py-3 outline-none transition focus:border-[#39A98E]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#263B35]">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-[#DCE8DF] px-4 py-3 outline-none transition focus:border-[#39A98E]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#263B35]">
                  Subject
                </label>
                <input
                  required
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="What is this about?"
                  className="w-full rounded-xl border border-[#DCE8DF] px-4 py-3 outline-none transition focus:border-[#39A98E]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#263B35]">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-[#DCE8DF] px-4 py-3 outline-none transition focus:border-[#39A98E]"
                />
              </div>

              {/* Success and Error Messages */}
              {status === "success" && (
                <p className="rounded-xl bg-[#EAF4EA] p-3 text-sm font-medium text-[#176B5B]">
                  Your message has been sent successfully! We'll get back to
                  you soon.
                </p>
              )}

              {status !== "" && status !== "success" && (
                <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                  {status}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-[#176B5B] px-6 py-3 font-semibold text-white transition hover:bg-[#123F36] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

            </form>
          </div>
        </div>
      </div>
    </main>
  );
}