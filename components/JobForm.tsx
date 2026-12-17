"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export function JobForm() {
  const [error, setError] = useState("");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const work = String(data.get("work") ?? "").trim();

    if (!name || !phone || !work) {
      setError("Add your name, phone number, and the work you are looking for.");
      return;
    }

    const message = [
      "Job application for Moura Construction Group",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Work sought: ${work}`,
      "I would like to share my résumé.",
    ].join("\n");

    setError("");
    window.location.assign(`${site.smsHref}?body=${encodeURIComponent(message)}`);
  }

  return (
    <form className="job-form" onSubmit={onSubmit}>
      <h2>Work With Us</h2>
      <p>
        Leave a short note to ask about working at the company. WhatsApp opens next so you can
        attach your résumé in the chat.
      </p>
      <div className="form-grid">
        <label className="field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required maxLength={120} />
        </label>
        <label className="field">
          <span>Phone number</span>
          <input name="phone" type="tel" autoComplete="tel" required maxLength={40} />
        </label>
        <label className="field">
          <span>Work you are looking for</span>
          <textarea name="work" required maxLength={400} rows={3} />
        </label>
        {error ? (
          <p className="form-status" role="alert" data-state="error">
            {error}
          </p>
        ) : null}
        <button className="btn btn-primary" type="submit">
          Continue on WhatsApp
        </button>
      </div>
    </form>
  );
}
