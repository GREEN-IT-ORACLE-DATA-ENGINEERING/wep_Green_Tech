/* ============================================
   Services Page - Green Tech Website
   Full list of services with icons and descriptions.
   Includes a detailed process section and CTA.
   ============================================ */
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";

export default function ServicesPage() {
  /* All services data — easy to add or modify */
  const services = [
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: "Green Project Consulting",
      description:
        "We study your tech idea on the green side. We analyze what your project requires, its energy consumption profile, the optimal location, and whether the project will work properly. Our goal is to ensure your idea is solid before you invest.",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Energy & Feasibility Analysis",
      description:
        "Detailed energy consumption studies using real data. We evaluate power requirements, operational costs, and environmental impact to ensure your project is not only viable but sustainable in the long term.",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Market Research & Analysis",
      description:
        "Comprehensive market studies with real collected data. We analyze competition, market demand, pricing strategies, and growth potential to give you a clear picture of opportunities and risks.",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      ),
      title: "Database Administration",
      description:
        "Professional database management, optimization, and administration. We handle your data infrastructure so you can focus on making data-driven decisions with confidence.",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      title: "Data Engineering & Analytics",
      description:
        "Our data engineers build robust pipelines for collecting, processing, and analyzing data. We provide options based on real data sources and deliver insights that drive strategic decisions.",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      title: "Web Development",
      description:
        "Modern, responsive web applications built with the latest frameworks. Our web developers create everything from landing pages to complex web platforms tailored to your needs.",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      title: "Mobile Development",
      description:
        "Native and cross-platform mobile apps for iOS and Android. We build performant, user-friendly mobile experiences that extend your business reach.",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "AI & Machine Learning",
      description:
        "Custom AI solutions including predictive analytics, natural language processing, computer vision, and intelligent automation to solve complex business challenges.",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      title: "Design & UX",
      description:
        "Our designers create beautiful, intuitive user interfaces and compelling brand identities. From wireframes to final designs, we ensure your product looks and feels professional.",
    },
  ];

  /* Process steps — how Green Tech works with clients */
  const processSteps = [
    {
      step: "01",
      title: "Share Your Idea",
      description:
        "Tell us about your tech project or idea. We want to understand your vision, goals, and requirements.",
    },
    {
      step: "02",
      title: "Green Study",
      description:
        "We study your project from the green side — energy needs, location requirements, feasibility, and viability.",
    },
    {
      step: "03",
      title: "Data Collection",
      description:
        "We collect real data as a primary source and conduct market research to provide you with solid numbers.",
    },
    {
      step: "04",
      title: "Options & Analysis",
      description:
        "We present you with options based on our analysis, so you can make informed decisions about your project.",
    },
    {
      step: "05",
      title: "Development Phase",
      description:
        "Once you choose your path, our team — developers, designers, analysts — works with you to build it.",
    },
    {
      step: "06",
      title: "Launch & Support",
      description:
        "We deliver your project and continue to support you as you grow and scale your technology.",
    },
  ];

  return (
    <>
      {/* ============================================
          PAGE HEADER
          Hero banner for the Services page.
          ============================================ */}
      <section className="bg-gradient-to-br from-[#004755] to-[#005f70] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-[#00d596]">Services</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            From green project consulting to full-stack development, we provide
            everything you need to turn your tech idea into reality — sustainably.
          </p>
        </div>
      </section>

      {/* ============================================
          SERVICES GRID SECTION
          Full list of all services with detailed descriptions.
          ============================================ */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            title="What We Offer"
            subtitle="Comprehensive technology services with sustainability at the core."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          PROCESS SECTION
          How Green Tech works with clients, step by step.
          ============================================ */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            title="How We Work"
            subtitle="Our proven process takes you from idea to reality, ensuring every step is sustainable and data-driven."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="relative bg-white rounded-xl p-8 shadow-sm card-hover border border-gray-100"
              >
                {/* Step number */}
                <span className="text-5xl font-bold text-[#00d596]/20 absolute top-4 right-6">
                  {item.step}
                </span>
                <h3 className="text-xl font-semibold text-[#004755] mb-3 mt-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          GREEN DATA CENTRE HIGHLIGHT
          Special callout for the flagship service.
          ============================================ */}
      <section className="section-padding bg-[#004755]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-[#00d596]/20 text-[#00d596] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
                Featured Service
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Green Data Centre Consulting
              </h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                One of our key specialties is helping clients plan and build
                green data centres. We conduct comprehensive feasibility studies
                that cover everything from energy consumption analysis to
                location assessment and market viability. Our current project
                involves a client building a data centre in Morocco, where our
                team of database administrators and data analysts is providing
                in-depth analysis.
              </p>
              <ul className="space-y-3 text-gray-300">
                {[
                  "Complete energy consumption profiling",
                  "Location suitability analysis",
                  "Market study & competitive landscape",
                  "Cost-benefit analysis",
                  "Infrastructure planning",
                  "Ongoing project management & support",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-[#00d596] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual illustration */}
            <div className="flex justify-center">
              <div className="bg-white/5 rounded-2xl p-10 border border-white/10">
                <svg className="w-48 h-48 text-[#00d596] mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
                <p className="text-center text-gray-400 mt-4 text-sm">
                  Green Data Centre Solutions
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          CTA SECTION
          Encourage visitors to reach out.
          ============================================ */}
      <section className="section-padding bg-gradient-to-r from-[#00d596] to-[#00b87d]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Have a Project in Mind?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Tell us about your idea and let our team study it for you. We&apos;ll
            provide a complete analysis with real data and actionable options.
          </p>
          <Link
            href="/contact"
            className="bg-white text-[#004755] px-8 py-3.5 rounded-lg font-semibold hover:shadow-lg hover:transform hover:-translate-y-1 transition-all duration-300 inline-block text-lg"
          >
            Start a Conversation →
          </Link>
        </div>
      </section>
    </>
  );
}
