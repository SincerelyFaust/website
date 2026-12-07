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
            className="rounded-md border border-zinc-200 bg-white p-4 sm:p-7 dark:border-zinc-700 dark:bg-zinc-900"
            key={appearance.panel}
          >
            <div className="mb-6 flex items-center justify-between gap-4 font-mono text-[10px] tracking-wider">
              <span className="font-semibold">{appearance.conference}</span>
              <span className="hidden text-[9px] text-zinc-500 min-[401px]:inline dark:text-zinc-400">
                CONFERENCE / PANEL
              </span>
            </div>
            <h3 className="mb-2.5 max-w-120 text-[clamp(1.25rem,2.1vw,1.5rem)] leading-[1.3] font-semibold tracking-[-0.035em]">
              {appearance.panel}
            </h3>
            <p className="text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              {appearance.track}
            </p>
            <div className="mt-6 border-t border-zinc-200 pt-5 pb-4 dark:border-zinc-700">
              <h4 className="mb-3 text-[11px] font-semibold">What I covered</h4>
              <ul className="space-y-2 text-xs leading-[1.7] text-zinc-600 dark:text-zinc-400">
                {appearance.covered.map((item) => (
                  <li className="flex items-start gap-2" key={item}>
                    <span aria-hidden="true" className="shrink-0 text-zinc-950 dark:text-zinc-100">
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
