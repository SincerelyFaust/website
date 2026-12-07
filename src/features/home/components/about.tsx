import HomeSection from "./home-section";
import PersonalDetails from "./personal-details";
import SectionIntro from "./section-intro";

export default function About() {
  return (
    <HomeSection id="about" headingId="about-title">
      <SectionIntro number="01" label="ABOUT" headingId="about-title">
        Good software is
        <br />
        in the details.
      </SectionIntro>
      <div>
        <p className="mb-6 text-[19px] leading-[1.65] font-medium tracking-[-0.015em]">
          I’m a front-end and mobile developer focused on building production apps that feel fast,
          clean, and reliable.
        </p>
        <p className="mb-5 text-sm leading-[1.95] text-zinc-600 dark:text-zinc-400">
          I’m most passionate about software development and developer experience (DX): reducing
          friction, keeping codebases maintainable, and making delivery predictable. I enjoy setting
          up solid foundations—shared UI patterns, reusable modules, automation scripts, and CI
          checks—so teams can move quickly without breaking things.
        </p>
        <p className="mb-5 text-sm leading-[1.95] text-zinc-600 dark:text-zinc-400">
          When I’m building, I care about performance, state management, realtime behavior, and
          clean UX. I like owning features end-to-end, from implementation to release, and I’m
          happiest when the product and the workflow both feel smooth.
        </p>
        <PersonalDetails />
      </div>
    </HomeSection>
  );
}
