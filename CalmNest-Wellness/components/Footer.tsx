import Link from "next/link";

const footerLinks = {
  Services: [
    { label: "Individual Therapy",  href: "/services" },
    { label: "Guided Meditation",   href: "/services#meditation" },
    { label: "Wellness Coaching",   href: "/services#coaching" },
    { label: "Group Programs",      href: "/services#groups" },
  ],
  Company: [
    { label: "About Us",    href: "/about"   },
    { label: "Our Team",    href: "/about"   },
    { label: "Blog",        href: "/blog"    },
    { label: "Contact",     href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy",  href: "/privacy" },
    { label: "Terms of Service", href: "/terms"  },
    { label: "FAQ",             href: "/faq"     },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-400 mt-auto">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-16 pb-10">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 pb-12 border-b border-neutral-800">

          {/* Brand */}
          <div className="md:col-span-2 flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-2.5 w-fit group">
              <span className="text-xl">🌿</span>
              <span className="font-semibold text-[0.95rem] tracking-tight text-white group-hover:text-brand-300 transition-colors duration-200">
                CalmNest <span className="text-brand-400 font-medium">Wellness</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-neutral-500 max-w-xs">
              A professional practice dedicated to evidence-based mental health
              support, mindfulness, and personal growth.
            </p>
            <Link
              href="/book"
              className="btn-primary self-start text-sm"
            >
              Book a Free Consultation
            </Link>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <p className="text-2xs font-semibold uppercase tracking-caps text-neutral-500 mb-4">
                {section}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-400 hover:text-white transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-600">
            &copy; {new Date().getFullYear()} CalmNest Wellness. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-neutral-600">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" />
            Accepting new clients
          </div>
        </div>
      </div>
    </footer>
  );
}
