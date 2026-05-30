import { motion } from "motion/react";
import { profile, skills, experience, education } from "./data";

export function About() {
  return (
    <section id="about" className="py-12 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[18px] items-stretch">
          
          {/* About Me Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-[18px] p-6 border border-[#dbe7f5] shadow-[0_14px_35px_rgba(25,80,150,0.12)] flex flex-col justify-start"
          >
            <h2 className="text-xl md:text-2xl font-bold text-[#083b75] mb-3.5">
              About Me
            </h2>
            <div className="space-y-3.5 text-[#5f6f85] font-medium text-[14px] leading-relaxed">
              {profile.bio.map((paragraph, i) => (
                <p key={i}>
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Skills Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="bg-white rounded-[18px] p-6 border border-[#dbe7f5] shadow-[0_14px_35px_rgba(25,80,150,0.12)] flex flex-col justify-start"
            id="skills"
          >
            <h2 className="text-xl md:text-2xl font-bold text-[#083b75] mb-3.5">
              Skills
            </h2>
            <div className="flex flex-wrap gap-[9px]">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-[11px] py-[8px] rounded-[8px] bg-[#eaf4ff] text-[#083b75] font-bold text-[13px] hover:scale-[1.02] transition-transform cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Experience Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-[18px] p-6 border border-[#dbe7f5] shadow-[0_14px_35px_rgba(25,80,150,0.12)] flex flex-col justify-start"
            id="experience"
          >
            <h2 className="text-xl md:text-2xl font-bold text-[#083b75] mb-3.5">
              Experience
            </h2>
            <div className="grid gap-[14px]">
              {experience.map((exp, idx) => (
                <div key={idx}>
                  <strong className="text-[#0b5cad] font-bold text-[14px] block">
                    {exp.period}
                  </strong>
                  <p className="text-[#5f6f85] font-semibold text-[14px] leading-relaxed mt-0.5">
                    {exp.role}, {exp.place}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="bg-white rounded-[18px] p-6 border border-[#dbe7f5] shadow-[0_14px_35px_rgba(25,80,150,0.12)] flex flex-col justify-start"
            id="education"
          >
            <h2 className="text-xl md:text-2xl font-bold text-[#083b75] mb-3.5">
              Education
            </h2>
            <div className="grid gap-[14px]">
              {education.map((edu, idx) => (
                <div key={idx}>
                  <strong className="text-[#0b5cad] font-bold text-[14px] block">
                    {edu.period}
                  </strong>
                  <p className="text-[#5f6f85] font-semibold text-[14px] leading-relaxed mt-0.5">
                    {edu.degree}, {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
