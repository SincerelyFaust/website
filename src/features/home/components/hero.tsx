import Image from "next/image";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ActionAnchor } from "@/components/ui/action-link";

import { socialPaths } from "@/config/routes";
import { profile } from "@/config/site";

export default function Hero() {
  return (
    <section
      className="relative mx-auto grid w-[calc(100%-2.5rem)] max-w-280 grid-cols-1 items-center gap-12 pt-28 pb-20 sm:w-[calc(100%-4rem)] md:grid-cols-[minmax(0,1.45fr)_minmax(0,.9fr)] md:gap-[clamp(2.5rem,8vw,7.25rem)] md:pt-36 md:pb-28 lg:w-[calc(100%-6rem)]"
      aria-labelledby="hero-title"
    >
      <div className="absolute top-7 right-0 md:top-10">
        <ThemeToggle />
      </div>
      <div>
        <p className="mb-7 flex items-center gap-3 font-mono text-[10px] font-semibold tracking-[0.095em] text-zinc-600 dark:text-zinc-400">
          <span className="h-px w-5 bg-zinc-950 dark:bg-zinc-100" /> FRONT-END & MOBILE DEVELOPER
        </p>
        <h1
          id="hero-title"
          className="mb-7 text-[clamp(2.5rem,7.5vw,4.375rem)] leading-[1.09] font-semibold tracking-[-0.055em] md:text-[clamp(2.5rem,4.85vw,4.375rem)]"
        >
          Hi, I’m Marin.
          <br />
          <span className="text-zinc-500 dark:text-zinc-400">I build for the web and beyond.</span>
        </h1>
        <p className="mb-8 max-w-127.5 text-[15px] leading-[1.9] text-zinc-600 sm:text-base dark:text-zinc-400">
          I build production apps that feel fast, clean, and reliable—with an eye for thoughtful
          interfaces and a better developer experience.
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <ActionAnchor
            href={socialPaths.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Explore my GitHub profile"
          >
            GitHub
          </ActionAnchor>
          <ActionAnchor href={`mailto:${profile.email}`}>Email</ActionAnchor>
        </div>
      </div>
      <figure className="m-0 w-full max-w-105 justify-self-start md:max-w-97.5 md:justify-self-end">
        <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-zinc-200 md:aspect-[0.83] dark:bg-zinc-800">
          <Image
            src={profile.image.url}
            alt={profile.image.alt}
            fill
            sizes="(max-width: 800px) 100vw, 420px"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-center grayscale"
          />
        </div>
      </figure>
    </section>
  );
}
