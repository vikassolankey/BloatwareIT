import { motion } from 'motion/react';
import { ArrowRight, Play, Cpu } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border-primary/20"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-white/80">Next-Gen Digital Solutions</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-6 tracking-tight"
          >
            Innovative <span className="text-gradient">IT Solutions</span> for Modern Businesses
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-base md:text-xl text-white/60 mb-10 max-w-xl leading-relaxed"
          >
            We empower enterprises with cutting-edge technology, from custom software to cloud infrastructure. Transform your vision into digital reality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl transition-all shadow-2xl shadow-primary/30 flex items-center justify-center gap-2 group active:scale-95">
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 glass hover:bg-white/10 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2 group active:scale-95">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                <Play className="w-4 h-4 fill-current" />
              </div>
              Watch Demo
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-16 flex flex-col sm:flex-row items-center gap-6 sm:gap-8 opacity-40 grayscale"
          >
            <span className="text-xs font-bold tracking-widest uppercase">Trusted By Leading Brands</span>
            <div className="flex gap-6 sm:gap-8 items-center overflow-hidden">
              <div className="w-20 h-6 bg-white/20 rounded-lg" />
              <div className="w-20 h-6 bg-white/20 rounded-lg" />
              <div className="w-20 h-6 bg-white/20 rounded-lg" />
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          className="relative block"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl rounded-full animate-pulse lg:block hidden" />
          <div className="relative glass rounded-[2rem] md:rounded-[2.5rem] p-4 md:p-8 border-white/10 shadow-2xl overflow-hidden group">
            <img
              src="https://picsum.photos/seed/tech/800/600"
              alt="Tech Dashboard"
              className="rounded-xl md:rounded-2xl shadow-lg group-hover:scale-105 transition-transform duration-700 w-full h-auto"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-darker via-transparent to-transparent opacity-60" />
            
            <div className="absolute bottom-6 left-6 right-6 md:bottom-12 md:left-12 md:right-12">
              <div className="glass p-4 md:p-6 rounded-xl md:rounded-2xl border-white/20 backdrop-blur-2xl">
                <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <Cpu className="text-primary w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm md:text-base">System Optimized</h4>
                    <p className="text-[10px] md:text-xs text-white/60">Real-time performance tracking</p>
                  </div>
                </div>
                <div className="h-1.5 md:h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '85%' }}
                    transition={{ delay: 1.5, duration: 1.5 }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

