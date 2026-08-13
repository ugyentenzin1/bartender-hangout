"use client";

import { FormEvent, useState } from "react";

type Guest = {
  id: string;
  name: string;
  vibe: string;
};

const VIBES = [
  "First round’s on me",
  "Looking for board-game buddies",
  "Just in town for the week",
  "Quiet corner, good chat",
  "Music recommendations welcome",
] as const;

export default function JoinHangout() {
  const [name, setName] = useState("");
  const [vibe, setVibe] = useState<string>(VIBES[0]);
  const [guests, setGuests] = useState<Guest[]>([
    { id: "1", name: "Maya", vibe: "Quiet corner, good chat" },
    { id: "2", name: "Jonah", vibe: "Music recommendations welcome" },
    { id: "3", name: "Rin", vibe: "First round’s on me" },
  ]);
  const [joined, setJoined] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    setGuests((current) => [
      {
        id: crypto.randomUUID(),
        name: trimmed,
        vibe,
      },
      ...current,
    ]);
    setName("");
    setJoined(true);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <form
        onSubmit={onSubmit}
        className="rounded-2xl border border-bottle/15 bg-foam/90 p-6 shadow-[0_24px_60px_-40px_rgba(20,32,28,0.55)] backdrop-blur-sm sm:p-8"
      >
        <p className="font-[family-name:var(--font-fraunces)] text-3xl text-ink sm:text-4xl">
          Save a seat tonight
        </p>
        <p className="mt-3 max-w-md text-base leading-relaxed text-ink-soft">
          Drop your name and a little vibe. The bartender will wave you over when
          a good table opens.
        </p>

        <label className="mt-8 block text-sm font-medium text-ink">
          Your name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="What should we call you?"
            className="mt-2 w-full rounded-xl border border-bottle/20 bg-white px-4 py-3 text-base text-ink outline-none transition focus:border-copper"
            autoComplete="nickname"
            required
          />
        </label>

        <label className="mt-5 block text-sm font-medium text-ink">
          Tonight’s vibe
          <select
            value={vibe}
            onChange={(event) => setVibe(event.target.value)}
            className="mt-2 w-full rounded-xl border border-bottle/20 bg-white px-4 py-3 text-base text-ink outline-none transition focus:border-copper"
          >
            {VIBES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-bottle px-5 py-3.5 text-base font-semibold text-foam transition hover:bg-bottle-deep sm:w-auto"
        >
          Join the hangout
        </button>

        {joined ? (
          <p className="mt-4 text-sm font-medium text-bottle" role="status">
            You’re on the list. Come say hi when you arrive.
          </p>
        ) : null}
      </form>

      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
          Already pulling up
        </p>
        <ul className="mt-5 space-y-4">
          {guests.map((guest) => (
            <li
              key={guest.id}
              className="border-b border-bottle/10 pb-4 last:border-b-0"
            >
              <p className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">
                {guest.name}
              </p>
              <p className="mt-1 text-sm text-ink-soft">{guest.vibe}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
