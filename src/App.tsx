import Header from '@/components/Header';
import AppointmentSection from '@/components/AppointmentSection';
import Hero from '@/components/Hero';
import Specialties from '@/components/Specialties';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import StickyWhatsApp from '@/components/StickyWhatsApp';
import { useReveal } from '@/hooks/useReveal';

export default function App() {
  useReveal();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Specialties />
        <About />
        <AppointmentSection />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
      <StickyWhatsApp />
    </div>
  );
}