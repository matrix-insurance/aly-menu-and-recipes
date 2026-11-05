"use client";
import { useState } from "react";
import { site } from "@/lib/site";

export function Newsletter() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (data._honey) return;
    setState("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: data.email, _subject: `New newsletter signup on ${site.domain}`, _captcha: "false" }),
      });
      if (!res.ok) throw new Error();
      setState("done");
    } catch {
      setState("error");
    }
  }

  return (
    <section className="news" aria-labelledby="news-title">
      <div className="container news__inner">
        <div>
          <h2 id="news-title" className="news__title">A new recipe in your inbox every Friday.</h2>
          <p className="news__lead">One email a week with what we cooked, one restaurant menu worth knowing, and nothing else. Unsubscribe anytime.</p>
        </div>
        {state === "done" ? (
          <p className="news__done" role="status">You&rsquo;re subscribed. Look for the first email on Friday.</p>
        ) : (
          <form className="news__form" onSubmit={onSubmit}>
            <label htmlFor="news-email" className="sr-only">Email address</label>
            <input id="news-email" name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
            <input type="text" name="_honey" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button type="submit" className="btn btn--cream" disabled={state === "sending"}>{state === "sending" ? "Subscribing..." : "Subscribe"}</button>
            {state === "error" && <p className="news__err" role="alert">That did not go through. Check the email address and try again.</p>}
            <p className="news__fine">We only use your email to send this newsletter. See our <a href="/privacy-policy/">Privacy Policy</a>.</p>
          </form>
        )}
      </div>
    </section>
  );
}
