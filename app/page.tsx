import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import Process from "@/components/sections/Process";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import InstagramStrip from "@/components/sections/InstagramStrip";
import QuoteForm from "@/components/sections/QuoteForm";
import Footer from "@/components/sections/Footer";

/**
 * Single-page home. To add inner pages later, create app/projects/page.tsx etc.
 * They automatically get the navbar, smooth scroll, cursor and page transition.
 */
export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Process />
        <WhyUs />
        <Testimonials />
        <InstagramStrip />
        <QuoteForm />
      </main>
      <Footer />
    </>
  );
}
