import { appearances } from "../data/appearances";
import HomeSection from "./home-section";
import PhotoGallery from "./photo-gallery";
import SectionIntro from "./section-intro";

export default function Appearances() {
  return (
    <HomeSection id="appearances" headingId="appearances-title">
      <SectionIntro number="03" label="APPEARANCES" headingId="appearances-title">
        Sharing ideas
        <br />
        beyond the screen.
      </SectionIntro>
      <div>
        {appearances.map((appearance) => (
          <article
            className="rounded-md border border-surface-border bg-card p-4 text-card-foreground sm:p-7"
            key={appearance.panel}
          >
            <div className="mb-6 flex items-center justify-between gap-4 font-mono text-[10px] tracking-wider">
              <span className="font-semibold">{appearance.conference}</span>
              <span className="hidden text-[9px] text-muted-foreground min-[401px]:inline">
                CONFERENCE / PANEL
              </span>
            </div>
            <h3 className="mb-2.5 max-w-120 text-[clamp(1.25rem,2.1vw,1.5rem)] leading-[1.3] font-semibold tracking-[-0.035em]">
              {appearance.panel}
            </h3>
            <p className="text-[11px] leading-relaxed text-muted-foreground">{appearance.track}</p>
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
          </article>
        ))}
      </div>
    </HomeSection>
  );
}
