import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import HijamaView from './components/HijamaView';
import Footer from './components/Footer';
import {
  AboutView,
  CoursesView,
  ProductsView,
} from './components/AboutCoursesProductsViews';
import {
  BlogView,
  DiagnosisView,
  ResourcesView,
} from './components/BlogResourcesDiagnosisViews';
import {
  AppointmentView,
  ProductOrderModal,
  SignUpView,
} from './components/BookingAuthModals';
import {
  BlogPost,
  BlogTagId,
  BookingServiceCategory,
  DiagnosisCategoryId,
  PageId,
  ProductSlot,
  ResourceCategoryId,
  SITE_INFO,
} from './data/siteData';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

const PAGE_TITLES: Record<PageId, string> = {
  home: `${SITE_INFO.brandName} — কুরআন ও সুন্নাহভিত্তিক রুকইয়াহ ও হিজামা সেবা`,
  about: `আমাদের সম্পর্কে — ${SITE_INFO.brandName}`,
  hijama: `সুন্নাহ হিজামা সেবা — ${SITE_INFO.brandName}`,
  courses: `কোর্সসমূহ — ${SITE_INFO.brandName}`,
  products: `পণ্যসমূহ — ${SITE_INFO.brandName}`,
  blog: `ব্লগ ও প্রবন্ধসমূহ — ${SITE_INFO.brandName}`,
  resources: `সেলফ-রুকইয়াহ রিসোর্স — ${SITE_INFO.brandName}`,
  diagnosis: `সেলফ-ডায়াগনোসিস — ${SITE_INFO.brandName}`,
  appointment: `অ্যাপয়েন্টমেন্ট বুক করুন — ${SITE_INFO.brandName}`,
  signup: `সাইন আপ ও লগইন — ${SITE_INFO.brandName}`,
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [diagnosisCategory, setDiagnosisCategory] =
    useState<DiagnosisCategoryId>('black-magic');
  const [resourceCategory, setResourceCategory] =
    useState<ResourceCategoryId>('all');
  const [blogTag, setBlogTag] = useState<BlogTagId>('all');
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(
    null
  );
  const [orderModalProduct, setOrderModalProduct] =
    useState<ProductSlot | null>(null);
  const [signedInUser, setSignedInUser] = useState<string | null>(null);
  const [bookingPreset, setBookingPreset] = useState<{
    category: BookingServiceCategory | '';
    topic: string;
  }>({ category: '', topic: '' });
  const isInitialLoad = useRef(true);

  useEffect(() => {
    const pageTitle = selectedBlogPost
      ? `${selectedBlogPost.title} — ${SITE_INFO.brandName}`
      : PAGE_TITLES[activePage];
    const pagePath = selectedBlogPost
      ? `/blog/${selectedBlogPost.id}`
      : activePage === 'home'
        ? '/'
        : `/${activePage}`;

    document.title = pageTitle;

    // Skip initial mount so GTM's built-in pageview is never duplicated
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'page_view',
      page_path: pagePath,
      page_title: pageTitle,
      page_location: `${window.location.origin}${pagePath}`,
    });
  }, [activePage, selectedBlogPost]);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    if (page !== 'blog') {
      setSelectedBlogPost(null);
    }
    if (page === 'appointment') {
      setBookingPreset({ category: '', topic: '' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDiagnosis = (category: DiagnosisCategoryId) => {
    setDiagnosisCategory(category);
    navigateTo('diagnosis');
  };

  const handleOpenResourceCategory = (category: ResourceCategoryId) => {
    setResourceCategory(category);
    navigateTo('resources');
  };

  const handleOpenBlogTag = (tag: BlogTagId) => {
    setBlogTag(tag);
    setSelectedBlogPost(null);
    navigateTo('blog');
  };

  const handleSelectBlogPost = (post: BlogPost) => {
    setSelectedBlogPost(post);
    setActivePage('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookHijama = (
    category: BookingServiceCategory,
    topic: string
  ) => {
    setBookingPreset({ category, topic });
    setActivePage('appointment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#3B2314]">
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        signedInUser={signedInUser}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView
            onNavigate={navigateTo}
            onOpenDiagnosis={handleOpenDiagnosis}
            onOpenResourceCategory={handleOpenResourceCategory}
            onSelectBlogPost={handleSelectBlogPost}
            onOrderProduct={setOrderModalProduct}
            onBookHijama={handleBookHijama}
          />
        )}

        {activePage === 'about' && <AboutView onNavigate={navigateTo} />}

        {activePage === 'hijama' && (
          <HijamaView onBookHijama={handleBookHijama} />
        )}

        {activePage === 'courses' && <CoursesView onNavigate={navigateTo} />}

        {activePage === 'products' && (
          <ProductsView onOrderProduct={setOrderModalProduct} />
        )}

        {activePage === 'blog' && (
          <BlogView
            selectedTag={blogTag}
            onSelectTag={setBlogTag}
            selectedPost={selectedBlogPost}
            onSelectPost={setSelectedBlogPost}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'resources' && (
          <ResourcesView
            selectedCategory={resourceCategory}
            onSelectCategory={setResourceCategory}
          />
        )}

        {activePage === 'diagnosis' && (
          <DiagnosisView
            selectedCategory={diagnosisCategory}
            onSelectCategory={setDiagnosisCategory}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'appointment' && (
          <AppointmentView
            initialCategory={bookingPreset.category}
            initialTopic={bookingPreset.topic}
          />
        )}

        {activePage === 'signup' && (
          <SignUpView
            signedInUser={signedInUser}
            onSignInSuccess={setSignedInUser}
            onSignOut={() => setSignedInUser(null)}
          />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenResourceCategory={handleOpenResourceCategory}
        onOpenBlogTag={handleOpenBlogTag}
      />

      <ProductOrderModal
        product={orderModalProduct}
        onClose={() => setOrderModalProduct(null)}
      />
    </div>
  );
}
