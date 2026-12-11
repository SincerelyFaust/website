import { ActionAnchor } from "@/components/ui/action-link";

import { profilePaths } from "@/config/routes";

import ActivityStats from "./activity-stats";
import HomeSection from "./home-section";
import SectionIntro from "./section-intro";

export default function Activity() {
  return (
    <HomeSection
      id="activity"
      headingId="activity-title"
      layout="split"
      intro={
        <SectionIntro
          number="03"
          label="ACTIVITY"
          headingId="activity-title"
          description="A look at my open-source work and how the packages I maintain are being used."
          actions={
            <>
              <ActionAnchor href={profilePaths.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </ActionAnchor>
              <ActionAnchor href={profilePaths.npm} target="_blank" rel="noopener noreferrer">
                npm
              </ActionAnchor>
            </>
          }
        >
          Open source, <br /> by the numbers.
        </SectionIntro>
      }
    >
      <ActivityStats />
    </HomeSection>
  );
}
