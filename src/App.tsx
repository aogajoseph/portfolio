import { Routes, Route } from "react-router-dom";

import Footer from "./components/footer";
import LenisScroll from "./components/lenis";

import AboutSection from "./sections/about";
import ContactSection from "./sections/contact";
import PricingSection from "./sections/pricing";
import ServicesSection from "./sections/services";
import HeroSection from "./sections/hero";
import ProjectsSection from "./sections/projects";
import ProjectsPage from "./sections/projects-page";
import SkillsSection from "./sections/skills";

/* --------------------------------------------
   Home Page
--------------------------------------------- */
function Home() {
  return (
    <main className="max-md:px-4">
      <LenisScroll />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ServicesSection />
      <SkillsSection />
      <PricingSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

/* --------------------------------------------
   App Router
--------------------------------------------- */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<ProjectsPage />} />
    </Routes>
  );
}
