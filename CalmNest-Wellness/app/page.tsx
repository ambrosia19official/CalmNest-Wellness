import Link from "next/link";

const services = [
  { icon: "🧠", title: "Therapy Sessions",    description: "One-on-one sessions with licensed therapists using CBT, DBT, and ACT — tailored to your goals." },
  { icon: "🧘", title: "Guided Meditation",   description: "Structured mindfulness practices grounded in clinical research to build calm and clarity." },
  { icon: "🌱", title: "Wellness Coaching",   description: "Personalised coaching to help you design sustainable habits and align your life with your values." },
  { icon: "🤝", title: "Group Programs",      description: "Facilitated group sessions — 8-week cohorts built around shared themes and peer support." },
];

const testimonials = [
  { quote: "CalmNest completely changed how I approach stress. I feel more grounded than I have in years.", name: "Sarah M.", role: "Teacher" },
  { quote: "The guided meditation sessions helped me sleep better within just two weeks.", name: "James T.", role: "Software Engineer" },
  { quote: "I finally feel heard. My therapist at CalmNest is absolutely incredible.", name: "Priya R.", role: "Nurse" },
];

const stats = [
  { value: "2,000+", label: "Clients Served" },
  { value: "98%",    label: "Satisfaction Rate" },
  { value: "7+",     label: "Years of Practice" },
  { value: "4",      label: "Core Services" },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="section flex flex-col items-center text-center gap-8 pt-24 pb-28">
          <div className="tag-brand">
            Your wellness journey starts here
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tightest text-neutral-900 text-balance max-w-3xl leading-[1.1]">
            Find Calm.{" "}
            <span className="text-brand-600">Heal.</span>{" "}
            Grow.
          </h1>
          <p className="text-lg text-neutral-500 max-w-lg leading-relaxed text-pretty">
            CalmNest Wellness is a safe, evidence-based space for therapy,
            mindfulness, and personal growth — designed around you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <Link href="/book" className="btn-primary btn-lg">
              Book a Free Consultation
            </Link>
            <Link href="/services" className="btn-outline btn-lg">
              Explore Services
            </Link>
          </div>

          {/* Trust bar */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-6 pt-6 border-t border-neutral-200 w-full max-w-xl">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-xl font-bold text-neutral-900 tracking-tight">{s.value}</p>
                <p className="text-xs text-neutral-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="bg-white border-t border-neutral-100">
        <div className="section">
          <div className="text-center mb-14">
            <p className="eyebrow mb-3">What We Offer</p>
            <h2>Evidence-Based Wellness Care</h2>
            <p className="text-neutral-500 max-w-md mx-auto mt-4 text-pretty">
              Every path to wellness is different. We offer a range of services
              to meet you exactly where you are.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s) => (
              <div key={s.title} className="card-hover flex flex-col gap-4">
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <h3 className="text-base mb-1.5">{s.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{s.description}</p>
                </div>
                <Link
                  href="/services"
                  className="text-xs font-semibold text-brand-600 hover:text-brand-700 mt-auto pt-2 transition-colors duration-150"
                >
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="bg-neutral-50 border-t border-neutral-100">
        <div className="section">
          <div className="text-center mb-14">
            <p className="eyebrow mb-3">Client Stories</p>
            <h2>What Our Clients Say</h2>
            <p className="text-neutral-500 max-w-md mx-auto mt-4">
              Real words from real people on their wellness journey with us.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card flex flex-col gap-5">
                {/* Quote marks */}
                <span className="text-3xl text-brand-200 leading-none font-serif select-none">&ldquo;</span>
                <p className="text-sm text-neutral-600 leading-relaxed -mt-4 flex-1">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-neutral-100">
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 text-xs font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-neutral-800">{t.name}</p>
                    <p className="text-xs text-neutral-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-brand-600">
        <div className="section flex flex-col sm:flex-row items-center justify-between gap-8 py-16">
          <div className="max-w-lg">
            <p className="text-brand-200 text-sm font-medium mb-2 uppercase tracking-caps">Free Consultation</p>
            <h2 className="text-white text-3xl font-bold tracking-tight text-balance">
              Ready to take the first step?
            </h2>
            <p className="text-brand-200 mt-3 leading-relaxed text-pretty">
              Book a free 30-minute consultation — no commitment, no pressure.
              Just an honest conversation about where you are and where you want to be.
            </p>
          </div>
          <Link
            href="/book"
            className="shrink-0 inline-flex items-center gap-2 bg-white text-brand-700 hover:bg-brand-50 font-semibold text-sm px-7 py-3.5 rounded-full shadow-md transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
          >
            Get Started Today →
          </Link>
        </div>
      </section>
    </>
  );
}
