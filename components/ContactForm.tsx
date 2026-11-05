"use client";
import { useState } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data._honey) return; // bot trap
    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: `New message from ${site.domain}: ${data.topic}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="notice notice--ok" role="status">
        <strong>Thank you!</strong> Your message has been sent. We usually reply within 2 business days.
      </div>
    );
  }

  return (
    <form className="cform" onSubmit={onSubmit}>
      <div className="cform__row">
        <label>
          <span>Your name <span aria-hidden="true" className="req">*</span></span>
          <input name="name" type="text" required autoComplete="name" maxLength={100} />
        </label>
        <label>
          <span>Email address <span aria-hidden="true" className="req">*</span></span>
          <input name="email" type="email" required autoComplete="email" maxLength={150} />
        </label>
      </div>
      <label>
        <span>Topic</span>
        <select name="topic" defaultValue="Recipe question">
          <option>Recipe question</option>
          <option>Recipe request</option>
          <option>Report a mistake</option>
          <option>Partnership or advertising</option>
          <option>Privacy request</option>
          <option>Other</option>
        </select>
      </label>
      <label>
        <span>Message <span aria-hidden="true" className="req">*</span></span>
        <textarea name="message" required rows={6} minLength={10} maxLength={5000} />
      </label>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <p className="small">By sending this form you agree that we use your name and email only to reply to you, as described in our <a href="/privacy-policy/">Privacy Policy</a>.</p>
      <button className="btn btn--primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
      {status === "error" && (
        <p className="notice notice--err" role="alert">Sorry, something went wrong. Please try again in a minute.</p>
      )}
    </form>
  );
}
