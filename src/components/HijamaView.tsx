import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  BookingServiceCategory,
  HIJAMA_BENEFITS,
  HIJAMA_HYGIENE_STANDARDS,
  HIJAMA_INFO,
  HIJAMA_PREP_AFTER,
  HIJAMA_PREP_BEFORE,
  HIJAMA_SERVICES,
  SITE_INFO,
} from '../data/siteData';

interface HijamaViewProps {
  onBookHijama: (category: BookingServiceCategory, topic: string) => void;
}

export default function HijamaView({ onBookHijama }: HijamaViewProps) {
  return (
    <div className="bg-white text-[#3B2314]">
      {/* HERO SPLIT */}
      <section className="bg-[#FAF7F2] border-b border-[#3B2314]/10 py-14 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#6E5544]">
              সুন্নাহ চিকিৎসা · বগুড়া ও ফরিদপুর শাখা
            </p>
            <h1
              className="mt-3 font-serif font-bold text-[#3B2314] leading-[1.2]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.15rem)' }}
            >
              {HIJAMA_INFO.headline}
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.82] text-[#4E2F1B]">
              {HIJAMA_INFO.intro}
            </p>
            <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-[#6E452B] font-medium bg-[#F4EAD5]/85 border border-[#3B2314]/12 rounded-2xl px-5 py-4">
              {HIJAMA_INFO.hadithQuote}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onBookHijama('হিজামা', 'সুন্নাহ পয়েন্ট হিজামা')}
                className="btn-chocolate px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>হিজামা অ্যাপয়েন্টমেন্ট নিন</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onBookHijama(
                    'রুকইয়াহ ও হিজামা',
                    'রুকইয়াহ ও হিজামা সমন্বিত সেবা'
                  )
                }
                className="btn-cream-light px-6 py-3.5 rounded-full text-sm sm:text-base font-bold cursor-pointer whitespace-nowrap"
              >
                রুকইয়াহ + হিজামা বুক করুন
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] lg:min-h-[420px] rounded-3xl overflow-hidden border border-[#3B2314]/15 bg-[#23140B] shadow-sm">
              <img
                src={HIJAMA_INFO.image}
                alt="সুন্নাহ হিজামা, কালোজিরার তেল ও প্রাকৃতিক মধু"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* HIJAMA SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
        <div className="text-center max-w-2xl mx-auto">
          <h2
            className="font-serif font-bold text-[#3B2314]"
            style={{ fontSize: 'clamp(1.85rem, 3.1vw, 2.65rem)' }}
          >
            আমাদের <span className="text-[#6E452B]">হিজামা সেবাসমূহ</span>
          </h2>
          <p className="mt-3 text-base leading-[1.75] text-[#5C4030]">
            আপনার শারীরিক ও আধ্যাত্মিক প্রয়োজন অনুযায়ী পছন্দের হিজামা সেবা
            নির্বাচন করে সরাসরি বুকিং করতে পারেন।
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7">
          {HIJAMA_SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-[#FAF7F2] border border-[#3B2314]/12 rounded-2xl p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-[#6E5544]">
                  সেবা {service.number} · {service.subtitle} · {service.duration}
                </p>
                <h3 className="mt-3 font-serif text-xl sm:text-2xl font-bold text-[#3B2314]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-[1.8] text-[#5C4030]">
                  {service.description}
                </p>

                <ul className="mt-5 pt-5 border-t border-[#3B2314]/10 space-y-2.5 text-sm text-[#4E2F1B]">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 mt-0.5 text-[#54321D] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#3B2314]/10 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#6E5544]">
                  বগুড়া ও ফরিদপুর শাখা
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onBookHijama(service.bookingCategory, service.bookingTopic)
                  }
                  className="btn-cream-light px-6 py-2.5 rounded-full text-sm font-bold cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>এই সেবা বুক করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="bg-[#FAF7F2] border-y border-[#3B2314]/10 py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              className="font-serif font-bold text-[#3B2314]"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.55rem)' }}
            >
              সুন্নাহ হিজামার <span className="text-[#6E452B]">গুরুত্বপূর্ণ উপকারিতা</span>
            </h2>
            <p className="mt-3 text-base leading-[1.75] text-[#5C4030]">
              নববী চিকিৎসার এই বরকতময় পদ্ধতি শারীরিক সুস্থতা ও আত্মিক
              সতেজতা—উভয় ক্ষেত্রেই সহায়ক।
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HIJAMA_BENEFITS.map((benefit) => (
              <div
                key={benefit.number}
                className="bg-white border border-[#3B2314]/12 rounded-2xl p-6"
              >
                <span className="font-serif text-xl font-bold text-[#6E452B] tabular-nums">
                  {benefit.number}
                </span>
                <h3 className="mt-3 font-serif text-lg font-bold text-[#3B2314]">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.75] text-[#5C4030]">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HYGIENE & SUNNAH DATES + BEFORE/AFTER GUIDELINES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-[#F4EAD5]/75 border border-[#3B2314]/12 rounded-3xl p-7 sm:p-9">
            <div className="flex items-center gap-2.5 text-[#3B2314]">
              <ShieldCheck className="w-6 h-6 text-[#54321D]" />
              <h2 className="font-serif text-2xl font-bold">
                পরিচ্ছন্নতা ও শতভাগ নিরাপত্তা ব্যবস্থা
              </h2>
            </div>
            <ul className="mt-6 space-y-3.5 text-sm sm:text-[15px] leading-[1.8] text-[#4E2F1B]">
              {HIJAMA_HYGIENE_STANDARDS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 mt-1 text-[#54321D] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#3B2314] text-[#FAF5EB] rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-[#F4EAD5]">
                <Calendar className="w-5 h-5" />
                <h2 className="font-serif text-2xl font-bold">
                  হিজামার সুন্নাহ তারিখ ও সময়
                </h2>
              </div>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.85] text-[#FAF5EB]/90">
                {HIJAMA_INFO.sunnahDatesNote}
              </p>
              <div className="mt-6 pt-5 border-t border-[#F4EAD5]/15 space-y-2 text-sm text-[#F4EAD5]">
                <p>সেবার সময়: {SITE_INFO.scheduleDays} · {SITE_INFO.scheduleHours}</p>
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-1 shrink-0" />
                  <span>{SITE_INFO.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{SITE_INFO.secondaryAddress}</span>
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onBookHijama('হিজামা', 'সুন্নাহ পয়েন্ট হিজামা')}
                className="btn-cream-hero w-full py-3.5 px-6 rounded-full text-sm sm:text-base font-bold cursor-pointer"
              >
                এখনই হিজামা বুক করুন
              </button>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 text-sm text-[#F4EAD5] hover:underline py-1 tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>সরাসরি কল করুন: {SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Before & After Preparation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <div className="bg-[#FAF7F2] border border-[#3B2314]/12 rounded-2xl p-7">
            <h3 className="font-serif text-xl font-bold text-[#3B2314]">
              হিজামার পূর্বে করণীয়
            </h3>
            <ul className="mt-4 space-y-3 text-sm sm:text-[15px] leading-[1.75] text-[#5C4030]">
              {HIJAMA_PREP_BEFORE.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-bold text-[#6E452B]">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#FAF7F2] border border-[#3B2314]/12 rounded-2xl p-7">
            <h3 className="font-serif text-xl font-bold text-[#3B2314]">
              হিজামার পরে করণীয়
            </h3>
            <ul className="mt-4 space-y-3 text-sm sm:text-[15px] leading-[1.75] text-[#5C4030]">
              {HIJAMA_PREP_AFTER.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-bold text-[#6E452B]">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
