"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <p className="text-blue-100 font-medium py-3">
        ✅ You're in! Check your inbox for your 10% off code.
      </p>
    );
  }

  return (
    <form
      className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
      onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
    >
      <input
        type="email"
        required
        placeholder="Enter your email"
        className="flex-1 px-5 py-3 rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-white"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors text-sm"
      >
        Subscribe
      </button>
    </form>
  );
}
