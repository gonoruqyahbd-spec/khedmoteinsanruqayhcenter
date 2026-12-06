import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId, SITE_INFO } from '../data/siteData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  signedInUser: string | null;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'about', label: 'আমাদের সম্পর্কে' },
  { id: 'hijama', label: 'হিজামা' },
  { id: 'courses', label: 'কোর্সসমূহ' },
  { id: 'products', label: 'পণ্যসমূহ' },
  { id: 'blog', label: 'ব্লগ' },
  { id: 'resources', label: 'রিসোর্স' },
];

export default function Navbar({
  activePage,
  onNavigate,
  signedInUser,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#3B2314]/10 shadow-[0_2px_18px_rgba(59,35,20,0.05)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Logo + Single-line Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2314] rounded-lg py-1 shrink-0 cursor-pointer"
            aria-label={SITE_INFO.brandName}
          >
            <img
              src={SITE_INFO.logoImage}
              alt={SITE_INFO.brandName}
              referrerPolicy="no-referrer"
              className="w-11 h-11 lg:w-14 lg:h-14 rounded-xl object-contain bg-[#FFFDF4] border border-[#3B2314]/12 p-0.5 shrink-0 transition-transform duration-150 group-hover:scale-[1.03]"
            />
            <span className="font-serif text-[15px] sm:text-base lg:text-[17px] font-bold tracking-tight text-[#3B2314] whitespace-nowrap">
              {SITE_INFO.brandName}
            </span>
          </button>

          {/* Zone 2: Primary Bengali Navigation Links */}
          <nav
            className="hidden xl:flex items-center gap-5"
            aria-label="প্রধান নেভিগেশন"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className={`relative py-2 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2314] rounded ${
                    isActive
                      ? 'text-[#3B2314] font-semibold'
                      : 'text-[#6E5544] hover:text-[#3B2314]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#3B2314] rounded-full transition-transform duration-150 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Action Buttons */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('appointment')}
              className="btn-cream-light px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              অ্যাপয়েন্টমেন্ট বুক করুন
            </button>
            <button
              type="button"
              onClick={() => handleNav('signup')}
              className="btn-chocolate px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              {signedInUser ? signedInUser : 'সাইন আপ'}
            </button>
          </div>

          {/* Mobile & Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#3B2314] bg-[#FAF5EB] border border-[#3B2314]/15 hover:bg-[#F4EAD5] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-[#3B2314]/10 px-4 pt-3 pb-6 shadow-xl">
          <nav className="flex flex-col gap-1" aria-label="মোবাইল নেভিগেশন">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                activePage === 'home'
                  ? 'bg-[#F4EAD5] text-[#3B2314] font-semibold'
                  : 'text-[#3B2314] hover:bg-[#FAF5EB]'
              }`}
            >
              হোম
            </button>
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  activePage === link.id
                    ? 'bg-[#F4EAD5] text-[#3B2314] font-semibold'
                    : 'text-[#3B2314] hover:bg-[#FAF5EB]'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('diagnosis')}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                activePage === 'diagnosis'
                  ? 'bg-[#F4EAD5] text-[#3B2314] font-semibold'
                  : 'text-[#3B2314] hover:bg-[#FAF5EB]'
              }`}
            >
              সেলফ-ডায়াগনোসিস
            </button>
          </nav>

          <div className="mt-4 pt-4 border-t border-[#3B2314]/10 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => handleNav('appointment')}
              className="btn-cream-light flex-1 py-3 px-5 rounded-full text-sm font-semibold text-center cursor-pointer"
            >
              অ্যাপয়েন্টমেন্ট বুক করুন
            </button>
            <button
              type="button"
              onClick={() => handleNav('signup')}
              className="btn-chocolate flex-1 py-3 px-5 rounded-full text-sm font-semibold text-center cursor-pointer"
            >
              {signedInUser ? signedInUser : 'সাইন আপ'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
