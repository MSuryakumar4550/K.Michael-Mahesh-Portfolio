import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import collegeImg from "../../assets/college.jpg";
import { highlights } from "./data";

export function CountUp({ to, duration = 1.5, suffix = "" }) {
  const [count, setCount] = useState(1);
  const elementRef = useRef(null);

  useEffect(() => {
    let start = 1;
    const end = to;
    if (start === end) return;

    let startTime = null;
    let animationFrameId;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const easeProgress = progress * (2 - progress); // easeOutQuad
      const currentCount = Math.floor(easeProgress * (end - start) + start);
      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animationFrameId = requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [to, duration]);

  return <span ref={elementRef}>{count}{suffix}</span>;
}

export function Highlights() {
  return (
    <section className="py-6 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-[18px] items-stretch">
        
        {/* College Image Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="col-span-1 md:col-span-2 lg:col-span-2 relative min-h-[210px] rounded-[18px] overflow-hidden border border-[#dbe7f5] shadow-[0_14px_35px_rgba(25,80,150,0.12)] group"
        >
          <img
            src={collegeImg}
            alt="Saveetha Engineering College"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end p-5">
            <p className="text-white text-sm font-bold">
              Saveetha Engineering College
            </p>
          </div>
        </motion.div>

        {/* Dynamic Highlight Cards */}
        {highlights.map((h, i) => {
          // Extract numbers for CountUp if applicable
          const numberMatch = h.title.match(/^(\d+)(\+)?/);
          const hasCountUp = numberMatch !== null;
          const numberVal = hasCountUp ? parseInt(numberMatch[1], 10) : 0;
          const suffixVal = hasCountUp ? (numberMatch[2] || "") : "";
          const textLabel = hasCountUp ? h.title.replace(/^\d+\+?\s*/, "") : h.title;

          return (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="col-span-1 lg:col-span-1 bg-white rounded-[18px] p-6 border border-[#dbe7f5] shadow-[0_14px_35px_rgba(25,80,150,0.12)] hover:shadow-glow hover:-translate-y-1 transition-all text-center flex flex-col justify-start"
            >
              <div className="text-3xl mb-4 select-none">
                {h.icon}
              </div>
              
              <h3 className="font-extrabold text-[#083b75] text-[16px] mb-2 leading-snug">
                {hasCountUp ? (
                  <>
                    <CountUp to={numberVal} suffix={suffixVal} /> {textLabel}
                  </>
                ) : (
                  h.title
                )}
              </h3>
              
              <p className="text-[13px] text-[#5f6f85] font-semibold leading-relaxed">
                {h.desc}
              </p>
            </motion.div>
          );
        })}

      </div>
    </section>
  );
}
