import { appearances } from "../data/appearances";
import HomeSection from "./home-section";
import PhotoGallery from "./photo-gallery";
import SectionCard from "./section-card";
import SectionIntro from "./section-intro";

export default function Appearances() {
  return (
    <HomeSection
      id="appearances"
      headingId="appearances-title"
      layout="split"
      intro={
        <SectionIntro number="03" label="APPEARANCES" headingId="appearances-title">
          Sharing ideas
          <br />
          beyond the screen.
        </SectionIntro>
      }
    >
      <div className="space-y-4">
        {appearances.map((appearance) => (
          <SectionCard
            key={appearance.panel}
            title={appearance.panel}
            description={appearance.track}
            meta={{
              primary: appearance.conference,
              secondary: "CONFERENCE / PANEL",
              hideSecondaryOnSmallScreens: true,
            }}
          >
            <div className="mt-6 border-t border-surface-border pt-5 pb-4">
              <h4 className="mb-3 text-[11px] font-semibold">What I covered</h4>
              <ul className="space-y-2 text-xs leading-[1.7] text-muted-foreground">
                {appearance.covered.map((item) => (
                  <li className="flex items-start gap-2" key={item}>
                    <span aria-hidden="true" className="shrink-0 text-foreground">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <PhotoGallery conference={appearance.conference} images={appearance.images} />
          </SectionCard>
        ))}
      </div>
    </HomeSection>
  );
}
