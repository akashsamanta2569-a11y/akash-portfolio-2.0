import PortfolioIntro from "../components/PortfolioIntro";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Philosophy from "../components/Philosophy";
import About from "../components/About";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Achievements from "../components/Achievements";
import Experience from "../components/Experience";
import Certifications from "../components/Certifications";
import Articles from "../components/Articles";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ScrollRevealObserver from "../components/ScrollRevealObserver";
import { PROJECTS } from "../data/projects";
import { CERTIFICATIONS } from "../data/certifications";
import { ARTICLES } from "../data/articles";
import { getAvailableResumePath, getExistingPublicAssets } from "../lib/assets";

export default function Home() {
  const resumePath = getAvailableResumePath();

  const screenshotPaths = PROJECTS.map((p) => p.screenshotPath);
  const certImagePaths = CERTIFICATIONS.map((c) => c.credentialImage).filter(
    (img): img is string => Boolean(img)
  );
  const existingAssets = getExistingPublicAssets([
    ...screenshotPaths,
    ...certImagePaths,
  ]);

  const hasCertifications = CERTIFICATIONS.length > 0;
  const hasArticles = ARTICLES.length > 0;

  return (
    <PortfolioIntro>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar
        hasCertifications={hasCertifications}
        hasArticles={hasArticles}
        resumePath={resumePath}
      />
      <main id="main-content">
        <Hero resumePath={resumePath} />
        <Philosophy />
        <About resumePath={resumePath} />
        <Projects existingScreenshots={existingAssets} />
        <Skills />
        <Achievements />
        <Experience />
        <Certifications items={CERTIFICATIONS} existingImages={existingAssets} />
        <Articles items={ARTICLES} />
        <Contact />
      </main>
      <Footer />
      <ScrollRevealObserver />
    </PortfolioIntro>
  );
}
