import styles from "@/components/home/Landing.module.css";
import {
  HeroSection,
  TechPillars,
  EditorPreview,
  BlueprintsShowcase,
  HelioShowcase,
  VoxelShowcase,
  AtmosphereShowcase,
  PluginArchitecture,
  DemoSection,
  PlatformBar,
  BlogPreview,
  CommunitySection,
  CTASection,
  FollowBand,
  HubShowcase,
  EnterpriseFAQ,
} from "@/components/home";

export const dynamic = "force-static";

export default function Page() {
  return (
    <main className={styles.page}>
      <HeroSection />
      <div className={styles.status}>
        <p><strong>In development</strong> Pulsar isn’t ready to make games yet. Beta is expected in Q1–Q2 2027.</p>
        <nav aria-label="Engine resources" className={styles.links}>
          <a href="/docs/docs/getting-started/installation/windows">Get started</a>
          <a href="/download">Hub preview</a>
          <a href="#enterprise-licensing">AAA licensing</a>
        </nav>
      </div>

      <BlogPreview />

      <TechPillars />

      <div id="editor" className="scroll-mt-14"><EditorPreview /></div>

      <HubShowcase />

      <PlatformBar />

      <BlueprintsShowcase />

      <HelioShowcase />

      <VoxelShowcase />

      <AtmosphereShowcase />

      <PluginArchitecture />

      <FollowBand />

      <DemoSection />

      <CommunitySection />

      <EnterpriseFAQ />

      <CTASection />
    </main>
  );
}
