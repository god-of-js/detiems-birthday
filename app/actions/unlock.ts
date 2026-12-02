"use server";

import { timingSafeEqual } from "crypto";
import { SECRET_MESSAGE, SECRET_PASSWORD } from "@/data/secret";

export type UnlockResult =
  | { ok: true; message: string }
  | { ok: false; error: string };

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) {
    return false;
  }
  return timingSafeEqual(left, right);
}

export async function unlockSecret(password: string): Promise<UnlockResult> {
  const attempt = password.trim();
  if (!attempt) {
    return { ok: false, error: "Enter the word we share." };
  }

  if (!safeEqual(attempt, SECRET_PASSWORD)) {
    return { ok: false, error: "That isn't it. Try the one only we would know." };
  }

  return { ok: true, message: SECRET_MESSAGE };
}
