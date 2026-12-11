import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ActionAnchor } from "@/components/ui/action-link";

import { profilePaths } from "@/config/routes";
import { profile } from "@/config/site";

import HomeSection from "./home-section";
import SectionIntro from "./section-intro";

export default function Hero() {
  return (
    <HomeSection
      id="hero"
      headingId="hero-title"
      layout="standalone"
      className="border-t-0 pt-28 md:pt-36"
    >
      <div className="absolute top-7 right-0 md:top-10">
        <ThemeToggle />
      </div>
      <SectionIntro
        as="h1"
        label="FRONT-END & MOBILE DEVELOPER"
        headingId="hero-title"
        size="large"
        description="I build production apps that feel fast, clean, and reliable—with an eye for thoughtful interfaces and a better developer experience."
        actions={
          <>
            <ActionAnchor
              href={profilePaths.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Explore my GitHub profile"
            >
              GitHub
            </ActionAnchor>
            <ActionAnchor href={`mailto:${profile.email}`}>Email</ActionAnchor>
          </>
        }
      >
        Hi, I’m Marin.
        <br />
        <span className="text-muted-foreground">I build for the web and beyond.</span>
      </SectionIntro>
    </HomeSection>
  );
}
