import { motion } from 'motion/react';
import SectionHeading from '@/components/SectionHeading';
import { Zap, Shield, Heart, Lightbulb } from 'lucide-react';

const features = [
  {
    title: 'Lightning Fast',
    description: 'We optimize every line of code for maximum performance and speed.',
    icon: Zap,
  },
  {
    title: 'Enterprise Security',
    description: 'Your data is protected by industry-leading security standards.',
    icon: Shield,
  },
  {
    title: 'Client Centric',
    description: 'We prioritize your vision and goals in every step of the process.',
    icon: Heart,
  },
  {
    title: 'Innovative Thinking',
    description: 'We leverage the latest tech to give you a competitive edge.',
    icon: Lightbulb,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Why Businesses Trust Us"
          subtitle="The Bloatware Advantage"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group h-full"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-[2rem] blur opacity-0 group-hover:opacity-30 transition duration-500" />
              <div className="relative h-full glass p-8 rounded-[2rem] border-white/10 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
