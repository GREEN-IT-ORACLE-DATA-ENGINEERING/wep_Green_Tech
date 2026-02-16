/* ============================================
   Home Page - Green Tech Website
   Main landing page with hero, mission/vision,
   services overview, featured project, and CTA.
   ============================================ */
import Link from "next/link";
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";

export default function HomePage() {
  return (
    <>
      {/* ============================================
          HERO SECTION
          Full-width banner with brand gradient background,
          company tagline, and call-to-action buttons.
          ============================================ */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-[#004755] via-[#005f70] to-[#004755] overflow-hidden">
        {/* Decorative background shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00d596]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#00d596]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left column — text content */}
            <div>
              <span className="inline-block bg-[#00d596]/20 text-[#00d596] text-sm font-semibold px-4 py-1.5 rounded-full mb-6 flex items-center gap-2 w-fit">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Sustainable Technology Solutions
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Building a{" "}
                <span className="text-[#00d596]">Greener Future</span> with
                Technology
              </h1>
              <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
                We don't just build tech — we build it right. Green Tech sits
                with you, studies your idea, and helps you understand what it
                truly takes. From energy analysis to full-stack development,
                we're the team that turns your vision into something real.
              </p>
              {/* CTA buttons */}
              <div className="flex flex-wrap gap-4">
                <Link href="/services" className="btn-primary text-lg px-8 py-3">
                  Our Services
                </Link>
                <Link
                  href="/contact"
                  className="border-2 border-[#00d596] text-[#00d596] px-8 py-3 rounded-lg font-semibold hover:bg-[#00d596] hover:text-white transition-all duration-300 text-lg"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Right column — Logo / visual */}
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 bg-[#00d596]/10 rounded-full flex items-center justify-center">
                  <Image
                    src="/X001_green_tech.png"
                    alt="Green Tech"
                    width={200}
                    height={200}
                    className="drop-shadow-2xl"
                    priority
                  />
                </div>
                {/* Floating accent circles */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#00d596]/30 rounded-full"></div>
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#00d596]/20 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          ABOUT / MISSION SECTION
          Brief introduction to the company concept:
          studying green tech projects with real data.
          ============================================ */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            title="What We Do"
            subtitle="Green Tech is your partner in sustainable technology. We study your project, analyze energy requirements, and ensure viability — before you invest."
          />

          <div className="grid md:grid-cols-3 gap-8 mt-8">
            {/* Mission card */}
            <div className="text-center p-8 rounded-xl bg-gray-50 card-hover">
              <div className="w-16 h-16 bg-[#00d596]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <svg className="w-8 h-8 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#004755] mb-3">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To help businesses and entrepreneurs succeed in tech projects at
                reasonable cost, ensuring every idea is studied, viable, and
                energy-efficient.
              </p>
            </div>

            {/* Vision card */}
            <div className="text-center p-8 rounded-xl bg-gray-50 card-hover">
              <div className="w-16 h-16 bg-[#00d596]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <svg className="w-8 h-8 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#004755] mb-3">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                A world where technology and sustainability go hand in hand —
                where every project is built with awareness of its environmental
                footprint.
              </p>
            </div>

            {/* Approach card */}
            <div className="text-center p-8 rounded-xl bg-gray-50 card-hover">
              <div className="w-16 h-16 bg-[#00d596]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <svg className="w-8 h-8 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#004755] mb-3">Our Approach</h3>
              <p className="text-gray-600 leading-relaxed">
                We conduct studies with real data — energy consumption, location
                analysis, market research — and provide actionable options before
                you proceed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SERVICES PREVIEW SECTION
          Highlights of key services with icons.
          Links to the full Services page.
          ============================================ */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            title="Our Services"
            subtitle="From feasibility studies to full-stack development, we cover every step of your green tech journey."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1: Green Project Consulting */}
            <ServiceCard
              icon={
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              }
              title="Green Project Consulting"
              description="We study your tech idea on the green side — what it requires, energy consumption, location analysis, and project viability."
            />

            {/* Service 2: Energy & Feasibility Analysis */}
            <ServiceCard
              icon={
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
              title="Energy & Feasibility Analysis"
              description="Detailed studies with real data on energy needs, costs, and whether your project will work properly in its intended location."
            />

            {/* Service 3: Data Engineering */}
            <ServiceCard
              icon={
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                </svg>
              }
              title="Data Engineering & Analytics"
              description="Our data engineers and analysts collect, process, and analyze real data to give you actionable insights and options."
            />

            {/* Service 4: Web & Mobile Development */}
            <ServiceCard
              icon={
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              }
              title="Web & Mobile Development"
              description="Full-stack web and mobile development with modern frameworks, delivered by experienced developers."
            />

            {/* Service 5: AI & Machine Learning */}
            <ServiceCard
              icon={
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }
              title="AI & Machine Learning"
              description="Custom AI solutions for predictive analysis, automation, and intelligent decision-making tailored to your project needs."
            />

            {/* Service 6: Design & UX */}
            <ServiceCard
              icon={
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              }
              title="Design & UX"
              description="Beautiful, user-centered design from our creative team — working with you from concept through final delivery."
            />
          </div>

          {/* Link to full services page */}
          <div className="text-center mt-10">
            <Link href="/services" className="btn-secondary">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================
          FEATURED PROJECT SECTION
          Highlights the Green Data Centre project in Morocco.
          ============================================ */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            title="Featured Project"
            subtitle="A glimpse into our current work — real projects, real impact."
          />

          <div className="bg-gradient-to-br from-[#004755] to-[#005f70] rounded-2xl p-8 md:p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="inline-block bg-[#00d596]/20 text-[#00d596] text-sm font-semibold px-3 py-1 rounded-full mb-4">
                  Active Project
                </span>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Green Data Centre — Morocco
                </h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  Right now, we're working alongside a client who dreams of
                  building a data centre in Morocco. It's a big vision — and
                  that's exactly why they came to us. Our team is deep into the
                  feasibility study: crunching energy numbers, mapping out the
                  market, and making sure this project doesn't just launch — it
                  thrives. Our database administrators and data analysts are on
                  the ground collecting real insights, because that's how we
                  work.
                </p>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Energy consumption requirements analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Full market study &amp; competitive analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Database administration &amp; data collection
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Project viability &amp; location assessment
                  </li>
                </ul>
              </div>

              {/* Visual indicator */}
              <div className="flex justify-center">
                <div className="relative w-64 h-64">
                  <div className="absolute inset-0 bg-[#00d596]/10 rounded-full animate-pulse"></div>
                  <div className="absolute inset-8 bg-[#00d596]/20 rounded-full flex items-center justify-center">
                    <svg className="w-24 h-24 text-[#00d596]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          CTA SECTION
          Final call-to-action to encourage visitors
          to get in touch.
          ============================================ */}
      <section className="section-padding bg-gradient-to-r from-[#00d596] to-[#00b87d]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Green Tech Project?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Whether you have a fully formed business plan or just a napkin
            sketch, we're here to listen. Let's sit together and figure out
            what's possible — sustainably.
          </p>
          <Link
            href="/contact"
            className="bg-white text-[#004755] px-8 py-3.5 rounded-lg font-semibold hover:shadow-lg hover:transform hover:-translate-y-1 transition-all duration-300 inline-block text-lg"
          >
            Get In Touch →
          </Link>
        </div>
      </section>
    </>
  );
}
