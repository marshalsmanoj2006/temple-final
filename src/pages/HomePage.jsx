import { useEffect } from 'react';
import PageTransition from '../components/PageTransition';
import HeroSection from '../sections/HeroSection';
import PunarnirmanaTicker from '../components/PunarnirmanaTicker';
import AboutSection from '../sections/AboutSection';
import ReconstructionTeaserSection from '../sections/ReconstructionTeaserSection';
import FestivalSection from '../sections/FestivalSection';
import OpeningDaySection from '../sections/OpeningDaySection';
import ProgrammeSection from '../sections/ProgrammeSection';
import LegendSection from '../sections/LegendSection';
import ChomappanKothuSection from '../sections/ChomappanKothuSection';
import HarmonySection from '../sections/HarmonySection';
import GallerySection from '../sections/GallerySection';
import TempleInfoSection from '../sections/TempleInfoSection';
import OfferingsSection from '../sections/OfferingsSection';
import CommitteeSection from '../sections/CommitteeSection';
import DonationsSection from '../sections/DonationsSection';
import ContactSection from '../sections/ContactSection';

export default function HomePage({ initialSection = null }) {
  useEffect(() => {
    if (!initialSection) return;
    const timer = window.setTimeout(() => {
      document
        .getElementById(initialSection)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [initialSection]);

  return (
    <PageTransition>
      <div className="pt-[60px] sm:pt-[68px] lg:pt-[118px] bg-[#2b0707]">
        <PunarnirmanaTicker />
      </div>
      <HeroSection />
      <AboutSection />
      <ReconstructionTeaserSection />
      <FestivalSection />
      <OpeningDaySection />
      <ProgrammeSection />
      <LegendSection />
      <ChomappanKothuSection />
      <HarmonySection />
      <GallerySection />
      <TempleInfoSection />
      <OfferingsSection />
      <CommitteeSection />
      <DonationsSection />
      <ContactSection />
    </PageTransition>
  );
}
