import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import CookieGallery from "@/components/sections/CookieGallery";
import CustomCookies from "@/components/sections/CustomCookies";
import FAQ from "@/components/sections/FAQ";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <CustomCookies />
      <HowItWorks />
      <About />
      <CookieGallery />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
