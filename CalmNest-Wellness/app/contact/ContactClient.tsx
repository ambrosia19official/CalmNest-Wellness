"use client";

import { useState } from "react";
import { submitContactForm } from "@/app/actions/contact";

const contactDetails = [
  {
    icon: "📍",
    label: "Address",
    value: "12 Serenity Lane, Suite 400\nNew York, NY 10001",
  },
  {
    icon: "📞",
    label: "Phone",
    value: "+1 (212) 555-0192",
  },
  {
    icon: "✉️",
    label: "Email",
    value: "hello@calmnest.com",
  },
  {
    icon: "🕐",
    label: "Office Hours",
    value: "Mon – Fri: 8:00 AM – 7:00 PM\nSat: 9:00 AM – 2:00 PM",
  },
];

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await submitContactForm(form);

    if (result.success) {
      setSubmitted(true);
    } else {
      setError(result.error ?? "Something went wrong. Please try again.");
    }

    setLoading(false);
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-stone-50 border-b border-stone-200">
        <div className="section py-14 sm:py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 mb-3">
            Contact Us
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4 text-balance">
            We're Here to Help
          </h1>
          <p className="text-stone-500 max-w-xl mx-auto text-lg leading-relaxed">
            Have a question about our services or want to speak with someone
            before booking? Reach out — our team typically responds within one
            business day.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="bg-white">
        <div className="section grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h2 className="text-xl font-bold text-stone-800">Contact Information</h2>
            <div className="flex flex-col gap-5">
              {contactDetails.map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{item.icon}</span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-sm text-stone-600 leading-relaxed whitespace-pre-line">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps Embed */}
            <div className="mt-2 rounded-2xl overflow-hidden border border-stone-200 h-52">
              <iframe
                title="CalmNest Wellness Location"
                src="https://maps.google.com/maps?q=New+York+NY+10001&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <h2 className="text-xl font-bold text-stone-800 mb-6">Send Us a Message</h2>

            {submitted ? (
              <div className="rounded-2xl bg-teal-50 border border-teal-200 p-8 text-center">
                <p className="text-3xl mb-3">✅</p>
                <h3 className="text-lg font-semibold text-stone-800 mb-1">
                  Message Received
                </h3>
                <p className="text-sm text-stone-500">
                  Thank you for reaching out. A member of our team will be in
                  touch within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                {/* Error Banner */}
                {error && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                      Email Address <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@email.com"
                      className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                      Phone (optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 (000) 000-0000"
                      className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                      Subject <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition bg-white"
                    >
                      <option value="">Select a topic</option>
                      <option>Individual Therapy</option>
                      <option>Guided Meditation</option>
                      <option>Wellness Coaching</option>
                      <option>Group Programs</option>
                      <option>Insurance & Billing</option>
                      <option>General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us what's on your mind..."
                    className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary self-start disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
