"use client";

import { useRef, useState } from "react";
import { CheckCircleIcon, ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";
import { clinic } from "@/lib/content";

const INTERESTS = ["Buying a property", "Selling my property", "Renting a property"] as const;
const TYPES = ["House", "Residential plot", "Apartment / flat", "Not sure yet"] as const;

function buildWhatsAppUrl(
  name: string,
  phone: string,
  interest: string,
  type: string,
  message: string,
): string {
  const lines = [
    "Assalam-o-Alaikum, I'd like to enquire about a property with The Passban Group.",
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `I am: ${interest}`,
    `Property type: ${type}`,
  ];
  if (message.trim().length > 0) lines.push(`Details: ${message.trim()}`);
  return `https://wa.me/923217277226?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function BookForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState<string>(INTERESTS[0]);
  const [type, setType] = useState<string>(TYPES[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [done, setDone] = useState(false);
  const [waUrl, setWaUrl] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (phone.replace(/\D/g, "").length < 10)
      next.phone = "Please enter a phone number we can reach you on.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      // Focus the first field with an error, so keyboard users land on it.
      if (next.name) nameRef.current?.focus();
      else phoneRef.current?.focus();
      return;
    }
    const url = buildWhatsAppUrl(name, phone, interest, type, message);
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setDone(true);
  };

  if (done) {
    return (
      <div
        className="rounded-2xl border border-navy-200 bg-navy-50 p-6 sm:p-8"
        role="status"
      >
        <CheckCircleIcon
          className="h-10 w-10 text-navy-700"
          aria-hidden="true"
        />
        <h3 className="mt-3 text-xl font-bold text-navy-800">
          Thanks, {name.trim()} — your enquiry is ready in WhatsApp.
        </h3>
        <p className="mt-2 text-slate-600">
          We opened WhatsApp with your enquiry filled in — {interest.toLowerCase()},{" "}
          {type.toLowerCase()}. Press send in WhatsApp and the owner will
          reply during office hours. If the WhatsApp window did not open,
          use the button below.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 py-3 font-bold text-white transition-colors hover:bg-[#1eb856]"
          >
            <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
            Open WhatsApp again
          </a>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              setName("");
              setPhone("");
              setMessage("");
            }}
            className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-navy-800 px-6 py-3 font-bold text-navy-800 transition-colors hover:bg-navy-50"
          >
            Make another enquiry
          </button>
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Preview form — no enquiry is sent yet. Your details open in
          WhatsApp; nothing is stored on this website.
        </p>
      </div>
    );
  }

  const inputCls =
    "mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-ink placeholder:text-slate-400 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-700/30";
  const labelCls = "block text-sm font-semibold text-ink";

  return (
    <form onSubmit={submit} noValidate className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-name" className={labelCls}>
            Your name
          </label>
          <input
            id="bk-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Ayesha Khan…"
            value={name}
            onChange={(e) => setName(e.target.value)}
            ref={nameRef}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "bk-name-err" : undefined}
            className={inputCls}
          />
          {errors.name && (
            <p id="bk-name-err" aria-live="polite" className="mt-1.5 text-sm font-medium text-accent-dark">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="bk-phone" className={labelCls}>
            Phone number
          </label>
          <input
            id="bk-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="03XX XXXXXXX…"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            ref={phoneRef}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "bk-phone-err" : undefined}
            className={inputCls}
          />
          {errors.phone && (
            <p id="bk-phone-err" aria-live="polite" className="mt-1.5 text-sm font-medium text-accent-dark">
              {errors.phone}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="bk-interest" className={labelCls}>
            I am interested in
          </label>
          <select
            id="bk-interest"
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className={inputCls}
          >
            {INTERESTS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="bk-type" className={labelCls}>
            Property type
          </label>
          <select
            id="bk-type"
            name="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={inputCls}
          >
            {TYPES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="bk-message" className={labelCls}>
          Anything to add? <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <textarea
          id="bk-message"
          name="message"
          rows={3}
          placeholder="e.g. A house in Phase 4, near the commercial area…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputCls} resize-y`}
        />
      </div>
      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark active:scale-[0.98]"
      >
        <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
        Send enquiry on WhatsApp
      </button>
      <p className="text-center text-sm text-slate-500">
        Your details open in WhatsApp — nothing is stored on this website.
      </p>
    </form>
  );
}
