import { ActionAnchor } from "@/components/ui/action-link";

import { profilePaths } from "@/config/routes";

import HomeSection from "./home-section";
import ProjectGallery from "./project-gallery";
import SectionIntro from "./section-intro";

export default function OpenSource() {
  return (
    <HomeSection
      id="open-source"
      headingId="open-source-title"
      layout="split"
      intro={
        <SectionIntro
          number="02"
          label="OPEN SOURCE"
          headingId="open-source-title"
          description="Small, practical tools and applications I build and share with other developers."
          actions={
            <ActionAnchor href={profilePaths.github} target="_blank" rel="noopener noreferrer">
              Explore my GitHub
            </ActionAnchor>
          }
        >
          Built to be
          <br />
          shared.
        </SectionIntro>
      }
    >
      <ProjectGallery />
    </HomeSection>
  );
}
