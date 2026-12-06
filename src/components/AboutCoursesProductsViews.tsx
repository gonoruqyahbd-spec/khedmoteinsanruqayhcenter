import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  COURSES_DATA,
  PageId,
  PRODUCT_SLOTS,
  ProductSlot,
  SITE_INFO,
} from '../data/siteData';

/* ===================== ABOUT US VIEW ===================== */
export function AboutView({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  const pillars = [
    {
      num: '০১',
      title: 'সম্পূর্ণ কুরআন ও সুন্নাহভিত্তিক পদ্ধতি',
      desc: 'শিরক, বিদআত ও কুসংস্কার থেকে সম্পূর্ণ মুক্ত থেকে কেবল সহীহ কুরআনিক আয়াত ও মাসনুন দোয়ার মাধ্যমে রুকইয়াহ সেবা প্রদান করা হয়।',
    },
    {
      num: '০২',
      title: 'অভিজ্ঞ ও সহানুভূতিশীল রাকী',
      desc: 'প্রত্যেক রোগীর কথা ধৈর্যসহকারে শোনা, গোপনীয়তা রক্ষা করা এবং তাঁর পরিস্থিতি অনুযায়ী ব্যক্তিগত আমলের রুটিন নির্ধারণ করা আমাদের অগ্রাধিকার।',
    },
    {
      num: '০৩',
      title: 'সেলফ-রুকইয়াহ ও নিয়মিত ফলোআপ',
      desc: 'আমরা কেবল একবার সেশন দিয়ে শেষ করি না; বরং রোগী নিজেই যেন দৈনন্দিন হেফাজতের আমল করতে পারেন, সেই প্রশিক্ষণ ও ফলোআপ দিয়ে থাকি।',
    },
  ];

  return (
    <div className="bg-white text-[#3B2314]">
      <section className="bg-[#FAF7F2] border-b border-[#3B2314]/10 py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#6E5544]">
            পরিচিতি · প্রতিষ্ঠিত ২০১৬
          </p>
          <h1
            className="mt-3 font-serif font-bold text-[#3B2314]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
          >
            {SITE_INFO.brandName}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-[1.85] text-[#5C4030] max-w-3xl mx-auto">
            {SITE_INFO.aboutShortText}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {pillars.map((item) => (
            <div
              key={item.num}
              className="bg-[#F4EAD5]/65 border border-[#3B2314]/12 rounded-2xl p-7"
            >
              <span className="font-serif text-2xl font-bold text-[#6E452B] tabular-nums">
                {item.num}
              </span>
              <h2 className="mt-4 font-serif text-xl font-bold text-[#3B2314]">
                {item.title}
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-[1.8] text-[#5C4030]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Center Location & Helpline Block */}
        <div className="mt-14 bg-[#F4EAD5] border border-[#3B2314]/15 rounded-3xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B2314]">
              সরাসরি যোগাযোগ ও কেন্দ্রের ঠিকানা
            </h2>
            <p className="text-[15px] leading-[1.8] text-[#4E2F1B]">
              সরাসরি সাক্ষাতে রুকইয়াহ সেশন অথবা ফোনে প্রাথমিক পরামর্শের জন্য
              প্রতিদিন সকাল ৮টা থেকে রাত ১০টার মধ্যে আমাদের সাথে যোগাযোগ করতে
              পারেন।
            </p>
            <div className="pt-2 space-y-3 text-sm sm:text-base text-[#3B2314]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 mt-0.5 text-[#54321D] shrink-0" />
                <span>{SITE_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-[#54321D] shrink-0" />
                <span>{SITE_INFO.secondaryAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-5 h-5 text-[#54321D] shrink-0" />
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-bold hover:underline tabular-nums"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
                <span className="text-sm text-[#6E5544]">
                  ({SITE_INFO.scheduleDays} · {SITE_INFO.scheduleHours})
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
            <button
              type="button"
              onClick={() => onNavigate('appointment')}
              className="btn-chocolate w-full py-3.5 px-6 rounded-full text-base font-semibold text-center cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <span>অ্যাপয়েন্টমেন্ট বুক করুন</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={SITE_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cream-light w-full py-3.5 px-6 rounded-full text-base font-semibold text-center inline-flex items-center justify-center gap-2"
            >
              <span>গুগল ম্যাপে অবস্থান দেখুন</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ===================== COURSES VIEW ===================== */
export function CoursesView({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  const [enrolledCourseId, setEnrolledCourseId] = useState<string | null>(null);

  return (
    <div className="bg-white text-[#3B2314]">
      <section className="bg-[#FAF7F2] border-b border-[#3B2314]/10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#6E5544]">
            শিক্ষামূলক প্রশিক্ষণ · বাংলা টেমপ্লেট
          </p>
          <h1
            className="mt-3 font-serif font-bold text-[#3B2314]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            রুকইয়াহ ও আত্মশুদ্ধি কোর্সসমূহ
          </h1>
          <p className="mt-4 text-base leading-[1.8] text-[#5C4030]">
            কুরআন ও সুন্নাহর আলোকে নিজেকে এবং পরিবারকে সুরক্ষিত রাখার
            প্রায়োগিক জ্ঞান অর্জনের জন্য আমাদের বিশেষ কোর্সসমূহ।
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {COURSES_DATA.map((course) => {
            const isRegistered = enrolledCourseId === course.id;
            return (
              <div
                key={course.id}
                className="bg-[#FAF7F2] border border-[#3B2314]/12 rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-[#6E5544]">
                    {course.code} · {course.level} · {course.duration}
                  </p>
                  <h2 className="mt-3 font-serif text-xl sm:text-2xl font-bold text-[#3B2314]">
                    {course.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] leading-[1.75] text-[#5C4030]">
                    {course.description}
                  </p>

                  <div className="mt-5 pt-5 border-t border-[#3B2314]/10">
                    <p className="text-xs font-bold text-[#3B2314] mb-2.5">
                      পাঠ্যসূচির মূল বিষয়সমূহ:
                    </p>
                    <ul className="space-y-2 text-sm text-[#5C4030]">
                      {course.modules.map((mod) => (
                        <li key={mod} className="flex items-start gap-2">
                          <span className="text-[#6E452B] font-bold">•</span>
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#3B2314]/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#6E5544]">
                    মাধ্যম: {course.format}
                  </span>

                  {isRegistered ? (
                    <div className="inline-flex items-center gap-2 text-sm font-bold text-[#3B2314] bg-[#F4EAD5] px-4 py-2 rounded-full border border-[#3B2314]/20">
                      <CheckCircle2 className="w-4 h-4 text-[#54321D]" />
                      <span>আগ্রহ নথিভুক্ত হয়েছে — শীঘ্রই কল করা হবে</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setEnrolledCourseId(course.id)}
                      className="btn-cream-light px-6 py-2.5 rounded-full text-sm font-bold cursor-pointer"
                    >
                      ভর্তির আগ্রহ জানান
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center bg-[#F4EAD5]/70 border border-[#3B2314]/12 rounded-2xl p-8">
          <p className="text-base font-medium text-[#3B2314]">
            কোর্স সংক্রান্ত বিস্তারিত তথ্যের জন্য কল করুন{' '}
            <a
              href={SITE_INFO.phoneHref}
              className="font-bold underline tabular-nums"
            >
              {SITE_INFO.phoneDisplay}
            </a>{' '}
            অথবা সরাসরি পরামর্শের জন্য অ্যাপয়েন্টমেন্ট নিন।
          </p>
          <button
            type="button"
            onClick={() => onNavigate('appointment')}
            className="mt-5 btn-chocolate px-7 py-3 rounded-full text-sm font-semibold cursor-pointer"
          >
            পরামর্শের সময় নির্ধারণ করুন
          </button>
        </div>
      </section>
    </div>
  );
}

/* ===================== PRODUCTS VIEW ===================== */
export function ProductsView({
  onOrderProduct,
}: {
  onOrderProduct: (product: ProductSlot) => void;
}) {
  const categories = [
    'সকল পণ্য',
    'প্রাকৃতিক সুন্নাহ পণ্য',
    'রুকইয়াহ সহায়ক উপাদান',
    'আধ্যাত্মিক সুরক্ষা সামগ্রী',
  ];
  const [activeCategory, setActiveCategory] = useState('সকল পণ্য');

  const visibleProducts =
    activeCategory === 'সকল পণ্য'
      ? PRODUCT_SLOTS
      : PRODUCT_SLOTS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-white text-[#3B2314]">
      <section className="bg-[#FAF7F2] border-b border-[#3B2314]/10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#6E5544]">
            সুন্নাহ ও হিলিং স্টোর · টেমপ্লেট ফরম্যাট
          </p>
          <h1
            className="mt-3 font-serif font-bold text-[#3B2314]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            আমাদের হিলিং পণ্যসমূহ
          </h1>
          <p className="mt-4 text-base leading-[1.8] text-[#5C4030]">
            প্রতিটি পণ্যের ছবি, নাম ও মূল্য পরবর্তীতে আপনার নির্দেশনা অনুযায়ী
            এই কাঠামোতেই যুক্ত করা হবে। এখন থেকেই অর্ডার অনুরোধ ফর্মটি সম্পূর্ণ
            কার্যকর রয়েছে।
          </p>

          <div className="mt-8 inline-flex flex-wrap justify-center gap-2 p-1.5 bg-white border border-[#3B2314]/12 rounded-2xl">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-[#3B2314] text-[#FAF5EB]'
                    : 'text-[#5C4030] hover:bg-[#FAF5EB]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-[#3B2314]/12 rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full rounded-xl bg-[#F4EAD5]/75 border border-dashed border-[#3B2314]/25 flex flex-col items-center justify-center px-6 text-center">
                  <svg
                    viewBox="0 0 48 48"
                    className="w-10 h-10 text-[#6E452B]/65"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <rect x="6" y="10" width="36" height="28" rx="4" />
                    <circle cx="17" cy="20" r="3" />
                    <path d="M8 34l10-10 8 7 6-5 8 8" />
                  </svg>
                  <p className="mt-3 text-sm font-semibold text-[#3B2314]">
                    পণ্যের ছবি যুক্ত করার স্থান
                  </p>
                  <p className="mt-1 text-xs text-[#6E5544]">
                    {product.slotNumber} · ছবি পরবর্তীতে সংযোজন হবে
                  </p>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-medium text-[#6E5544]">
                    {product.category} · {product.weightOrUnit}
                  </p>
                  <h2 className="mt-2 font-serif text-xl font-bold text-[#3B2314]">
                    {product.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#5C4030]">
                    {product.shortDesc}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#3B2314]/10 flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#6E452B]">
                  {product.priceLabel}
                </span>
                <button
                  type="button"
                  onClick={() => onOrderProduct(product)}
                  className="btn-cream-light px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  অর্ডার করুন
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
