"use client";

import { useState, useSyncExternalStore } from "react";
import { CactusDecoration } from "@/components/CactusDecoration";
import { Envelope } from "@/components/Envelope";
import { Letter } from "@/components/Letter";
import { MusicPlayer } from "@/components/MusicPlayer";

const OPENED_KEY = "birthday-letter-opened";

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function BirthdayExperience() {
  const isClient = useIsClient();
  const [opening, setOpening] = useState(false);
  const [openedByUser, setOpenedByUser] = useState(false);

  const persistedOpen =
    isClient &&
    (sessionStorage.getItem(OPENED_KEY) === "1" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const open = persistedOpen || openedByUser;
  const skipEntrance = persistedOpen;

  function handleOpen() {
    if (open || opening) {
      return;
    }

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduced) {
      sessionStorage.setItem(OPENED_KEY, "1");
      setOpenedByUser(true);
      return;
    }

    setOpening(true);
    window.setTimeout(() => {
      sessionStorage.setItem(OPENED_KEY, "1");
      setOpenedByUser(true);
      setOpening(false);
    }, 1400);
  }

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-background">
      <CactusDecoration />
      <MusicPlayer />

      {!isClient ? (
        <div className="min-h-dvh" />
      ) : (
        <div
          className={`relative z-10 mx-auto my-auto w-full max-w-200 px-4 sm:px-6 ${
            open
              ? "py-10 sm:py-16"
              : "flex min-h-[40vh] items-center justify-center py-10"
          }`}
        >
          <div className="w-full flex items-center ">
            <Envelope open={open} opening={opening} onOpen={handleOpen}>
              {open ? (
                <div className={skipEntrance ? undefined : "letter-enter"}>
                  <Letter />
                </div>
              ) : null}
            </Envelope>
          </div>
        </div>
      )}
    </div>
  );
}
