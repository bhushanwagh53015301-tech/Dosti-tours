import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { PageLayout } from '@/components/layout/PageLayout';
import { HomePage } from '@/pages/HomePage';

const PackagesPage     = lazy(() => import('@/pages/PackagesPage').then(m => ({ default: m.PackagesPage })));
const PackageDetailPage = lazy(() => import('@/pages/PackageDetailPage').then(m => ({ default: m.PackageDetailPage })));
const AboutPage        = lazy(() => import('@/pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ContactPage      = lazy(() => import('@/pages/ContactPage').then(m => ({ default: m.ContactPage })));
const BlogPage         = lazy(() => import('@/pages/BlogPage').then(m => ({ default: m.BlogPage })));
const BlogDetailPage   = lazy(() => import('@/pages/BlogDetailPage').then(m => ({ default: m.BlogDetailPage })));
const WhyDostiPage     = lazy(() => import('@/pages/WhyDostiPage').then(m => ({ default: m.WhyDostiPage })));

function Spinner() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, location.search, location.hash]);

  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <PageLayout>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Suspense fallback={<Spinner />}>
          <Routes location={location} key={location.pathname}>
            <Route path="/"                  element={<HomePage />} />
            <Route path="/packages"          element={<PackagesPage />} />
            <Route path="/packages/:slug"    element={<PackageDetailPage />} />
            <Route path="/about"             element={<AboutPage />} />
            <Route path="/why-dosti"         element={<WhyDostiPage />} />
            <Route path="/contact"           element={<ContactPage />} />
            <Route path="/blog"              element={<BlogPage />} />
            <Route path="/blog/:slug"        element={<BlogDetailPage />} />
            <Route path="*"                  element={<HomePage />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
    </PageLayout>
  );
}
