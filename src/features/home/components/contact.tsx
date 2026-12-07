import { socialRoutes } from "@/config/routes";
import { profile } from "@/config/site";

import HomeSection from "./home-section";
import SectionIntro from "./section-intro";

export default function Contact() {
  return (
    <HomeSection id="contact" headingId="contact-title" variant="contact">
      <div>
        <SectionIntro number="04" label="CONTACT" headingId="contact-title" size="large">
          Have something
          <br />
          in mind?
        </SectionIntro>
        <p className="my-6 max-w-105 text-sm leading-[1.8] text-zinc-600 dark:text-zinc-400">
          Whether it’s a project, an idea, or just a conversation—feel free to reach out.
        </p>
        <a
          className="inline-flex items-center gap-4 border-b border-zinc-950 pb-2 text-[clamp(1.063rem,2.1vw,1.563rem)] font-medium tracking-[-0.04em] hover:text-zinc-500 dark:border-zinc-100"
          href={`mailto:${profile.email}`}
        >
          {profile.email}
        </a>
      </div>
      <div className="w-full max-w-85 md:max-w-55 md:self-end md:justify-self-end">
        <span className="mb-5 flex items-center gap-3 font-mono text-[10px] font-semibold tracking-[0.095em] text-zinc-500 dark:text-zinc-400">
          FIND ME ELSEWHERE
        </span>
        <div className="border-t border-zinc-200 dark:border-zinc-800">
          {socialRoutes.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between border-b border-zinc-200 py-3 text-xs hover:text-zinc-500 dark:border-zinc-800"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </HomeSection>
  );
}
