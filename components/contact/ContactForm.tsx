"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { profile } from "@/config/profile";

const field =
  "w-full rounded-[8px] border border-line bg-base px-3 py-2.5 text-[14px] text-fg placeholder:text-fg-muted outline-none transition-colors focus:border-line-strong";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // No backend yet — open the user's mail client with a prefilled message.
    // Swap this for a real handler (Formspree / serverless) later.
    const subject = encodeURIComponent(`Pesan dari ${form.name || "pengunjung"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.socials.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle2 className="size-10 text-accent" />
        <p className="text-[15px] text-fg">Terima kasih!</p>
        <p className="max-w-xs text-[13px] text-fg-secondary">
          Klien email Anda akan terbuka. Jika tidak, kirim langsung ke{" "}
          <span className="text-accent">{profile.socials.email}</span>.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-2 text-[13px] text-fg-muted hover:text-fg"
        >
          Tulis pesan lain
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] text-fg-secondary">Nama</span>
          <input
            required
            className={field}
            placeholder="Nama Anda"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] text-fg-secondary">Email</span>
          <input
            required
            type="email"
            className={field}
            placeholder="email@contoh.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </label>
      </div>
      <label className="flex flex-col gap-1.5">
        <span className="text-[13px] text-fg-secondary">Pesan</span>
        <textarea
          required
          rows={5}
          className={`${field} resize-none`}
          placeholder="Tulis pesan Anda…"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </label>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 self-start rounded-[8px] bg-accent px-5 py-2.5 text-[14px] text-white transition-opacity hover:opacity-90"
      >
        Kirim pesan <Send className="size-4" />
      </button>
    </form>
  );
}
