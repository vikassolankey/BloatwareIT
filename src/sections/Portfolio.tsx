import { motion } from 'motion/react';
import SectionHeading from '@/components/SectionHeading';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'FinTech Dashboard',
    category: 'Web App',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'D3.js', 'Node.js'],
  },
  {
    title: 'HealthTrack Mobile',
    category: 'Mobile App',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
    tags: ['React Native', 'Firebase'],
  },
  {
    title: 'EcoStore E-commerce',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=800',
    tags: ['Next.js', 'Stripe', 'Tailwind'],
  },
  {
    title: 'AI Image Generator',
    category: 'AI / ML',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    tags: ['Python', 'React', 'OpenAI'],
  },
  {
    title: 'CloudSync Platform',
    category: 'SaaS',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    tags: ['AWS', 'Docker', 'Go'],
  },
  {
    title: 'SmartHome Hub',
    category: 'IoT',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800',
    tags: ['IoT', 'React', 'MQTT'],
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 bg-white/5">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Our Recent Projects"
          subtitle="Portfolio"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-[2rem] overflow-hidden glass border-white/10"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-darker via-darker/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <div className="flex gap-4 mb-6">
                  <button className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:scale-110 transition-transform">
                    <ExternalLink className="w-5 h-5 text-white" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:scale-110 transition-transform">
                    <Github className="w-5 h-5 text-white" />
                  </button>
                </div>
                <span className="text-primary font-bold text-xs uppercase tracking-widest mb-2">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/10 text-[10px] font-bold uppercase tracking-wider border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
