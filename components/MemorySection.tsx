import Image from "next/image";
import type { Memory } from "@/data/memories";

type MemorySectionProps = {
  memory: Memory;
};

export function MemorySection({ memory }: MemorySectionProps) {
  const photoOnRight = memory.photoOn === "right";

  return (
    <section className="mt-16 border-t border-foreground/8 pt-16">
      <div
        className={`flex flex-col gap-10 md:items-center md:gap-12 ${
          photoOnRight ? "md:flex-row-reverse" : "md:flex-row"
        }`}
      >
        <figure className="md:w-1/2">
          <div
            className={`inline-block w-full bg-letter p-2 shadow-[0_10px_24px_rgba(38,40,36,0.08)] ring-1 ring-foreground/10 ${
              photoOnRight ? "rotate-[1.4deg]" : "rotate-[-1.6deg]"
            }`}
          >
            <Image
              src={memory.image.src}
              alt={memory.image.alt}
              width={memory.image.width}
              height={memory.image.height}
              className="aspect-[4/5] w-full object-cover"
              sizes="(min-width: 768px) 18rem, 90vw"
            />
          </div>
        </figure>
        <div className="md:w-1/2">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
            {memory.title}
          </h2>
          <div className="mt-5 space-y-4 whitespace-pre-line text-[1.05rem] leading-8 text-foreground/90">
            {memory.body}
          </div>
        </div>
      </div>
    </section>
  );
}
