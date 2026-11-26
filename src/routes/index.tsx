import { createFileRoute } from "@tanstack/react-router";
import { SmoothScroll } from "@/components/bitfy/smooth-scroll";
import { Preloader } from "@/components/bitfy/preloader";
import { CustomCursor } from "@/components/bitfy/custom-cursor";
import { Nav } from "@/components/bitfy/nav";
import { Hero } from "@/components/bitfy/hero";
import { Marquee } from "@/components/bitfy/marquee";
import { About } from "@/components/bitfy/about";
import { Services } from "@/components/bitfy/services";
import { Work } from "@/components/bitfy/work";
import { Orb } from "@/components/bitfy/orb";
import { Faq } from "@/components/bitfy/faq";
import { Contact } from "@/components/bitfy/contact";
import { Footer } from "@/components/bitfy/footer";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <SmoothScroll>
      <Preloader />
      <CustomCursor />
      <div className="grain" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Work />
        <Orb />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
