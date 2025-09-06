import Hero from "./components/hero";
import Section from "./components/section";
import BenefitsRow from "./components/benefits-row";
import HowItWorksPreview from "./components/howitworks-preview";
import AboutTeaser from "./components/about-teaser";

export default function Home() {
  return (
    <>
      <Hero />

      <Section title="Why FundingMole?" kicker="Benefits">
        <BenefitsRow />
      </Section>

      <Section
        title="How It Works (Preview)"
        desc="Simple, transparent steps. Learn the process, then apply when you’re ready."
      >
        <HowItWorksPreview />
      </Section>

      <Section title="Who We Are" kicker="About">
        <AboutTeaser />
      </Section>
    </>
  );
}
