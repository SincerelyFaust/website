import { ActionAnchor } from "@/components/ui/action-link";

import { statsConfig } from "@/config/stats";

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
              <ActionAnchor
                href={`https://github.com/${statsConfig.githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </ActionAnchor>
              <ActionAnchor
                href={`https://www.npmjs.com/~${statsConfig.npmUsername}`}
                target="_blank"
                rel="noopener noreferrer"
              >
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
