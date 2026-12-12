"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { interests, type Interest } from "@/data/enquiry-interest";
import styles from "../sections/commercial.module.css";

const fields = [
  { id: "full-name", label: "Full name", type: "text", autoComplete: "name", max: 120, required: true },
  { id: "email", label: "Email address", type: "email", autoComplete: "email", max: 254, required: true },
  { id: "phone", label: "Contact number", type: "tel", autoComplete: "tel", max: 48, required: true },
  { id: "company", label: "Company or business name", type: "text", autoComplete: "organization", max: 140, required: false },
] as const;

function reasonablePhone(value: string) {
  const main = value.replace(/\s*(?:ext\.?|x|#)\s*\d{1,8}$/i, "").trim();
  return /^\+?[\d().\s-]+$/.test(main) && /^\d{7,15}$/.test(main.replace(/\D/g, ""));
}

const subscribeHydration = () => () => {};

export function EnquiryForm({ initialInterest }: { initialInterest: Interest | "" }) {
  const hydrated = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const [interest, setInterest] = useState<string>(initialInterest);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const next: Record<string, string> = {};
    for (const field of fields) {
      if (!field.required) continue;
      const input = form.querySelector<HTMLInputElement>("#enquiry-" + field.id);
      if (!input) continue;
      const value = input.value.trim();
      if (!value) next[field.id] = "Enter your " + field.label.toLowerCase() + ".";
      else if (field.type === "email" && input.validity.typeMismatch) next[field.id] = "Enter a valid email address.";
      else if (field.type === "tel" && !reasonablePhone(value)) next[field.id] = "Enter a valid contact number, including a country code if needed.";
    }
    if (!interest) next.interest = "Select an interest.";
    setErrors(next);
    setConfirmed(Object.keys(next).length === 0);
    const first = Object.keys(next)[0];
    if (first) form.querySelector<HTMLElement>("#enquiry-" + first)?.focus();
  }

  function fieldChanged(id: string) {
    setConfirmed(false);
    if (errors[id]) setErrors((current) => ({ ...current, [id]: "" }));
  }

  function feedback(id: string) {
    return <small id={"enquiry-error-" + id} role={errors[id] ? "alert" : undefined}>{errors[id]}</small>;
  }

  return <form className={styles.form} noValidate onSubmit={submit} aria-describedby="enquiry-demo">
    <p id="enquiry-demo">Demonstration form. Your details stay in this page and are never transmitted.</p>
    <div className={styles.formGrid}>
      {fields.map(({ id, label, type, autoComplete, max, required }) => <div className={styles.field} key={id}>
        <label htmlFor={"enquiry-" + id}>{label}{!required && <span>Optional</span>}</label>
        <input id={"enquiry-" + id} type={type} autoComplete={autoComplete} maxLength={max} required={required}
          aria-invalid={Boolean(errors[id])} aria-describedby={errors[id] ? "enquiry-error-" + id : undefined}
          onChange={() => fieldChanged(id)} />
        {required && feedback(id)}
      </div>)}
      <div className={styles.field} data-wide>
        <label htmlFor="enquiry-interest">Interested in</label>
        <select id="enquiry-interest" value={interest} required aria-invalid={Boolean(errors.interest)}
          aria-describedby={errors.interest ? "enquiry-error-interest" : undefined} onChange={(event) => {
            setInterest(event.target.value);
            fieldChanged("interest");
          }}>
          <option value="">Select an interest</option>
          {interests.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
        {feedback("interest")}
      </div>
      <div className={styles.field} data-wide>
        <label htmlFor="enquiry-message">Message or space requirements <span>Optional</span></label>
        <textarea id="enquiry-message" rows={4} maxLength={1500} onChange={() => setConfirmed(false)} />
      </div>
    </div>
    <button type="submit" className={styles.submit} disabled={!hydrated}>Validate Demo Enquiry <ArrowUpRight size={18} aria-hidden="true" /></button>
    <p className={styles.formStatus} role="status">
      {confirmed && "Your enquiry details have been validated for this demonstration. No information has been transmitted."}
    </p>
    <noscript><p>Enable JavaScript to validate this demonstration form.</p></noscript>
  </form>;
}
