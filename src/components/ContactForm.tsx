"use client";

import { useState } from "react";

const field =
  "w-full rounded-sm border border-champagne/30 bg-ink/60 px-3 py-2.5 text-cream placeholder:text-champagne/50 focus:border-rose focus:outline-none";

const topics = [
  { value: "recommendation", label: "Book recommendation", placeholder: "Title, author, and why we need to read it…" },
  { value: "review", label: "Review request", placeholder: "Tell us about the book (title, author, release date, genre)…" },
  { value: "collab", label: "Collaboration", placeholder: "What did you have in mind?" },
  { value: "other", label: "Just saying hi", placeholder: "Your message…" },
];

/**
 * Opens the visitor's email app with the message filled in.
 * To send messages from the site directly instead, connect a form service
 * (e.g. Formspree, Resend) or Supabase. See README → "Contact form".
 */
export default function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [topic, setTopic] = useState(topics[0].value);
  const [message, setMessage] = useState("");
  const current = topics.find((t) => t.value === topic) ?? topics[0];

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`${current.label} from ${name || "the website"}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${from}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm text-champagne">Name</span>
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-champagne">Email</span>
          <input type="email" className={field} value={from} onChange={(e) => setFrom(e.target.value)} required autoComplete="email" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-sm text-champagne">What&apos;s it about?</span>
        <select className={field} value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1 block text-sm text-champagne">Message</span>
        <textarea rows={6} className={field} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={current.placeholder} required />
      </label>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-sm border border-rose/70 bg-burgundy/70 px-6 py-3 text-cream transition-colors hover:bg-burgundy"
      >
        Send Message <span aria-hidden>→</span>
      </button>
    </form>
  );
}
