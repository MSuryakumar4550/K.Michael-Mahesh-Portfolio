import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "#about", label: "About Me" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#subjects", label: "Subjects" },
  { href: "#research", label: "Research" },
  { href: "#journals", label: "Publications" },
  { href: "#blog", label: "Blog" },
  { href: "#connect", label: "Connect" }
];

export function Navbar({ onNavClick, currentView }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      if (window.scrollY < 100) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (currentView === "privacy") return;

    const sections = NAV_ITEMS.map(item => document.querySelector(item.href)).filter(
      el => el !== null
    );

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px",
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, [currentView]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (currentView === "privacy") {
      onNavClick("home");
      setTimeout(() => {
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? "bg-white/96 backdrop-blur-xl border-b border-[#dbe7f5] shadow-[0_14px_35px_rgba(25,80,150,0.06)]"
          : "bg-white/96 backdrop-blur-xl border-b border-[#dbe7f5]"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between relative">
        {/* Brand */}
        <a 
          href="#home" 
          onClick={(e) => handleLinkClick(e, "#home")}
          className="flex items-center gap-3 select-none"
        >
          <div className="w-[44px] h-[44px] rounded-[12px] bg-gradient-to-br from-[#0b5cad] to-[#4f8df7] text-white flex items-center justify-center font-extrabold text-base">
            KM
          </div>
          <div className="leading-tight">
            <div className="font-extrabold text-[#083b75] text-[18px]">Dr. K. Michael Mahesh</div>
            <div className="text-[12px] text-[#5f6f85] font-semibold">
              AI Researcher | Professor | Mentor
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-3.5 xl:gap-[22px] text-sm font-bold">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.substring(1) && currentView !== "privacy";
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`px-1 py-2 block transition-all duration-300 text-[14px] font-bold ${
                    isActive 
                      ? "text-[#0b5cad]" 
                      : "text-[#083b75] hover:text-[#0b5cad]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-[#083b75] hover:text-[#0b5cad] transition-colors rounded-xl bg-[#eaf4ff] border border-[#dbe7f5]"
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden absolute top-[72px] left-0 right-0 bg-white/98 backdrop-blur-2xl border-b border-[#dbe7f5] shadow-lg overflow-hidden z-40"
            >
              <ul className="flex flex-col p-6 gap-3 font-semibold text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="block py-2.5 px-4 rounded-xl text-slate-700 hover:bg-[#eaf4ff] hover:text-[#0b5cad] transition-all font-bold"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
