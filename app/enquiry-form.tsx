"use client";
import { useState } from "react";

export default function EnquiryForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

   async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const form = e.currentTarget;
    const data: Record<string, FormDataEntryValue> = {};
    new FormData(form).forEach((v, k) => { data[k] = v; });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      form.reset();
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "sent") return <p className="msg">Thanks. Your enquiry is in, and I will reply by email within two working days.</p>;

  return (
    <form onSubmit={onSubmit}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
      <div className="two">
        <label>Your name<input name="name" required maxLength={100} /></label>
        <label>Email<input name="email" type="email" required maxLength={200} /></label>
      </div>
      <label>What do you need?
        <select name="service" required defaultValue="">
          <option value="" disabled>Choose one</option>
          <option>Business Central extension</option>
          <option>Laravel web application</option>
          <option>Full-stack product or MVP</option>
          <option>Something else</option>
        </select>
      </label>
      <div className="two">
        <label>Budget
          <select name="budget" defaultValue="">
            <option value="">Not sure yet</option>
            <option>Under ₦500k</option>
            <option>₦500k – ₦2m</option>
            <option>₦2m – ₦5m</option>
            <option>₦5m+</option>
          </select>
        </label>
        <label>Timeline
          <select name="timeline" defaultValue="">
            <option value="">Flexible</option>
            <option>Within 2 weeks</option>
            <option>Within a month</option>
            <option>1–3 months</option>
          </select>
        </label>
      </div>
      <label>Preferred date for an intro call<input name="call_date" type="date" /></label>
      <label>Tell me about the project<textarea name="message" required minLength={20} maxLength={4000} /></label>
      <div className="row">
        <button className="btn solid" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send enquiry"}
        </button>
      </div>
      {state === "error" && <p className="msg err" role="alert">{error}</p>}
    </form>
  );
}
