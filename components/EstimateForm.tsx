"use client";

import { useState } from "react";
import { services, site } from "@/lib/site";

type Status = "idle" | "success" | "error";

export function EstimateForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const address = String(data.get("address") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();

    if (!name || !address || !phone || !service) {
      setStatus("error");
      setMessage("Add your name, address, phone number, and type of service.");
      return;
    }

    const body = [
      `Name: ${name}`,
      `Address: ${address}`,
      `Phone: ${phone}`,
      `Type of service: ${service}`,
    ].join("\n");
    const href = `mailto:${site.email}?subject=${encodeURIComponent("Finish carpentry estimate")}&body=${encodeURIComponent(body)}`;

    setStatus("success");
    setMessage("Your email app opened with these details. Send the message to deliver them.");
    window.location.assign(href);
  }

  return (
    <form className="estimate-form" onSubmit={onSubmit}>
      <h2>Send Your Project Details</h2>
      <p>Share your name, address, phone number, and the type of service you need.</p>
      <div className="form-grid">
        <label className="field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required maxLength={120} />
        </label>
        <label className="field">
          <span>Address</span>
          <input name="address" type="text" autoComplete="street-address" required maxLength={200} />
        </label>
        <label className="field">
          <span>Phone number</span>
          <input name="phone" type="tel" autoComplete="tel" required maxLength={40} />
        </label>
        <label className="field">
          <span>Type of service</span>
          <select name="service" required defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.id} value={service.navLabel}>
                {service.navLabel}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-primary" type="submit">
          Send details
        </button>
      </div>
      <p className="form-status" role="status" data-state={status === "idle" ? undefined : status}>
        {message}
      </p>
    </form>
  );
}
