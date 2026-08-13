import Image from "next/image";
import JoinHangout from "@/components/JoinHangout";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="font-[family-name:var(--font-fraunces)] text-xl tracking-tight text-foam sm:text-2xl"
        >
          Open Tab
        </a>
        <a
          href="#hangout"
          className="text-sm font-medium text-foam/90 underline-offset-4 transition hover:text-foam hover:underline"
        >
          Tonight’s list
        </a>
      </header>

      <section
        id="top"
        className="relative isolate min-h-[100svh] overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2400&q=80"
            alt="Warm bar counter with bottles and soft evening light"
            fill
            priority
            className="hero-media object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(15,42,34,0.88)_0%,rgba(15,42,34,0.55)_42%,rgba(20,32,28,0.35)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(232,184,109,0.22),transparent_42%)]" />
        </div>

        <div className="mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
          <p className="steam-mark animate-rise font-[family-name:var(--font-fraunces)] text-5xl leading-none tracking-tight text-foam sm:text-7xl lg:text-8xl">
            Open Tab
          </p>
          <h1 className="animate-rise-delay-1 mt-6 max-w-2xl font-[family-name:var(--font-fraunces)] text-3xl leading-tight text-foam sm:text-4xl lg:text-5xl">
            Pull up a stool. Meet someone new.
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-foam/85 sm:text-lg">
            A bartender-hosted hangout for easy conversation, first meetings, and
            nights that feel like you’ve already got regulars.
          </p>
          <div className="animate-rise-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#hangout"
              className="inline-flex items-center justify-center rounded-xl bg-brass px-6 py-3.5 text-base font-semibold text-ink transition hover:bg-amber-glow"
            >
              Join tonight
            </a>
            <a
              href="#how"
              className="inline-flex items-center justify-center rounded-xl border border-foam/35 px-6 py-3.5 text-base font-medium text-foam transition hover:border-foam hover:bg-foam/10"
            >
              How it works
            </a>
          </div>
        </div>
      </section>

      <section
        id="how"
        className="border-y border-bottle/10 bg-[linear-gradient(180deg,#f7f3ea_0%,#efe8d8_100%)] px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <p className="font-[family-name:var(--font-fraunces)] text-4xl text-ink sm:text-5xl">
            Three moves. Zero awkward icebreakers.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
            We keep it simple so the night can stay social.
          </p>

          <ol className="mt-14 grid gap-12 sm:grid-cols-3">
            <li>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
                01
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-2xl text-ink">
                Show up
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Put your name on the list with a short vibe so people know what
                kind of hang you’re looking for.
              </p>
            </li>
            <li>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
                02
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-2xl text-ink">
                Get waved over
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                The bartender hosts introductions and seats you near people who
                match your energy.
              </p>
            </li>
            <li>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
                03
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-2xl text-ink">
                Hang out
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Talk, laugh, trade stories, and leave with a new familiar face for
                next time.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section
        id="hangout"
        className="bg-bottle-deep px-5 py-20 text-foam sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <p className="font-[family-name:var(--font-fraunces)] text-4xl sm:text-5xl">
            Tonight at the bar
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foam/75">
            A soft-open hangout for meeting people without the networking energy.
          </p>
          <div className="mt-12 text-ink">
            <JoinHangout />
          </div>
        </div>
      </section>

      <footer className="border-t border-bottle/10 bg-foam px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-[family-name:var(--font-fraunces)] text-xl text-ink">
            Open Tab
          </p>
          <p className="text-sm text-ink-soft">
            Built for easy nights and new friends.
          </p>
        </div>
      </footer>
    </div>
  );
}
