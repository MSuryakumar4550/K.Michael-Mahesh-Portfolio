import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { publications } from "./data";
import { Search, Filter, ExternalLink, Bookmark } from "lucide-react";

export function Publications() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedQuartile, setSelectedQuartile] = useState("All");

  const filterTabs = [
    { value: "All", label: "All Works" },
    { value: "Q1", label: "Q1 Ranked" },
    { value: "Q2", label: "Q2 Ranked" },
    { value: "Q3/Q4", label: "Q3/Q4 Ranked" },
    { value: "Conference", label: "Conferences/Chapters" }
  ];

  const filteredPublications = publications.filter((pub) => {
    // Search filter
    const matchesSearch = 
      pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.journal.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.year.includes(searchTerm);

    // Quartile/Category filter
    if (selectedQuartile === "All") return matchesSearch;
    if (selectedQuartile === "Q1") return matchesSearch && pub.quartile === "Q1";
    if (selectedQuartile === "Q2") return matchesSearch && pub.quartile === "Q2";
    if (selectedQuartile === "Q3/Q4") {
      return matchesSearch && (pub.quartile === "Q3" || pub.quartile === "Q4");
    }
    if (selectedQuartile === "Conference") {
      return matchesSearch && (pub.quartile === "Conference" || pub.quartile === "N/A" || pub.quartile === "Not Applicable");
    }
    return matchesSearch;
  });

  return (
    <section id="journals" className="py-20 px-6 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center mb-12">
          <p className="text-sm font-extrabold uppercase tracking-widest text-brand">
            International Journals
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-black text-brand-dark tracking-tight">
            Selected Publications
          </h2>
          <div className="w-16 h-1 bg-brand mx-auto mt-4 rounded-full" />
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search bar */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by title, journal, or year..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand text-xs font-semibold text-slate-700 bg-slate-50"
            />
          </div>

          {/* Filtering tabs */}
          <div className="flex flex-wrap gap-1.5 justify-center">
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setSelectedQuartile(tab.value)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedQuartile === tab.value
                    ? "bg-brand text-white shadow-sm"
                    : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Publications List */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredPublications.map((pub, idx) => (
              <motion.div
                key={pub.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl p-5 md:p-6 border border-slate-200 border-l-[6px] border-l-brand shadow-card hover:shadow-glow hover:-translate-y-0.5 transition-all flex gap-4 md:gap-6 items-start"
              >
                {/* Index Bubble */}
                <span className="w-9 h-9 rounded-full bg-brand-soft text-brand font-black text-sm flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm md:text-base font-extrabold text-brand-dark leading-snug">
                    {pub.title}
                  </h4>
                  
                  <p className="text-xs text-slate-500 font-semibold mt-2 leading-relaxed">
                    <span className="text-slate-800 font-bold italic">{pub.journal}</span>, {pub.year}
                  </p>

                  {/* Badges / Metrics Row */}
                  <div className="flex flex-wrap items-center gap-2 mt-3 text-[10px] font-extrabold">
                    {pub.quartile && pub.quartile !== "N/A" && (
                      <span className={`px-2.5 py-1 rounded-md ${
                        pub.quartile === "Q1" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                        pub.quartile === "Q2" ? "bg-blue-50 text-blue-700 border border-blue-200" :
                        "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}>
                        Quartile: {pub.quartile}
                      </span>
                    )}
                    {pub.sjr && (
                      <span className="px-2.5 py-1 rounded-md bg-purple-50 text-purple-700 border border-purple-200">
                        SJR: {pub.sjr}
                      </span>
                    )}
                    {pub.abdc && (
                      <span className="px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                        ABDC: {pub.abdc}
                      </span>
                    )}
                    {pub.abs && (
                      <span className="px-2.5 py-1 rounded-md bg-cyan-50 text-cyan-700 border border-cyan-200">
                        ABS: {pub.abs}
                      </span>
                    )}
                  </div>

                  {/* DOI link */}
                  {pub.doi && (
                    <div className="mt-3 flex items-center gap-1.5 text-xs">
                      <Bookmark className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-400 font-bold">DOI:</span>
                      <a
                        href={`https://doi.org/${pub.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand hover:underline font-bold inline-flex items-center gap-1"
                      >
                        {pub.doi} <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty state */}
          {filteredPublications.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
              <p className="text-slate-400 font-bold text-sm">
                No publications found matching your search.
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
