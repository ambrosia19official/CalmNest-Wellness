"use client";

import { useState } from "react";

const services = [
  "Individual Therapy",
  "Guided Meditation",
  "Wellness Coaching",
  "Group Program",
];

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
];

const steps = ["Your Details", "Preferences", "Confirm"];

export default function BookPage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    format: "",
    date: "",
    time: "",
    notes: "",
    firstTime: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function next() {
    setStep((s) => Math.min(s + 1, 2));
  }

  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-white">
        <div className="text-center max-w-md px-4">
          <p className="text-5xl mb-4">🌿</p>
          <h1 className="text-2xl font-bold text-stone-800 mb-2">
            Booking Confirmed
          </h1>
          <p className="text-stone-500 text-sm leading-relaxed mb-6">
            Thank you, <strong>{form.name}</strong>. Your consultation request
            has been received. A member of our team will contact you at{" "}
            <strong>{form.email}</strong> within one business day to confirm your
            appointment.
          </p>
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 text-left text-sm text-stone-600 space-y-2">
            <p><span className="font-semibold">Service:</span> {form.service}</p>
            <p><span className="font-semibold">Format:</span> {form.format}</p>
            <p><span className="font-semibold">Preferred Date:</span> {form.date}</p>
            <p><span className="font-semibold">Preferred Time:</span> {form.time}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-stone-50 border-b border-stone-200">
        <div className="section py-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 mb-3">
            Book a Session
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-3 text-balance">
            Schedule Your Consultation
          </h1>
          <p className="text-stone-500 max-w-lg mx-auto">
            Your first consultation is free and carries no obligation. We'll
            listen, answer your questions, and recommend the right path forward.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="bg-white">
        <div className="section max-w-2xl">

          {/* Step Indicator */}
          <div className="flex items-center gap-0 mb-10">
            {steps.map((label, i) => (
              <div key={label} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                      i < step
                        ? "bg-teal-600 border-teal-600 text-white"
                        : i === step
                        ? "border-teal-600 text-teal-600 bg-white"
                        : "border-stone-200 text-stone-300 bg-white"
                    }`}
                  >
                    {i < step ? "✓" : i + 1}
                  </div>
                  <span
                    className={`text-xs mt-1.5 font-medium ${
                      i === step ? "text-teal-600" : "text-stone-400"
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 mb-5 ${
                      i < step ? "bg-teal-600" : "bg-stone-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

            {/* Step 0 — Your Details */}
            {step === 0 && (
              <>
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
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                    Phone Number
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
                    Is this your first time seeking therapy or wellness support?
                  </label>
                  <div className="flex gap-3">
                    {["Yes", "No"].map((opt) => (
                      <label key={opt} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="firstTime"
                          value={opt}
                          checked={form.firstTime === opt}
                          onChange={handleChange}
                          className="accent-teal-600"
                        />
                        <span className="text-sm text-stone-600">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={next}
                  disabled={!form.name || !form.email}
                  className="btn-primary self-start disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continue →
                </button>
              </>
            )}

            {/* Step 1 — Preferences */}
            {step === 1 && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                    Service <span className="text-red-400">*</span>
                  </label>
                  <select
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition bg-white"
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                    Preferred Format <span className="text-red-400">*</span>
                  </label>
                  <div className="flex gap-3">
                    {["In-Person", "Online (Telehealth)"].map((opt) => (
                      <label key={opt} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="format"
                          value={opt}
                          checked={form.format === opt}
                          onChange={handleChange}
                          className="accent-teal-600"
                        />
                        <span className="text-sm text-stone-600">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                      Preferred Date <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={form.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                      Preferred Time <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="time"
                      required
                      value={form.time}
                      onChange={handleChange}
                      className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition bg-white"
                    >
                      <option value="">Select a time</option>
                      {timeSlots.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                    Additional Notes
                  </label>
                  <textarea
                    name="notes"
                    rows={4}
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Share anything you'd like us to know before your consultation..."
                    className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition resize-none"
                  />
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={back} className="btn-outline">
                    ← Back
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    disabled={!form.service || !form.format || !form.date || !form.time}
                    className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Review →
                  </button>
                </div>
              </>
            )}

            {/* Step 2 — Confirm */}
            {step === 2 && (
              <>
                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 flex flex-col gap-3 text-sm text-stone-600">
                  <h3 className="text-base font-semibold text-stone-800 mb-1">
                    Review Your Details
                  </h3>
                  {[
                    ["Name", form.name],
                    ["Email", form.email],
                    ["Phone", form.phone || "—"],
                    ["Service", form.service],
                    ["Format", form.format],
                    ["Date", form.date],
                    ["Time", form.time],
                    ["First Time", form.firstTime || "—"],
                    ["Notes", form.notes || "—"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 border-b border-stone-100 pb-2 last:border-0 last:pb-0">
                      <span className="font-medium text-stone-500">{label}</span>
                      <span className="text-stone-700 text-right">{value}</span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-stone-400 leading-relaxed">
                  By submitting this form, you consent to CalmNest Wellness
                  contacting you to confirm your appointment. Your information is
                  handled in accordance with our Privacy Policy.
                </p>

                <div className="flex gap-3">
                  <button type="button" onClick={back} className="btn-outline">
                    ← Edit
                  </button>
                  <button type="submit" className="btn-primary">
                    Confirm Booking
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
