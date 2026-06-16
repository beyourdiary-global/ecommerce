"use client";

import { useState } from "react";

const contactInfo = [
  {
    icon: "📍",
    title: "Visit Us",
    lines: ["Level 8, Menara CIMB", "Jalan Semantan, Damansara Heights", "50490 Kuala Lumpur, Malaysia"],
  },
  {
    icon: "📞",
    title: "Call Us",
    lines: ["+60 3-2088 8000", "Mon – Fri, 9am – 6pm"],
  },
  {
    icon: "✉️",
    title: "Email Us",
    lines: ["support@luxe.my", "We reply within 24 hours"],
  },
  {
    icon: "💬",
    title: "WhatsApp",
    lines: ["+60 12-345 6789", "Quick replies, 7 days a week"],
  },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-14">
        <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">Get in touch</p>
        <h1 className="text-5xl font-black text-gray-900 mb-4">Contact Us</h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          Have a question about an order, a product, or just want to say hi? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact form */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 lg:p-10">
          {sent ? (
            <div className="flex flex-col items-center justify-center h-full py-10 text-center">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
              <p className="text-gray-500">Thanks for reaching out. We'll get back to you within 24 hours.</p>
              <button onClick={() => setSent(false)} className="mt-6 text-blue-600 text-sm font-medium hover:underline">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Sally"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Foong"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Order enquiry</option>
                  <option>Product question</option>
                  <option>Return & refund</option>
                  <option>Partnership</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us how we can help…"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-500 transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Info panel */}
        <div className="space-y-6">
          {contactInfo.map((info) => (
            <div key={info.title} className="flex gap-4 p-6 bg-gray-50 rounded-2xl">
              <span className="text-3xl">{info.icon}</span>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{info.title}</h3>
                {info.lines.map((line) => (
                  <p key={line} className="text-gray-500 text-sm">{line}</p>
                ))}
              </div>
            </div>
          ))}

          {/* Map placeholder */}
          <div className="rounded-2xl overflow-hidden h-56 bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
            <span>📍 Map — embed Google Maps here</span>
          </div>
        </div>
      </div>
    </div>
  );
}
