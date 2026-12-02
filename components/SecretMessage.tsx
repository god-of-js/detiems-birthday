"use client";

import { useState, useTransition } from "react";
import { unlockSecret } from "@/app/actions/unlock";

export function SecretMessage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [unlocking, setUnlocking] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    const value = String(formData.get("password") ?? "");
    setError(null);

    startTransition(async () => {
      const result = await unlockSecret(value);
      if (!result.ok) {
        setError(result.error);
        return;
      }

      setUnlocking(true);
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      window.setTimeout(
        () => {
          setMessage(result.message);
          window.setTimeout(() => setRevealed(true), reduced ? 0 : 40);
        },
        reduced ? 0 : 420,
      );
    });
  }

  return (
    <aside className="mt-20 border-t border-dashed border-sage/50 pt-12">
      <div
        className={`mx-auto max-w-md rounded-sm border border-foreground/10 bg-[#f3f1e8] p-6 shadow-[0_8px_20px_rgba(38,40,36,0.06)] ${
          unlocking ? "lock-open" : ""
        }`}
      >
        <div className="flex items-start gap-4">
          <LockIcon locked={!message} />
          <div>
            <p className="text-sm tracking-wide text-sage uppercase">
              Tucked inside
            </p>
            <p className="mt-2 text-[1.02rem] leading-7 text-foreground/85">
              There is a <b>dare</b> folded into this letter. It opens with the name of the first place you cried in my arms.
            </p>
          </div>
        </div>

        {message ? (
          <div
            className="hidden-note mt-6"
            data-revealed={revealed ? "true" : undefined}
          >
            <article className="letter-paper border border-foreground/8 px-6 py-7 shadow-[0_6px_16px_rgba(38,40,36,0.05)] sm:px-8">
              <p className="font-serif text-lg italic text-foreground/70">
                A dare for you
              </p>
              <div className="mt-4 space-y-4 whitespace-pre-line text-[1.02rem] leading-8 text-foreground/90">
                {message}
              </div>
            </article>
          </div>
        ) : (
          <form action={handleSubmit} className="mt-6">
            <label htmlFor="secret-password" className="sr-only">
              Password for the hidden note
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="secret-password"
                name="password"
                type="password"
                autoComplete="off"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="The first place you cried in my arms"
                className="min-w-0 flex-1 border border-foreground/15 bg-letter px-3 py-2.5 text-foreground outline-none ring-envelope/30 placeholder:text-foreground/35 focus:ring-2"
              />
              <button
                type="submit"
                disabled={isPending}
                className="border border-envelope bg-envelope px-4 py-2.5 text-sm tracking-wide text-letter uppercase transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {isPending ? "Opening…" : "Open"}
              </button>
            </div>
            {error ? (
              <p className="mt-3 text-sm text-[#7a3b32]" role="alert">
                {error}
              </p>
            ) : null}
          </form>
        )}
      </div>
    </aside>
  );
}

function LockIcon({ locked }: { locked: boolean }) {
  return (
    <svg
      viewBox="0 0 32 36"
      className="mt-1 h-8 w-7 shrink-0 text-envelope"
      aria-hidden="true"
    >
      <path
        className="lock-shackle"
        d="M9 16V11.5C9 7.4 12.1 4 16 4s7 3.4 7 7.5V16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect
        x="6"
        y="15"
        width="20"
        height="16"
        rx="2.5"
        fill="currentColor"
      />
      <circle cx="16" cy="22.5" r="1.6" fill="#f3f1e8" />
      {locked ? null : (
        <title>Unlocked</title>
      )}
    </svg>
  );
}
