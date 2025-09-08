import Appointment from '@/components/sections/appointment';
import Faq from '@/components/sections/faq';
import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header';
import Hero from '@/components/sections/hero';
import QuickAppointment from '@/components/sections/quick-appointment';
import Services from '@/components/sections/services';
import Team from '@/components/sections/team';
import Testimonials from '@/components/sections/testimonials';
import VirtualConsultation from '@/components/sections/virtual-consultation';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <QuickAppointment />
        <Services />
        <Team />
        <Testimonials />
        <VirtualConsultation />
        <Faq />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
}
