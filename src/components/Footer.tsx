import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import {
  BlogTagId,
  PageId,
  ResourceCategoryId,
  SITE_INFO,
} from '../data/siteData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenResourceCategory: (category: ResourceCategoryId) => void;
  onOpenBlogTag: (tag: BlogTagId) => void;
}

export default function Footer({
  onNavigate,
  onOpenResourceCategory,
  onOpenBlogTag,
}: FooterProps) {
  return (
    <footer className="bg-[#23140B] text-[#FAF5EB] border-t border-[#F4EAD5]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold text-[#F4EAD5] mb-4">
              গুরুত্বপূর্ণ লিংক
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF5EB]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('diagnosis')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  রুকইয়াহ ডায়াগনোসিস
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hijama')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  সুন্নাহ হিজামা সেবা
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  আমাদের সম্পর্কে
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('appointment')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  অ্যাপয়েন্টমেন্ট
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  পণ্য ও সাপ্লিমেন্ট
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Resources */}
          <div>
            <h3 className="font-serif text-lg font-bold text-[#F4EAD5] mb-4">
              রিসোর্সসমূহ
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF5EB]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenResourceCategory('self-guide')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  সেলফ-রুকইয়াহ গাইড
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenResourceCategory('audio')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  অডিও ডাউনলোড
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenResourceCategory('literature')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  বই ও পিডিএফ গাইড
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenResourceCategory('quran')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  কুরআনিক রিসোর্স
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenResourceCategory('video')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  ভিডিও রিসোর্স
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Learn More */}
          <div>
            <h3 className="font-serif text-lg font-bold text-[#F4EAD5] mb-4">
              আরও জানুন
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF5EB]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBlogTag('ruqyah')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  রুকইয়াহ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBlogTag('evil-eye')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  বদনজর
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBlogTag('jinn')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  জিন
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBlogTag('black-magic')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  জাদু বা কালো জাদু
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBlogTag('waswasa')}
                  className="hover:text-[#F4EAD5] hover:underline transition-colors cursor-pointer text-left"
                >
                  কুমন্ত্রণা (ওয়াসওয়াসা)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Bogura Location */}
          <div>
            <h3 className="font-serif text-lg font-bold text-[#F4EAD5] mb-4">
              যোগাযোগ
            </h3>
            <div className="space-y-3.5 text-sm text-[#FAF5EB]/85">
              <p className="flex items-start gap-2.5">
                <Mail
                  className="w-4 h-4 mt-1 text-[#F4EAD5] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  <span className="font-semibold text-[#F4EAD5]">ইমেইল:</span>{' '}
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="hover:text-[#F4EAD5] hover:underline break-all"
                  >
                    {SITE_INFO.email}
                  </a>
                </span>
              </p>

              <p className="flex items-start gap-2.5">
                <Phone
                  className="w-4 h-4 mt-1 text-[#F4EAD5] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  <span className="font-semibold text-[#F4EAD5]">ফোন:</span>{' '}
                  <a
                    href={SITE_INFO.phoneHref}
                    className="hover:text-[#F4EAD5] hover:underline tabular-nums"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                  <span className="block text-xs text-[#FAF5EB]/65 mt-0.5">
                    {SITE_INFO.scheduleDays} · {SITE_INFO.scheduleHours}
                  </span>
                </span>
              </p>

              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 mt-1 text-[#F4EAD5] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <address className="not-italic leading-relaxed">
                      {SITE_INFO.address}
                    </address>
                    <a
                      href={SITE_INFO.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4EAD5] hover:underline"
                    >
                      <span>গুগল ম্যাপে অবস্থান দেখুন</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#F4EAD5] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{SITE_INFO.secondaryAddress}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-[#F4EAD5]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF5EB]/70">
          <p>{SITE_INFO.copyright}</p>
          <div className="flex items-center gap-2.5">
            <img
              src={SITE_INFO.logoImage}
              alt={SITE_INFO.brandName}
              referrerPolicy="no-referrer"
              className="w-7 h-7 rounded-md object-contain bg-[#FFFDF4] p-0.5"
            />
            <span className="inline-flex items-center gap-1.5 flex-wrap">
              <span>{SITE_INFO.brandName} · বগুড়া ও</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#F4EAD5] shrink-0" aria-hidden="true" />
                <span>{SITE_INFO.secondaryAddress}, বাংলাদেশ</span>
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
