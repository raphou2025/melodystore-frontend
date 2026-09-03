// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { ArrowRightIcon } from "@heroicons/react/24/outline";

// const Hero = () => {
//   return (
//     <section className="relative bg-gradient-to-br from-primary/5 via-white dark:via-gray-900 to-secondary/5 dark:to-gray-800/5 py-20 overflow-hidden transition-colors duration-300">
//       <div className="absolute inset-0 bg-grid-pattern opacity-5" />

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
//         <div className="grid lg:grid-cols-2 gap-12 items-center">
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
//               🎵 Premium Instruments
//             </span>
//             <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight">
//               Where Music
//               <span className="gradient-text block">Comes to Life</span>
//             </h1>
//             <p className="mt-6 text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
//               Discover premium instruments handpicked for musicians who demand
//               excellence. From classical to contemporary, find your perfect
//               sound.
//             </p>
//             <div className="mt-8 flex flex-wrap gap-4">
//               <Link
//                 to="/products"
//                 className="btn-primary flex items-center gap-2 group"
//               >
//                 Explore Instruments
//                 <ArrowRightIcon className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
//               </Link>
//               <Link to="/about" className="btn-secondary">
//                 Learn More
//               </Link>
//             </div>
//             <div className="mt-8 flex items-center gap-8">
//               <div>
//                 <p className="text-3xl font-bold gradient-text">10K+</p>
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   Happy Musicians
//                 </p>
//               </div>
//               <div>
//                 <p className="text-3xl font-bold gradient-text">500+</p>
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   Premium Brands
//                 </p>
//               </div>
//               <div>
//                 <p className="text-3xl font-bold gradient-text">98%</p>
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   Satisfaction Rate
//                 </p>
//               </div>
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="relative"
//           >
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-4">
//                 <img
//                   src="https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=400&fit=crop&crop=center"
//                   alt="Grand Piano"
//                   className="rounded-2xl shadow-2xl object-cover w-full h-64"
//                   loading="lazy"
//                 />
//                 <img
//                   src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop&crop=center"
//                   alt="Electric Guitar"
//                   className="rounded-2xl shadow-2xl object-cover w-full h-48"
//                   loading="lazy"
//                 />
//               </div>
//               <div className="space-y-4 pt-8">
//                 <img
//                   src="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop&crop=center"
//                   alt="Violin"
//                   className="rounded-2xl shadow-2xl object-cover w-full h-48"
//                   loading="lazy"
//                 />
//                 <img
//                   src="https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=400&h=400&fit=crop&crop=center"
//                   alt="Drums"
//                   className="rounded-2xl shadow-2xl object-cover w-full h-64"
//                   loading="lazy"
//                 />
//               </div>
//             </div>
//             <div className="absolute -z-10 -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl rounded-full" />
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-light to-secondary/5 dark:from-primary/10 dark:via-dark-bg dark:to-secondary/10 py-20 overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 bg-primary/10 dark:bg-primary/20 text-primary rounded-full text-sm font-semibold mb-4 transition-colors duration-300">
              🎵 Premium Instruments
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight text-gray-800 dark:text-gray-200 transition-colors duration-300">
              Where Music
              <span className="gradient-text block">Comes to Life</span>
            </h1>
            <p className="mt-6 text-xl text-gray-600 dark:text-gray-400 leading-relaxed transition-colors duration-300">
              Discover premium instruments handpicked for musicians who demand excellence. 
              From classical to contemporary, find your perfect sound.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary flex items-center gap-2 group">
                Explore Instruments
                <ArrowRightIcon className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/about" className="btn-secondary">
                Learn More
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-8">
              <div>
                <p className="text-3xl font-bold gradient-text">10K+</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">Happy Musicians</p>
              </div>
              <div>
                <p className="text-3xl font-bold gradient-text">500+</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">Premium Brands</p>
              </div>
              <div>
                <p className="text-3xl font-bold gradient-text">98%</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">Satisfaction Rate</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=400&fit=crop&crop=center"
                  alt="Grand Piano"
                  className="rounded-2xl shadow-2xl object-cover w-full h-64"
                  loading="lazy"
                />
                <img
                  src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop&crop=center"
                  alt="Electric Guitar"
                  className="rounded-2xl shadow-2xl object-cover w-full h-48"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop&crop=center"
                  alt="Violin"
                  className="rounded-2xl shadow-2xl object-cover w-full h-48"
                  loading="lazy"
                />
                <img
                  src="https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=400&h=400&fit=crop&crop=center"
                  alt="Drums"
                  className="rounded-2xl shadow-2xl object-cover w-full h-64"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="absolute -z-10 -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
