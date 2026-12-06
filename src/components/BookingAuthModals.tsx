import { FormEvent, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { ProductSlot, SITE_INFO } from '../data/siteData';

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

/* ===================== APPOINTMENT BOOKING VIEW ===================== */
export function AppointmentView() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'পুরুষ' | 'মহিলা' | 'শিশু'>('পুরুষ');
  const [address, setAddress] = useState('');
  const [mode, setMode] = useState<'বগুড়া' | 'ফরিদপুর' | 'অনলাইন'>('বগুড়া');
  const [topic, setTopic] = useState('ব্যক্তিগত রুকইয়াহ সেশন');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('সকাল ৮:০০ – দুপুর ১:০০');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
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
    const cleaned = phone.replace(/[^\d০-৯]/g, '');
    if (!name.trim()) {
      setError('অনুগ্রহ করে রোগী বা আবেদনকারীর পূর্ণ নাম লিখুন।');
      return;
    }
    if (cleaned.length < 11) {
      setError('অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন।');
      return;
    }
    if (!address.trim()) {
      setError('অনুগ্রহ করে আপনার জেলা বা বর্তমান ঠিকানা লিখুন।');
      return;
    }
    if (!date) {
      setError('অনুগ্রহ করে পছন্দের তারিখ নির্বাচন করুন।');
      return;
    }

    setError('');
    const rand = Math.floor(1000 + Math.random() * 9000);
    const refNo = `কেআই-${toBengaliDigits(rand)}`;
    const formattedDate = toBengaliDigits(date);
    const formattedAge = age.trim()
      ? `${toBengaliDigits(age.trim())} বছর`
      : 'উল্লেখ করা হয়নি';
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
            ফর্মটি পূরণ করে সাবমিট করলেই আপনার সব তথ্য সুন্দরভাবে সাজানো
            বার্তা আকারে সরাসরি আমাদের হোয়াটসঅ্যাপ নম্বরে চলে যাবে।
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
                    setAddress('');
                    setNotes('');
                  }}
                  className="text-sm font-semibold text-[#6E452B] hover:text-[#3B2314] hover:underline cursor-pointer"
                >
                  নতুন অ্যাপয়েন্টমেন্ট ফর্ম পূরণ করুন
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-serif text-xl font-bold text-[#3B2314]">
                আবেদনকারীর তথ্য পূরণ করুন
              </h2>

              {error && (
                <div className="bg-[#3B2314] text-[#FAF5EB] text-sm px-4 py-3 rounded-xl">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-semibold text-[#3B2314] mb-1.5"
                  >
                    রোগীর পূর্ণ নাম *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="আপনার পূর্ণ নাম লিখুন"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-sm font-semibold text-[#3B2314] mb-1.5"
                  >
                    মোবাইল নম্বর *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="০১৭XXXXXXXX"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-age"
                    className="block text-sm font-semibold text-[#3B2314] mb-1.5"
                  >
                    রোগীর বয়স (ঐচ্ছিক)
                  </label>
                  <input
                    id="booking-age"
                    type="text"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="যেমন: ২৮"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#3B2314] mb-1.5">
                    রোগীর ধরন
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(['পুরুষ', 'মহিলা', 'শিশু'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={`py-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                          gender === g
                            ? 'bg-[#3B2314] text-[#FAF5EB] border-[#3B2314]'
                            : 'bg-white text-[#4E2F1B] border-[#3B2314]/20 hover:bg-[#F4EAD5]/60'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-address"
                  className="block text-sm font-semibold text-[#3B2314] mb-1.5"
                >
                  ঠিকানা / জেলা *
                </label>
                <input
                  id="booking-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="যেমন: কলোনি, বগুড়া বা ফরিদপুর"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
                />
              </div>

              <div>
                <p className="text-sm font-semibold text-[#3B2314] mb-2">
                  পরামর্শের শাখা / মাধ্যম নির্বাচন করুন *
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['বগুড়া', 'ফরিদপুর', 'অনলাইন'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setMode(option)}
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-topic"
                    className="block text-sm font-semibold text-[#3B2314] mb-1.5"
                  >
                    সেবার ধরন
                  </label>
                  <select
                    id="booking-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
                  >
                    <option value="ব্যক্তিগত রুকইয়াহ সেশন">
                      ব্যক্তিগত রুকইয়াহ সেশন
                    </option>
                    <option value="বদনজর ও জাদু পরামর্শ">
                      বদনজর ও জাদু পরামর্শ
                    </option>
                    <option value="জিনের উপদ্রব ও পারিবারিক অশান্তি">
                      জিনের উপদ্রব ও পারিবারিক অশান্তি
                    </option>
                    <option value="ওয়াসওয়াসা ও মানসিক কাউন্সেলিং">
                      ওয়াসওয়াসা ও মানসিক কাউন্সেলিং
                    </option>
                    <option value="সেলফ-রুকইয়াহ গাইডলাইন">
                      সেলফ-রুকইয়াহ গাইডলাইন
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-semibold text-[#3B2314] mb-1.5"
                  >
                    পছন্দের তারিখ *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-slot"
                  className="block text-sm font-semibold text-[#3B2314] mb-1.5"
                >
                  সুবিধাজনক সময় (প্রতিদিন সকাল ৮:০০ – রাত ১০:০০)
                </label>
                <select
                  id="booking-slot"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#3B2314]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B2314]"
                >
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
