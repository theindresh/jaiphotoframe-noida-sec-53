import HeroSection from '../components/home/HeroSection'
import OccasionsSection from '../components/home/OccasionsSection'
import FeaturedSection from '../components/home/FeaturedSection'
import GiftsAndDecorSection from '../components/home/GiftsAndDecorSection'
import CustomFrameBanner from '../components/home/CustomFrameBanner'
import GallerySection from '../components/home/GallerySection'
import WhyChooseAndReviewsSection from '../components/home/WhyChooseAndReviewsSection'
import FAQSection from '../components/home/FAQSection'
import StudioLocationSection from '../components/home/StudioLocationSection'
import ContactCtaBanner from '../components/home/ContactCtaBanner'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OccasionsSection />
      <FeaturedSection />
      <GiftsAndDecorSection />
      <CustomFrameBanner />
      <GallerySection />
      <WhyChooseAndReviewsSection />
      <FAQSection />
      <StudioLocationSection />
      <ContactCtaBanner />
    </>
  )
}
