"use client";

import { type FormEvent, useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    console.log("Waitlist signup:", email);
    setEmail("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        placeholder="Enter your email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 rounded-full border border-zinc-700 bg-zinc-800 px-5 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-zinc-500"
      />
      <button
        type="submit"
        className="rounded-full bg-white px-8 py-3 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200"
      >
        Join waitlist
      </button>
    </form>
  );
}
