import { motion } from "motion/react";
import { profile } from "./data";
import { Phone, Mail, MapPin } from "lucide-react";

export function Connect() {
  return (
    <section id="connect" className="py-16 px-6 bg-slate-50 border-t border-slate-200">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          
          {/* Invitation Message */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-black text-brand-dark tracking-tight">
              Let's Connect
            </h2>
            <p className="mt-4 text-slate-500 font-semibold leading-relaxed text-sm md:text-base">
              I am open to research collaborations, partnerships, academic initiatives, funded project consultations, guest lectures, and student training workshops. Feel free to reach out.
            </p>
          </motion.div>

          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-soft"
          >
            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Call / WhatsApp
                  </span>
                  <a
                    href={`tel:${profile.contact.phone}`}
                    className="text-sm font-extrabold text-brand-dark hover:text-brand transition-colors"
                  >
                    {profile.contact.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Write Email
                  </span>
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="text-sm font-extrabold text-brand-dark hover:text-brand transition-colors break-all"
                  >
                    {profile.contact.email}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Location
                  </span>
                  <span className="text-sm font-extrabold text-brand-dark">
                    {profile.contact.address}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
