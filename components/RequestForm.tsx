"use client";

import { useRef, useState } from "react";
import { requestServices, site } from "@/lib/site";

function requestMessage(name: string, phone: string, address: string, service: string) {
  return [
    "Project request for Moura Construction Group",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Address: ${address}`,
    `Service: ${service}`,
  ].join("\n");
}

export function RequestForm() {
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function send(via: "sms" | "email") {
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const address = String(data.get("address") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();

    if (!name || !phone || !address || !service) {
      setError("Add your name, phone, project address, and the service you want.");
      form.reportValidity();
      return;
    }

    const message = requestMessage(name, phone, address, service);
    setError("");
    const href =
      via === "email"
        ? `mailto:${site.email}?subject=${encodeURIComponent(`Project request from ${name}`)}&body=${encodeURIComponent(message)}`
        : `${site.smsHref}?body=${encodeURIComponent(message)}`;
    window.location.assign(href);
  }

  return (
    <form
      className="request-form"
      id="request"
      ref={formRef}
      onSubmit={(event) => event.preventDefault()}
    >
      <h2>Tell Us About the Project</h2>
      <p>
        Add your name, phone, project address, and the service you want. Send by text opens a
        message to <a href={site.smsHref}>{site.phoneDisplay}</a>. Send by email opens a message to{" "}
        <a href={site.emailHref}>{site.email}</a>.
      </p>
      <div className="form-grid">
        <label className="field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required maxLength={120} />
        </label>
        <label className="field">
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" required maxLength={40} />
        </label>
        <label className="field field-wide">
          <span>Project address</span>
          <input name="address" type="text" autoComplete="street-address" required maxLength={180} />
        </label>
        <label className="field field-wide">
          <span>Service</span>
          <select name="service" required defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {requestServices.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </label>
      </div>
      {error ? (
        <p className="form-status" role="alert">
          {error}
        </p>
      ) : null}
      <div className="request-actions">
        <button className="btn btn-primary" type="button" onClick={() => send("sms")}>
          Send by text
        </button>
        <button className="btn btn-secondary" type="button" onClick={() => send("email")}>
          Send by email
        </button>
      </div>
    </form>
  );
}
