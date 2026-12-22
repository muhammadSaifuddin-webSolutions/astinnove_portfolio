"use client";

import { FormEvent, useEffect, useState } from "react";

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [startedAt, setStartedAt] = useState("");
  const [fileName, setFileName] = useState("Add an Attachment");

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
      if (json.ok) {
        form.reset();
        setFileName("Add an Attachment");
      }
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
    <form onSubmit={onSubmit} className={`relative rounded-[1.6rem] border border-black/10 bg-card p-6 shadow-[0_16px_40px_rgba(20,20,22,0.08)] md:p-8 ${compact ? "" : ""}`} noValidate>
      <h3 className="text-2xl font-semibold tracking-tight">Fill this form below</h3>
      {status && (
        <div
          className={`mt-4 rounded-xl border px-4 py-3 text-sm ${
            status.ok
              ? "border-accent/20 bg-accent/10 text-accent"
              : "border-red-400/30 bg-red-500/10 text-red-600"
          }`}
        >
          {status.message}
        </div>
      )}
      <div className="mt-6 grid gap-4">
        <div className="field">
          <label htmlFor="name">Your Name</label>
          <input id="name" name="name" required maxLength={100} placeholder="Enter your full name" />
        </div>
        <div className="field">
          <label htmlFor="email">Your Email</label>
          <input id="email" name="email" type="email" required maxLength={150} placeholder="Enter your e-mail" />
        </div>
        <div className="field">
          <label htmlFor="phone">Your Phone</label>
          <input id="phone" name="phone" maxLength={40} placeholder="Enter your phone" />
        </div>
        <div className="field">
          <label htmlFor="subject">Project</label>
          <input id="subject" name="subject" required maxLength={200} placeholder="More About The Project" />
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" required maxLength={5000} placeholder="Tell us about the work" />
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-muted">
          <span>📎</span>
          <span>{fileName}</span>
          <input
            type="file"
            name="attachment"
            className="hidden"
            onChange={(event) => setFileName(event.target.files?.[0]?.name || "Add an Attachment")}
          />
        </label>
      </div>
      <input type="hidden" name="inquiry" value="General Inquiry" />
      <input type="hidden" name="organization" value="" />
      <input type="hidden" name="ts" value={startedAt} />
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="btn btn-primary mt-6 w-full" disabled={sending}>
        {sending ? "Sending..." : "Submit Message"}
      </button>
    </form>
  );
}
