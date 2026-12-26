"use client";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { submitQuote } from "@/lib/submitQuote";

const types = ["24 Mtrs Articulated Boom Lift", "30 Mtrs Telescopic Boom Lift", "35 Mtrs Telescopic Boom Lift", "Other"];

export default function QuoteForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const formEl = e.currentTarget;
    const d = Object.fromEntries(new FormData(formEl));
    setSending(true);
    setError("");
    setSent(false);
    try {
      await submitQuote({ ...d, place: d.location, product: d.equipment, message: d.details });
      setSent(true);
      formEl.reset();
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <label className="text-xs font-medium text-navy">Full Name*<input required name="name" className="input mt-1" /></label>
      <label className="text-xs font-medium text-navy">Company Name<input name="company" className="input mt-1" /></label>
      <label className="text-xs font-medium text-navy">Email Address*<input required type="email" name="email" className="input mt-1" /></label>
      <label className="text-xs font-medium text-navy">Phone Number*<input required type="tel" name="phone" className="input mt-1" /></label>
      <label className="text-xs font-medium text-navy">Project Location<input name="location" className="input mt-1" /></label>
      <label className="text-xs font-medium text-navy">Equipment Required
        <select name="equipment" className="input mt-1" defaultValue="">
          <option value="" disabled>Select equipment</option>
          {types.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="text-xs font-medium text-navy sm:col-span-2">Project Details<textarea name="details" rows={3} placeholder="Tell us about your project..." className="input mt-1" /></label>
      <div className="flex items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={sending} className="btn-primary disabled:opacity-60">{sending ? "Sending…" : "Submit Request"} <ArrowRight size={14} /></button>
        {sent && <span className="flex items-center gap-1 text-sm text-green-600"><CheckCircle2 size={16} /> Thanks! We&apos;ll contact you shortly.</span>}
        {error && <span role="alert" className="text-sm text-red-600">{error}</span>}
      </div>
    </form>
  );
}