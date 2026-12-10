import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Impact from "@/components/Impact";
import Marquee from "@/components/Marquee";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Studio from "@/components/Studio";
import Work from "@/components/Work";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Projects />
        <Skills />
        <Studio />
        <Motion />
        <Work />
        <Impact />
        <Process />
        <About />
      </main>
      <Footer />
    </>
  );
}
