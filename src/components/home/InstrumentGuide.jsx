import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const tips = [
  {
    number: '01',
    title: 'Start with your musical goals',
    description:
      'Think about the music you want to play and where you will practice. Your preferred style and available space can help narrow down the right instrument.'
  },
  {
    number: '02',
    title: 'Choose what fits your experience',
    description:
      'Beginners may value comfort and ease of use, while experienced players may want particular features, materials, or a more specialized sound.'
  },
  {
    number: '03',
    title: 'Compare the details',
    description:
      'Check the instrument’s size, included accessories, condition, and care requirements. Make sure the description matches what you need before ordering.'
  }
];

const InstrumentGuide = () => (
  <section className="py-20 bg-light dark:bg-dark-bg transition-colors duration-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <p className="text-primary font-semibold uppercase tracking-wider">
          A quick buyer’s guide
        </p>
        <h2 className="mt-3 text-4xl md:text-5xl font-display font-bold text-gray-800 dark:text-gray-200">
          Find the <span className="gradient-text">Right Instrument</span>
        </h2>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A few things to consider before choosing your next instrument.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tips.map((tip, index) => (
          <motion.article
            key={tip.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="rounded-2xl bg-white dark:bg-dark-card p-7 shadow-lg dark:shadow-2xl"
          >
            <span className="text-sm font-bold text-primary">{tip.number}</span>
            <h3 className="mt-3 text-xl font-semibold text-gray-800 dark:text-gray-200">
              {tip.title}
            </h3>
            <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
              {tip.description}
            </p>
          </motion.article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link to="/products" className="btn-primary inline-block">
          Explore Instruments
        </Link>
      </div>
    </div>
  </section>
);

export default InstrumentGuide;
