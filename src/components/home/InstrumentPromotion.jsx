import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const InstrumentPromotion = () => (
  <section className="py-12 bg-white dark:bg-dark-card transition-colors duration-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-purple-700 to-indigo-900 px-6 py-12 text-white shadow-xl sm:px-12 md:py-16"
      >
        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[32px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-28 right-1/4 h-64 w-64 rounded-full border-[24px] border-white/10" />

        <div className="relative max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/80">
            Make room for music
          </p>
          <h2 className="mt-4 text-4xl font-display font-bold leading-tight sm:text-5xl">
            Your next favorite instrument is waiting.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            From first practice to the next performance, explore instruments
            chosen to help you find your sound.
          </p>
          <Link
            to="/Contact"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 font-semibold text-primary transition hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-purple-800"
          >
            Shop Instruments
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

export default InstrumentPromotion;
