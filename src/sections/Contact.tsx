import { motion } from "motion/react";
import SectionHeading from "@/components/SectionHeading";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Let's Build Something Great"
          subtitle="Contact Us"
        />

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold mb-8">Get in Touch</h3>
            <p className="text-white/60 mb-12 text-lg leading-relaxed">
              Ready to start your next project? Our team is here to help you
              navigate the digital landscape.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Mail className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/40 font-bold uppercase tracking-widest mb-1">
                    Email Us
                  </p>
                  <p className="text-xl font-semibold">hello@bloatware.it</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Phone className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/40 font-bold uppercase tracking-widest mb-1">
                    Call Us
                  </p>
                  <p className="text-xl font-semibold">+91 9627492522</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:bg-primary transition-colors">
                  <MapPin className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/40 font-bold uppercase tracking-widest mb-1">
                    Visit Us
                  </p>
                  <p className="text-xl font-semibold">
                    noida, Uttar Pradesh, India
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-[2rem] overflow-hidden glass h-64 border-white/10">
              <iframe
                title="Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.639290622367!2d-122.08374688469248!3d37.42199987982519!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fbbaad3396535%3A0x864016d410b655d!2sGoogleplex!5e0!3m2!1sen!2sus!4v1634567890123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  filter: "invert(90%) hue-rotate(180deg) brightness(0.8)",
                }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass p-10 rounded-[3rem] border-white/10"
          >
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/60 ml-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/60 ml-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="bloatware@gmail.com"
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-2">
                  Subject
                </label>
                <select className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-primary focus:outline-none transition-colors appearance-none">
                  <option className="bg-darker">Web Development</option>
                  <option className="bg-darker">Mobile App</option>
                  <option className="bg-darker">Cloud Solutions</option>
                  <option className="bg-darker">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-2">
                  Message
                </label>
                <textarea
                  placeholder="Tell us about your project..."
                  rows={6}
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-primary focus:outline-none transition-colors resize-none"
                />
              </div>

              <button className="w-full py-5 bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl transition-all shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 group active:scale-95">
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
