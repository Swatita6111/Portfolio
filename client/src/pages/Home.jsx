import Hero from "./Hero";
import About from "./About";
import TechStack from "./TechStack";
import ResumeSection from "./ResumeSection";
import ServicesSection from "./ServicesSection";
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "./Footer";

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <TechStack />
      <ResumeSection />
      <ServicesSection />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}