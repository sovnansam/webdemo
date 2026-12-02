import React, { useState, useEffect, useRef } from "react";
import { Activity } from "lucide-react";

const API_URL = "API/departments/dentistry/dentistry_hero.php";

// ==========================================
// 1. UTILITIES
// ==========================================

const getImageUrl = (imagePath) => {
  if (!imagePath || imagePath === "null" || imagePath === "undefined") {
    return "https://placehold.co/800x600/1a1a1a/333333?text=Dentistry+Image";
  }
  if (imagePath.startsWith("http")) return imagePath;
  if (imagePath.startsWith("/")) return imagePath.substring(1);
  return `API/departments/dentistry/${imagePath}`;
};

const getFontClass = (language) => {
  return language === "km"
    ? "font-battambang khmer-font"
    : "font-battambang english-font";
};

// ==========================================
// 2. COMPACT IMAGE SLIDESHOW COMPONENT
// ==========================================

const CompactImageSlideshow = ({ currentLanguage }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showControls, setShowControls] = useState(false);
  const slideIntervalRef = useRef(null);
  const containerRef = useRef(null);

  const slideDuration = 5000; // 5 seconds per slide

  const fontClass = getFontClass(currentLanguage);

  // Language-specific content
  const content = {
    en: {
      loading: "Loading images...",
      error: "Error loading gallery",
      retry: "Retry",
      noContent: "No images available",
      gallery: "Dentistry Gallery",
    },
    km: {
      loading: "កំពុងទាញយករូបភាព...",
      error: "កំហុសក្នុងការទាញយកវិចិត្រសាល",
      retry: "ព្យាយាមម្តងទៀត",
      noContent: "គ្មានរូបភាពទេ",
      gallery: "វិចិត្រសាលជំងឺធ្មេញ",
    },
  };

  const langContent = content[currentLanguage] || content.en;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(API_URL);
        const json = await res.json();
        const data = Array.isArray(json.data)
          ? json.data
          : Array.isArray(json)
          ? json
          : [];
        setBlogs(data.map((b, i) => ({ ...b, uniqueId: i })));
      } catch (e) {
        console.error("Fetch error:", e);
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Filter blogs with valid images
  const slides = blogs
    .filter((blog) => blog.image_path && blog.image_path !== "null")
    .slice(0, 4); // Limit to 4 slides for compact display

  // Start/Stop slideshow
  useEffect(() => {
    if (isPlaying && slides.length > 1) {
      slideIntervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, slideDuration);
    } else {
      clearInterval(slideIntervalRef.current);
    }

    return () => {
      clearInterval(slideIntervalRef.current);
    };
  }, [isPlaying, slides.length]);

  const handleNext = () => {
    clearInterval(slideIntervalRef.current);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    clearInterval(slideIntervalRef.current);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsPlaying(true);
  };

  const handleSlideSelect = (index) => {
    clearInterval(slideIntervalRef.current);
    setCurrentSlide(index);
    setIsPlaying(true);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  if (loading) {
    return (
      <div className="relative h-full bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-3 border-transparent border-t-red-500 rounded-full animate-spin mb-4"></div>
          <p className={`text-gray-300 ${fontClass}`}>{langContent.loading}</p>
        </div>
      </div>
    );
  }

  if (error || slides.length === 0) {
    return (
      <div className="relative h-full bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center">
        <div className="text-center p-6">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-500/20 rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-red-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h3 className={`text-lg font-bold text-white mb-2 ${fontClass}`}>
            {error ? langContent.error : langContent.noContent}
          </h3>
          {error && (
            <button
              onClick={() => window.location.reload()}
              className={`px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors mt-2 ${fontClass}`}
            >
              {langContent.retry}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full bg-black rounded-3xl overflow-hidden shadow-2xl group"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* Main Slideshow */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => {
          const imageUrl = getImageUrl(slide.image_path);
          const isActive = index === currentSlide;

          return (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-700 ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              {/* Image with Ken Burns Effect */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={imageUrl}
                  alt={
                    currentLanguage === "en"
                      ? slide.title_en || slide.title
                      : slide.title || slide.title_en
                  }
                  className={`w-full h-full object-cover transition-transform duration-[15000ms] ease-linear ${
                    isActive ? "scale-110" : "scale-100"
                  }`}
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              {/* Slide Info Overlay */}
              <div
                className={`absolute bottom-0 left-0 right-0 p-6 transition-opacity duration-500 ${
                  showControls ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                  <h4
                    className={`text-sm font-bold text-white mb-1 ${fontClass}`}
                  >
                    {currentLanguage === "en"
                      ? slide.title_en || slide.title
                      : slide.title || slide.title_en}
                  </h4>
                  <p
                    className={`text-xs text-white/80 line-clamp-2 ${fontClass}`}
                  >
                    {currentLanguage === "en"
                      ? slide.subTitle_en || slide.subTitle
                      : slide.subTitle || slide.subTitle_en}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => handleSlideSelect(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide
                ? "w-8 bg-red-500"
                : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Navigation Controls */}
      <div
        className={`absolute inset-0 flex items-center justify-between p-4 transition-opacity duration-300 ${
          showControls ? "opacity-100" : "opacity-0"
        }`}
      >
        <button
          onClick={handlePrev}
          className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
          aria-label="Previous slide"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          onClick={handlePlayPause}
          className="w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
          aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
        >
          {isPlaying ? (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <rect x="6" y="6" width="3" height="12" rx="1" />
              <rect x="15" y="6" width="3" height="12" rx="1" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <button
          onClick={handleNext}
          className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
          aria-label="Next slide"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>

      {/* Gallery Label */}
      <div className="absolute top-4 right-4">
        <div className="bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5">
          <span className={`text-xs font-medium text-white ${fontClass}`}>
            {langContent.gallery}
          </span>
        </div>
      </div>

      {/* Current Slide Indicator */}
      <div className="absolute top-4 left-4">
        <div className="bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5">
          <span className="text-xs font-mono text-white">
            {currentSlide + 1}/{slides.length}
          </span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. OPERATING HOURS COMPONENT (Compact)
// ==========================================


const OperatingHours = ({ currentLanguage }) => {
  const fontClass = getFontClass(currentLanguage);

  // Language-specific content
  const content = {
    en: {
      quickStart: "Operating Hours",
      schedule: {
        label: "OPD & IPD",
        hours: "24/7",
        days: "24 Hours / 7 Days",
        contact: {
          label: "Contact:",
          number: "+ (855) 78 494 818",
        },
      },
    },

    km: {
      quickStart: "ពេលវេលាធ្វើការ",
      schedule: {
        label: "OPD & IPD",
        hours: "២៤/៧",
        days: "២៤ម៉ោង / ៧ថ្ងៃ",
        contact: {
          label: "ទំនាក់ទំនង៖",
          number: "+(៨៥៥) ៧៨​ ៤៩៤​ ៨១៨",
        },
      },
    },
  };

  const langContent = content[currentLanguage] || content.en;
  const { schedule } = langContent;

  // Support English and Khmer telephone numbers
  const phoneNumber = String(schedule.contact.number)
    .replace(/[០-៩]/g, (digit) =>
      String(digit.charCodeAt(0) - 0x17e0)
    )
    .replace(/[^\d+]/g, "");

  return (
    <div
      className="
        relative isolate
        h-full min-w-0
        rounded-3xl
        bg-gradient-to-br
        from-teal-100/80
        via-slate-50
        to-cyan-100/80
      "
    >

      {/* Decorative Glass Background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          overflow-hidden rounded-3xl
        "
      >
        <div className="
          absolute -top-16 -right-16
          w-48 h-48 rounded-full
          bg-cyan-300/40 blur-3xl
        " />

        <div className="
          absolute -bottom-16 -left-16
          w-56 h-56 rounded-full
          bg-teal-300/40 blur-3xl
        " />
      </div>

      {/* Main Glass Card */}
      <div
        className="
          group relative overflow-hidden
          h-full flex flex-col
          rounded-3xl
          border border-white/90
          bg-white/70
          backdrop-blur-2xl
          p-5 sm:p-6 lg:p-7
          shadow-[0_8px_32px_rgba(15,118,110,0.08)]
          hover:bg-white/85
          hover:shadow-[0_15px_40px_rgba(15,118,110,0.15)]
          transition-all duration-500
          motion-safe:hover:-translate-y-1
          motion-reduce:transition-none
        "
      >

        {/* Glass Reflection */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute top-0 inset-x-0 h-px
            bg-gradient-to-r
            from-transparent via-white to-transparent
          "
        />

        {/* Card Heading */}
        <div>

          <h3
            className={`
              text-xl sm:text-2xl
              font-bold
              text-slate-900
              leading-relaxed
              ${fontClass}
            `}
          >
            {langContent.quickStart}
          </h3>

          {/* Animated Accent Line */}
          <div
            aria-hidden="true"
            className="
              mt-3 h-[3px] w-12
              rounded-full
              bg-gradient-to-r
              from-teal-600 to-cyan-400
              group-hover:w-24
              transition-all duration-500
              motion-reduce:transition-none
            "
          />

        </div>

        {/* ========================== */}
        {/* COMBINED OPD & IPD         */}
        {/* ========================== */}

        <div
          className="
            flex-grow flex flex-col
            items-center justify-center
            text-center
            py-8 sm:py-10
          "
        >

          {/* Department Label */}
          <h4
            className={`
              text-base sm:text-lg
              font-bold
              tracking-widest
              text-teal-700
              ${fontClass}
            `}
          >
            {schedule.label}
          </h4>

          {/* Large 24/7 Typography */}
          <div
            className={`
              mt-3
              text-2xl sm:text-2xl xl:text-3xl
              font-extrabold
              leading-[1.2]
              tracking-tight
              tabular-nums
              text-teal-900
              motion-safe:group-hover:scale-105
              transition-transform duration-500
              motion-reduce:transition-none
              ${fontClass}
            `}
          >
            {schedule.hours}
          </div>

          {/* Schedule Description */}
          <p
            className={`
              mt-3
              text-sm sm:text-base
              font-medium
              text-slate-700
              leading-relaxed
              ${fontClass}
            `}
          >
            {schedule.days}
          </p>

        </div>

        {/* ========================== */}
        {/* CONTACT INFORMATION        */}
        {/* ========================== */}

        <div
          className="
            mt-auto pt-5
            border-t border-teal-900/10
            text-center
          "
        >

          {/* Contact Label */}
          <p
            className={`
              text-sm
              font-medium
              text-slate-600
              mb-2
              leading-relaxed
              ${fontClass}
            `}
          >
            {schedule.contact.label}
          </p>

          {/* Click-to-call Number */}
          <a
            href={`tel:${phoneNumber}`}
            className={`
              inline-block
              text-lg sm:text-xl
              font-bold
              text-teal-800
              hover:text-cyan-700
              hover:underline
              underline-offset-4
              leading-relaxed
              tabular-nums
              break-words
              cursor-pointer
              transition-colors duration-300
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-teal-500
              rounded-sm
              ${fontClass}
            `}
          >
            {schedule.contact.number}
          </a>

        </div>

      </div>

    </div>
  );
};

// ==========================================
// 4. MAIN DENTISTRY HERO COMPONENT (NEW LAYOUT)
// ==========================================

const DentistryHero = ({ currentLanguage, onLanguageChange }) => {
  const fontClass = getFontClass(currentLanguage);

  // Language-specific content for the hero section
  const heroContent = {
    en: {
      title: "Department Of ",
      titleHighlight: " Oral Maxillofacial Surgery and Dentistry",
      description:
        "Department of Oral Maxillofacial Surgery and Dentistry typically provides a wide range of services related to the dental diagnosis, surgical treatment, and management of various conditions affecting the mouth, jaws, face, neck, facial traumatize, oral cancer, tumor on the oral cavity, etc.",
      description2:
        "Department of Oral Maxillofacial Surgery and Dentistry comprises a strong team of doctors from subspecialties to treat all types of dental disease: They were all trained at over sea [Thailand, South Korea, Taiwan, United Kingdom, American].", 
        description3:
        "Provides the best facilities and services to your patients with 18 beds of patients room, 01 VIP room, 08 dental chair, X-Ray room, Dentistry room, Consultations rooms, Implant Room etc",
        description4:
        "Human resource and Education: With University of Health Science (UHS), Institute of Health Science by RCAF, Norton University (NU), Université Laval in Quebec (Canada), Dental Students have been trained every year in our specialized facilities.",
    },
    
    km: {
      title: "ផ្នែក",
      titleHighlight: " វះកាត់មុខមាត់-ឆ្អឹងថ្គាម និងជំងឺមាត់ធ្មេញ",
      description:
        "ផ្នែកវះកាត់មុខមាត់ ឆ្អឹងថ្គាម និងជំងឺមាត់ធ្មេញ ជាធម្មតាបានផ្តល់នូវសេវាកម្មជាច្រើនដែលទាក់ទងនឹងការធ្វើ រោគវិនិច្ឆ័យជំងឺមាត់ធ្មេញ ការព្យាបាលវះកាត់ និងបច្ចេកទេសព្យាបាលផ្សេងៗដែលប៉ះពាល់ដល់មាត់ធ្មេញ ឆ្អឹងថ្គាម មុខ ក របួសផ្ទៃមុខ មហារីកមាត់ ដុំសាច់នៅក្នុងមាត់ជាដើម។ ល។",
        description2:
        "ផ្នែកវះកាត់មុខមាត់ ឆ្អឹងថ្គាម និងជំងឺមាត់ធ្មេញ មានក្រុមទន្តបណ្ឌិត ជំនាញ និងបានបញ្ចប់កម្មសិក្សាពីក្រៅប្រទេស៖ គ្រូពេទ្យព្យាបាលទាំងអស់ត្រូវបានបណ្តុះបណ្តាលនៅ [ប្រទេសថៃ កូរ៉េខាងត្បូង តៃវ៉ាន់ ចក្រភពអង់គ្លេស អាមេរិក]",
        description3:
        "មានគ្រឿងបរិក្ខារ និងសេវាកម្មដ៏ល្អ ទំនើបបំផុត ដើម្បីផ្តល់ការព្យាបាលដល់អ្នកជំងឺ ជាមួយនឹងគ្រែអ្នកជំងឺ ១៨ បន្ទប់, បន្ទប់ VIP ១បន្ទប់ កៅអីធ្មេញសម្រាប់ព្យាបាលចំនួន០៨គ្រឿង, បន្ទប់ថតរូបភាពទន្តសាស្រ្ត, បន្ទប់ព្យាបាលធ្មេញ, បន្ទប់ពិគ្រោះជំងឺ, និងបន្ទប់ដាំបង្គោលក្នុងឆ្អឹង ជាដើម",
        description4:
        "ធនធានមនុស្ស និងការអប់រំ៖ ជាមួយសាកលវិទ្យាល័យវិទ្យាសាស្ត្រសុខាភិបាល (UHS), វិទ្យាស្ថានវិទ្យាសាស្ត្រសុខាភិបាលដោយ RCAF, សាកលវិទ្យាល័យន័រតុន (NU), សាកលវិទ្យាល័យ Laval ក្នុងទីក្រុងកេបិច (កាណាដា), និស្សិតទន្តសាស្ត្រត្រូវបានបណ្តុះបណ្តាលជារៀងរាល់ឆ្នាំនៅក្នុងកន្លែងឯកទេសរបស់យើង",
    },
  };

  const langContent = heroContent[currentLanguage] || heroContent.en;

  return (
    <div className="relative bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden">
      {/* Main Content Section */}
      <div className="relative">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-red-50 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-50 to-transparent rounded-full blur-3xl"></div>

        {/* Main Content Layout with max-width 7xl */}
        <div className="mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 xl:py-24">
          {/* TOP SECTION - FULL WIDTH DESCRIPTION TEXT */}
          <div className="mb-16">
            {/* Department Title with Badge */}
            <div className="space-y-6 mb-12">
              <div className="inline-flex items-center gap-3">
                <div className="relative">
                  <div className="w-4 h-4 bg-blue-500 rounded-full animate-ping"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full"></div>
                </div>
                <span
                  className={`text-sm font-semibold tracking-wider uppercase text-blue-600 ${fontClass}`}
                >
                  {currentLanguage === "en"
                    ? "Specialized Center"
                    : "មជ្ឈមណ្ឌលឯកទេស"}
                </span>
              </div>

              <h1
                className={`text-xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight ${fontClass}`}
              >
                {langContent.title}{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                    {langContent.titleHighlight}
                  </span>
                  <span className="absolute -bottom-2 left-0 w-full h-2 bg-red-100 blur-sm rounded-full"></span>
                </span>
              </h1>

              <div className="w-24 h-1.5 bg-gradient-to-r from-red-500 to-blue-600 rounded-full"></div>
            </div>

            {/* Full Width Description Text */}
            <div className="space-y-8">
              <div className="relative">
                <span className="absolute left-3">•</span>
                <p
                  className={`text-md lg:text-lg md:text-lg text-gray-700 leading-relaxed ${fontClass} pl-8`}
                >
                  {langContent.description}
                  
                </p>
              </div>
            </div>
            <div className="space-y-8 mt-6">
              <div className="relative">
                <span className="absolute left-3">•</span>
                <p
                  className={`text-md lg:text-lg md:text-lg text-gray-700 leading-relaxed ${fontClass} pl-8`}
                >
                  {langContent.description2}
                  
                </p>
              </div>
            </div>
            <div className="space-y-8 mt-6">
              <div className="relative">
                <span className="absolute left-3">•</span>
                <p
                  className={`text-md lg:text-lg md:text-lg text-gray-700 leading-relaxed ${fontClass} pl-8`}
                >
                  {langContent.description3}
                  
                </p>
              </div>
            </div>
            <div className="space-y-8 mt-6">
              <div className="relative">
                <span className="absolute left-3">•</span>
                <p
                  className={`text-md lg:text-lg md:text-lg text-gray-700 leading-relaxed ${fontClass} pl-8`}
                >
                  {langContent.description4}
                  
                </p>
              </div>
            </div>
          </div>

          {/* BOTTOM SECTION - IMAGE & OPERATING HOURS IN SAME ROW WITH DIFFERENT SIZES */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* LARGER IMAGE SLIDESHOW - Takes 3 columns */}
            <div className="lg:col-span-3">
              <div className="relative h-[200px] lg:h-[500px] md:h-[400px] rounded-lg overflow-hidden shadow-2xl">
                <div className="absolute -inset-4 bg-gradient-to-br from-red-100 via-transparent to-blue-100 rounded-3xl blur-xl"></div>
                <div className="relative h-full">
                  <CompactImageSlideshow currentLanguage={currentLanguage} />
                </div>
              </div>
            </div>

            {/* SMALLER OPERATING HOURS - Takes 1 column */}
            <div className="lg:col-span-1">
              <div className="h-full">
                <OperatingHours currentLanguage={currentLanguage} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DentistryHero;
