import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Projects } from '../components/Projects';
import { Developers } from '../components/Developers';
import { Gallery } from '../components/Gallery';
import { Testimonials } from '../components/Testimonials';
import { FAQ } from '../components/FAQ';
import { Contact } from '../components/Contact';
import { LuxuryDivider } from '../components/ui/luxury-divider';

export default function Home() {
  return (
    <>
      <Hero />
      <LuxuryDivider />
      <Projects />
      <LuxuryDivider />
      <About />
      <LuxuryDivider />
      <Developers />
      <LuxuryDivider />
      <Gallery />
      <LuxuryDivider />
      <Testimonials />
      <LuxuryDivider />
      <FAQ />
      <LuxuryDivider />
      <Contact />
    </>
  );
}
