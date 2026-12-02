import React from "react";

const content = {
  en: {
    title: "Other activities",
    education: "Education: Local training and international training",
    intro: "Our dentists and staff have years of experience treating many kinds of oral disease, dental disease, oral maxillofacial diseases. Below is a list of some of the more common issues we see in the Unit:",
    servicesTitle: "Conditions & Treatments",
  },
  km: {
    title: "សកម្មភាពផ្សេងៗ",
    education: "ការអប់រំ៖ ការបណ្តុះបណ្តាលក្នុងស្រុក និងការបណ្តុះបណ្តាលអន្តរជាតិ",
    intro: "ទន្តបណ្ឌិត និងបុគ្គលិករបស់យើងមានបទពិសោធន៍ជាច្រើនឆ្នាំក្នុងការព្យាបាលជំងឺមាត់ធ្មេញ។ ខាងក្រោមនេះគឺជាបញ្ជីនៃបញ្ហាទូទៅមួយចំនួនដែលយើងឃើញនៅក្នុងការព្យាបាលប្រចាំថ្ងៃរបស់ផ្នែក៖",
    servicesTitle: "ជំងឺ និងការព្យាបាល",
  },
};

const activities = [
  {
    id: "oral-surgery",
    en: { title: "Oral Surgery", description: "Procedures like tooth extractions, dental implants, and corrective jaw surgery." },
    km: { title: "ការវះកាត់មាត់ធ្មេញ", description: "នីតិវិធីដូចជាការដកធ្មេញ ការដាំបង្គោលក្នុងឆ្អឹង និងការវះកាត់កែថ្គាម។" },
  },
  {
    id: "maxillofacial-surgery",
    en: { title: "Maxillofacial Surgery", description: "Treating conditions related to the face, head, and neck, including trauma, congenital deformities, and reconstructive surgery." },
    km: { title: "ការវះកាត់មុខមាត់ឆ្អឹងថ្គាម", description: "ការព្យាបាលលក្ខខណ្ឌដែលទាក់ទងនឹងមុខ ក្បាល និងក រួមទាំងរបួស ការខូចទ្រង់ទ្រាយពីកំណើត និងការវះកាត់លើកកំពស់គុណភាពជីវិតឡើងវិញ។" },
  },
  {
    id: "general-dentistry",
    en: { title: "General Dentistry", description: "Routine dental care, such as cleanings, fillings, and preventive care." },
    km: { title: "ទន្តសាស្ត្រទូទៅ", description: "ការថែទាំធ្មេញជាប្រចាំ ដូចជាការសម្អាត ការប៉ះធ្មេញ និងការថែទាំបង្ការ។" },
  },
  {
    id: "specialized-care",
    en: { title: "Specialized Care", description: "Managing oral cancers, TMJ disorders, and advanced dental restorations." },
    km: { title: "ការថែទាំពិសេស", description: "ការគ្រប់គ្រងជំងឺមហារីកមាត់ធ្មេញ ជំងឺសន្លាក់(TMJ) និងការស្តារលើកំពស់សុខភាពមាត់ធ្មេញកម្រិតខ្ពស់។" },
  },
];

// Original order and terminology retained, including source spellings.
const conditions = [
  { en: "Dental Caries (Tooth Decay)", km: "រោគពុកធ្មេញ" },
  { en: "Periodontal (Gum) Disease", km: "រោគរលាកអញ្ចាញធ្មេញ" },
  { en: "Oral Cancers", km: "ជំងឺមហារីក" },
  { en: "Tooth Sensitivity", km: "ការស្រៀវធ្មេញ" },
  { en: "Malocclusion", km: "កំណាំធ្មេញខុសប្រក្រតី" },
  { en: "Bruxism (Teeth Grinding)", km: "ការសិកធ្មេញ" },
  { en: "Temporomandibular Joint Disorders (TMD)", km: "ជំងឺសន្លាក់ឆ្អឹងថ្គាម" },
  { en: "Oral Cysts and Tumors", km: "ជំងឺដុំសាច់ ដុំគីស" },
  { en: "Facial Traumatize", km: "ប៉ះទង្គិចឆ្អឺងមុខ" },
  { en: "Dental Infections", km: "ការបង្កររោគដោយធ្មេញ" },
  { en: "Dental Implants", km: "ការដាំបង្គោលក្នុងឆ្អឹង" },
  { en: "Dental Aesthetic", km: "ការធ្វើធ្មេញសោភ័ណភាព" },
  { en: "Prosthodontic", km: "ការស្រោបធ្មេញ ដាក់ធ្មេញ" },
  { en: "Orthodontics", km: "ការពត់តម្រង់ធ្មេញ" },
  { en: "Root Canal Treatment", km: "ការព្យាបាលរន្ឋឬសធ្មេញ" },
  { en: "Composite Restoration", km: "ការប៉ះធ្មេញ" },
  { en: "Apicectomy", km: "ការវះកាត់ចុះឬសធ្មេញ" },
  { en: "Hemi-root section", km: "ការវះកាត់ចេញតែឬសមួយចំហៀង" },
  { en: "Ziconia Crown", km: "ការស្រោបធ្មេញ Ziconia" },
  { en: "E-max Crown", km: "ការស្រោបធ្មេញ E-max" },
  { en: "Veneer", km: "ការស្រោបធ្មេញ Veneer" },
  { en: "Partial Denture", km: "ការធ្វើធ្មេញដោះដាក់ ទៅតាមធ្មេញបាត់" },
  { en: "Full Denture", km: "ការធ្វើធ្មេញស្និតដោះដាក់" },
  { en: "Root Planning", km: "ការវះកាត់លាងស្អាតចុងឬសធ្មេញ" },
  { en: "Gingivectomy", km: "ការវះកាត់អញ្ចាញធ្មេញ" },
  { en: "Tooth splinting", km: "ការអបធ្មេញរង្កើ" },
  { en: "Teeth Extraction", km: "ការដកធ្មេញ" },
  { en: "Surgical removal of impacted teeth", km: "ការវះកាត់ធ្មេញថ្គាមទាល់កប់" },
];

