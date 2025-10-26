"use client";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function onSubmit(formData: FormData) {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData as any)),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form action={onSubmit} className="mt-8 grid max-w-2xl gap-4" id="consult">
      <label className="grid gap-1">
        <span className="text-sm text-zinc-700 dark:text-zinc-300">Name</span>
        <input name="name" required className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900" />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-zinc-700 dark:text-zinc-300">Email</span>
        <input type="email" name="email" required className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900" />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-zinc-700 dark:text-zinc-300">Business Type</span>
        <input name="businessType" className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900" />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-zinc-700 dark:text-zinc-300">Message</span>
        <textarea name="message" rows={5} className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900" />
      </label>
      <label className="flex items-center gap-2" id="audit">
        <input type="checkbox" name="freeAudit" className="h-4 w-4" />
        <span className="text-sm text-zinc-700 dark:text-zinc-300">Request a Free Audit</span>
      </label>
      <button disabled={status === "loading"} className="mt-2 w-fit rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white disabled:opacity-70 dark:bg-white dark:text-zinc-900">{status === "loading" ? "Sending..." : "Send Message"}</button>
      {status === "success" && <p className="text-sm text-green-600">Thanks! We’ll get back within 24 hours.</p>}
      {status === "error" && <p className="text-sm text-red-600">Something went wrong. Please try again.</p>}
    </form>
  );
}
