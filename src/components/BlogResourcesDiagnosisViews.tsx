import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import {
  BLOG_POSTS,
  BLOG_TAGS,
  BlogPost,
  BlogTagId,
  DIAGNOSIS_CATEGORIES,
  DiagnosisCategoryId,
  PageId,
  RESOURCE_CATEGORIES,
  RESOURCE_ITEMS,
  ResourceCategoryId,
} from '../data/siteData';

/* ===================== BLOG VIEW ===================== */
export function BlogView({
  selectedTag,
  onSelectTag,
  selectedPost,
  onSelectPost,
  onNavigate,
}: {
  selectedTag: BlogTagId;
  onSelectTag: (tag: BlogTagId) => void;
  selectedPost: BlogPost | null;
  onSelectPost: (post: BlogPost | null) => void;
  onNavigate: (page: PageId) => void;
}) {
  if (selectedPost) {
    return (
      <div className="bg-white text-[#3B2314] py-14 px-4 sm:px-6 lg:px-8">
        <article className="max-w-3xl mx-auto">
          <button
            type="button"
            onClick={() => onSelectPost(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#6E452B] hover:text-[#3B2314] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>সব প্রবন্ধে ফিরে যান</span>
          </button>

          <p className="mt-7 text-sm text-[#6E5544]">
            {selectedPost.number} · {selectedPost.tagLabel} · {selectedPost.date}{' '}
            · {selectedPost.readTime}
          </p>
          <h1
            className="mt-3 font-serif font-bold text-[#3B2314] leading-snug"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            {selectedPost.title}
          </h1>

          <div className="mt-8 pt-8 border-t border-[#3B2314]/12 space-y-5 text-base sm:text-[17px] leading-[1.9] text-[#4E2F1B]">
            {selectedPost.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-12 bg-[#F4EAD5] border border-[#3B2314]/15 rounded-2xl p-7 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#3B2314]">
                ব্যক্তিগত রুকইয়াহ পরামর্শ প্রয়োজন?
              </h2>
              <p className="mt-1 text-sm text-[#5C4030]">
                খেদমতে ইনসান রুকইয়াহ সেন্টারের অভিজ্ঞ রাকীদের সাথে কথা বলুন।
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('appointment')}
              className="btn-chocolate px-6 py-3 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              অ্যাপয়েন্টমেন্ট বুক করুন
            </button>
          </div>
        </article>
      </div>
    );
  }

  const filteredPosts =
    selectedTag === 'all'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.tag === selectedTag);

  return (
    <div className="bg-white text-[#3B2314]">
      <section className="bg-[#FAF7F2] border-b border-[#3B2314]/10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#6E5544]">
            ইসলামিক আধ্যাত্মিক জ্ঞানভাণ্ডার
          </p>
          <h1
            className="mt-3 font-serif font-bold text-[#3B2314]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            ব্লগ ও প্রবন্ধসমূহ
          </h1>
          <p className="mt-4 text-base leading-[1.8] text-[#5C4030] max-w-2xl mx-auto">
            রুকইয়াহ, বদনজর, জিন, কালো জাদু ও ওয়াসওয়াসা সম্পর্কে কুরআন-সুন্নাহর
            আলোকে নির্ভরযোগ্য বাংলা প্রবন্ধ পড়ুন।
          </p>

          <div className="mt-8 inline-flex flex-wrap justify-center gap-2 p-1.5 bg-white border border-[#3B2314]/12 rounded-2xl">
            {BLOG_TAGS.map((tag) => (
              <button
                key={tag.id}
                type="button"
                onClick={() => onSelectTag(tag.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedTag === tag.id
                    ? 'bg-[#3B2314] text-[#FAF5EB]'
                    : 'text-[#5C4030] hover:bg-[#FAF5EB]'
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-[#3B2314]/12 rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-44 bg-gradient-to-br from-[#3B2314] via-[#4E2F1B] to-[#23140B] p-6 flex flex-col justify-between">
                  <p className="text-xs font-medium text-[#F4EAD5]/85">
                    {post.number} · {post.tagLabel}
                  </p>
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[#FAF5EB] leading-snug">
                    {post.title}
                  </h2>
                </div>
                <div className="p-6">
                  <p className="text-xs text-[#6E5544]">
                    {post.date} · {post.readTime}
                  </p>
                  <p className="mt-3 text-sm leading-[1.75] text-[#5C4030]">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onSelectPost(post)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#3B2314] hover:text-[#6E452B] cursor-pointer"
                >
                  <span>আরও পড়ুন</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ===================== RESOURCES VIEW ===================== */
export function ResourcesView({
  selectedCategory,
  onSelectCategory,
}: {
  selectedCategory: ResourceCategoryId;
  onSelectCategory: (cat: ResourceCategoryId) => void;
}) {
  const [expandedId, setExpandedId] = useState<string | null>('res-1');

  const items =
    selectedCategory === 'all'
      ? RESOURCE_ITEMS
      : RESOURCE_ITEMS.filter((r) => r.category === selectedCategory);

  return (
    <div className="bg-white text-[#3B2314]">
      <section className="bg-[#FAF7F2] border-b border-[#3B2314]/10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#6E5544]">
            স্ব-নিরাময় ও সুরক্ষা সংগ্রহ
          </p>
          <h1
            className="mt-3 font-serif font-bold text-[#3B2314]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            সেলফ-রুকইয়াহ রিসোর্সসমূহ
          </h1>
          <p className="mt-4 text-base leading-[1.8] text-[#5C4030] max-w-2xl mx-auto">
            নির্ভরযোগ্য সেলফ-রুকইয়াহ গাইড, অডিও, পিডিএফ, কুরআনিক আয়াত ও ভিডিও
            আলোচনার বাংলা টেমপ্লেট।
          </p>

          <div className="mt-8 inline-flex flex-wrap justify-center gap-2 p-1.5 bg-white border border-[#3B2314]/12 rounded-2xl">
            {RESOURCE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[#3B2314] text-[#FAF5EB]'
                    : 'text-[#5C4030] hover:bg-[#FAF5EB]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-5">
        {items.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <div
              key={item.id}
              className="bg-[#F4EAD5]/55 border border-[#3B2314]/12 rounded-2xl p-6 sm:p-7"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#6E5544]">
                    {item.categoryLabel} · {item.meta}
                  </p>
                  <h2 className="mt-2 font-serif text-xl font-bold text-[#3B2314]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-[15px] leading-[1.75] text-[#5C4030]">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  className="btn-cream-light px-5 py-2.5 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer self-start"
                >
                  <span>{isOpen ? 'বন্ধ করুন' : item.actionLabel}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>

              {isOpen && (
                <div className="mt-5 pt-5 border-t border-[#3B2314]/12 space-y-2.5 text-sm sm:text-[15px] leading-[1.8] text-[#3B2314]">
                  {item.details.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}

/* ===================== SELF-DIAGNOSIS VIEW ===================== */
export function DiagnosisView({
  selectedCategory,
  onSelectCategory,
  onNavigate,
}: {
  selectedCategory: DiagnosisCategoryId;
  onSelectCategory: (cat: DiagnosisCategoryId) => void;
  onNavigate: (page: PageId) => void;
}) {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [showResult, setShowResult] = useState(false);

  const current =
    DIAGNOSIS_CATEGORIES.find((c) => c.id === selectedCategory) ||
    DIAGNOSIS_CATEGORIES[0];

  const toggleSymptom = (key: string) => {
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
    setShowResult(false);
  };

  const selectedCount = current.symptoms.filter(
    (_, idx) => checkedMap[`${current.id}-${idx}`]
  ).length;

  const toBengaliDigits = (n: number) =>
    String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

  const getAssessmentLevel = (count: number) => {
    if (count === 0) {
      return {
        label: 'কোনো লক্ষণ নির্বাচন করা হয়নি',
        note: 'আপনার ক্ষেত্রে মিলে এমন লক্ষণগুলো নির্বাচন করে পুনরায় যাচাই করুন।',
      };
    }
    if (count <= 2) {
      return {
        label: 'প্রাথমিক পর্যায় (সাধারণ সতর্কতা)',
        note: 'সামান্য কিছু লক্ষণ দেখা যাচ্ছে। নিয়মিত পাঁচ ওয়াক্ত নামাজ, সকাল-সন্ধ্যার মাসনুন দোয়া এবং সেলফ-রুকইয়াহ আমল চালিয়ে যান।',
      };
    }
    if (count <= 4) {
      return {
        label: 'মাঝারি মাত্রার লক্ষণ',
        note: 'একাধিক লক্ষণ মিলে যাচ্ছে। নিয়মিত সেলফ-রুকইয়াহ করার পাশাপাশি অভিজ্ঞ রাকীর সাথে প্রাথমিক পরামর্শ নেওয়া উত্তম।',
      };
    }
    return {
      label: 'উল্লেখযোগ্য লক্ষণ — অভিজ্ঞ রাকীর পরামর্শ জরুরি',
      note: 'অধিকাংশ লক্ষণই আপনার পরিস্থিতির সাথে মিলছে। দেরি না করে খেদমতে ইনসান রুকইয়াহ সেন্টারে সরাসরি বা ফোনে রুকইয়াহ পরামর্শ গ্রহণ করুন।',
    };
  };

  const assessment = getAssessmentLevel(selectedCount);

  return (
    <div className="bg-white text-[#3B2314]">
      <section className="bg-[#FAF7F2] border-b border-[#3B2314]/10 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#6E5544]">
            প্রাথমিক বাংলা যাচাইকরণ টুল
          </p>
          <h1
            className="mt-3 font-serif font-bold text-[#3B2314]"
            style={{ fontSize: 'clamp(1.95rem, 3.5vw, 3rem)' }}
          >
            সেলফ-ডায়াগনোসিস — আপনার অবস্থা যাচাই করুন
          </h1>
          <p className="mt-4 text-base leading-[1.8] text-[#5C4030]">
            নিচের চারটি বিষয় থেকে আপনার সন্দেহজনক অবস্থা নির্বাচন করুন এবং
            লক্ষণগুলোতে টিক দিন।
          </p>

          <div className="mt-8 inline-flex flex-wrap justify-center gap-2 p-1.5 bg-white border border-[#3B2314]/12 rounded-2xl">
            {DIAGNOSIS_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onSelectCategory(cat.id);
                  setShowResult(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  cat.id === current.id
                    ? 'bg-[#3B2314] text-[#FAF5EB]'
                    : 'text-[#5C4030] hover:bg-[#FAF5EB]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-[#FAF7F2] border border-[#3B2314]/12 rounded-3xl p-6 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#3B2314]/12">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#3B2314]">
                {current.title} — লক্ষণ তালিকা
              </h2>
              <p className="mt-1 text-sm text-[#6E5544]">{current.shortDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setCheckedMap({});
                setShowResult(false);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E5544] hover:text-[#3B2314] cursor-pointer self-start"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>পুনরায় শুরু করুন</span>
            </button>
          </div>

          <div className="mt-6 space-y-3">
            {current.symptoms.map((symptom, idx) => {
              const key = `${current.id}-${idx}`;
              const checked = !!checkedMap[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleSymptom(key)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 cursor-pointer ${
                    checked
                      ? 'bg-[#F4EAD5] border-[#3B2314]/40 text-[#3B2314]'
                      : 'bg-white border-[#3B2314]/12 text-[#4E2F1B] hover:bg-[#FAF5EB]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 mt-0.5 rounded flex items-center justify-center shrink-0 border ${
                      checked
                        ? 'bg-[#3B2314] border-[#3B2314] text-[#FAF5EB]'
                        : 'border-[#3B2314]/35 bg-white'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5" />}
                  </span>
                  <span className="text-sm sm:text-[15px] leading-relaxed">
                    {symptom}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-medium text-[#6E5544] tabular-nums">
              নির্বাচিত লক্ষণ: {toBengaliDigits(selectedCount)} /{' '}
              {toBengaliDigits(current.symptoms.length)}
            </p>
            <button
              type="button"
              onClick={() => setShowResult(true)}
              className="btn-chocolate px-7 py-3 rounded-full text-sm sm:text-base font-semibold cursor-pointer"
            >
              ফলাফল বিশ্লেষণ করুন
            </button>
          </div>

          {showResult && (
            <div className="mt-8 bg-[#F4EAD5] border border-[#3B2314]/20 rounded-2xl p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#6E5544]">
                প্রাথমিক পর্যবেক্ষণ · {current.title}
              </p>
              <h3 className="mt-2 font-serif text-xl font-bold text-[#3B2314]">
                {assessment.label}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.8] text-[#4E2F1B]">
                {assessment.note}
              </p>
              <p className="mt-3 text-sm leading-[1.75] text-[#5C4030]">
                <span className="font-bold text-[#3B2314]">করণীয়:</span>{' '}
                {current.guidance}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('appointment')}
                  className="btn-chocolate px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
                >
                  রাকীর সাথে অ্যাপয়েন্টমেন্ট নিন
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('resources')}
                  className="btn-cream-light px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
                >
                  সেলফ-রুকইয়াহ গাইড পড়ুন
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
