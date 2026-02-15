/* ============================================
   Contact Page - Green Tech Website
   Contact form (Name, Email, Message) that sends
   emails via EmailJS. Also shows contact info
   and location details.
   ============================================ */
"use client";

import { useState, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import SectionTitle from "@/components/SectionTitle";

/* ============================================
   EmailJS Configuration
   Service, template, and public key for sending
   contact form submissions directly to email.
   ============================================ */
const EMAILJS_CONFIG = {
  SERVICE_ID: "service_qkyd5b9",
  TEMPLATE_ID: "template_2xe9kea",
  PUBLIC_KEY: "bQVTU7fn7ryE7uNHU",
};

export default function ContactPage() {
  /* Form state management */
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  /* Track form submission status */
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  /* ============================================
     handleSubmit — Sends form data via EmailJS.
     On success, shows confirmation. On failure,
     displays an error message to the user.
     ============================================ */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      /* Send email using EmailJS with the configured credentials */
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: "contact@greentech.ma",
        },
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setError(
        "Something went wrong while sending your message. Please try again or contact us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  /* Contact information items */
  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: "Address",
      value: "Supmere, across from Bricoma, Ain Sebaa, Morocco",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: "Email",
      value: "contact@greentech.ma",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: "Phone",
      value: "+212 684 191 816",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      label: "Working Hours",
      value: "Mon – Fri: 9:00 AM – 6:00 PM",
    },
  ];

  return (
    <>
      {/* ============================================
          PAGE HEADER
          Hero banner for the Contact page.
          ============================================ */}
      <section className="bg-gradient-to-br from-[#004755] to-[#005f70] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get in <span className="text-[#00d596]">Touch</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Have a project idea? Want to learn more about what we do? We&apos;d
            genuinely love to hear from you — every great project starts with a conversation.
          </p>
        </div>
      </section>

      {/* ============================================
          CONTACT FORM + INFO SECTION
          Two-column layout: form on left, info on right.
          ============================================ */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* ---- Contact Form ---- */}
            <div>
              <h2 className="text-2xl font-bold text-[#004755] mb-2">
                Send Us a Message
              </h2>
              <div className="w-16 h-1 bg-[#00d596] rounded-full mb-6"></div>
              <p className="text-gray-600 mb-8">
                Drop us a line — whether it's a quick question or a full project
                brief, we read every message personally and get back to you
                within 24 hours.
              </p>

              {/* Show error if email sending failed */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-red-700 text-sm">
                  {error}
                </div>
              )}

              {/* Show success message after submission */}
              {isSubmitted ? (
                <div className="bg-[#00d596]/10 border border-[#00d596]/30 rounded-xl p-8 text-center">
                  <svg className="w-16 h-16 text-[#00d596] mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-xl font-semibold text-[#004755] mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Thank you! We've received your message and a real person on
                    our team will review it and get back to you shortly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="btn-primary text-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                /* Contact form */
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name field */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-[#004755] mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00d596] focus:border-[#00d596] outline-none transition-colors duration-300 text-gray-800"
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#004755] mb-2"
                    >
                      Your Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00d596] focus:border-[#00d596] outline-none transition-colors duration-300 text-gray-800"
                      placeholder="Enter your email address"
                    />
                  </div>

                  {/* Message field */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[#004755] mb-2"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00d596] focus:border-[#00d596] outline-none transition-colors duration-300 resize-none text-gray-800"
                      placeholder="Tell us about your project or idea..."
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-3.5 rounded-lg font-semibold text-white transition-all duration-300 ${
                      isSubmitting
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-[#00d596] hover:bg-[#00b87d] hover:shadow-lg hover:transform hover:-translate-y-0.5"
                    }`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* ---- Contact Information ---- */}
            <div>
              <h2 className="text-2xl font-bold text-[#004755] mb-2">
                Contact Information
              </h2>
              <div className="w-16 h-1 bg-[#00d596] rounded-full mb-6"></div>
              <p className="text-gray-600 mb-8">
                Prefer to reach out directly? Here's how to find us. Whether by
                phone, email, or a visit to our office — you're always welcome.
              </p>

              {/* Contact info cards */}
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <div
                    key={info.label}
                    className="flex items-start gap-4 p-5 bg-gray-50 rounded-xl border border-gray-100 card-hover"
                  >
                    <div className="w-12 h-12 bg-[#00d596]/10 rounded-lg flex items-center justify-center text-[#00d596] shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#004755] text-sm">
                        {info.label}
                      </h3>
                      <p className="text-gray-600 text-sm mt-1">
                        {info.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder / location card */}
              <div className="mt-8 bg-gradient-to-br from-[#004755] to-[#005f70] rounded-xl p-8 text-white">
                <h3 className="text-lg font-semibold mb-2">Our Office</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Visit us at our office in Supmere, across from Bricoma, Ain
                  Sebaa, Morocco. We welcome walk-ins during business hours.
                </p>
                <div className="bg-white/10 rounded-lg p-6 flex items-center justify-center">
                  <div className="text-center">
                    <svg className="w-10 h-10 text-[#00d596] mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-sm text-gray-300">
                      Supmere, Ain Sebaa<br />Casablanca, Morocco
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          FAQ / QUICK INFO SECTION
          Common questions about working with Green Tech.
          ============================================ */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            title="Frequently Asked Questions"
            subtitle="Quick answers to common questions about working with us."
          />

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                q: "How does the project study process work?",
                a: "We start by understanding your idea, then analyze it from a green perspective — energy consumption, location needs, feasibility. We collect real data and provide you with options before proceeding.",
              },
              {
                q: "What types of projects do you work on?",
                a: "We work on anything related to local tech — from green data centres to web/mobile apps, AI solutions, and data engineering projects.",
              },
              {
                q: "How much does a project study cost?",
                a: "Each project is unique. We provide a reasonable cost estimate after an initial consultation. We typically start with an advance and work in phases.",
              },
              {
                q: "Where are you located?",
                a: "We're based in Supmere, across from Bricoma, Ain Sebaa, Morocco. We welcome both local and remote clients.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <h3 className="font-semibold text-[#004755] mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
