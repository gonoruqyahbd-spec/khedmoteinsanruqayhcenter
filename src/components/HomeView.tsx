import { ArrowRight, CheckCircle2, Phone, Quote } from 'lucide-react';
import {
  BLOG_POSTS,
  BlogPost,
  BookingServiceCategory,
  DIAGNOSIS_CATEGORIES,
  DiagnosisCategoryId,
  HIJAMA_INFO,
  HIJAMA_SERVICES,
  PageId,
  PRODUCT_SLOTS,
  ProductSlot,
  ResourceCategoryId,
  SELF_RUQYAH_HIGHLIGHTS,
  SITE_INFO,
  TESTIMONIALS,
} from '../data/siteData';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onOpenDiagnosis: (category: DiagnosisCategoryId) => void;
  onOpenResourceCategory: (category: ResourceCategoryId) => void;
  onSelectBlogPost: (post: BlogPost) => void;
  onOrderProduct: (product: ProductSlot) => void;
  onBookHijama: (category: BookingServiceCategory, topic: string) => void;
}

export default function HomeView({
  onNavigate,
  onOpenDiagnosis,
  onOpenResourceCategory,
  onSelectBlogPost,
  onOrderProduct,
  onBookHijama,
}: HomeViewProps) {
  const featuredProducts = PRODUCT_SLOTS.filter((p) => p.featured);
  const featuredBlogs = BLOG_POSTS.filter((b) => b.featured);

  return (
    <div className="bg-white text-[#3B2314]">
      {/* SECTION 1: HERO BANNER WITH ATTACHED QURAN IMAGE */}
      <section className="relative min-h-[600px] lg:min-h-[670px] flex items-center justify-center overflow-hidden pb-32 pt-16 px-4 sm:px-6">
        <img
          src={SITE_INFO.heroImage}
          alt="কাঠের রেহালের ওপর পবিত্র কুরআন ও তাসবিহ"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Measured warm dark scrim for >=4.5:1 Bengali text contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#1B0F08]/78 via-[#23140B]/68 to-[#1B0F08]/88"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1
            className="font-serif font-bold text-white leading-[1.22] tracking-tight"
            style={{ fontSize: 'clamp(2.1rem, 4.1vw, 3.5rem)' }}
          >
            <span className="text-[#F4EAD5]">আপনার প্রয়োজন বুঝেই</span> আমাদের
            সেবার আয়োজন
          </h1>

          <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.78] text-[#FAF5EB]/95 max-w-3xl mx-auto font-normal">
            {SITE_INFO.heroSubtitle}
          </p>

          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('appointment')}
              className="btn-cream-hero min-w-[260px] sm:min-w-[310px] py-4 px-8 rounded-full text-[16px] sm:text-[17px] font-bold tracking-wide cursor-pointer"
            >
              অ্যাপয়েন্টমেন্ট বুক করুন
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2: FLOATING "আমাদের সম্পর্কে কিছু কথা" CREAM CARD */}
      <section className="relative z-20 px-4 sm:px-6 -mt-28">
        <div className="max-w-4xl mx-auto bg-[#F4EAD5] border border-[#3B2314]/15 rounded-3xl shadow-[0_22px_55px_rgba(35,20,11,0.12)] px-6 sm:px-12 py-10 sm:py-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B2314]">
              আমাদের সম্পর্কে <span className="text-[#6E452B]">কিছু কথা</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-[1.75] text-[#4E2F1B]">
              {SITE_INFO.aboutShortText}
            </p>
          </div>

          <div className="mt-9 pt-8 border-t border-[#3B2314]/15 grid grid-cols-1 sm:grid-cols-2 gap-8 text-center">
            <div className="flex flex-col items-center">
              <p className="text-sm font-semibold text-[#6E5544]">
                রুকইয়াহ হেল্পলাইন
              </p>
              <a
                href={SITE_INFO.phoneHref}
                className="mt-2 inline-flex items-center gap-2 text-2xl sm:text-[26px] font-bold text-[#3B2314] hover:text-[#6E452B] transition-colors tabular-nums"
              >
                <Phone className="w-5 h-5 text-[#54321D]" aria-hidden="true" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
              <p className="mt-1.5 text-sm text-[#6E5544]">
                {SITE_INFO.scheduleDays} · {SITE_INFO.scheduleHours}
              </p>
            </div>

            <div className="flex flex-col items-center sm:border-l sm:border-[#3B2314]/15">
              <p className="text-sm font-semibold text-[#6E5544]">
                বুকিং তথ্য
              </p>
              <a
                href={SITE_INFO.phoneHref}
                className="mt-2 inline-flex items-center gap-2 text-2xl sm:text-[26px] font-bold text-[#3B2314] hover:text-[#6E452B] transition-colors tabular-nums"
              >
                <Phone className="w-5 h-5 text-[#54321D]" aria-hidden="true" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
              <p className="mt-1.5 text-sm text-[#6E5544]">
                {SITE_INFO.scheduleDays} · {SITE_INFO.scheduleHours}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SELF-DIAGNOSE YOUR CONDITION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-6 text-center lg:text-left">
            <h2
              className="font-serif font-bold text-[#3B2314] leading-[1.2]"
              style={{ fontSize: 'clamp(1.95rem, 3.5vw, 3rem)' }}
            >
              <span className="text-[#6E452B]">সেলফ-ডায়াগনোসিস</span>
              <br />
              আপনার অবস্থা নিজেই যাচাই করুন
            </h2>
            <p className="mt-5 text-base leading-[1.8] text-[#5C4030] max-w-xl mx-auto lg:mx-0">
              আপনি যদি অজানা শারীরিক অস্বস্তি, অকারণ মন-মেজাজের পরিবর্তন কিংবা
              মানসিক অস্থিরতায় ভুগে থাকেন, তবে আমাদের বাংলা সেলফ-ডায়াগনোসিস
              টুলের মাধ্যমে প্রাথমিক আধ্যাত্মিক অবস্থা যাচাই করে নিতে পারেন।
            </p>
            <div className="mt-8 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => onNavigate('diagnosis')}
                className="btn-cream-light min-w-[260px] py-4 px-8 rounded-full text-base font-bold cursor-pointer inline-flex items-center justify-center gap-2.5"
              >
                <span>স্ব-নিরাময় যাচাই শুরু করুন</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-5 max-w-lg mx-auto lg:ml-auto">
              {DIAGNOSIS_CATEGORIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenDiagnosis(item.id)}
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-[#23140B] border border-[#3B2314]/15 shadow-sm text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2314]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Base gradient for guaranteed legibility */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#23140B]/90 via-[#23140B]/30 to-transparent transition-opacity duration-200"
                    aria-hidden="true"
                  />
                  {/* Hover cream-chocolate glaze */}
                  <div
                    className="absolute inset-0 bg-[#3B2314]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-3 bottom-4 group-hover:bottom-1/2 group-hover:translate-y-1/2 transition-all duration-200 text-center">
                    <span className="font-serif block text-[16px] sm:text-[18px] font-bold text-[#FAF5EB]">
                      {item.title}
                    </span>
                    <span className="mt-1.5 block text-xs text-[#F4EAD5] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      লক্ষণ যাচাই করুন
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3.5: SUNNAH HIJAMA SERVICE SHOWCASE */}
      <section className="bg-[#F4EAD5]/45 border-t border-[#3B2314]/10 py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full min-h-[290px] lg:min-h-[420px] rounded-3xl overflow-hidden border border-[#3B2314]/15 bg-[#23140B] shadow-sm">
              <img
                src={HIJAMA_INFO.image}
                alt="সুন্নাহ হিজামা ও প্রাকৃতিক চিকিৎসা ব্যবস্থা"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#6E5544]">
              রুকইয়াহর পাশাপাশি সুন্নাহ চিকিৎসা · বগুড়া ও ফরিদপুর
            </p>
            <h2
              className="mt-2 font-serif font-bold text-[#3B2314] leading-[1.2]"
              style={{ fontSize: 'clamp(1.9rem, 3.3vw, 2.85rem)' }}
            >
              স্বাস্থ্যসম্মত <span className="text-[#6E452B]">সুন্নাহ হিজামা সেবা</span>
            </h2>
            <p className="mt-4 text-base leading-[1.8] text-[#4E2F1B]">
              {HIJAMA_INFO.intro}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {HIJAMA_SERVICES.map((service) => (
                <div
                  key={service.id}
                  className="bg-white/90 border border-[#3B2314]/12 rounded-2xl p-4"
                >
                  <p className="font-serif text-base font-bold text-[#3B2314] flex items-center gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#54321D] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{service.title}</span>
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#6E5544]">
                    {service.subtitle}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onBookHijama('হিজামা', 'সুন্নাহ পয়েন্ট হিজামা')}
                className="btn-chocolate px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>হিজামা অ্যাপয়েন্টমেন্ট নিন</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('hijama')}
                className="btn-cream-light px-7 py-3.5 rounded-full text-sm sm:text-base font-bold cursor-pointer whitespace-nowrap"
              >
                হিজামা বিস্তারিত জানুন
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: HEALING PRODUCTS (BLANK TEMPLATE SLOTS READY FOR FUTURE IMAGES) */}
      <section className="bg-[#FAF7F2] border-y border-[#3B2314]/10 py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              className="font-serif font-bold text-[#3B2314]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              সুন্নাহ ও <span className="text-[#6E452B]">হিলিং পণ্যসমূহ</span>
            </h2>
            <p className="mt-4 text-base leading-[1.75] text-[#5C4030]">
              কুরআন ও সুন্নাহর আলোকে সুস্থতা ও বরকতের সহায়ক খাঁটি প্রাকৃতিক
              উপাদানসমূহ। পণ্যের ছবি ও বিস্তারিত তালিকা শীঘ্রই এই ফরম্যাটে যুক্ত
              করা হবে।
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-[#3B2314]/12 rounded-2xl p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  {/* Clean Blank Image Frame Ready for Future Upload */}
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
                    <h3 className="mt-2 font-serif text-xl font-bold text-[#3B2314]">
                      {product.name}
                    </h3>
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

          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="btn-chocolate px-9 py-3.5 rounded-full text-base font-semibold cursor-pointer inline-flex items-center gap-2"
            >
              <span>আরও পণ্য দেখুন</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5: SELF-RUQYAH RESOURCES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 text-center lg:text-left">
            <h2
              className="font-serif font-bold text-[#3B2314] leading-[1.2]"
              style={{ fontSize: 'clamp(1.9rem, 3.3vw, 2.85rem)' }}
            >
              <span className="text-[#6E452B]">সেলফ-রুকইয়াহ</span>
              <br />
              রিসোর্সসমূহ
            </h2>
            <p className="mt-5 text-base leading-[1.8] text-[#5C4030]">
              আপনার আধ্যাত্মিক ও মানসিক ভারসাম্য বজায় রাখতে নির্ভরযোগ্য
              সেলফ-রুকইয়াহ নির্দেশিকা, সহীহ দোয়া এবং সুরক্ষার আমলসমূহ সহজেই
              শিখে নিন।
            </p>
            <div className="mt-8 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => onNavigate('resources')}
                className="btn-cream-light min-w-[250px] py-4 px-8 rounded-full text-base font-bold cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>স্ব-নিরাময় রিসোর্স দেখুন</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {SELF_RUQYAH_HIGHLIGHTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenResourceCategory(item.targetCategory)}
                className="w-full text-left bg-[#F4EAD5]/70 hover:bg-[#F4EAD5] border border-[#3B2314]/12 rounded-2xl p-6 transition-all duration-150 flex items-start justify-between gap-5 cursor-pointer group"
              >
                <div className="flex items-start gap-5">
                  <span className="font-serif text-2xl font-bold text-[#6E452B] tabular-nums shrink-0 leading-none pt-1">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#3B2314]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-[15px] leading-[1.7] text-[#5C4030]">
                      {item.description}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="w-5 h-5 text-[#3B2314] shrink-0 mt-1 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: BLOG & ARTICLES */}
      <section className="bg-[#FAF7F2] border-y border-[#3B2314]/10 py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              className="font-serif font-bold text-[#3B2314]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              ব্লগ ও <span className="text-[#6E452B]">প্রবন্ধসমূহ</span>
            </h2>
            <p className="mt-4 text-base leading-[1.75] text-[#5C4030]">
              ইসলামিক আধ্যাত্মিক সুস্থতা, রুকইয়াহ শারইয়্যাহ, দৈনন্দিন আমল ও
              আত্মিক প্রশান্তি বিষয়ে আমাদের বাংলা প্রবন্ধসমূহ পড়ুন।
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredBlogs.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-[#3B2314]/12 rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  {/* Cohesive Cream & Deep Chocolate Editorial Cover */}
                  <div className="h-44 bg-gradient-to-br from-[#3B2314] via-[#4E2F1B] to-[#23140B] p-6 flex flex-col justify-between relative overflow-hidden">
                    <svg
                      viewBox="0 0 120 120"
                      className="w-36 h-36 absolute -right-8 -bottom-8 text-[#F4EAD5]/10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      aria-hidden="true"
                    >
                      <rect x="24" y="24" width="72" height="72" />
                      <rect
                        x="24"
                        y="24"
                        width="72"
                        height="72"
                        transform="rotate(45 60 60)"
                      />
                      <circle cx="60" cy="60" r="22" />
                    </svg>
                    <p className="text-xs font-medium text-[#F4EAD5]/85 relative z-10">
                      {post.number} · {post.tagLabel}
                    </p>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#FAF5EB] leading-snug relative z-10">
                      {post.title}
                    </h3>
                  </div>

                  <div className="p-6">
                    <p className="text-xs text-[#6E5544]">
                      {post.date} · {post.readTime}
                    </p>
                    <p className="mt-3 text-sm sm:text-[15px] leading-[1.75] text-[#5C4030]">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectBlogPost(post)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#3B2314] hover:text-[#6E452B] transition-colors cursor-pointer"
                  >
                    <span>আরও পড়ুন</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="btn-cream-light px-9 py-3.5 rounded-full text-base font-bold cursor-pointer inline-flex items-center gap-2"
            >
              <span>সব প্রবন্ধ দেখুন</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 7: TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="text-center max-w-2xl mx-auto">
          <h2
            className="font-serif font-bold text-[#3B2314]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            রোগীদের <span className="text-[#6E452B]">অভিজ্ঞতা ও মতামত</span>
          </h2>
          <p className="mt-4 text-base leading-[1.75] text-[#5C4030]">
            খেদমতে ইনসান রুকইয়াহ সেন্টার থেকে পরামর্শ ও সেবা গ্রহণকারী
            ব্যক্তিদের বাস্তব অনুভূতি ও প্রশান্তির গল্প।
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-[#F4EAD5]/65 border border-[#3B2314]/12 rounded-2xl p-7 flex flex-col justify-between"
            >
              <div>
                <Quote
                  className="w-7 h-7 text-[#6E452B]/60 mb-4"
                  aria-hidden="true"
                />
                <p className="text-[15px] leading-[1.82] text-[#3B2314]">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#3B2314]/12">
                <p className="font-serif text-base font-bold text-[#3B2314]">
                  {review.name}
                </p>
                <p className="mt-0.5 text-xs text-[#6E5544]">
                  {review.location} · {review.service}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
