import { ActionAnchor } from "@/components/ui/action-link";

import { socialPaths } from "@/config/routes";

import HomeSection from "./home-section";
import ProjectGallery from "./project-gallery";
import SectionIntro from "./section-intro";

export default function OpenSource() {
  return (
    <HomeSection id="open-source" headingId="open-source-title">
      <div>
        <SectionIntro number="02" label="OPEN SOURCE" headingId="open-source-title">
          Built to be
          <br />
          shared.
        </SectionIntro>
        <p className="mt-5 max-w-75 text-sm leading-[1.85] text-zinc-600 dark:text-zinc-400">
          Small, practical tools and applications I build and share with other developers.
        </p>
        <ActionAnchor
          href={socialPaths.github}
          className="mt-4"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore my GitHub
        </ActionAnchor>
      </div>
      <ProjectGallery />
    </HomeSection>
  );
}
