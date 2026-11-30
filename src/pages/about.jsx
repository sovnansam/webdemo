import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useInView } from "react-intersection-observer";
import { useLanguage } from '../contexts/LanguageContext';
import hero1 from "../images/hero/hero4.jpg";
import hero2 from "../images/hero/hero2.jpg";
import hero3 from "../images/hero/hero3.jpg";
import Hospital from "../images/Banner_about.png";
import Footer from "../components/footer";
import ScrollToTopButton from "../contexts/scrollTop";

const AnimatedSection = ({ children, className = "", delay = 0 }) => {
  const reduceMotion = useReducedMotion();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={inView || reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const About = () => {
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    sessionStorage.removeItem("cardiology_service_last_selected");
  }, []);
  // Use language context instead of local state
  const { currentLanguage, isKhmer, isEnglish } = useLanguage();

  // Apply font based on language
  useEffect(() => {
    if (currentLanguage === "km") {
      // Apply Khmer font to body
      document.body.style.fontFamily = "'Battambang', 'Khmer OS', system-ui, sans-serif";
      document.body.style.unicodeBidi = 'plaintext';
    } else {
      // Reset to default font for English
      document.body.style.fontFamily = '';
      document.body.style.unicodeBidi = '';
    }

    return () => {
      // Cleanup on unmount
      document.body.style.fontFamily = '';
      document.body.style.unicodeBidi = '';
    };
  }, [currentLanguage]);


  // Add scroll event listener to show/hide scroll to top button
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (!hash) return;

      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else {
        // Retry after mount
        setTimeout(scrollToHash, 300);
      }
    };

    scrollToHash();
  }, []);


  // Hospital Statistics Data
  const hospitalStats = [
    { number: "500+", label: { en: "Medical Staff", km: "បុគ្គលិកវេជ្ជសាស្ត្រ" } },
    { number: "30+", label: { en: "Specialties", km: "ឯកទេស" } },
    { number: "50,000+", label: { en: "Patients Yearly", km: "អ្នកជំងឺក្នុងមួយឆ្នាំ" } },
    { number: "24/7", label: { en: "Emergency Service", km: "សេវាកម្មភ្លាមៗ" } }
  ];

  // Hospital History & Achievements
  const hospitalHistory = [
    {
      year: "1992",
      title: { en: "Hospital Foundation", km: "ការបង្កើតមន្ទីរពេទ្យ" },
      description: {
        en: "Established as a symbol of friendship between Cambodia and Soviet Union",
        km: "បានបង្កើតឡើងជានិមិត្តសញ្ញានៃមិត្តភាពរវាងកម្ពុជា និងសូវៀត"
      }
    },
    {
      year: "2000",
      title: { en: "Modernization Program", km: "កម្មវិធីទំនើបភាព" },
      description: {
        en: "Major renovation and equipment upgrade to meet international standards",
        km: "ការកែលម្អធំ និងធ្វើឱ្យទំនើបឧបករណ៍ដើម្បីបំពេញតាមស្តង់ដារអន្តរជាតិ"
      }
    },
    {
      year: "2010",
      title: { en: "Teaching Hospital Status", km: "ស្ថានភាពមន្ទីរពេទ្យបង្រៀន" },
      description: {
        en: "Recognized as a premier teaching hospital for medical education",
        km: "ទទួលស្គាល់ជាមន្ទីរពេទ្យបង្រៀនដ៏ល្អឥតខ្ចោះសម្រាប់ការអប់រំវេជ្ជសាស្ត្រ"
      }
    },
    {
      year: "2020",
      title: { en: "COVID-19 Response Center", km: "មជ្ឈមណ្ឌលតបតរ COVID-19" },
      description: {
        en: "Designated as main COVID-19 treatment center in Phnom Penh",
        km: "ត្រូវបានកំណត់ជាមជ្ឈមណ្ឌលព្យាបាល COVID-19 ចម្បងនៅក្នុងរាជធានីភ្នំពេញ"
      }
    },
    {
      year: "2020",
      title: { en: "COVID-19 Response Center", km: "មជ្ឈមណ្ឌលតបតរ COVID-19" },
      description: {
        en: "Designated as main COVID-19 treatment center in Phnom Penh",
        km: "ត្រូវបានកំណត់ជាមជ្ឈមណ្ឌលព្យាបាល COVID-19 ចម្បងនៅក្នុងរាជធានីភ្នំពេញ"
      }
    },
    {
      year: "2020",
      title: { en: "COVID-19 Response Center", km: "មជ្ឈមណ្ឌលតបតរ COVID-19" },
      description: {
        en: "Designated as main COVID-19 treatment center in Phnom Penh",
        km: "ត្រូវបានកំណត់ជាមជ្ឈមណ្ឌលព្យាបាល COVID-19 ចម្បងនៅក្នុងរាជធានីភ្នំពេញ"
      }
    },
    {
      year: "2020",
      title: { en: "COVID-19 Response Center", km: "មជ្ឈមណ្ឌលតបតរ COVID-19" },
      description: {
        en: "Designated as main COVID-19 treatment center in Phnom Penh",
        km: "ត្រូវបានកំណត់ជាមជ្ឈមណ្ឌលព្យាបាល COVID-19 ចម្បងនៅក្នុងរាជធានីភ្នំពេញ"
      }
    },
    {
      year: "2020",
      title: { en: "COVID-19 Response Center", km: "មជ្ឈមណ្ឌលតបតរ COVID-19" },
      description: {
        en: "Designated as main COVID-19 treatment center in Phnom Penh",
        km: "ត្រូវបានកំណត់ជាមជ្ឈមណ្ឌលព្យាបាល COVID-19 ចម្បងនៅក្នុងរាជធានីភ្នំពេញ"
      }
    },
    {
      year: "2020",
      title: { en: "COVID-19 Response Center", km: "មជ្ឈមណ្ឌលតបតរ COVID-19" },
      description: {
        en: "Designated as main COVID-19 treatment center in Phnom Penh",
        km: "ត្រូវបានកំណត់ជាមជ្ឈមណ្ឌលព្យាបាល COVID-19 ចម្បងនៅក្នុងរាជធានីភ្នំពេញ"
      }
    },

  ];

  // Medical Departments Data
  const medicalDepartments = [
    {
      name: { en: "Cardiology", km: "ជំងឺបេះដូង" },
      icon: "❤️",
      description: {
        en: "Comprehensive heart care and cardiovascular treatments",
        km: "ការថែទាំបេះដូង និងជំងឺបេះដូងពេញលេញ"
      }
    },
    {
      name: { en: "Neurology", km: "ប្រព័ន្ធប្រសាទ" },
      icon: "🧠",
      description: {
        en: "Advanced neurological diagnosis and treatment",
        km: "ការវាយតម្លៃ និងការព្យាបាលប្រព័ន្ធប្រសាទទំនើប"
      }
    },
    {
      name: { en: "Pediatrics", km: "ជំងឺកុមារ" },
      icon: "👶",
      description: {
        en: "Specialized care for children and infants",
        km: "ការថែទាំឯកទេសសម្រាប់កុមារ និងទារក"
      }
    },
    {
      name: { en: "Orthopedics", km: "ឆ្អឹង និងគ្រោះថ្នាក់" },
      icon: "🦴",
      description: {
        en: "Bone, joint, and musculoskeletal treatments",
        km: "ការព្យាបាលឆ្អឹង របុំឆ្អឹង និងគ្រោះថ្នាក់"
      }
    },
    {
      name: { en: "Oncology", km: "ជំងឺមហារីក" },
      icon: "🎗️",
      description: {
        en: "Cancer diagnosis, treatment, and care",
        km: "ការវាយតម្លៃ ការព្យាបាល និងការថែទាំជំងឺមហារីក"
      }
    },
    {
      name: { en: "Emergency Medicine", km: "វេជ្ជសាស្ត្រសង្គ្រោះបន្ទាន់" },
      icon: "🚑",
      description: {
        en: "24/7 emergency and critical care services",
        km: "សេវាកម្មសង្គ្រោះបន្ទាន់ និងថែទាំសំខាន់ ២៤/៧"
      }
    }
  ];

  // Updated Doctors Data with Avatar Links


  return (
    <>
      <div className="pt-16">
        {/* Hero Section */}
        <AnimatedSection className="bg-gradient-to-br from-sky-50 via-white to-blue-50 flex items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-100 rounded-full -translate-y-1/2 translate-x-1/2 opacity-70"></div>
          <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-teal-100 rounded-full translate-y-1/2 -translate-x-1/2 opacity-60"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
              <div className="flex flex-col justify-center space-y-5 sm:space-y-6 h-full">
                <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm text-blue-700 px-5 py-3 rounded-2xl text-sm font-medium border border-blue-100 shadow-sm w-fit mx-auto lg:mx-0">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  <span className="font-medium text-sm sm:text-base">
                    {currentLanguage === "en" ? "Trusted Healthcare Since 1992" : "សេវាកម្មសុខភាពដែលទុកចិត្តចាប់ពីឆ្នាំ ១៩៩២"}
                  </span>
                </div>

                <div className="space-y-6 text-center lg:text-left">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-[1.45] tracking-tight">
                    <span className="block">
                      {currentLanguage === "en" ? "Khmer-Soviet Friendship Hospital" : "មន្ទីរពេទ្យមិត្តភាពខ្មែរសូវៀត"}
                    </span>
                  </h1>
                </div>

                <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
                  <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                    {currentLanguage === "en"
                      ? "Khmer Soviet Friendship Hospital is a premier tertiary hospital dedicated to exceptional patient care, medical education, and innovative research. We offer comprehensive specialized services across all major medical disciplines."
                      : "មន្ទីរពេទ្យមិត្តភាពខ្មែរសូវៀត គឺជាមន្ទីរពេទ្យកម្រិតឧត្តមសិក្សាដែលផ្តោតលើការថែទាំអ្នកជំងឺដ៏ល្អឥតខ្ចោះ ការអប់រំវេជ្ជសាស្ត្រ និងការស្រាវជ្រាវថ្មី។ យើងផ្តល់សេវាកម្មឯកទេសពេញលេញនៅគ្រប់ផ្នែកវេជ្ជសាស្ត្រសំខាន់ៗ។"}
                  </p>
                </div>

                {/* Hospital Statistics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 pt-3">
                  {hospitalStats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <p className="text-2xl lg:text-3xl font-bold text-blue-600 mb-1">{stat.number}</p>
                      <p className="text-xs sm:text-sm text-slate-600 font-medium leading-[1.65]">
                        {currentLanguage === "en" ? stat.label.en : stat.label.km}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center h-full">
                <div className="relative w-full max-w-2xl">
                  <div className="rounded-2xl sm:rounded-3xl shadow-lg overflow-hidden bg-white border border-slate-200">
                    <img
                      src={Hospital}
                      alt="Khmer-Soviet Friendship Hospital"
                      className="block w-full h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Even More Compact with Maximum Text Space */}
        <AnimatedSection className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-[1.45] tracking-tight mb-4">
                {currentLanguage === "en" ? "Our History & Legacy" : "ប្រវត្តិ និងមរតករបស់យើង"}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-[1.85] max-w-3xl mx-auto">
                {currentLanguage === "en"
                  ? "Three decades of excellence in healthcare and medical education"
                  : "បីទសវត្សរ៍នៃឧត្តមភាពក្នុងការថែទាំសុខភាព និងការអប់រំវេជ្ជសាស្ត្រ"}
              </p>
            </div>

            <div className="relative">
              {/* Main Timeline line */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-200 h-full"></div>

              {/* Mobile: Single column */}
              <div className="md:hidden space-y-8">
                {hospitalHistory.map((item, index) => (
                  <div key={index} className="flex justify-center">
                    <div className="w-full max-w-xl">
                      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300 text-center">
                        <div className="text-blue-700 text-base sm:text-lg font-semibold mb-2 tabular-nums">{item.year}</div>
                        <h3 className="text-base sm:text-lg font-semibold text-slate-900 leading-[1.65] mb-2">
                          {currentLanguage === "en" ? item.title.en : item.title.km}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                          {currentLanguage === "en" ? item.description.en : item.description.km}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop: Ultra Compact with Maximum Text Space */}
              <div className="hidden md:block">
                <div className="space-y-8">
                  {Array.from({ length: Math.ceil(hospitalHistory.length / 2) }).map((_, rowIndex) => (
                    <div key={rowIndex} className="relative flex items-center justify-between">

                      {/* Left Item */}
                      <div className="w-[48%] relative">
                        {/* Minimal curved connection */}
                        <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
                          <div className="w-6 h-4 border-t-2 border-r-2 border-blue-300 rounded-tr-md"></div>
                        </div>

                        <div className="bg-white p-5 lg:p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300 text-right mr-8"> {/* Minimal margin */}
                          <div className="text-blue-700 text-base sm:text-lg font-semibold mb-2 tabular-nums">
                            {hospitalHistory[rowIndex * 2]?.year}
                          </div>
                          <h3 className="text-base sm:text-lg font-semibold text-slate-900 leading-[1.65] mb-2">
                            {currentLanguage === "en"
                              ? hospitalHistory[rowIndex * 2]?.title.en
                              : hospitalHistory[rowIndex * 2]?.title.km}
                          </h3>
                          <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                            {currentLanguage === "en"
                              ? hospitalHistory[rowIndex * 2]?.description.en
                              : hospitalHistory[rowIndex * 2]?.description.km}
                          </p>
                        </div>
                      </div>

                      {/* Center Timeline Dot */}
                      <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg z-20"></div>

                      {/* Right Item */}
                      <div className={`w-[48%] relative ${hospitalHistory[rowIndex * 2 + 1] ? "" : "invisible"}`}>
                        {/* Minimal curved connection */}
                        <div className="absolute left-0 top-1/2 transform -translate-y-1/2">
                          <div className="w-6 h-4 border-t-2 border-l-2 border-blue-300 rounded-tl-md"></div>
                        </div>

                        <div className="bg-white p-5 lg:p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300 text-left ml-8"> {/* Minimal margin */}
                          <div className="text-blue-700 text-base sm:text-lg font-semibold mb-2 tabular-nums">
                            {hospitalHistory[rowIndex * 2 + 1]?.year}
                          </div>
                          <h3 className="text-base sm:text-lg font-semibold text-slate-900 leading-[1.65] mb-2">
                            {currentLanguage === "en"
                              ? hospitalHistory[rowIndex * 2 + 1]?.title.en
                              : hospitalHistory[rowIndex * 2 + 1]?.title.km}
                          </h3>
                          <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                            {currentLanguage === "en"
                              ? hospitalHistory[rowIndex * 2 + 1]?.description.en
                              : hospitalHistory[rowIndex * 2 + 1]?.description.km}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
        {/* Modern Mission, Vision & Values Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-60"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-100 rounded-full translate-x-1/3 translate-y-1/3 opacity-40"></div>
          <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-indigo-100 rounded-full opacity-30"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Section Header */}
            <AnimatedSection delay={0.1}>
              <div className="text-center mb-10 sm:mb-14">
                <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-200">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  {currentLanguage === "en" ? "Our Foundation" : "មូលដ្ឋានគ្រឹះរបស់យើង"}
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-[1.45] tracking-tight mb-4">
                  {currentLanguage === "en" ? "Our Mission, Vision " : "ចក្ខុវិស័យ បេសកកម្ម "}
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    {currentLanguage === "en" ? "Values" : "និងគុណតម្លៃ"}
                  </span>
                </h2>

              </div>
            </AnimatedSection>

            {/* Vision - Text Left, Image Right */}
            <AnimatedSection delay={0.3}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 lg:mb-16">
                {/* Text on Left */}
                <div className="space-y-6 lg:order-1 order-2">
                  <div className="flex items-center gap-3 text-xl sm:text-2xl font-bold text-slate-900 leading-[1.55]">
                    <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                      </svg>
                    </div>
                    {currentLanguage === "en" ? "Our Vision" : "ចក្ខុវិស័យរបស់យើង"}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-[1.55]">
                    {currentLanguage === "en"
                      ? "Leading Medical Excellence in Cambodia and Beyond"
                      : "ដឹកនាំភាពអស្ចារ្យវេជ្ជសាស្ត្រនៅកម្ពុជា"}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                    {currentLanguage === "en"
                      ? "To transform Khmer-Soviet Friendship Hospital (KSFH) into a leading national public hospital in Cambodia, equipped with the latest technology and with the highest academic (Academy) standing in medicine, in providing excellent healthcare for all."
                      : "ប្រែក្លាយមន្ទីរពេទ្យមិត្តភាពខ្មែរ-សូវៀត (មមខស) ទៅជាមន្ទីរពេទ្យរដ្ឋថ្នាក់ជាតិ ឈានមុខគេក្នុងប្រទេសកម្ពុជាប្រកបដោយបច្ចេកវិទ្យាថ្មីៗ និងមានលក្ខណៈអាខេដឺមី(Academy) ខ្ពស់បំផុតផ្នែកវេជ្ជសាស្ត្រក្នុងការផ្តល់សេវាថែទាំសុខភាពដ៏ល្អប្រសើរសម្រាប់ទាំងអស់គ្នា។ "}
                  </p>


                </div>

                {/* Image on Right */}
                <motion.div
                  className="relative group lg:order-2 order-1"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-white">
                    <img
                      src={hero2}
                      alt={currentLanguage === "en" ? "Hospital Vision" : "ចក្ខុវិស័យមន្ទីរពេទ្យ"}
                      className="block w-full h-auto object-contain"
                    />
                    <div className="bg-white text-blue-700 px-4 py-3 text-sm font-semibold border-t border-slate-200">
                      {currentLanguage === "en" ? "Our Vision" : "ចក្ខុវិស័យរបស់យើង"}
                    </div>
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-cyan-100 rounded-full opacity-60"></div>
                </motion.div>
              </div>
            </AnimatedSection>


            {/* Mission - Image Left, Text Right */}
            <AnimatedSection delay={0.2}>
              <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 lg:mb-16">
                {/* Soft Ambient Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl -z-10"
                />

                {/* Image Column (5 cols on lg) */}
                <motion.div
                  className="relative group"
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                >
                  <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-white">
                    <img
                      src={hero1}
                      alt={
                        currentLanguage === "en"
                          ? "Medical Mission"
                          : "បេសកកម្មវេជ្ជសាស្ត្រ"
                      }
                      className="block w-full h-auto object-contain"
                      loading="lazy"
                    />


                    {/* Top Badge */}
                    <div className="flex items-center gap-2 bg-white text-blue-700 px-4 py-3 text-sm font-semibold border-t border-slate-200">
                      <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                      <span>{currentLanguage === "en" ? "Mission" : "បេសកកម្ម"}</span>
                    </div>


                  </div>

                  {/* Decorative Corner Frame */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -bottom-4 -right-4 w-28 h-28 rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-100 -z-10"
                  />
                </motion.div>

                {/* Text Column (7 cols on lg) */}
                <div className="space-y-5">
                  {/* Eyebrow Badge */}
                  <div className="flex items-center gap-3 text-xl sm:text-2xl font-bold text-slate-900 leading-[1.55]">
                    <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shrink-0">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                    <span>
                      {currentLanguage === "en" ? "Our Mission" : "បេសកកម្មរបស់យើង"}
                    </span>
                  </div>



                  {/* Styled Pillars */}
                  <div className="space-y-3.5 pt-1">
                    {[
                      {
                        en: "To provide healthcare and treatment services to all citizens that are timely, safe, of high quality and effective, delivered with equity and with modern technology.",
                        km: "ផ្តល់សេវាថែទាំព្យាបាលសុខភាពជូនប្រជាពលរដ្ឋទាំងអស់ទាន់ពេលវាលា មានសុវត្ថិភាព គុណភាពខ្ពស់ និងប្រសិទ្ធភាព ប្រកបដោយសមធម៌ ជាមួយនឹងបច្ចេកវិទ្យាទំនើប។",
                      },
                      {
                        en: "To train medical doctors, specialist doctors including senior specialists, and hospital staff at every level, in both technical fields and public health, to an advanced international standard.",
                        km: "បណ្តុះបណ្តាលវេជ្ជបណ្ឌិត វេជ្ជបណ្ឌិតឯកទេសរួមទាំងឯកទេសជាន់ខ្ពស់ និងបុគ្គលិកមន្ទីរពេទ្យគ្រប់កម្រិត ទាំងបច្ចេកទេសនិងសុខភាពសាធារណៈឲ្យមានលក្ខណៈជឿនលឿនលំដាប់អន្តរជាតិ។",
                      },
                      {
                        en: "To strengthen and transform Khmer-Soviet Friendship Hospital into a leading hospital in medical research and new discoveries (Innovation), in both healthcare service delivery and public health.",
                        km: "ពង្រឹងនិងប្រែក្លាយមន្ទីរពេទ្យមិត្តភាពខ្មែរ-សូវៀតទៅជាមន្ទីរពេទ្យឈានមុខគេផ្នែកស្រាវជ្រាវវេជ្ជសាស្ត្រ និងរបកគំហើញថ្មីៗ (Innovation) ទាំងផ្នែកផ្តល់សេវាថែទាំសុខភាព និងសុខភាពសាធារណៈ។",
                      },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="group/item flex items-start gap-4 p-4 rounded-2xl bg-white/90 hover:bg-blue-50/70 border border-slate-200/75 hover:border-blue-200 shadow-2xs hover:shadow-md transition-all duration-200"
                      >
                        <span className="w-7 h-7 mt-0.5 rounded-xl bg-blue-100 group-hover/item:bg-blue-600 text-blue-700 group-hover/item:text-white font-bold text-xs flex items-center justify-center shrink-0 transition-colors duration-200">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm sm:text-base text-slate-600 leading-[1.85] group-hover/item:text-slate-900 break-words transition-colors motion-reduce:transition-none">
                          {currentLanguage === "en" ? item.en : item.km}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>



            {/* Our Values - Hero & Description List */}
            <AnimatedSection delay={0.4}>
              <section
                id="our-values"
                className="pt-2 sm:pt-4"
              >
                <div className="w-full">

                  {/* ============================= */}
                  {/* HERO IMAGE                    */}
                  {/* ============================= */}


                  {/* Our Values - Clear Hero Image */}

                  <div className="mb-8 sm:mb-10">

                    {/* Section Heading */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className="text-center max-w-3xl mx-auto mb-8"
                    >



                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-[1.55]">
                        {currentLanguage === "en"
                          ? "Our Values"
                          : "គុណតម្លៃរបស់យើង"}
                      </h3>



                    </motion.div>

                    {/* Clear Full-Width Hero Image */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      className="
      group relative overflow-hidden
      rounded-2xl sm:rounded-3xl
      border border-slate-200
      bg-white
      shadow-sm
    "
                    >

                      <img
                        src={hero3}
                        alt={
                          currentLanguage === "en"
                            ? "Khmer-Soviet Friendship Hospital"
                            : "មន្ទីរពេទ្យមិត្តភាពខ្មែរ-សូវៀត"
                        }
                        loading="lazy"
                        decoding="async"
                        className="
        block w-full h-auto
        object-contain
        transition-transform
        duration-700 ease-out

        motion-reduce:transition-none
      "
                      />

                    </motion.div>

                  </div>


                  {/* ============================= */}
                  {/* VALUES DESCRIPTION LIST       */}
                  {/* ============================= */}

                  <div className="max-w-5xl mx-auto mt-8 sm:mt-10">

                    {/* Introduction */}
                    <div className="mb-6 sm:mb-8">
                      <h4 className="text-xl sm:text-2xl font-bold text-slate-900 leading-[1.55]">
                        {currentLanguage === "en"
                          ? "Khmer-Soviet Friendship Hospital upholds the following values:"
                          : "មន្ទីរពេទ្យមិត្តភាពខ្មែរ-សូវៀត ប្រកាន់យកគុណតម្លៃដូចខាងក្រោម៖"}
                      </h4>
                    </div>

                    {/* Values List */}
                    <ol className="m-0 list-none p-0 divide-y divide-slate-200">

                      {[
                        {
                          id: "01",
                          title: {
                            en: "Trust",
                            km: "ទំនុកចិត្ត"
                          },
                          description: {
                            en: "Providing healthcare with dignity and compassion, guided by comprehensive professional ethics.",
                            km: "ផ្តល់ការថែទាំសុខភាពដោយភាពថ្លៃថ្នូរ និងសេចក្តីសន្តោសប្រកបដោយក្រមសីលធម៌ វិជ្ជាជីវៈគ្រប់ជ្រុងជ្រោយ។"
                          },
                          icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        },
                        {
                          id: "02",
                          title: {
                            en: "Integrity",
                            km: "សុចរិតភាព"
                          },
                          description: {
                            en: "Communicating with transparency and honesty with patients, clients, caregivers and their family members, and with medical teams at every level.",
                            km: "ប្រាស្រ័យទាក់ទងដោយតម្លាភាព និងស្មោះត្រង់ជាមួយអ្នកជំងឺ អតិថិជន អ្នកថែទាំជំងឺ និងសមាជិកគ្រួសាររបស់គាត់ និងក្រុមគ្រូពេទ្យលំដាប់ថ្នាក់។"
                          },
                          icon: "M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                        },
                        {
                          id: "03",
                          title: {
                            en: "Quality",
                            km: "គុណភាព"
                          },
                          description: {
                            en: "Providing healthcare services in line with national standards that are up to date and of the highest level.",
                            km: "ផ្តល់សេវាថែទាំសុខភាពស្របតាមបទដ្ឋានជាតិដែលទាន់សម័យ និងប្រសើរបំផុត។"
                          },
                          icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                        },
                        {
                          id: "04",
                          title: {
                            en: "Innovation",
                            km: "នវានុវត្តន៍"
                          },
                          description: {
                            en: "Providing advanced, modern and up-to-date healthcare services, as in developed countries, to ensure effective, scientifically based treatment.",
                            km: "ផ្តល់សេវាថែទាំសុខភាព ដែលមានលក្ខណៈជឿនលឿនថ្មីៗទាន់សម័យ ដូចប្រទេសជឿនលឿននានាដើម្បីធានាប្រសិទ្ធភាពនៃការព្យាបាលតាមលក្ខណៈវិទ្យាសាស្ត្រ។"
                          },
                          icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l.707.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                        },
                        {
                          id: "05",
                          title: {
                            en: "Collaboration",
                            km: "កិច្ចសហការ"
                          },
                          description: {
                            en: "Working as a united team, including in partnership with public and private institutions, training and research institutions, and national and international organisations working in the health sector.",
                            km: "ធ្វើការងារជាក្រុមសហភាតរៈ រួមទាំងភាពជាដៃគូជាមួយគ្រឹះស្ថានសាធារណៈឯកជន គ្រឹះស្ថានបណ្តុះបណ្តាលស្រាវជ្រាវ ក៏ដូចជាអង្គការជាតិ-អន្តរជាតិនានាដែលធ្វើការក្នុងវិស័យសុខាភិបាល។"
                          },
                          icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        }

                      ].map((value, index) => (

                        <motion.li
                          key={value.id}
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.15 }}
                          transition={{
                            duration: 0.4,
                            delay: index * 0.07
                          }}
                          className="
                group relative
                flex items-start
                gap-4 sm:gap-6
                px-3 sm:px-5
                py-4 sm:py-5
                rounded-xl
                hover:bg-slate-50
                transition-colors duration-300
                motion-reduce:transition-none
              "
                        >

                          {/* Hover Accent Line */}
                          <span className="
                absolute left-0 top-5 bottom-5
                w-[3px] rounded-full
                bg-blue-600
                opacity-0 scale-y-50
                group-hover:opacity-100
                group-hover:scale-y-100
                transition-all duration-300
                motion-reduce:transition-none
              " />

                          {/* Animated Icon */}
                          <div
                            aria-hidden="true"
                            className="
                  flex shrink-0
                  items-center justify-center
                  w-11 h-11 sm:w-14 sm:h-14
                  rounded-xl
                  bg-blue-50 text-blue-600
                  border border-blue-100
                  group-hover:bg-blue-600
                  group-hover:text-white
                  group-hover:border-blue-600
                  group-hover:shadow-lg
                  group-hover:shadow-blue-500/20
                  motion-safe:group-hover:scale-105
                  motion-safe:group-hover:-rotate-3
                  transition-all duration-300
                  motion-reduce:transition-none
                "
                          >
                            <svg
                              className="w-5 h-5 sm:w-6 sm:h-6"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.7"
                                d={value.icon}
                              />
                            </svg>
                          </div>

                          {/* Title & Description */}
                          <div className="
                flex-1 min-w-0
                motion-safe:group-hover:translate-x-1
                transition-transform duration-300
                motion-reduce:transition-none
              ">
                            <h5 className="text-base sm:text-lg font-semibold text-slate-900 leading-[1.65] mb-1 group-hover:text-blue-700 transition-colors duration-300 motion-reduce:transition-none">
                              {currentLanguage === "en"
                                ? value.title.en
                                : value.title.km}
                            </h5>

                            <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                              {currentLanguage === "en"
                                ? value.description.en
                                : value.description.km}
                            </p>
                          </div>

                          {/* Item Number */}
                          <span
                            aria-hidden="true"
                            className="
                  hidden sm:block
                  shrink-0
                  text-xl lg:text-2xl
                  font-light tabular-nums
                  text-slate-300
                  group-hover:text-blue-500
                  transition-colors duration-300
                  motion-reduce:transition-none
                "
                          >
                            {value.id}
                          </span>

                        </motion.li>
                      ))}
                    </ol>
                  </div>
                </div>
              </section>
            </AnimatedSection>

          </div>
        </section>

        {/* Hospital Facilities Section */}
        <AnimatedSection className="relative overflow-hidden bg-slate-50/70 py-12 sm:py-16 lg:py-20">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Section Heading */}
            <div className="text-center mb-10">

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-[1.45] tracking-tight mb-4">
                {currentLanguage === "en"
                  ? "World-Class Facilities"
                  : "បរិក្ខារល្អឥតខ្ចោះ"}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-[1.85] max-w-3xl mx-auto">
                {currentLanguage === "en"
                  ? "State-of-the-art medical equipment and comfortable patient facilities"
                  : "ឧបករណ៍វេជ្ជសាស្ត្រទំនើប និងបរិក្ខារសម្រាប់អ្នកជំងឺដ៏ស្រួលបំផុត"}
              </p>

              <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

            </div>

            {/* Facilities Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">

              {[
                {
                  icon: "🏥",
                  name: {
                    en: "Modern Operation Theaters",
                    km: "បន្ទប់វះកាត់ទំនើប"
                  },
                  href: "#"
                },
                {
                  icon: "🔬",
                  name: {
                    en: "Advanced Laboratories",
                    km: "មន្ទីរពិសោធន៍ទំនើប"
                  },
                  href: "#"
                },
                {
                  icon: "📡",
                  name: {
                    en: "MRI & CT Scan",
                    km: "ម៉ាស៊ីន MRI និង CT Scan"
                  },
                  href: "#"
                },
                {
                  icon: "💊",
                  name: {
                    en: "24/7 Pharmacy",
                    km: "ឱសថស្ថាន ២៤/៧"
                  },
                  href: "#"
                },
                {
                  icon: "🛌",
                  name: {
                    en: "Private Rooms",
                    km: "បន្ទប់ឯកជន"
                  },
                  href: "#"
                },
                {
                  icon: "👶",
                  name: {
                    en: "Neonatal ICU",
                    km: "បន្ទប់ថែទាំទារក"
                  },
                  href: "#"
                },
                {
                  icon: "❤️",
                  name: {
                    en: "Cardiac ICU",
                    km: "បន្ទប់ថែទាំបេះដូង"
                  },
                  href: "#"
                },
                {
                  icon: "🚑",
                  name: {
                    en: "Ambulance Service",
                    km: "សេវាឡានពេទ្យ"
                  },
                  href: "#"
                }

              ].map((facility) => (

                <a
                  key={facility.name.en}
                  href={facility.href}
                  className="
            group relative isolate overflow-hidden
            flex flex-col items-center justify-center
            min-h-[125px]
            sm:min-h-[145px]
            p-4 sm:p-5
            rounded-2xl
            border border-slate-200
            bg-white
            text-center
            cursor-pointer
            shadow-sm
            transition-all duration-300 ease-out
            hover:border-blue-400
            hover:shadow-xl
            hover:shadow-blue-500/10
            motion-safe:hover:-translate-y-1.5
            motion-safe:active:scale-[0.97]
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-blue-500
            focus-visible:ring-offset-2
            motion-reduce:transition-none
          "
                >

                  {/* Hover Gradient */}
                  <div
                    aria-hidden="true"
                    className="
              pointer-events-none
              absolute inset-0 -z-10
              bg-gradient-to-br
              from-blue-50 via-white to-cyan-50
              opacity-0
              group-hover:opacity-100
              transition-opacity duration-300
              motion-reduce:transition-none
            "
                  />

                  {/* Navigation Arrow */}
                  <div
                    aria-hidden="true"
                    className="
              absolute top-3 right-3
              text-slate-400
              group-hover:text-blue-600
              motion-safe:group-hover:translate-x-0.5
              motion-safe:group-hover:-translate-y-0.5
              transition-all duration-300
              motion-reduce:transition-none
            "
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </div>

                  {/* Animated Icon */}
                  <div
                    aria-hidden="true"
                    className="
              flex items-center justify-center
              w-12 h-12 sm:w-14 sm:h-14
              mb-4
              rounded-2xl
              bg-blue-50
              border border-blue-100
              text-3xl sm:text-4xl
              select-none
              transition-all duration-300
              group-hover:bg-blue-100
              group-hover:shadow-md
              motion-safe:group-hover:scale-110
              motion-safe:group-hover:-rotate-6
              motion-safe:group-hover:-translate-y-1
              motion-reduce:transition-none
            "
                  >
                    {facility.icon}
                  </div>

                  {/* Facility Name */}
                  <h3 className="text-base sm:text-lg font-semibold text-slate-900 leading-[1.65] group-hover:text-blue-700 transition-colors duration-300 motion-reduce:transition-none">
                    {currentLanguage === "en"
                      ? facility.name.en
                      : facility.name.km}
                  </h3>

                  {/* Animated Bottom Border */}
                  <div
                    aria-hidden="true"
                    className="
              absolute bottom-0 left-1/2
              h-[3px] w-1/2
              -translate-x-1/2
              scale-x-0
              rounded-full
              bg-gradient-to-r
              from-blue-600 to-cyan-400
              group-hover:scale-x-100
              transition-transform duration-300
              motion-reduce:transition-none
            "
                  />

                </a>

              ))}

            </div>
          </div>
        </AnimatedSection>


        <AnimatedSection>
          <Footer currentLanguage={currentLanguage} />
        </AnimatedSection>

      </div>
      <ScrollToTopButton isVisible={isVisible} />
    </>
  );
};

export default About;
