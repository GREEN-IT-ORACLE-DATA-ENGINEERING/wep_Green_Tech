/* ============================================
   About Page - Green Tech Website
   Company history, team, core values, and
   how Green Tech works with clients.
   ============================================ */
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import Link from "next/link";

export default function AboutPage() {
  /* Team members data — easy to update or extend */
  const teamMembers = [
    {
      name: "Database Administrators",
      role: "Data Management & Security",
      description:
        "Managing databases, ensuring data integrity, and conducting market studies with real collected data.",
      icon: (
        <svg className="w-10 h-10 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      ),
    },
    {
      name: "Data Analysts",
      role: "Insights & Reporting",
      description:
        "Analyzing project data, market trends, and energy consumption to provide actionable business intelligence.",
      icon: (
        <svg className="w-10 h-10 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      name: "Data Engineers",
      role: "Pipeline & Infrastructure",
      description:
        "Building data pipelines, collecting data sources, and creating the infrastructure for data-driven decisions.",
      icon: (
        <svg className="w-10 h-10 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      name: "Web Developers",
      role: "Frontend & Backend",
      description:
        "Building modern, responsive websites and web applications using the latest frameworks and technologies.",
      icon: (
        <svg className="w-10 h-10 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
    },
    {
      name: "Mobile Developers",
      role: "iOS & Android",
      description:
        "Creating cross-platform and native mobile applications that deliver great user experiences.",
      icon: (
        <svg className="w-10 h-10 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      name: "AI Developers",
      role: "Machine Learning & AI",
      description:
        "Developing intelligent systems, predictive models, and AI-powered solutions for complex business problems.",
      icon: (
        <svg className="w-10 h-10 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      name: "Designers",
      role: "UI/UX & Branding",
      description:
        "Crafting beautiful interfaces and compelling brand identities that resonate with users and clients.",
      icon: (
        <svg className="w-10 h-10 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
    },
  ];

  /* Core values data — each value includes a green SVG icon */
  const coreValues = [
    {
      title: "Sustainability First",
      description:
        "Every project we touch is evaluated through the lens of environmental impact and energy efficiency. We believe the best technology leaves the smallest footprint.",
      icon: (
        <svg className="w-8 h-8 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Data-Driven Decisions",
      description:
        "We don't guess — we collect real data and provide multiple options so you can make informed choices. Your project deserves decisions backed by evidence.",
      icon: (
        <svg className="w-8 h-8 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      title: "Client Partnership",
      description:
        "We sit beside you, not across from you. From the first conversation to the final delivery, you're part of every decision because it's your vision we're building.",
      icon: (
        <svg className="w-8 h-8 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      title: "Reasonable Cost",
      description:
        "Great technology shouldn't cost a fortune. We structure every project so you get maximum value without unnecessary overhead — because accessibility matters.",
      icon: (
        <svg className="w-8 h-8 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      title: "Solid Ideas Only",
      description:
        "We're honest with you upfront. Before a single dirham is spent, we validate whether your idea can truly work — saving you time, money, and disappointment.",
      icon: (
        <svg className="w-8 h-8 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: "Local Expertise",
      description:
        "Rooted in Ain Sebaa, Morocco, we combine deep local market knowledge with international best practices. We understand your environment because we live in it.",
      icon: (
        <svg className="w-8 h-8 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* ============================================
          PAGE HEADER
          Hero banner for the About page.
          ============================================ */}
      <section className="bg-gradient-to-br from-[#004755] to-[#005f70] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-[#00d596]">Green Tech</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            More than a tech company — we're the people who sit with you,
            listen to your idea, and help you figure out if it can fly. Sustainably.
          </p>
        </div>
      </section>

      {/* ============================================
          COMPANY STORY SECTION
          Who we are and what we do.
          ============================================ */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left — Company logo & visual */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-72 h-72 bg-[#00d596]/5 rounded-2xl flex items-center justify-center border border-[#00d596]/20">
                  <Image
                    src="/X001_green_tech.png"
                    alt="Green Tech Logo"
                    width={180}
                    height={180}
                    className="drop-shadow-lg"
                  />
                </div>
                {/* Decorative corner accents */}
                <div className="absolute -top-3 -left-3 w-12 h-12 border-t-4 border-l-4 border-[#00d596] rounded-tl-xl"></div>
                <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-4 border-r-4 border-[#00d596] rounded-br-xl"></div>
              </div>
            </div>

            {/* Right — Story text */}
            <div>
              <h2 className="text-3xl font-bold text-[#004755] mb-4">
                Our Story
              </h2>
              <div className="w-16 h-1 bg-[#00d596] rounded-full mb-6"></div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Green Tech started around a table with a simple question: <strong>what
                if technology could grow without costing the planet?</strong> Based in
                Supmere, across from Bricoma in Ain Sebaa, Morocco, we're a team
                of curious, driven people who genuinely care about making your
                project work — not just technically, but sustainably.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                When you walk through our door with an idea, we don't just nod
                and start coding. We sit down with you, ask the right questions,
                and dig into what your project really needs: How much energy will
                it consume? Where should it be located? Will it actually work?
                We do this because we want you to succeed — not just launch.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We don't rely on assumptions. We go out, collect real data, run
                the numbers, and come back to you with honest options. Then —
                and only then — we move forward together, step by step.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          CORE VALUES SECTION
          Company principles and beliefs.
          ============================================ */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            title="Our Core Values"
            subtitle="The principles that guide everything we do at Green Tech."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-xl p-8 shadow-sm card-hover border border-gray-100"
              >
                <div className="w-14 h-14 bg-[#00d596]/10 rounded-lg flex items-center justify-center mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-[#004755] mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          TEAM SECTION
          List of team roles with descriptions.
          ============================================ */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            title="Our Team"
            subtitle="A diverse, skilled team that supports your project from conception to realization."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="bg-gray-50 rounded-xl p-6 card-hover border border-gray-100 text-center group"
              >
                {/* Team member icon */}
                <div className="w-20 h-20 bg-[#004755]/5 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#00d596]/10 transition-colors duration-300">
                  {member.icon}
                </div>
                <h3 className="text-lg font-semibold text-[#004755] mb-1">
                  {member.name}
                </h3>
                <p className="text-[#00d596] text-sm font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          LOCATION SECTION
          Physical location of the company.
          ============================================ */}
      <section className="section-padding bg-[#004755]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            title="Where to Find Us"
            subtitle="We're based in Ain Sebaa, Morocco — local expertise with global standards."
            light
          />

          <div className="bg-white/10 rounded-2xl p-8 md:p-12 backdrop-blur-sm max-w-3xl mx-auto text-center">
            <svg className="w-12 h-12 text-[#00d596] mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <h3 className="text-2xl font-bold text-white mb-2">
              Supmere, Ain Sebaa
            </h3>
            <p className="text-gray-300 text-lg mb-6">
              Across from Bricoma, Ain Sebaa, Morocco
            </p>
            <Link
              href="/contact"
              className="btn-primary"
            >
              Get in Touch →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
