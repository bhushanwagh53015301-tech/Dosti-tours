import { motion } from 'framer-motion';
import { pageTransitionVariants } from '@/lib/animations';
import { HeroSection } from '@/sections/HeroSection';
import { TrustStrip } from '@/sections/TrustStrip';
import { FeaturedPackages } from '@/sections/FeaturedPackages';
import { TrendingDestinations } from '@/sections/TrendingDestinations';
import { WhyChooseDosti } from '@/sections/WhyChooseDosti';
import { CuratedCollections } from '@/sections/CuratedCollections';
import { OurServices } from '@/sections/OurServices';
import { CatalogueDownload } from '@/sections/CatalogueDownload';
import { TourCategoriesSection } from '@/sections/TourCategoriesSection';
import { VideoSection } from '@/sections/VideoSection';
import { Testimonials } from '@/sections/Testimonials';
import { GallerySection } from '@/sections/GallerySection';
import { BlogPreview } from '@/sections/BlogPreview';
import { FAQSection } from '@/sections/FAQSection';

export function HomePage() {
  return (
    <motion.div
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <HeroSection />
      <TrustStrip />
      <FeaturedPackages />
      <TrendingDestinations />
      <WhyChooseDosti />
      <CatalogueDownload />
      <CuratedCollections />
      <OurServices />
      <TourCategoriesSection />
      <VideoSection />
      <Testimonials />
      <GallerySection />
      <BlogPreview />
      <FAQSection />
    </motion.div>
  );
}
