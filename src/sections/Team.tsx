import { motion } from 'motion/react';
import SectionHeading from '@/components/SectionHeading';
import { Linkedin, Twitter, Github } from 'lucide-react';

const team = [
  {
    name: 'Alex Rivera',
    role: 'Lead Architect',
    image: 'https://i.pravatar.cc/150?u=alex',
  },
  {
    name: 'Jessica Wong',
    role: 'Senior UI/UX Designer',
    image: 'https://i.pravatar.cc/150?u=jessica',
  },
  {
    name: 'David Smith',
    role: 'Cloud Specialist',
    image: 'https://i.pravatar.cc/150?u=david',
  },
  {
    name: 'Maria Garcia',
    role: 'Full Stack Developer',
    image: 'https://i.pravatar.cc/150?u=maria',
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 px-6 bg-white/5">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Meet Our Experts"
          subtitle="Our Team"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden glass border-white/10 p-4 pb-8 text-center transition-all group-hover:border-primary/50">
                <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 translate-y-10 group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-8 h-8 rounded-full glass hover:bg-primary transition-colors flex items-center justify-center">
                      <Linkedin className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-full glass hover:bg-primary transition-colors flex items-center justify-center">
                      <Twitter className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-full glass hover:bg-primary transition-colors flex items-center justify-center">
                      <Github className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h4 className="text-xl font-bold mb-1">{member.name}</h4>
                <p className="text-sm text-white/40 uppercase tracking-wider font-semibold">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
