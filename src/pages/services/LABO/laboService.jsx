import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// The API endpoint for fetching cardiology services
const API_URL = "API/departments/laboratory/laboratory_service.php";

// ==========================================
// 1. UTILITIES - IMPROVED FONT STACK
// ==========================================

const getImageUrl = (imagePath) => {
    if (!imagePath || imagePath === "null" || imagePath === "undefined") {
        // Default fallback image
        return "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
    }
    if (imagePath.startsWith("http")) return imagePath;
    if (imagePath.startsWith("/")) return imagePath.substring(1);
    return `API/departments/laboratory/${imagePath}`;
};

// Use a more modern and readable font stack for English (font-sans)
const getFontClass = (language) => {
    return language === "km"
        ? "font-battambang khmer-font" // Custom Khmer font (from original code)
        : "font-sans english-font"; // Modern English font stack
};

// ==========================================
// 2. LOADING SKELETON COMPONENT
// ==========================================

const LoadingSkeleton = ({ currentLanguage }) => {
    const fontClass = getFontClass(currentLanguage);

    return (
        <div className="min-h-screen bg-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Skeleton */}
                <div className="text-center mb-16">
                    <div className="h-10 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full w-48 mx-auto mb-6 animate-pulse"></div>
                    <div className="h-16 bg-gradient-to-r from-gray-200 to-gray-300 rounded-xl w-3/4 mx-auto mb-4 animate-pulse"></div>
                    <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg w-2/3 mx-auto animate-pulse"></div>
                </div>

                {/* Services Grid Skeleton */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="relative">
                            <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl animate-pulse mb-6"></div>
                            <div className="h-8 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg w-3/4 mb-4 animate-pulse"></div>
                            <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg w-full mb-2 animate-pulse"></div>
                            <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg w-5/6 animate-pulse"></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// ==========================================
// 3. SERVICE COMPONENT
// ==========================================
const ServiceItem = ({ service, onClick, currentLanguage, index }) => {
    const fontClass = getFontClass(currentLanguage);
    const [isHovered, setIsHovered] = useState(false);
    const navigate = useNavigate();

    const isSelected =
        sessionStorage.getItem("laboratory_service_last_selected") === String(index);
    const sectionNumber = Math.min(index + 1, 10);
    const sectionRoute = `/laboratory_section${sectionNumber}`;

    // Title, SubTitle, Paragraph variables
    const title =
        service[currentLanguage === "en" ? "title_en" : "title"] || service.title;
    const subTitle =
        service[currentLanguage === "en" ? "subTitle_en" : "subTitle"] ||
        service.subTitle;
    const paragraph =
        service[currentLanguage === "en" ? "paragraph_en" : "paragraph"] ||
        service.paragraph;
    const paragraph1 =
        service[currentLanguage === "en" ? "paragraph1_en" : "paragraph1"] ||
        service.paragraph1;
    const paragraph2 =
        service[currentLanguage === "en" ? "paragraph2_en" : "paragraph2"] ||
        service.paragraph2;
    const paragraph3 =
        service[currentLanguage === "en" ? "paragraph3_en" : "paragraph3"] ||
        service.paragraph3;
    const paragraph4 =
        service[currentLanguage === "en" ? "paragraph4_en" : "paragraph4"] ||
        service.paragraph4;
    const paragraph5 =
        service[currentLanguage === "en" ? "paragraph5_en" : "paragraph5"] ||
        service.paragraph5;
    const paragraph6 =
        service[currentLanguage === "en" ? "paragraph6_en" : "paragraph6"] ||
        service.paragraph6;
    const imageUrl = getImageUrl(service.image_path);
    const URL = service.youtube_url;

    const content = {
        en: {
            viewDetails: "Learn More",
            duration: "Duration",
            specialists: "Specialists",
        },
        km: {
            viewDetails: "ស្វែងយល់បន្ថែម",
            duration: "រយៈពេល",
            specialists: "អ្នកជំនាញ",
        },
    };

    const langContent = content[currentLanguage] || content.en;

    // Alternating layout logic
    const isEven = index % 2 === 0;

    // Compile all available descriptions into a list, filtering out null/empty strings
    const detailedDescriptions = [
        paragraph,
        paragraph1,
        paragraph2,
        paragraph3,
        paragraph4,
        paragraph5,
        paragraph6,
    ].filter((desc) => desc && desc.trim().length > 0);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            id={`laboratory-service-item-${index}`}
            tabIndex={0}
            className={`relative group mb-24 lg:mb-32 last:mb-0 focus:outline-none rounded-3xl p-4 sm:p-6 transition-all duration-300 border ${isSelected
                    ? "bg-teal-50/40 border-teal-200/80 shadow-2xl shadow-teal-200/30"
                    : "bg-white/70 border-slate-100 hover:border-teal-200/70 hover:shadow-2xl hover:shadow-teal-200/25"
                }`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
            >
                {/* Laboratory Image Column */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    whileHover={{ scale: 1.015 }}
                    className={`relative overflow-hidden rounded-2xl shadow-xl transition-shadow duration-500
                        aspect-video lg:aspect-auto lg:h-[300px] order-1 min-w-0
                        ${isHovered ? "shadow-teal-300/40" : ""}
                        ${isEven ? "lg:order-1" : "lg:order-2"}`}
                >
                    <div className="relative w-full h-full">
                        <motion.img
                            src={imageUrl}
                            alt={title || service.title_en}
                            initial={{ scale: 1 }}
                            animate={{ scale: isHovered ? 1.05 : 1 }}
                            transition={{ duration: 0.7 }}
                            className="w-full h-full object-cover"
                            loading="lazy"
                        />

                       
                    </div>
                </motion.div>

                {/* Laboratory Details Column */}
                <motion.div
                    initial={{ opacity: 0, x: isEven ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className={`order-2 min-w-0 ${isEven ? "lg:order-2" : "lg:order-1"}`}
                >
                  

                    {/* Title with Numbered Badge */}
                    <div className="flex items-center gap-3.5 mb-5">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.5, type: "spring" }}
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 transition-colors duration-300 ${isHovered
                                    ? "bg-gradient-to-br from-teal-600 to-cyan-700 scale-110"
                                    : "bg-gradient-to-br from-slate-800 to-slate-900"
                                }`}
                        >
                            {String(index + 1).padStart(2, "0")}
                        </motion.div>

                        <h3
                            className={`text-xl sm:text-2xl font-extrabold leading-snug break-words ${fontClass}`}
                        >
                            <span
                                className={`bg-gradient-to-r bg-clip-text text-transparent transition-all duration-300 ${isHovered
                                        ? "from-teal-700 via-cyan-600 to-teal-700"
                                        : "from-slate-900 via-slate-800 to-slate-900"
                                    }`}
                            >
                                {title || service.title_en}
                            </span>
                        </h3>
                    </div>

                    {/* Subtitle / Short Description */}
                    {(subTitle || service.subTitle_en) && (
                        <p
                            className={`text-slate-700 leading-relaxed text-base sm:text-lg font-semibold mb-5 break-words ${fontClass}`}
                        >
                            {subTitle || service.subTitle_en}
                        </p>
                    )}

                    {/* Detailed Lab Capabilities / Test List */}
                    {detailedDescriptions.length > 0 && (
                        <ul className="space-y-3 mb-7 list-none">
                            {detailedDescriptions.map((desc, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.35, delay: 0.6 + i * 0.08 }}
                                    className="flex items-start text-slate-600 text-sm sm:text-base"
                                >
                                    <span className="w-2 h-2 mr-3 mt-2 bg-teal-500 rounded-full flex-shrink-0" />
                                    <span className={`leading-relaxed break-words ${fontClass}`}>
                                        {desc}
                                    </span>
                                </motion.li>
                            ))}
                        </ul>
                    )}

                    {/* View Full Details Button */}
                    {(title || paragraph || detailedDescriptions.length > 0) &&
                        service.image_path &&
                        service.image_path !== "null" &&
                        service.image_path !== "undefined" &&
                        (service.is_active === true ||
                            service.is_active === "1" ||
                            service.is_active === 1) && (
                            <div className="mb-2">
                                <motion.button
                                    type="button"
                                    whileHover={{ scale: 1.04 }}
                                    whileTap={{ scale: 0.96 }}
                                    onClick={() => {
                                        sessionStorage.setItem(
                                            "laboratory_service_last_selected",
                                            String(index)
                                        );
                                        navigate(sectionRoute);
                                    }}
                                    className={`px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer ${fontClass}`}
                                >
                                    {currentLanguage === "en"
                                        ? "View Details →"
                                        : "មើលព័ត៌មានលម្អិត →"}
                                </motion.button>
                            </div>
                        )}
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

const LaboService = ({ currentLanguage = 'km' }) => {

    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedService, setSelectedService] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const navigate = useNavigate();

    // Content for different languages
    const content = {
        en: {
            title: "Labo Services",
            subtitle: "Advanced laboratory diagnostics with exceptional accuracy and reliability",
            tagline: "Expert Diagnostic Services",
            stats: {
                procedures: "Procedures",
                successRate: "Success Rate",
                specialists: "Specialists",
                technology: "Technology",
            },
            cta: {
                title: "Your Health Deserves The Best",
                description: "Schedule a consultation with our expert Labo team",
                paragraph: "Schedule a consultation with our expert Labo team",
                button: "Book Appointment",
            },
            error: {
                title: "Unable to load services",
                message: "Please check your connection and try again",
                retry: "Retry",
            },
        },
        km: {
            title: "សេវាកម្ម Labo",
            subtitle: "ការថតរូបមន្តម៉ាញេទិចកម្រិតខ្ពស់ជាមួយភាពច្បាស់ល្អ និងគុណភាពខ្ពស់",
            tagline: "សេវាកម្មថតរូបដោយអ្នកជំនាញ",
            stats: {
                procedures: "និន្នាការ",
                successRate: "អត្រាជោគជ័យ",
                specialists: "អ្នកជំនាញ",
                technology: "បច្ចេកវិទ្យា",
            },
            cta: {
                title: "សុខភាពរបស់អ្នកសមនឹងទទួលបានល្អបំផុត",
                description: "កក់ណាត់ពិគ្រោះជាមួយក្រុមអ្នកជំនាញ Labo របស់យើង",
                paragraph: "កក់ណាត់ពិគ្រោះជាមួយក្រុមអ្នកជំនាញ Labo របស់យើង",
                button: "កក់ណាត់",
            },
            error: {
                title: "មិនអាចទាញយកសេវាកម្មបាន",
                message: "សូមពិនិត្យការតភ្ជាប់របស់អ្នក ហើយព្យាយាមម្តងទៀត",
                retry: "ព្យាយាមម្តងទៀត",
            },
        },
    };

    const langContent = content[currentLanguage] || content.en;
    const fontClass = getFontClass(currentLanguage);

    useEffect(() => {
        const fetchServices = async () => {
            setLoading(true);
            try {
                const response = await fetch(API_URL);

                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const data = await response.json();
                const servicesData = Array.isArray(data.data)
                    ? data.data
                    : Array.isArray(data)
                        ? data
                        : [];
                setServices(servicesData);
                setError(null);
            } catch (err) {
                console.error("Error fetching MRI services:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    useEffect(() => {
        if (!services || services.length === 0) return;

        const raw = sessionStorage.getItem("laboratory_service_last_selected");
        if (raw == null) return;
        const idx = Number(raw);
        if (!Number.isFinite(idx) || idx < 0 || idx >= services.length) return;

        const el = document.getElementById(`laboratory-service-item-${idx}`);
        if (!el) return;

        requestAnimationFrame(() => {
            el.scrollIntoView({ block: "center", behavior: "smooth" });
            setTimeout(() => {
                el.focus({ preventScroll: true });
            }, 250);
        });
    }, [services]);

    const handleServiceClick = (service) => {
        setSelectedService(service);
        setIsModalOpen(true);
        document.body.style.overflow = "hidden";
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedService(null);
        document.body.style.overflow = "auto";
    };

    if (loading) {
        return <LoadingSkeleton currentLanguage={currentLanguage} />;
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white px-4">
                <div className="max-w-md w-full text-center">
                    <div className="w-24 h-24 mx-auto mb-8">
                        <div className="relative w-full h-full">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full animate-pulse"></div>
                            <div className="absolute inset-6 bg-white rounded-full"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <svg
                                    className="w-12 h-12 text-blue-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <h3 className={`text-2xl font-bold text-gray-900 mb-4 ${fontClass}`}>
                        {langContent.error.title}
                    </h3>
                    <p className={`text-gray-600 mb-8 ${fontClass}`}>
                        {langContent.error.message}
                    </p>
                    <button
                        onClick={() => window.location.reload()}
                        className={`px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 ${fontClass}`}
                    >
                        {langContent.error.retry}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen -mt-10">

            {/* Hero Section - Laboratory */}
<section className="relative overflow-hidden bg-gradient-to-r from-teal-700 via-cyan-700 to-slate-800 text-white">
  <div className="absolute inset-0 bg-black/15" />
  <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal-300 rounded-full opacity-15 blur-3xl" />
  <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-300 rounded-full opacity-15 blur-3xl" />

  <div className="relative container mx-auto px-6 py-16 lg:py-20">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* Left Column - Text Content */}
      <div className="max-w-4xl">
        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
          </span>
          <span className="text-sm font-medium">
            {currentLanguage === "en"
              ? "Automated Clinical Diagnostics"
              : "ការវិភាគមន្ទីរពិសោធន៍ស្វ័យប្រវត្តិ"}
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight break-words">
          {currentLanguage === "en" ? "Precision Clinical" : "មន្ទីរពិសោធន៍"}
          
        </h1>

        <p className="text-lg sm:text-xl lg:text-2xl mb-10 lg:mb-12 text-teal-50/90 max-w-2xl leading-relaxed break-words">
          {currentLanguage === "en"
            ? "Accurate hematology, biochemistry, immunology, and microbiology testing with rapid turnaround times and strict quality control."
            : "ការធ្វើតេស្តឈាម ជីវគីមី ភាពស៊ាំ និងមីក្រូជីវសាស្ត្រយ៉ាងច្បាស់លាស់ ជាមួយលទ្ធផលរហ័ស និងការត្រួតពិនិត្យគុណភាពយ៉ាងតឹងរ៉ឹង"}
        </p>
      </div>

      {/* Right Column - SVG Laboratory Analyzer & Flask Illustration */}
      <div className="relative flex justify-center items-center mt-4 lg:mt-0">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400 rounded-full blur-3xl opacity-20" />

        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full blur-xl opacity-20 group-hover:opacity-35 transition-opacity duration-500" />

          {/* SVG Laboratory Illustration */}
          <svg
            viewBox="0 0 500 400"
            className="relative w-full max-w-md lg:max-w-lg transform group-hover:scale-[1.03] transition-transform duration-500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Lab bench surface */}
            <rect
              x="45"
              y="295"
              width="410"
              height="28"
              rx="8"
              fill="#ccfbf1"
              opacity="0.25"
            />
            <rect
              x="60"
              y="303"
              width="380"
              height="12"
              rx="4"
              fill="#99f6e4"
              opacity="0.3"
            />

            {/* Analyzer / Monitor unit */}
            <rect
              x="95"
              y="90"
              width="190"
              height="135"
              rx="14"
              fill="#0f172a"
              fillOpacity="0.65"
              stroke="#99f6e4"
              strokeWidth="2"
            />
            <rect
              x="110"
              y="105"
              width="160"
              height="90"
              rx="8"
              fill="#134e4a"
              fillOpacity="0.55"
            />

            {/* Diagnostic waveform on screen */}
            <path
              d="M125 155 L150 155 L162 128 L176 175 L190 142 L205 155 L255 155"
              stroke="#5eead4"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Screen status bars */}
            <rect
              x="125"
              y="206"
              width="65"
              height="6"
              rx="3"
              fill="#5eead4"
              opacity="0.8"
            />
            <circle cx="245" cy="209" r="5" fill="#34d399" />
            <circle cx="260" cy="209" r="5" fill="#fbbf24" />

            {/* Analyzer stand */}
            <rect
              x="172"
              y="225"
              width="36"
              height="70"
              rx="4"
              fill="#99f6e4"
              opacity="0.35"
            />

            {/* Erlenmeyer Flask */}
            <path
              d="M335 120 H385 M348 120 V168 L310 250 C305 262 313 275 327 275 H393 C407 275 415 262 410 250 L372 168 V120"
              stroke="url(#labGradient)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Liquid inside flask */}
            <path
              d="M326 225 H394 L404 248 C408 258 401 269 390 269 H330 C319 269 312 258 316 248 L326 225 Z"
              fill="#2dd4bf"
              fillOpacity="0.45"
            />

            {/* Bubbles */}
            <circle cx="350" cy="248" r="4" fill="#ccfbf1" opacity="0.85" />
            <circle cx="368" cy="238" r="3" fill="#ccfbf1" opacity="0.7" />
            <circle cx="358" cy="215" r="2.5" fill="#99f6e4" opacity="0.7">
              <animate
                attributeName="cy"
                values="225;180;225"
                dur="3s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.8;0.1;0.8"
                dur="3s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Sample test tubes */}
            <rect
              x="75"
              y="220"
              width="14"
              height="70"
              rx="7"
              fill="#e2e8f0"
              fillOpacity="0.25"
              stroke="#99f6e4"
              strokeWidth="1.5"
            />
            <rect
              x="77"
              y="252"
              width="10"
              height="36"
              rx="5"
              fill="#38bdf8"
              fillOpacity="0.65"
            />

            <rect
              x="98"
              y="232"
              width="14"
              height="58"
              rx="7"
              fill="#e2e8f0"
              fillOpacity="0.25"
              stroke="#99f6e4"
              strokeWidth="1.5"
            />
            <rect
              x="100"
              y="258"
              width="10"
              height="30"
              rx="5"
              fill="#2dd4bf"
              fillOpacity="0.7"
            />

            <defs>
              <linearGradient
                id="labGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#5eead4" />
                <stop offset="50%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
              <radialGradient id="labGlow">
                <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx="250" cy="200" r="145" fill="url(#labGlow)" />
          </svg>

          {/* Top-right badge */}
          <div className="absolute -top-3 -right-3 bg-white/95 backdrop-blur-sm rounded-full px-3.5 py-1 text-xs font-bold text-teal-700 shadow-lg">
            {currentLanguage === "en" ? "ISO / QC Verified" : "គុណភាពស្តង់ដារ"}
          </div>

        </div>
      </div>
    </div>
  </div>

  {/* Wave separator */}
  <div className="absolute bottom-0 left-0 right-0">
    <svg
      viewBox="0 0 1440 120"
      className="relative w-full h-auto text-slate-50"
    >
      <path
        fill="currentColor"
        fillOpacity="1"
        d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
      />
    </svg>
  </div>
</section>


           {/* Services Section - Laboratory */}
<div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-16 md:py-24">
  {/* Section Header */}
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="mb-14 md:mb-20 max-w-6xl">
      <div className="inline-block mb-3">
        {/* Tagline / Category */}
        <p
          className={`text-xs sm:text-sm font-semibold uppercase tracking-widest text-teal-600 ${fontClass}`}
        >
          {currentLanguage === "en" ? "Our Expertise" : "ជំនាញរបស់យើង"}
        </p>
      </div>

      <h2
        className={`text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 mb-5 leading-snug break-words ${fontClass}`}
      >
        {currentLanguage === "en"
          ? "Specialized Laboratory Services"
          : "សេវាកម្មមន្ទីរពិសោធន៍ឯកទេស"}
      </h2>

     
{/* Laboratory Introduction / Description */}
<div className="relative mt-8 sm:mt-10">

  {/* Decorative Vertical Timeline */}
  <div
    aria-hidden="true"
    className="
      hidden sm:block absolute
      left-[23px] top-8 bottom-8 w-[2px]
      bg-gradient-to-b
      from-teal-400 via-teal-200 to-transparent
    "
  />

  <ol className="relative space-y-4 sm:space-y-5 list-none m-0 p-0">

    {[
      {
        en: "The medical laboratory and pathology department of the Khmer-Soviet Friendship Hospital was re-established in 1979 with material and technical support from the Soviet Union until 1999. The next step is to be under the control of the Cambodian side, which has a hospital director. Support from the Hospital Department, the Laboratory Office of the Ministry of Health.",

        km: "មន្ទីរពិសោធន៍វេជ្ជសាស្ត្រ និងផ្នែកវិទ្យាសាស្ត្រនៃមន្ទីរពេទ្យមិត្តភាពខ្មែរ-សូវៀត ត្រូវបានបង្កើតឡើងវិញនៅឆ្នាំ ១៩៧៩ ជាមួយនឹងការគាំទ្រផ្នែកសម្ភារៈ និងបច្ចេកវិទ្យាពីសហភាពសូវៀត រហូតដល់ឆ្នាំ ១៩៩៩។ ជំហានបន្ទាប់គឺត្រូវបានគ្រប់គ្រងដោយភាគីកម្ពុជា ដែលមាននាយកមន្ទីរពេទ្យ។ ការគាំទ្រពីនាយកដ្ឋានមន្ទីរពេទ្យ ការិយាល័យមន្ទីរពិសោធន៍ នៃក្រសួងសុខាភិបាល។"
      },
      {
        en: "This medical laboratory and pathology department has played a vital role in helping doctors treat patients accurately, reliably, and in a timely manner under the supervision and quality assessment of the Ministry of Health and development partners in and outside Cambodia.",

        km: "មន្ទីរពិសោធន៍វេជ្ជសាស្ត្រ និងផ្នែកវិទ្យាសាស្ត្រនេះ បានមានតួនាទីសំខាន់ក្នុងការជួយឱ្យវេជ្ជបណ្ឌិតព្យាបាលអ្នកជំងឺយ៉ាងត្រឹមត្រូវ មានភាពទុកចិត្ត និងទាន់ពេលវេលា នៅក្រោមការត្រួតពិនិត្យ និងការវាយតម្លៃគុណភាពរបស់ក្រសួងសុខាភិបាល និងដៃគូអភិវឌ្ឍន៍នៅក្នុងនិងក្រៅប្រទេសកម្ពុជា។"
      },
      {
        en: "This medical laboratory provides tests such as: hematology, chemistry, serology, immunology, immunology, microbiology, cytology and other tests related to medicine and/or disease monitoring to physicians, healthcare providers, and epidemiologists for the benefit of patients and the general public in Cambodia.",

        km: "មន្ទីរពិសោធន៍វេជ្ជសាស្ត្រនេះផ្តល់នូវការធ្វើតេស្តដូចជា៖ វិទ្យាសាស្ត្រឈាម ជីវគីមី វិទ្យាសាស្ត្រស៊េរ៉ូឡូជី ភាពស៊ាំ ភាពស៊ាំ មីក្រូជីវសាស្ត្រ ស៊ីតូឡូជី និងការធ្វើតេស្តផ្សេងទៀតដែលទាក់ទងនឹងវេជ្ជសាស្ត្រ និង/ឬការត្រួតពិនិត្យជំងឺទៅឱ្យវេជ្ជបណ្ឌិត អ្នកផ្គត់ផ្គង់សុខាភិបាល និងអ្នកវិទ្យាសាស្ត្រអេពីឌីមីយ៉ូឡូសម្រាប់អត្ថប្រយោជន៍របស់អ្នកជំងឺ និងសាធារណៈជននៅប្រទេសកម្ពុជា។"
      },
      {
        en: "The medical laboratory and pathology has adopted a quality management system in order to use its resources effectively. All employees are committed to a quality culture.",

        km: "មន្ទីរពិសោធន៍វេជ្ជសាស្ត្រ និងផ្នែកវិទ្យាសាស្ត្របានអនុវត្តប្រព័ន្ធគ្រប់គ្រងគុណភាព ដើម្បីប្រើប្រាស់ធនធានរបស់ខ្លួនយ៉ាងមានប្រសិទ្ធភាព។ បុគ្គលិកទាំងអស់បានប្តេជ្ញាចិត្តចំពោះវប្បធម៌គុណភាព។"
      },
      {
        en: "All employees share the responsibility for identifying non-conformities or opportunities for improvement and recording these cases so that corrective or preventive actions can be taken to ensure that the laboratory meets the needs of its customers.",

        km: "បុគ្គលិកទាំងអស់ចែករំលែកការទទួលខុសត្រូវក្នុងការកំណត់ភាពមិនស្របតាមកម្រិត ឬឱកាសសម្រាប់ការកែលម្អ និងកំណត់ករណីទាំងនេះ ដើម្បីអាចអនុវត្តន៍សកម្មភាពកែប្រែ ឬការពារដើម្បីធានាថាមន្ទីរពិសោធន៍បំពេញតាមតម្រូវការរបស់អតិថិជន។"
      }
    ].map((item, index) => (

      <motion.li
        key={index}
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.45,
          delay: index * 0.06,
          ease: "easeOut"
        }}
        className="
          group relative
          flex items-start
          gap-3 sm:gap-5
        "
      >

        {/* Number Badge */}
        <div
          aria-hidden="true"
          className="
            relative z-10
            flex items-center justify-center
            shrink-0
            w-9 h-9 sm:w-12 sm:h-12
            rounded-xl sm:rounded-2xl
            bg-teal-50 text-teal-700
            border border-teal-200
            ring-4 ring-white
            text-xs sm:text-sm font-bold
            tabular-nums
            transition-all duration-300
            group-hover:bg-teal-600
            group-hover:text-white
            group-hover:border-teal-600
            group-hover:shadow-lg
            group-hover:shadow-teal-500/20
            motion-safe:group-hover:scale-105
            motion-reduce:transition-none
          "
        >
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* Description Card */}
        <div className="
          relative flex-1 min-w-0
          overflow-hidden
          rounded-xl sm:rounded-2xl
          border border-slate-200
          bg-white
          px-4 py-4 sm:px-6 sm:py-5
          shadow-sm
          transition-all duration-300 ease-out
          group-hover:bg-teal-50/50
          group-hover:border-teal-200
          group-hover:shadow-lg
          group-hover:shadow-teal-900/5
          motion-safe:group-hover:translate-x-1
          motion-reduce:transition-none
        ">

          {/* Animated Left Accent */}
          <div
            aria-hidden="true"
            className="
              absolute left-0 top-4 bottom-4
              w-[3px] rounded-r-full
              bg-gradient-to-b
              from-teal-500 to-cyan-500
              opacity-0
              group-hover:opacity-100
              transition-opacity duration-300
              motion-reduce:transition-none
            "
          />

          {/* Decorative Background Glow */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -top-16 -right-16
              w-32 h-32 rounded-full
              bg-teal-200/30 blur-3xl
              opacity-0
              group-hover:opacity-100
              transition-opacity duration-500
              motion-reduce:transition-none
            "
          />

          {/* Original Description */}
          <p
            className={`
              relative z-10
              text-base md:text-lg
              font-normal
              text-slate-700
              group-hover:text-slate-900
              break-words
              transition-colors duration-300
              ${currentLanguage === "en"
                ? "leading-relaxed"
                : "leading-loose"}
              ${fontClass}
            `}
          >
            {currentLanguage === "en"
              ? item.en
              : item.km}
          </p>

        </div>
      </motion.li>

    ))}

  </ol>
</div>

       
      {/* Accent line - Left-aligned */}
      <div className="h-1 w-44 sm:w-52 bg-gradient-to-r from-teal-500 to-cyan-600 mt-6 rounded-full" />
    </div>
  </div>

  {/* Services List */}
  <div className="space-y-24 lg:space-y-32">
    {services.map((service, index) => (
      <ServiceItem
        key={service.id || index}
        service={service}
        onClick={handleServiceClick}
        currentLanguage={currentLanguage}
        index={index}
      />
    ))}
  </div>
</div>
        </div>
    );
};

export default LaboService;