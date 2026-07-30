import Navbar from '../../components/Navbar/Navbar';
import Hero from '../../components/Hero/Hero';
import IntroBanner from '../../components/IntroBanner/IntroBanner';
import FeatureSection from '../../components/FeatureSection/FeatureSection';
import OurFeatures from '../../components/OurFeatures/OurFeatures';
import CommunitySection from '../../components/CommunitySection/CommunitySection';
import CoursesSection from '../../components/CoursesSection/CoursesSection';
import PricingSection from '../../components/PricingSection/PricingSection';
import TestimonialSection from '../../components/TestimonialSection/TestimonialSection';
import Footer from '../../components/Footer/Footer';
import FadeInSection from '../../components/FadeInSection/FadeInSection';

function LandingPage() {
  return (
    <div>
      <Navbar />
      <Hero />
      <FadeInSection><IntroBanner /></FadeInSection>
      <FadeInSection><FeatureSection /></FadeInSection>
      <FadeInSection><OurFeatures /></FadeInSection>
      <FadeInSection><CommunitySection /></FadeInSection>
      <FadeInSection><CoursesSection /></FadeInSection>
      <FadeInSection><PricingSection /></FadeInSection>
      <FadeInSection><TestimonialSection /></FadeInSection>
      <Footer />
    </div>
  );
}

export default LandingPage;