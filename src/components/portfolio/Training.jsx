import { motion } from "motion/react";
import { flagshipTraining } from "./data";
import { ArrowRight, BookOpen } from "lucide-react";

export function Training() {
  const getGradient = (color) => {
    switch (color) {
      case "blue":
        return "from-blue-700 to-blue-500";
      case "purple":
        return "from-purple-700 to-purple-500";
      case "green":
        return "from-emerald-700 to-emerald-500";
      case "orange":
        return "from-orange-700 to-orange-500";
      default:
        return "from-slate-700 to-slate-500";
    }
  };

  return (
    <section id="training" className="py-20 px-6 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <p className="text-sm font-extrabold uppercase tracking-widest text-brand">
            Training & Certification Programs
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-black text-brand-dark tracking-tight">
            Flagship Courses for Students, Faculty, & Researchers
          </h2>
          <div className="w-16 h-1 bg-brand mx-auto mt-4 rounded-full" />
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {flagshipTraining.map((t, idx) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-glow hover:-translate-y-1 transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className={`p-5 bg-gradient-to-br ${getGradient(t.color)} text-white flex items-center gap-4`}>
                  <span className="w-10 h-10 rounded-full bg-white/20 border border-white/30 flex items-center justify-center font-black text-lg">
                    {t.id}
                  </span>
                  <h3 className="font-extrabold leading-tight text-base md:text-lg">
                    {t.title}
                  </h3>
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold text-slate-500 italic mb-4">
                    {t.subtitle}
                  </p>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="w-4 h-4 text-brand" />
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Curriculum includes
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {t.skills.map((skill) => (
                      <li 
                        key={skill} 
                        className="text-xs font-semibold text-slate-600 flex items-start gap-1.5"
                      >
                        <span className="text-brand shrink-0 mt-0.5">•</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 pt-0">
                <a
                  href="#connect"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("connect")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full py-2.5 rounded-xl text-center text-xs font-bold text-white bg-brand hover:bg-brand-dark transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  Contact for Training <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Callout Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 p-6 rounded-2xl bg-brand-soft border border-brand-light flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm"
        >
          <p className="text-sm font-bold text-brand-dark text-center md:text-left leading-relaxed max-w-3xl">
            🎓 If you or your institution are looking for specialized training in <strong className="text-brand">Python, Machine Learning, Deep Learning, Digital Image Processing, Computer Vision, OpenCV, or PyTorch</strong>, feel free to get in touch.
          </p>
          <a
            href="#connect"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("connect")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-6 py-3 rounded-xl font-bold text-sm bg-brand text-white border border-brand hover:-translate-y-0.5 transition-all shadow-sm"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
