import { motion } from 'motion/react';
import SectionHeading from '@/components/SectionHeading';
import { CheckCircle2, Users, Rocket, Trophy } from 'lucide-react';

const stats = [
  { label: 'Projects Completed', value: '500+', icon: Rocket },
  { label: 'Happy Clients', value: '250+', icon: Users },
  { label: 'Years Experience', value: '12+', icon: Trophy },
  { label: 'Expert Team', value: '80+', icon: CheckCircle2 },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full" />
            <div className="relative glass rounded-[2rem] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                alt="Our Team"
                className="w-full h-[500px] object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-darker via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-2xl border-white/20">
                <p className="text-lg italic text-white/90">
                  "Our mission is to simplify complexity and drive innovation through technology."
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary" />
                  <div>
                    <p className="font-bold text-sm">John Doe</p>
                    <p className="text-xs text-white/60">CEO, Bloatware IT</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div>
            <SectionHeading
              title="We Build Solutions That Scale"
              subtitle="About Our Company"
              centered={false}
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-white/60 mb-8 leading-relaxed"
            >
              Founded in 2012, Bloatware IT Solutions has been at the forefront of digital transformation. We don't just write code; we solve business problems with elegant, high-performance technology.
            </motion.p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="glass p-6 rounded-2xl border-white/10 hover:border-primary/50 transition-colors group"
                >
                  <stat.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                  <p className="text-sm text-white/40 uppercase tracking-wider font-semibold">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
