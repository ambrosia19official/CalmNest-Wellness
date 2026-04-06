import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore the full range of professional wellness services offered at CalmNest — from individual therapy to group programs and wellness coaching.",
};

const services = [
  {
    icon: "🧠",
    title: "Individual Therapy",
    duration: "50 min",
    price: "$120 / session",
    description:
      "Structured one-on-one sessions with a licensed therapist. We employ evidence-based approaches including CBT, DBT, and ACT to address anxiety, depression, trauma, grief, and life transitions.",
    includes: [
      "Initial assessment & treatment planning",
      "Weekly or bi-weekly sessions",
      "Secure digital session notes",
      "Between-session support resources",
    ],
  },
  {
    icon: "🧘",
    title: "Guided Meditation",
    duration: "45 min",
    price: "$75 / session",
    description:
      "Clinically informed mindfulness and meditation sessions designed to reduce stress, improve focus, and build emotional regulation skills over time.",
    includes: [
      "Breathwork & body scan techniques",
      "Personalised meditation plan",
      "Audio recordings for home practice",
      "Progress tracking",
    ],
  },
  {
    icon: "🌱",
    title: "Wellness Coaching",
    duration: "60 min",
    price: "$95 / session",
    description:
      "Goal-oriented coaching sessions that help you design sustainable habits, improve work-life balance, and align your daily routine with your long-term wellbeing.",
    includes: [
      "Comprehensive lifestyle assessment",
      "Personalised wellness roadmap",
      "Accountability check-ins",
      "Nutrition & sleep guidance",
    ],
  },
  {
    icon: "🤝",
    title: "Group Programs",
    duration: "90 min",
    price: "$45 / session",
    description:
      "Facilitated group sessions that create a structured space for shared healing. Programs run in 8-week cohorts covering themes such as stress management, grief support, and self-esteem.",
    includes: [
      "8-week structured curriculum",
      "Licensed facilitator",
      "Peer support community",
      "Workbooks & resources included",
    ],
  },
];

const faqs = [
  {
    q: "Do you accept insurance?",
    a: "We accept most major insurance plans and also offer self-pay options. Contact us for a benefits verification before your first session.",
  },
  {
    q: "Are sessions available online?",
    a: "Yes. All services are available via secure telehealth. In-person sessions are also offered at our clinic.",
  },
  {
    q: "How do I get started?",
    a: "Book a free 30-minute consultation and we'll match you with the right therapist or program based on your goals.",
  },
  {
    q: "What is your cancellation policy?",
    a: "We require 24 hours' notice for cancellations. Late cancellations or no-shows may incur a fee.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-stone-50 border-b border-stone-200">
        <div className="section py-14 sm:py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 mb-3">
            Our Services
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4 text-balance">
            Evidence-Based Wellness Care
          </h1>
          <p className="text-stone-500 max-w-xl mx-auto text-lg leading-relaxed">
            Every service at CalmNest is delivered by licensed professionals and
            grounded in clinical best practices.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="bg-white">
        <div className="section">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((s) => (
              <div key={s.title} className="card flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-3xl">{s.icon}</span>
                    <h2 className="text-xl font-semibold text-stone-800 mt-2">
                      {s.title}
                    </h2>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-teal-700">{s.price}</p>
                    <p className="text-xs text-stone-400">{s.duration}</p>
                  </div>
                </div>

                <p className="text-sm text-stone-500 leading-relaxed">
                  {s.description}
                </p>

                <ul className="space-y-1.5">
                  {s.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-stone-600">
                      <span className="text-teal-500 mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <Link href="/book" className="btn-primary text-center mt-auto">
                  Book This Service
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-stone-50 border-t border-stone-200">
        <div className="section">
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-800 mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-2xl mx-auto divide-y divide-stone-200">
            {faqs.map((faq) => (
              <div key={faq.q} className="py-5">
                <p className="text-sm font-semibold text-stone-800 mb-1.5">
                  {faq.q}
                </p>
                <p className="text-sm text-stone-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-teal-600">
        <div className="section flex flex-col sm:flex-row items-center justify-between gap-6 py-12">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">
              Not sure which service is right for you?
            </h2>
            <p className="text-teal-100 text-sm">
              Book a free consultation and we'll guide you to the best fit.
            </p>
          </div>
          <Link
            href="/book"
            className="shrink-0 bg-white text-teal-700 hover:bg-teal-50 font-semibold text-sm px-6 py-3 rounded-full transition-colors duration-200"
          >
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
