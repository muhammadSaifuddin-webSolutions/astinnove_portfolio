"use client";

import { FormEvent, useEffect, useState } from "react";

const inquiries = [
  "General Inquiry",
  "AI / Software Project",
  "Research Collaboration",
  "Academic Partnership",
  "Government / Public Sector",
  "Careers / Internship",
];

export function ContactForm() {
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [startedAt, setStartedAt] = useState("");

  useEffect(() => {
    setStartedAt(String(Date.now()));
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact", { method: "POST", body: data });
      const json = (await res.json()) as { ok: boolean; message: string };
      setStatus(json);
      if (json.ok) form.reset();
    } catch {
      setStatus({
        ok: false,
        message: "Network error. Please try again, or email us at info@astinnov.com.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="card relative p-6 md:p-8" noValidate>
      {status && (
        <div
          className={`mb-5 rounded-lg border px-4 py-3 text-sm ${
            status.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {status.message}
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="field">
          <label htmlFor="name">Full Name *</label>
          <input id="name" name="name" required maxLength={100} />
        </div>
        <div className="field">
          <label htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" required maxLength={150} />
        </div>
        <div className="field">
          <label htmlFor="org">Organization</label>
          <input id="org" name="organization" maxLength={150} />
        </div>
        <div className="field">
          <label htmlFor="type">Inquiry Type</label>
          <select id="type" name="inquiry" defaultValue="General Inquiry">
            {inquiries.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="field mt-4">
        <label htmlFor="subject">Subject *</label>
        <input id="subject" name="subject" required maxLength={200} />
      </div>
      <div className="field mt-4">
        <label htmlFor="message">Message *</label>
        <textarea id="message" name="message" required maxLength={5000} />
      </div>
      <input type="hidden" name="ts" value={startedAt} />
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="btn btn-primary mt-6" disabled={sending}>
        {sending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
