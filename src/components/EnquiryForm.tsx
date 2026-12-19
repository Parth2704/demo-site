"use client";
import { useState } from "react";

interface Props {
  businessName: string;
  whatsappUrl: string; // https://wa.me/<number>
  action?: string;
  hidden?: Record<string, string>;
  optionLabel: string;
  options: string[];
}

const field =
  "w-full rounded-lg border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none";

export default function EnquiryForm({ businessName, whatsappUrl, action, hidden, optionLabel, options }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;

    if (!action) {
      const text =
        `Hi ${businessName}, I have an enquiry.\n` +
        `Name: ${data.name}\nPhone: ${data.phone}\n` +
        (data.option ? `${optionLabel}: ${data.option}\n` : "") +
        (data.message ? `Message: ${data.message}` : "");
      window.open(`${whatsappUrl}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...hidden, ...data, subject: `New enquiry for ${businessName}` }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-xl border border-line bg-surface p-8" role="status">
        <p className="font-heading text-2xl">Thank you, we have your message.</p>
        <p className="mt-2 text-muted">We will get back to you on the number you gave us.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-line bg-surface p-6 sm:p-8">
      <div>
        <label htmlFor="f-name" className="mb-1.5 block text-sm font-medium">Your name</label>
        <input id="f-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="f-phone" className="mb-1.5 block text-sm font-medium">Phone number</label>
        <input id="f-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} />
      </div>
      {options.length > 0 && (
        <div>
          <label htmlFor="f-option" className="mb-1.5 block text-sm font-medium">{optionLabel}</label>
          <select id="f-option" name="option" className={field} defaultValue="">
            <option value="">Select one</option>
            {options.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
      )}
      <div>
        <label htmlFor="f-msg" className="mb-1.5 block text-sm font-medium">Message (optional)</label>
        <textarea id="f-msg" name="message" rows={3} className={field} />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="h-12 w-full rounded-full bg-brand text-base font-semibold text-brand-contrast hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending" : action ? "Send enquiry" : "Send on WhatsApp"}
      </button>
      {status === "error" && (
        <p role="alert" className="text-sm text-red-600">
          Could not send. Please call us or message on WhatsApp instead.
        </p>
      )}
    </form>
  );
}
