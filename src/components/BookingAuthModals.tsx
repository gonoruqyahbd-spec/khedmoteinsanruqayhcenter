import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  BOOKING_TOPICS_BY_CATEGORY,
  BookingServiceCategory,
  ProductSlot,
  SITE_INFO,
} from '../data/siteData';

function toBengaliDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
}

function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

function triggerWhatsAppLink(url: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

type BookingFieldKey =
  | 'name'
  | 'phone'
  | 'age'
  | 'gender'
  | 'address'
  | 'serviceCategory'
  | 'mode'
  | 'topic'
  | 'date'
  | 'slot';

const BOOKING_FIELD_ORDER: BookingFieldKey[] = [
  'name',
  'phone',
  'age',
  'gender',
  'address',
  'serviceCategory',
  'mode',
  'topic',
  'date',
  'slot',
];

/* ===================== APPOINTMENT BOOKING VIEW ===================== */
export function AppointmentView({
  initialCategory = '',
  initialTopic = '',
}: {
  initialCategory?: BookingServiceCategory | '';
  initialTopic?: string;
}) {
  const [serviceCategory, setServiceCategory] = useState<
    BookingServiceCategory | ''
  >(initialCategory);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'পুরুষ' | 'মহিলা' | 'শিশু' | ''>('');
  const [address, setAddress] = useState('');
  const [mode, setMode] = useState<'বগুড়া' | 'ফরিদপুর' | 'অনলাইন' | ''>('');
  const [topic, setTopic] = useState(initialTopic);
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<BookingFieldKey, string>>
  >({});
  const [copied, setCopied] = useState(false);

  const fieldRefs = useRef<Record<BookingFieldKey, HTMLDivElement | null>>({
    name: null,
    phone: null,
    age: null,
    gender: null,
    address: null,
    serviceCategory: null,
    mode: null,
    topic: null,
    date: null,
    slot: null,
  });

  useEffect(() => {
    setServiceCategory(initialCategory);
    setTopic(initialTopic);
    setFieldErrors({});
  }, [initialCategory, initialTopic]);

  const clearFieldError = (key: BookingFieldKey) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleCategoryChange = (cat: BookingServiceCategory) => {
    setServiceCategory(cat);
    setTopic('');
    clearFieldError('serviceCategory');
    clearFieldError('topic');
  };

  const [confirmation, setConfirmation] = useState<{
    refNo: string;
    name: string;
    phone: string;
    age: string;
    gender: string;
    address: string;
    mode: string;
    topic: string;
    date: string;
    slot: string;
    notes: string;
    whatsappMessage: string;
    whatsappUrl: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors: Partial<Record<BookingFieldKey, string>> = {};
    const cleanedPhone = phone.replace(/[^\d০-৯]/g, '');
    const cleanedAge = age.replace(/[^\d০-৯]/g, '');

    if (!name.trim()) {
      errors.name = 'অনুগ্রহ করে রোগীর পূর্ণ নাম লিখুন।';
    }
    if (!phone.trim()) {
      errors.phone = 'অনুগ্রহ করে মোবাইল নম্বর লিখুন।';
    } else if (cleanedPhone.length < 11) {
      errors.phone = 'সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন।';
    }
    if (!age.trim() || cleanedAge.length === 0) {
      errors.age = 'অনুগ্রহ করে রোগীর বয়স লিখুন।';
    }
    if (!gender) {
      errors.gender = 'অনুগ্রহ করে রোগীর ধরন নির্বাচন করুন।';
    }
    if (!address.trim()) {
      errors.address = 'অনুগ্রহ করে আপনার ঠিকানা / জেলা লিখুন।';
    }
    if (!serviceCategory) {
      errors.serviceCategory = 'অনুগ্রহ করে সেবার ক্যাটাগরি নির্বাচন করুন।';
    }
    if (!mode) {
      errors.mode = 'অনুগ্রহ করে শাখা অথবা অনলাইন মাধ্যম নির্বাচন করুন।';
    }
    if (!topic) {
      errors.topic = 'অনুগ্রহ করে নির্দিষ্ট সেবার ধরন নির্বাচন করুন।';
    }
    if (!date) {
      errors.date = 'অনুগ্রহ করে পছন্দের তারিখ নির্বাচন করুন।';
    }
    if (!slot) {
      errors.slot = 'অনুগ্রহ করে সুবিধাজনক সময় নির্বাচন করুন।';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      const firstMissing = BOOKING_FIELD_ORDER.find((key) => errors[key]);
      if (firstMissing) {
        const container = fieldRefs.current[firstMissing];
        if (container) {
          container.scrollIntoView({ behavior: 'smooth', block: 'center' });
          const focusable = container.querySelector<HTMLElement>(
            'input, select, button'
          );
          if (focusable) {
            window.setTimeout(() => focusable.focus({ preventScroll: true }), 260);
          }
        }
      }
      return;
    }

    setFieldErrors({});
    const rand = Math.floor(1000 + Math.random() * 9000);
    const refNo = `কেআই-${toBengaliDigits(rand)}`;
    const formattedDate = toBengaliDigits(date);
    const formattedAge = `${toBengaliDigits(age.trim())} বছর`;
    const trimmedNotes = notes.trim() || 'বিশেষ কোনো বিবরণ যুক্ত করা হয়নি';

    const whatsappMessage = [
      `*আসসালামু আলাইকুম — নতুন অ্যাপয়েন্টমেন্ট অনুরোধ*`,
      `*${SITE_INFO.brandName}*`,
      `────────────────────`,
      `*বুকিং নম্বর:* ${refNo}`,
      `*রোগীর নাম:* ${name.trim()}`,
      `*মোবাইল নম্বর:* ${phone.trim()}`,
      `*বয়স ও ধরন:* ${formattedAge} (${gender})`,
      `*ঠিকানা:* ${address.trim()}`,
      `*মূল সেবা:* ${serviceCategory}`,
      `*পরামর্শের শাখা / মাধ্যম:* ${mode}`,
      `*সেবার ধরন:* ${topic}`,
      `*পছন্দের তারিখ:* ${formattedDate}`,
      `*সুবিধাজনক সময়:* ${slot}`,
      `*সমস্যার বিবরণ:* ${trimmedNotes}`,
      `────────────────────`,
      `অনুগ্রহ করে অ্যাপয়েন্টমেন্টটি নিশ্চিত করে জানাবেন। জাযাকাল্লাহু খাইরান।`,
    ].join('\n');

    const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

    setConfirmation({
      refNo,
      name: name.trim(),
      phone: phone.trim(),
      age: formattedAge,
      gender,
      address: address.trim(),
      mode,
      topic,
      date: formattedDate,
      slot,
      notes: trimmedNotes,
      whatsappMessage,
      whatsappUrl,
    });
    setCopied(false);

    // Trigger WhatsApp chat opening directly from the user submit gesture
    triggerWhatsAppLink(whatsappUrl);
  };

  const handleCopyMessage = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white text-[#3B2314] py-14 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 bg-[#F4EAD5] border border-[#3B2314]/15 rounded-3xl p-7 sm:p-8">
          <p className="text-xs font-semibold text-[#6E5544]">
            বুকিং ও সরাসরি হোয়াটসঅ্যাপ সেবা
          </p>
          <h1 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#3B2314]">
            অ্যাপয়েন্টমেন্ট বুক করুন
          </h1>
          <p className="mt-3 text-sm sm:text-[15px] leading-[1.8] text-[#4E2F1B]">
            রুকইয়াহ পরামর্শ, সুন্নাহ হিজামা কিংবা উভয় সমন্বিত সেবার জন্য
            ফর্মটি পূরণ করে সাবমিট করলেই আপনার সব তথ্য সুন্দরভাবে সাজানো বার্তা
            আকারে সরাসরি আমাদের হোয়াটসঅ্যাপ নম্বরে চলে যাবে।
          </p>

          <div className="mt-7 pt-6 border-t border-[#3B2314]/15 space-y-4 text-sm">
            <div>
              <p className="font-semibold text-[#6E5544]">
                রুকইয়াহ হেল্পলাইন ও হোয়াটসঅ্যাপ বুকিং
              </p>
              <a
                href={SITE_INFO.phoneHref}
                className="mt-1 inline-flex items-center gap-2 text-xl font-bold text-[#3B2314] tabular-nums hover:underline"
              >
                <Phone className="w-4 h-4" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
              <p className="text-xs text-[#6E5544] mt-0.5">
                {SITE_INFO.scheduleDays} · {SITE_INFO.scheduleHours}
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#6E5544]">সেন্টারের ঠিকানা</p>
              <div className="mt-1.5 space-y-1.5 text-[#3B2314]">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-[#54321D] shrink-0" />
                  <span>{SITE_INFO.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#54321D] shrink-0" />
                  <span>{SITE_INFO.secondaryAddress}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#3B2314]/12 rounded-3xl p-7 sm:p-9">
          {confirmation ? (
            <div className="space-y-5">
              <div className="text-center">
                <CheckCircle2 className="w-12 h-12 text-[#3B2314] mx-auto" />
                <h2 className="mt-3 font-serif text-2xl font-bold text-[#3B2314]">
                  হোয়াটসঅ্যাপ বার্তা প্রস্তুত হয়েছে
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#5C4030] leading-relaxed">
                  ধন্যবাদ,{' '}
                  <span className="font-bold">{confirmation.name}</span>।
                  হোয়াটসঅ্যাপ স্বয়ংক্রিয়ভাবে না খুললে নিচের বাটনে ক্লিক করে
                  সরাসরি{' '}
                  <span className="font-bold tabular-nums">
                    {SITE_INFO.phoneDisplay}
                  </span>{' '}
                  নম্বরে পাঠিয়ে দিন।
                </p>
              </div>

              {/* Exact Formatted WhatsApp Message Preview */}
              <div className="bg-white border border-[#3B2314]/15 rounded-2xl p-5">
                <p className="text-xs font-semibold text-[#6E5544] mb-3">
                  হোয়াটসঅ্যাপ বার্তার প্রিভিউ
                </p>
                <pre className="whitespace-pre-wrap font-sans text-sm leading-[1.75] text-[#3B2314]">
                  {confirmation.whatsappMessage}
                </pre>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={confirmation.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-chocolate flex-1 py-3.5 px-6 rounded-full text-sm sm:text-base font-semibold text-center inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>হোয়াটসঅ্যাপে পাঠান ({SITE_INFO.phoneDisplay})</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="btn-cream-light py-3.5 px-5 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>কপি হয়েছে</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>বার্তা কপি করুন</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setName('');
                    setPhone('');
                    setAge('');
                    setGender('');
                    setAddress('');
                    setServiceCategory('');
                    setMode('');
                    setTopic('');
                    setDate('');
                    setSlot('');
                    setNotes('');
                    setFieldErrors({});
                  }}
                  className="text-sm font-semibold text-[#6E452B] hover:text-[#3B2314] hover:underline cursor-pointer"
                >
                  নতুন অ্যাপয়েন্টমেন্ট ফর্ম পূরণ করুন
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-serif text-xl font-bold text-[#3B2314]">
                  আবেদনকারীর তথ্য পূরণ করুন
                </h2>
                <p className="text-xs font-medium text-[#6E5544]">
                  <span className="text-red-600 font-bold">*</span> চিহ্নিত
                  সবগুলো ঘর পূরণ করা বাধ্যতামূলক
                </p>
              </div>

              {Object.keys(fieldErrors).length > 0 && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-300 text-red-800 text-sm px-4 py-3 rounded-xl flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 text-red-600 shrink-0" />
                  <span>
                    অনুগ্রহ করে লাল চিহ্নিত বাধ্যতামূলক ঘরগুলো সঠিকভাবে পূরণ
                    করে পুনরায় সাবমিট করুন।
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  ref={(el) => {
                    fieldRefs.current.name = el;
                  }}
                >
                  <label
                    htmlFor="booking-name"
                    className={`block text-sm font-semibold mb-1.5 ${
                      fieldErrors.name ? 'text-red-700' : 'text-[#3B2314]'
                    }`}
                  >
                    রোগীর পূর্ণ নাম <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    aria-invalid={!!fieldErrors.name}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearFieldError('name');
                    }}
                    placeholder="আপনার পূর্ণ নাম লিখুন"
                    className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 transition-colors ${
                      fieldErrors.name
                        ? 'bg-red-50/50 border-2 border-red-600 focus:ring-red-200'
                        : 'bg-white border border-[#3B2314]/20 focus:ring-[#3B2314]'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div
                  ref={(el) => {
                    fieldRefs.current.phone = el;
                  }}
                >
                  <label
                    htmlFor="booking-phone"
                    className={`block text-sm font-semibold mb-1.5 ${
                      fieldErrors.phone ? 'text-red-700' : 'text-[#3B2314]'
                    }`}
                  >
                    মোবাইল নম্বর <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    aria-invalid={!!fieldErrors.phone}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearFieldError('phone');
                    }}
                    placeholder="০১৭XXXXXXXX"
                    className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 transition-colors ${
                      fieldErrors.phone
                        ? 'bg-red-50/50 border-2 border-red-600 focus:ring-red-200'
                        : 'bg-white border border-[#3B2314]/20 focus:ring-[#3B2314]'
                    }`}
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  ref={(el) => {
                    fieldRefs.current.age = el;
                  }}
                >
                  <label
                    htmlFor="booking-age"
                    className={`block text-sm font-semibold mb-1.5 ${
                      fieldErrors.age ? 'text-red-700' : 'text-[#3B2314]'
                    }`}
                  >
                    রোগীর বয়স <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="booking-age"
                    type="text"
                    required
                    aria-invalid={!!fieldErrors.age}
                    value={age}
                    onChange={(e) => {
                      setAge(e.target.value);
                      clearFieldError('age');
                    }}
                    placeholder="যেমন: ২৮"
                    className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 transition-colors ${
                      fieldErrors.age
                        ? 'bg-red-50/50 border-2 border-red-600 focus:ring-red-200'
                        : 'bg-white border border-[#3B2314]/20 focus:ring-[#3B2314]'
                    }`}
                  />
                  {fieldErrors.age && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">
                      {fieldErrors.age}
                    </p>
                  )}
                </div>

                <div
                  ref={(el) => {
                    fieldRefs.current.gender = el;
                  }}
                >
                  <p
                    className={`text-sm font-semibold mb-1.5 ${
                      fieldErrors.gender ? 'text-red-700' : 'text-[#3B2314]'
                    }`}
                  >
                    রোগীর ধরন <span className="text-red-600">*</span>
                  </p>
                  <div
                    className={`grid grid-cols-3 gap-2 rounded-xl transition-colors ${
                      fieldErrors.gender
                        ? 'p-1.5 bg-red-50/60 border-2 border-red-600'
                        : ''
                    }`}
                  >
                    {(['পুরুষ', 'মহিলা', 'শিশু'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => {
                          setGender(g);
                          clearFieldError('gender');
                        }}
                        className={`py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                          gender === g
                            ? 'bg-[#3B2314] text-[#FAF5EB] border-[#3B2314]'
                            : 'bg-white text-[#4E2F1B] border-[#3B2314]/20 hover:bg-[#F4EAD5]/60'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                  {fieldErrors.gender && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">
                      {fieldErrors.gender}
                    </p>
                  )}
                </div>
              </div>

              <div
                ref={(el) => {
                  fieldRefs.current.address = el;
                }}
              >
                <label
                  htmlFor="booking-address"
                  className={`block text-sm font-semibold mb-1.5 ${
                    fieldErrors.address ? 'text-red-700' : 'text-[#3B2314]'
                  }`}
                >
                  ঠিকানা / জেলা <span className="text-red-600">*</span>
                </label>
                <input
                  id="booking-address"
                  type="text"
                  required
                  aria-invalid={!!fieldErrors.address}
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    clearFieldError('address');
                  }}
                  placeholder="যেমন: কলোনি, বগুড়া বা ফরিদপুর"
                  className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 transition-colors ${
                    fieldErrors.address
                      ? 'bg-red-50/50 border-2 border-red-600 focus:ring-red-200'
                      : 'bg-white border border-[#3B2314]/20 focus:ring-[#3B2314]'
                  }`}
                />
                {fieldErrors.address && (
                  <p className="mt-1.5 text-xs font-semibold text-red-600">
                    {fieldErrors.address}
                  </p>
                )}
              </div>

              <div
                ref={(el) => {
                  fieldRefs.current.serviceCategory = el;
                }}
              >
                <p
                  className={`text-sm font-semibold mb-2 ${
                    fieldErrors.serviceCategory
                      ? 'text-red-700'
                      : 'text-[#3B2314]'
                  }`}
                >
                  সেবার ক্যাটাগরি নির্বাচন করুন{' '}
                  <span className="text-red-600">*</span>
                </p>
                <div
                  className={`grid grid-cols-1 sm:grid-cols-3 gap-2.5 rounded-xl transition-colors ${
                    fieldErrors.serviceCategory
                      ? 'p-1.5 bg-red-50/60 border-2 border-red-600'
                      : ''
                  }`}
                >
                  {(
                    ['রুকইয়াহ', 'হিজামা', 'রুকইয়াহ ও হিজামা'] as const
                  ).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      className={`py-3 px-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        serviceCategory === cat
                          ? 'bg-[#3B2314] text-[#FAF5EB] border-[#3B2314]'
                          : 'bg-white text-[#4E2F1B] border-[#3B2314]/20 hover:bg-[#F4EAD5]/60'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                {fieldErrors.serviceCategory && (
                  <p className="mt-1.5 text-xs font-semibold text-red-600">
                    {fieldErrors.serviceCategory}
                  </p>
                )}
                {serviceCategory && serviceCategory !== 'রুকইয়াহ' && (
                  <p className="mt-2 text-xs text-[#6E5544]">
                    সরাসরি সুন্নাহ হিজামা সেবা আমাদের বগুড়া ও ফরিদপুর শাখায়
                    নারী ও পুরুষের পৃথক পর্দাশীল ব্যবস্থায় প্রদান করা হয়।
                  </p>
                )}
              </div>

              <div
                ref={(el) => {
                  fieldRefs.current.mode = el;
                }}
              >
                <p
                  className={`text-sm font-semibold mb-2 ${
                    fieldErrors.mode ? 'text-red-700' : 'text-[#3B2314]'
                  }`}
                >
                  পরামর্শের শাখা / মাধ্যম নির্বাচন করুন{' '}
                  <span className="text-red-600">*</span>
                </p>
                <div
                  className={`grid grid-cols-3 gap-2.5 rounded-xl transition-colors ${
                    fieldErrors.mode
                      ? 'p-1.5 bg-red-50/60 border-2 border-red-600'
                      : ''
                  }`}
                >
                  {(['বগুড়া', 'ফরিদপুর', 'অনলাইন'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setMode(option);
                        clearFieldError('mode');
                      }}
                      className={`py-3 px-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        mode === option
                          ? 'bg-[#3B2314] text-[#FAF5EB] border-[#3B2314]'
                          : 'bg-white text-[#4E2F1B] border-[#3B2314]/20 hover:bg-[#F4EAD5]/60'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {fieldErrors.mode && (
                  <p className="mt-1.5 text-xs font-semibold text-red-600">
                    {fieldErrors.mode}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  ref={(el) => {
                    fieldRefs.current.topic = el;
                  }}
                >
                  <label
                    htmlFor="booking-topic"
                    className={`block text-sm font-semibold mb-1.5 ${
                      fieldErrors.topic ? 'text-red-700' : 'text-[#3B2314]'
                    }`}
                  >
                    নির্দিষ্ট সেবার ধরন <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="booking-topic"
                    required
                    aria-invalid={!!fieldErrors.topic}
                    value={topic}
                    onChange={(e) => {
                      setTopic(e.target.value);
                      clearFieldError('topic');
                    }}
                    className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 transition-colors ${
                      fieldErrors.topic
                        ? 'bg-red-50/50 border-2 border-red-600 focus:ring-red-200'
                        : 'bg-white border border-[#3B2314]/20 focus:ring-[#3B2314]'
                    }`}
                  >
                    <option value="">
                      {serviceCategory
                        ? '— সেবার ধরন নির্বাচন করুন —'
                        : '— প্রথমে সেবার ক্যাটাগরি বেছে নিন —'}
                    </option>
                    {serviceCategory &&
                      BOOKING_TOPICS_BY_CATEGORY[serviceCategory].map(
                        (serviceOption) => (
                          <option key={serviceOption} value={serviceOption}>
                            {serviceOption}
                          </option>
                        )
                      )}
                  </select>
                  {fieldErrors.topic && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">
                      {fieldErrors.topic}
                    </p>
                  )}
                </div>

                <div
                  ref={(el) => {
                    fieldRefs.current.date = el;
                  }}
                >
                  <label
                    htmlFor="booking-date"
                    className={`block text-sm font-semibold mb-1.5 ${
                      fieldErrors.date ? 'text-red-700' : 'text-[#3B2314]'
                    }`}
                  >
                    পছন্দের তারিখ <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    aria-invalid={!!fieldErrors.date}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      clearFieldError('date');
                    }}
                    className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 transition-colors ${
                      fieldErrors.date
                        ? 'bg-red-50/50 border-2 border-red-600 focus:ring-red-200'
                        : 'bg-white border border-[#3B2314]/20 focus:ring-[#3B2314]'
                    }`}
                  />
                  {fieldErrors.date && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">
                      {fieldErrors.date}
                    </p>
                  )}
                </div>
              </div>

              <div
                ref={(el) => {
                  fieldRefs.current.slot = el;
                }}
              >
                <label
                  htmlFor="booking-slot"
                  className={`block text-sm font-semibold mb-1.5 ${
                    fieldErrors.slot ? 'text-red-700' : 'text-[#3B2314]'
                  }`}
                >
                  সুবিধাজনক সময় (প্রতিদিন সকাল ৮:০০ – রাত ১০:০০){' '}
                  <span className="text-red-600">*</span>
                </label>
                <select
                  id="booking-slot"
                  required
                  aria-invalid={!!fieldErrors.slot}
                  value={slot}
                  onChange={(e) => {
                    setSlot(e.target.value);
                    clearFieldError('slot');
                  }}
                  className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 transition-colors ${
                    fieldErrors.slot
                      ? 'bg-red-50/50 border-2 border-red-600 focus:ring-red-200'
                      : 'bg-white border border-[#3B2314]/20 focus:ring-[#3B2314]'
                  }`}
                >
                  <option value="">— সুবিধাজনক সময় নির্বাচন করুন —</option>
                  <option value="সকাল ৮:০০ – দুপুর ১:০০">
                    সকাল ৮:০০ – দুপুর ১:০০
                  </option>
                  <option value="দুপুর ২:০০ – সন্ধ্যা ৬:০০">
                    দুপুর ২:০০ – সন্ধ্যা ৬:০০
                  </option>
                  <option value="সন্ধ্যা ৬:০০ – রাত ১০:০০">
                    সন্ধ্যা ৬:০০ – রাত ১০:০০
                  </option>
                </select>
                {fieldErrors.slot && (
                  <p className="mt-1.5 text-xs font-semibold text-red-600">
                    {fieldErrors.slot}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-sm font-semibold text-[#3B2314] mb-1.5"
                >
                  সমস্যার সংক্ষিপ্ত বিবরণ (ঐচ্ছিক)
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="আপনার সমস্যা বা বিশেষ কোনো তথ্য সংক্ষেপে লিখতে পারেন..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
                />
              </div>

              <button
                type="submit"
                className="btn-chocolate w-full py-3.5 px-6 rounded-full text-base font-semibold cursor-pointer inline-flex items-center justify-center gap-2.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>সাবমিট করে হোয়াটসঅ্যাপে পাঠান</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ===================== SIGN UP / LOGIN VIEW ===================== */
export function SignUpView({
  signedInUser,
  onSignInSuccess,
  onSignOut,
}: {
  signedInUser: string | null;
  onSignInSuccess: (name: string) => void;
  onSignOut: () => void;
}) {
  const [authTab, setAuthTab] = useState<'signup' | 'login'>('signup');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (authTab === 'signup' && !fullName.trim()) {
      setError('অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।');
      return;
    }
    if (phone.trim().length < 11) {
      setError('অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন।');
      return;
    }
    if (password.length < 6) {
      setError('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
      return;
    }
    setError('');
    onSignInSuccess(fullName.trim() || 'নিবন্ধিত সদস্য');
  };

  if (signedInUser) {
    return (
      <div className="bg-white text-[#3B2314] py-20 px-4 sm:px-6">
        <div className="max-w-lg mx-auto bg-[#F4EAD5] border border-[#3B2314]/15 rounded-3xl p-8 sm:p-10 text-center">
          <CheckCircle2 className="w-12 h-12 text-[#3B2314] mx-auto" />
          <h1 className="mt-4 font-serif text-2xl font-bold text-[#3B2314]">
            স্বাগতম, {signedInUser}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#4E2F1B] leading-relaxed">
            খেদমতে ইনসান রুকইয়াহ সেন্টারে আপনার অ্যাকাউন্ট সক্রিয় রয়েছে।
            আপনি এখন সহজেই অ্যাপয়েন্টমেন্ট, কোর্স ও রিসোর্স সুবিধা গ্রহণ করতে
            পারবেন।
          </p>
          <button
            type="button"
            onClick={onSignOut}
            className="mt-7 btn-chocolate px-7 py-3 rounded-full text-sm font-semibold cursor-pointer"
          >
            লগআউট করুন
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white text-[#3B2314] py-16 lg:py-20 px-4 sm:px-6">
      <div className="max-w-md mx-auto bg-[#FAF7F2] border border-[#3B2314]/15 rounded-3xl p-7 sm:p-9">
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-white border border-[#3B2314]/12 rounded-2xl">
          <button
            type="button"
            onClick={() => {
              setAuthTab('signup');
              setError('');
            }}
            className={`py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              authTab === 'signup'
                ? 'bg-[#3B2314] text-[#FAF5EB]'
                : 'text-[#5C4030]'
            }`}
          >
            সাইন আপ
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthTab('login');
              setError('');
            }}
            className={`py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              authTab === 'login'
                ? 'bg-[#3B2314] text-[#FAF5EB]'
                : 'text-[#5C4030]'
            }`}
          >
            লগইন
          </button>
        </div>

        <h1 className="mt-6 font-serif text-2xl font-bold text-[#3B2314] text-center">
          {authTab === 'signup'
            ? 'নতুন অ্যাকাউন্ট তৈরি করুন'
            : 'আপনার অ্যাকাউন্টে প্রবেশ করুন'}
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-[#6E5544] text-center">
          {SITE_INFO.brandName}
        </p>

        {error && (
          <div className="mt-5 bg-[#3B2314] text-[#FAF5EB] text-sm px-4 py-3 rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {authTab === 'signup' && (
            <div>
              <label
                htmlFor="auth-name"
                className="block text-sm font-semibold text-[#3B2314] mb-1.5"
              >
                পূর্ণ নাম
              </label>
              <input
                id="auth-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="আপনার নাম লিখুন"
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-phone"
              className="block text-sm font-semibold text-[#3B2314] mb-1.5"
            >
              মোবাইল নম্বর
            </label>
            <input
              id="auth-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="০১৭XXXXXXXX"
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
            />
          </div>

          <div>
            <label
              htmlFor="auth-pass"
              className="block text-sm font-semibold text-[#3B2314] mb-1.5"
            >
              পাসওয়ার্ড
            </label>
            <input
              id="auth-pass"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড"
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
            />
          </div>

          <button
            type="submit"
            className="btn-chocolate w-full py-3.5 rounded-full text-sm sm:text-base font-semibold cursor-pointer mt-2"
          >
            {authTab === 'signup' ? 'অ্যাকাউন্ট তৈরি করুন' : 'প্রবেশ করুন'}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ===================== PRODUCT ORDER MODAL (WHATSAPP INTEGRATED) ===================== */
export function ProductOrderModal({
  product,
  onClose,
}: {
  product: ProductSlot | null;
  onClose: () => void;
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [quantity, setQuantity] = useState('১');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderResult, setOrderResult] = useState<{
    message: string;
    url: string;
  } | null>(null);

  if (!product) return null;

  const handleOrder = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = customerPhone.replace(/[^\d০-৯]/g, '');
    if (!customerName.trim() || cleaned.length < 11) return;

    const message = [
      `*আসসালামু আলাইকুম — নতুন পণ্য অর্ডার*`,
      `*${SITE_INFO.brandName}*`,
      `────────────────────`,
      `*পণ্যের নাম:* ${product.name} (${product.slotNumber})`,
      `*পরিমাণ:* ${toBengaliDigits(quantity)} টি`,
      `*ক্রেতার নাম:* ${customerName.trim()}`,
      `*মোবাইল নম্বর:* ${customerPhone.trim()}`,
      `*ডেলিভারি ঠিকানা:* ${customerAddress.trim()}`,
      `────────────────────`,
      `অনুগ্রহ করে অর্ডারটি নিশ্চিত করবেন।`,
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setOrderResult({ message, url });
    triggerWhatsAppLink(url);
  };

  const resetAndClose = () => {
    setOrderResult(null);
    setCustomerName('');
    setCustomerPhone('');
    setQuantity('১');
    setCustomerAddress('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#23140B]/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="পণ্য অর্ডার ফর্ম"
    >
      <div className="bg-white border border-[#3B2314]/15 rounded-3xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl">
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FAF5EB] text-[#3B2314] flex items-center justify-center hover:bg-[#F4EAD5] cursor-pointer"
          aria-label="বন্ধ করুন"
        >
          <X className="w-4 h-4" />
        </button>

        {orderResult ? (
          <div className="space-y-4">
            <div className="text-center">
              <CheckCircle2 className="w-11 h-11 text-[#3B2314] mx-auto" />
              <h3 className="mt-2 font-serif text-xl font-bold text-[#3B2314]">
                হোয়াটসঅ্যাপে অর্ডার প্রস্তুত
              </h3>
              <p className="mt-1 text-sm text-[#5C4030]">
                নিচের বাটনে ক্লিক করে সরাসরি {SITE_INFO.phoneDisplay} নম্বরে
                অর্ডার পাঠান।
              </p>
            </div>

            <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed bg-[#FAF7F2] border border-[#3B2314]/12 rounded-2xl p-4 text-[#3B2314]">
              {orderResult.message}
            </pre>

            <a
              href={orderResult.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chocolate w-full py-3 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>হোয়াটসঅ্যাপে অর্ডার পাঠান</span>
            </a>

            <button
              type="button"
              onClick={resetAndClose}
              className="w-full text-xs font-semibold text-[#6E5544] hover:text-[#3B2314] py-1 cursor-pointer"
            >
              বন্ধ করুন
            </button>
          </div>
        ) : (
          <form onSubmit={handleOrder} className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#6E5544]">
                {product.slotNumber} · {product.category}
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-[#3B2314]">
                {product.name}
              </h3>
            </div>

            <div>
              <label
                htmlFor="order-name"
                className="block text-sm font-semibold text-[#3B2314] mb-1"
              >
                আপনার নাম *
              </label>
              <input
                id="order-name"
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="পূর্ণ নাম লিখুন"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label
                  htmlFor="order-phone"
                  className="block text-sm font-semibold text-[#3B2314] mb-1"
                >
                  মোবাইল নম্বর *
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="০১৭XXXXXXXX"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
                />
              </div>
              <div>
                <label
                  htmlFor="order-qty"
                  className="block text-sm font-semibold text-[#3B2314] mb-1"
                >
                  পরিমাণ
                </label>
                <select
                  id="order-qty"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
                >
                  <option value="১">১ টি</option>
                  <option value="২">২ টি</option>
                  <option value="৩">৩ টি</option>
                  <option value="৫">৫ টি</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="order-address"
                className="block text-sm font-semibold text-[#3B2314] mb-1"
              >
                ডেলিভারি ঠিকানা *
              </label>
              <textarea
                id="order-address"
                rows={2}
                required
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                placeholder="জেলা, থানা ও পূর্ণ ঠিকানা লিখুন"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
              />
            </div>

            <button
              type="submit"
              className="btn-chocolate w-full py-3 rounded-full text-sm font-semibold cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>হোয়াটসঅ্যাপে অর্ডার পাঠান</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
