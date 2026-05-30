import { motion } from "motion/react";
import profileImg from "../../assets/profile.jpg";
import bannerImg from "../../assets/banner.jpg";
import { profile, profileLinks } from "./data";

export function Hero() {
  return (
    <>
      {/* Hero Section */}
      <section 
        id="home" 
        className="relative overflow-hidden bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(90deg, rgba(4, 75, 145, 0.90), rgba(4, 75, 145, 0.68)), url(${bannerImg})` 
        }}
      >
        <div className="max-w-7xl mx-auto px-6 pt-28 pb-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-[210px_1fr] gap-9 md:gap-[36px] items-center text-center md:text-left">
            
            {/* Profile Photo Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="mx-auto md:mx-0 shrink-0"
            >
              <div className="w-[210px] h-[210px] bg-white p-[8px] rounded-full shadow-[0_14px_35px_rgba(25,80,150,0.12)]">
                <img
                  src={profileImg}
                  alt={profile.name}
                  className="w-full h-full rounded-full object-cover border-4 border-[#eaf4ff]"
                />
              </div>
            </motion.div>

            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-white"
            >
              <p className="text-sm font-bold text-[#dbeafe] mb-2.5 tracking-wide border-b border-[#dbeafe]/30 pb-1.5 inline-block">
                {profile.tagline}
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.1] mb-2.5">
                {profile.name}
              </h1>
              <h2 className="text-lg md:text-[22px] font-bold text-[#fef3c7] mb-2.5">
                {profile.role}
              </h2>
              <p className="text-sm md:text-[17px] font-medium text-[#f8fafc] leading-relaxed">
                {profile.keywords.join(" • ")}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5 justify-center md:justify-start">
                <a
                  href="#connect"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("connect")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center justify-center px-5.5 py-3.5 rounded-[10px] font-extrabold text-sm bg-[#0b5cad] text-white hover:bg-[#083b75] hover:-translate-y-0.5 hover:shadow-[0_14px_35px_rgba(25,80,150,0.12)] transition-all cursor-pointer"
                >
                  Contact for Training
                </a>
                <a
                  href={profile.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5.5 py-3.5 rounded-[10px] font-extrabold text-sm bg-white text-[#083b75] hover:bg-slate-50 border border-slate-100 hover:-translate-y-0.5 hover:shadow-[0_14px_35px_rgba(25,80,150,0.12)] transition-all cursor-pointer"
                >
                  Download Resume
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Profile Links Section */}
      <section className="py-6 bg-white border-b border-slate-150">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 p-[18px] bg-white border border-[#dbe7f5] rounded-[22px] shadow-[0_14px_35px_rgba(25,80,150,0.12)]">
            {profileLinks.map((link, idx) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
                className="flex flex-col items-center justify-center p-3 rounded-[14px] hover:bg-[#eaf4ff] hover:scale-[1.05] hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <span className={`w-[38px] h-[38px] rounded-[10px] flex items-center justify-center text-white font-black text-sm select-none ${
                  link.iconClass === 'linkedin' ? 'bg-[#0a66c2]' :
                  link.iconClass === 'scholar' ? 'bg-[#4285f4]' :
                  link.iconClass === 'scopus' ? 'bg-[#f36c21]' :
                  link.iconClass === 'wos' ? 'bg-[#5b21b6]' : 'bg-[#111827]'
                }`}>
                  {link.icon}
                </span>
                <strong className="mt-2 text-xs font-bold text-slate-800 group-hover:text-brand">{link.name}</strong>
                <small className="text-[10px] text-slate-500">{link.action}</small>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