const DentistryActivities = ({ currentLanguage = "km" }) => {
  const language = currentLanguage === "km" ? "km" : "en";
  const text = content[language];
  const fontClass = language === "km"
    ? "font-battambang khmer-font"
    : "font-battambang english-font";

  return (
    <section
      id="dentistry-activities"
      aria-labelledby="dentistry-activities-title"
      lang={language}
      className={`relative isolate overflow-hidden bg-gradient-to-b from-white via-blue-50/40 to-white py-12 sm:py-16 lg:py-20 ${fontClass}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-0 -z-10 h-80 w-80 rounded-full bg-cyan-100/60 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <header className="mb-7 sm:mb-9">
          <h2 id="dentistry-activities-title" className="text-xl font-extrabold leading-relaxed text-slate-900 sm:text-2xl md:text-3xl">
            {text.title}
          </h2>
          <div aria-hidden="true" className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-blue-600 to-teal-500" />
        </header>

        {/* Education: a single light glass-style highlight */}
        <div className="group relative mb-7 overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-cyan-50/80 px-5 py-5 shadow-sm transition-colors duration-300 hover:border-blue-200 sm:mb-9 sm:px-7 sm:py-6">
          <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-blue-600 to-teal-400" />
          <p className="text-base font-semibold leading-[1.9] text-blue-950 md:text-lg">
            {text.education}
          </p>
        </div>

        {/* Four clinical activity areas; text only */}
        <ul role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 md:gap-5">
          {activities.map((activity) => {
            const item = activity[language];
            return (
              <li key={activity.id} className="group relative min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white/90 p-5 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50/60 hover:shadow-md motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none sm:p-6">
                <div className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-blue-600 ring-4 ring-blue-50 transition-colors duration-300 group-hover:bg-teal-600 group-hover:ring-teal-100" />
                  <div className="min-w-0 flex-1">
                    <h3 className="mb-2 break-words text-base font-bold leading-relaxed text-slate-900 md:text-lg">
                      {item.title}
                    </h3>
                    <p className="break-words text-base leading-[1.9] text-slate-700">
                      {item.description}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Conditions and treatments: one unified list panel */}
        <div className="mt-12 sm:mt-16">
          <header className="mb-6 max-w-5xl">
            <h3 className="mb-3 text-xl font-extrabold leading-relaxed text-slate-900 sm:text-2xl">
              {text.servicesTitle}
            </h3>
            <p className="text-base leading-[1.9] text-slate-700 md:text-lg">
              {text.intro}
            </p>
          </header>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-sm backdrop-blur-xl">
            <div aria-hidden="true" className="h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500" />
            <ul role="list" className="m-0 grid list-none grid-cols-1 p-0 md:grid-cols-2">
              {conditions.map((condition) => (
                <li key={condition.en} className="group flex min-w-0 items-start gap-3 border-b border-slate-200/80 px-5 py-3.5 transition-colors duration-300 hover:bg-blue-50/80 motion-reduce:transition-none last:border-b-0 md:even:border-l md:[&:nth-last-child(2)]:border-b-0">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500 transition-colors duration-300 group-hover:bg-teal-600" />
                  <span className="min-w-0 break-words text-sm font-medium leading-relaxed text-slate-700 group-hover:text-blue-900 sm:text-base">
                    {condition[language]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DentistryActivities;
