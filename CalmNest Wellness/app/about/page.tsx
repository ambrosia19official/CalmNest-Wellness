import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about the mission, values, and team behind CalmNest Wellness — a professional mental health and wellness practice.",
};

const values = [
  {
    icon: "🛡️",
    title: "Clinical Integrity",
    description:
      "Every approach we use is grounded in peer-reviewed research and delivered by fully licensed practitioners.",
  },
  {
    icon: "🔒",
    title: "Confidentiality",
    description:
      "Your privacy is non-negotiable. All sessions and records are held to the strictest professional and legal standards.",
  },
  {
    icon: "🌍",
    title: "Inclusive Care",
    description:
      "We provide culturally sensitive, affirming care for individuals of all backgrounds, identities, and experiences.",
  },
  {
    icon: "📈",
    title: "Measurable Progress",
    description:
      "We use structured assessments to track your progress and adjust your treatment plan as your needs evolve.",
  },
];

const team = [
  {
    name: "Dr. Elena Marsh",
    role: "Clinical Director & Licensed Psychologist",
    bio: "Dr. Marsh holds a Ph.D. in Clinical Psychology and has over 14 years of experience specialising in trauma, anxiety disorders, and cognitive behavioural therapy.",
    initials: "EM",
  },
  {
    name: "James Okafor, LCSW",
    role: "Licensed Clinical Social Worker",
    bio: "James brings 10 years of experience in grief counselling, family systems therapy, and community mental health. He is certified in EMDR and somatic approaches.",
    initials: "JO",
  },
  {
    name: "Priya Nair, LPC",
    role: "Licensed Professional Counselor",
    bio: "Priya specialises in mindfulness-based interventions, life transitions, and career-related stress. She holds advanced training in Acceptance and Commitment Therapy.",
    initials: "PN",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-stone-50 border-b border-stone-200">
        <div className="section py-14 sm:py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 mb-3">
            About Us
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4 text-balance">
            Grounded in Science. <br className="hidden sm:block" />
            Centred on You.
          </h1>
          <p className="text-stone-500 max-w-xl mx-auto text-lg leading-relaxed">
            CalmNest Wellness was founded with one purpose: to make professional
            mental health support accessible, effective, and free from stigma.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-white">
        <div className="section grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-800 mb-4">
              Our Mission
            </h2>
            <p className="text-stone-500 leading-relaxed mb-4">
              At CalmNest, we believe that mental health is a fundamental component
              of overall wellbeing — not a luxury, and not something to be managed
              alone. Our mission is to deliver compassionate, evidence-based care
              that empowers individuals to understand themselves, build resilience,
              and live with greater intention.
            </p>
            <p className="text-stone-500 leading-relaxed">
              Founded in 2018, we have supported over 2,000 clients across
              individual therapy, group programs, and wellness coaching. Our
              multidisciplinary team collaborates closely to ensure every client
              receives a cohesive, personalised experience.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "2,000+", label: "Clients Served" },
              { value: "7+", label: "Years of Practice" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "3", label: "Licensed Clinicians" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-teal-50 rounded-2xl p-5 text-center border border-teal-100"
              >
                <p className="text-3xl font-bold text-teal-700">{stat.value}</p>
                <p className="text-xs text-stone-500 mt-1 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-stone-50 border-t border-stone-200">
        <div className="section">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-800 mb-3">
              Our Core Values
            </h2>
            <p className="text-stone-500 max-w-lg mx-auto">
              These principles guide every decision we make and every session we
              deliver.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="card flex flex-col gap-3">
                <span className="text-3xl">{v.icon}</span>
                <h3 className="text-base font-semibold text-stone-800">{v.title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white border-t border-stone-200">
        <div className="section">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-800 mb-3">
              Meet the Team
            </h2>
            <p className="text-stone-500 max-w-lg mx-auto">
              Our clinicians are licensed, experienced, and deeply committed to
              your progress.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="flex flex-col items-center text-center gap-4">
                <div className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-xl">
                  {member.initials}
                </div>
                <div>
                  <p className="font-semibold text-stone-800">{member.name}</p>
                  <p className="text-xs text-teal-600 font-medium mt-0.5">{member.role}</p>
                </div>
                <p className="text-sm text-stone-500 leading-relaxed">{member.bio}</p>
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
              Ready to work with our team?
            </h2>
            <p className="text-teal-100 text-sm">
              Schedule a free 30-minute consultation to find the right fit.
            </p>
          </div>
          <Link
            href="/book"
            className="shrink-0 bg-white text-teal-700 hover:bg-teal-50 font-semibold text-sm px-6 py-3 rounded-full transition-colors duration-200"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
