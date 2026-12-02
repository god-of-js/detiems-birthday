import { memories } from "@/data/memories";
import { MemorySection } from "@/components/MemorySection";
import { SecretMessage } from "@/components/SecretMessage";
import { Signature } from "@/components/Signature";

export function Letter() {
  return (
    <article className="letter-paper relative z-10 mx-auto w-full max-w-2xl px-6 py-16 shadow-[0_18px_50px_rgba(37,74,53,0.12)] sm:px-12 sm:py-20 md:px-16">
      <header>
        <p className="font-serif text-[1.35rem] leading-snug text-foreground sm:text-2xl">
          To the lady who majors in the minor.
        </p>
        <p className="mt-8 text-[1.08rem] leading-8 text-foreground/90">
          Dear DT, <br />
          Today&apos;s your birthday, the 8th of December. And I&apos;m so excited.
          We met on the 23rd of Nov, and in just a couple hours we synced in a weird but beautiful way.
          In the few days
          I&apos;ve spent with you, I&apos;m sure it&apos;s going to be a
          day of thinking, reflecting, calculating and flexing. But before you go about your day, I want to show
          you how great a year this has been.
        </p>
      </header>

      {memories.map((memory) => (
        <MemorySection key={memory.id} memory={memory} />
      ))}

      <SecretMessage />
      <Signature />
    </article>
  );
}
