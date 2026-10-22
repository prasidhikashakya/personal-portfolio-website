"use client";

import { useState, type FormEvent } from "react";

type FormState = { status: "idle" | "sending" | "sent" | "error"; message: string };

export function ContactForm() {
  const [state, setState] = useState<FormState>({ status: "idle", message: "" });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ status: "sending", message: "Sending your message…" });
    const form = event.currentTarget;
    const values = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(values.entries())),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) {
        setState({ status: "error", message: result.message || "Your message could not be sent. Please try again." });
        return;
      }
      form.reset();
      setState({ status: "sent", message: result.message || "Your message has been sent." });
    } catch {
      setState({ status: "error", message: "We could not reach the email service. Please try again or email prasidhikashakya@gmail.com." });
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label>Your name<input required name="name" minLength={2} maxLength={120} autoComplete="name" placeholder="Jane Smith" /></label>
        <label>Email address<input required name="email" type="email" maxLength={254} autoComplete="email" placeholder="jane@business.com" /></label>
      </div>
      <label>What would you like help with?<select required name="topic" defaultValue=""><option value="" disabled>Select a topic</option><option>Marketing strategy</option><option>Lead generation</option><option>AI and automation</option><option>SEO and website optimization</option><option>Something else</option></select></label>
      <label>A little about your business<textarea required name="message" minLength={10} maxLength={5000} rows={5} placeholder="Share a little about your goals or current marketing challenges…" /></label>
      <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button className="button" type="submit" disabled={state.status === "sending"}>{state.status === "sending" ? "Sending…" : "Send your message"}<span aria-hidden="true">↗</span></button>
      {state.message && <p className={`form-feedback form-${state.status}`} role={state.status === "error" ? "alert" : "status"}>{state.message}</p>}
      <p className="form-note">Your message will be emailed to Prasidhika Shakya and used to respond to your inquiry.</p>
    </form>
  );
}
