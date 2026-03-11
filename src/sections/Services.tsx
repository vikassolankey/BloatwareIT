import { motion } from 'motion/react';
import SectionHeading from '@/components/SectionHeading';
import { Code2, Smartphone, Globe, Cloud, Palette, ShieldCheck } from 'lucide-react';

const services = [
  {
    title: 'Web Development',
    description: 'High-performance, scalable web applications built with modern frameworks.',
    icon: Globe,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile solutions for iOS and Android.',
    icon: Smartphone,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Cloud Solutions',
    description: 'Secure cloud infrastructure and migration services for modern enterprises.',
    icon: Cloud,
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'UI/UX Design',
    description: 'User-centric design that combines aesthetics with seamless functionality.',
    icon: Palette,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Cyber Security',
    description: 'Advanced security protocols to protect your digital assets and data.',
    icon: ShieldCheck,
    color: 'from-indigo-500 to-blue-500',
  },
  {
    title: 'Custom Software',
    description: 'Tailored software solutions designed to meet your specific business needs.',
    icon: Code2,
    color: 'from-pink-500 to-rose-500',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-white/5">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Our Premium Services"
          subtitle="What We Offer"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-8 rounded-[2rem] glass border-white/10 overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity`} />
              
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-white/60 leading-relaxed mb-6">
                {service.description}
              </p>

              <button className="text-sm font-bold text-primary flex items-center gap-2 group/btn">
                Learn More
                <div className="w-6 h-0.5 bg-primary/30 group-hover/btn:w-10 transition-all" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
