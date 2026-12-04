"use client";

import { FormEvent, useState } from "react";
import { Icon } from "./icons";

const email = "grandmarkco1@gmail.com";

export function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const required = ["company", "name", "email", "phone", "category", "location"];
    if (required.some((field) => !String(form.get(field) || "").trim())) {
      setError("Please complete all required fields so we can follow up with you.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(form.get("email")))) {
      setError("Please enter a valid email address.");
      return;
    }
    const attachment = form.get("attachment");
    if (attachment instanceof File && attachment.size > 10 * 1024 * 1024) {
      setError("Please choose a file smaller than 10 MB.");
      return;
    }
    const subject = `New enquiry from ${form.get("company")}`;
    const body = [
      `Company / organisation: ${form.get("company")}`,
      `Contact person: ${form.get("name")}`,
      `Email: ${form.get("email")}`,
      `Phone / WhatsApp: ${form.get("phone")}`,
      `Product category: ${form.get("category")}`,
      `Estimated quantity: ${form.get("quantity") || "Not specified"}`,
      `Dimensions / material / GSM: ${form.get("specifications") || "Not specified"}`,
      `Printing / finishing: ${form.get("finishing") || "Not specified"}`,
      `Delivery location: ${form.get("location")}`,
      `Additional instructions: ${form.get("message") || "None"}`,
      `Reference file to attach: ${attachment instanceof File && attachment.name ? attachment.name : "None"}`,
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  if (submitted) return <div className="form-success"><span className="success-icon"><Icon name="check" size={22} /></span><h3>Your enquiry is ready to send</h3><p>Your email app should have opened with the details filled in. If it didn&apos;t, email us directly at <a href={`mailto:${email}`}>{email}</a>.</p><button className="button button-secondary" onClick={() => setSubmitted(false)}>Start another enquiry</button></div>;

  return <form className="enquiry-form" onSubmit={handleSubmit} noValidate><div className="form-heading"><span className="eyebrow">Tell us what you need</span><h2>Request an enquiry</h2><p>Share what you know. If you do not have every technical detail yet, our team can help you work through the requirements.</p></div><div className="form-grid"><label>Company / organisation <span>*</span><input name="company" required placeholder="Your company name" /></label><label>Contact person <span>*</span><input name="name" required placeholder="Full name" /></label><label>Email address <span>*</span><input name="email" type="email" required placeholder="you@company.com" /></label><label>Phone / WhatsApp number <span>*</span><input name="phone" type="tel" required placeholder="+234 ..." /></label><label>Product category <span>*</span><select name="category" defaultValue=""><option value="" disabled>Select an option</option><option>Mono carton packaging</option><option>General sourcing enquiry</option></select></label><label>Estimated quantity <small>optional</small><input name="quantity" placeholder="e.g. 5,000 pieces" /></label><label className="full">Dimensions / material / GSM <small>optional</small><input name="specifications" placeholder="Share any specifications you have" /></label><label>Printing / finishing requirements <small>optional</small><input name="finishing" placeholder="e.g. matte finish, die-cut" /></label><label>Delivery city / state <span>*</span><input name="location" required placeholder="Where should it be delivered?" /></label><label className="full">Additional instructions <small>optional</small><textarea name="message" rows={5} placeholder="Tell us anything else that would help us understand your requirement." /></label><label className="full file-field">Design or reference file <small>optional</small><input name="attachment" type="file" accept="image/*,.pdf" /><span>If you add a file, attach it to the email after your email app opens. Max 10 MB.</span></label></div>{error && <p className="form-error" role="alert">{error}</p>}<div className="form-submit"><button className="button button-primary" type="submit">Prepare my enquiry <Icon name="arrow" size={18} /></button><p>By submitting, your email app will open a pre-filled message to Grand Mark &amp; Co.</p></div></form>;
}
