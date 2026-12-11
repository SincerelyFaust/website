import { Fragment } from "react";

import type { Icon } from "@phosphor-icons/react";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr/GithubLogo";
import { InstagramLogoIcon } from "@phosphor-icons/react/dist/ssr/InstagramLogo";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/ssr/LinkedinLogo";
import { TwitterLogoIcon } from "@phosphor-icons/react/dist/ssr/TwitterLogo";

import { ActionAnchor } from "@/components/ui/action-link";

import { profilePaths, profileRoutes } from "@/config/routes";
import { profile } from "@/config/site";

import HomeSection from "./home-section";
import SectionIntro from "./section-intro";
import SectionRule from "./section-rule";

const profileIcons = {
  [profilePaths.github]: GithubLogoIcon,
  [profilePaths.linkedin]: LinkedinLogoIcon,
  [profilePaths.twitter]: TwitterLogoIcon,
  [profilePaths.instagram]: InstagramLogoIcon,
} satisfies Record<(typeof profileRoutes)[number]["href"], Icon>;

export default function Contact() {
  return (
    <HomeSection
      id="contact"
      headingId="contact-title"
      layout="standalone"
      className="pb-12 md:pb-16"
    >
      <SectionIntro
        number="05"
        label="CONTACT"
        headingId="contact-title"
        size="large"
        description="Whether it’s a project, an idea, or just a conversation—feel free to reach out."
        actions={
          <ActionAnchor href={`mailto:${profile.email}`} className="text-base sm:text-lg">
            {profile.email}
          </ActionAnchor>
        }
      >
        Have something in mind?
      </SectionIntro>
      <div className="mx-auto w-full max-w-120 text-center">
        <nav
          aria-label="Profile links"
          className="flex items-center justify-between gap-1 sm:gap-3"
        >
          {profileRoutes.map((profileRoute, index) => {
            const ProfileIcon = profileIcons[profileRoute.href];

            return (
              <Fragment key={profileRoute.href}>
                {index > 0 && <SectionRule orientation="vertical" />}
                <a
                  href={profileRoute.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1 rounded-md py-2 text-[11px] whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground min-[360px]:text-xs sm:gap-2 sm:text-sm"
                >
                  <ProfileIcon
                    className="size-3 shrink-0 min-[360px]:size-3.5 sm:size-4"
                    aria-hidden="true"
                  />
                  {profileRoute.label}
                </a>
              </Fragment>
            );
          })}
        </nav>
      </div>
    </HomeSection>
  );
}
