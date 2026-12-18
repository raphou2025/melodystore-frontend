// import { motion } from 'framer-motion';

// const About = () => {
//   return (
//     <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         <h1 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
//           About <span className="gradient-text">MelodyStore</span>
//         </h1>
//         <p className="text-center text-gray-600 text-lg mb-12">
//           Where music comes to life
//         </p>
        
//         <div className="prose prose-lg mx-auto">
//           <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-6">
//             <p className="text-gray-600 text-lg">
//               Founded in 2020, MelodyStore has grown from a small boutique to a 
//               premier destination for musicians seeking quality instruments. Our 
//               mission is to provide exceptional instruments that inspire creativity 
//               and elevate musical expression.
//             </p>
            
//             <p className="text-gray-600 text-lg">
//               We carefully curate our collection from the world's finest 
//               manufacturers, ensuring every instrument meets our rigorous standards 
//               for quality, tone, and playability.
//             </p>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
//               <div className="text-center p-6 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl">
//                 <div className="text-4xl font-bold gradient-text">500+</div>
//                 <p className="text-gray-600 mt-1">Premium Instruments</p>
//               </div>
//               <div className="text-center p-6 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl">
//                 <div className="text-4xl font-bold gradient-text">10K+</div>
//                 <p className="text-gray-600 mt-1">Happy Musicians</p>
//               </div>
//               <div className="text-center p-6 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl">
//                 <div className="text-4xl font-bold gradient-text">50+</div>
//                 <p className="text-gray-600 mt-1">Trusted Brands</p>
//               </div>
//             </div>

//             <div className="mt-8 p-6 bg-primary/5 rounded-xl border border-primary/10">
//               <h3 className="text-xl font-semibold mb-2">Our Promise</h3>
//               <p className="text-gray-600">
//                 Every instrument you see at MelodyStore has been carefully selected 
//                 and tested by our team of experienced musicians. We stand behind 
//                 every product we sell with a 100% satisfaction guarantee.
//               </p>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default About;

import { motion } from 'framer-motion';
import { HiOutlineAcademicCap, HiOutlineLocationMarker, HiOutlineBriefcase, HiOutlineUserGroup } from 'react-icons/hi';
// Import local images
import RaphouPhoto from '../assets/image/Profile/cv pic.jpg';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
          About <span className="gradient-text">MelodyStore</span>
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-400 text-lg mb-12 transition-colors duration-300">
          Where music comes to life
        </p>
        
        <div className="prose prose-lg mx-auto">
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg dark:shadow-2xl p-8 md:p-12 space-y-6 transition-colors duration-300">
            
            {/* Founders Section */}
            <div className="mb-8 p-6 bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 rounded-2xl border border-primary/20 dark:border-primary/30">
              <div className="flex items-center gap-2 mb-6">
                <HiOutlineUserGroup className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-display font-bold text-gray-800 dark:text-gray-200">
                  Meet the Founder
                </h2>
              </div>
              
              <div className="grid grid-cols-1 gap-8">
                {/* Founder 1: Raphou Phal */}
                <div className="flex flex-col items-center text-center max-w-md mx-auto">
                  <div className="flex-shrink-0 mb-4">
                    <img 
                      src={RaphouPhoto}
                      alt="Raphou Phal - Co-Founder of MelodyStore"
                      className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-primary/30 shadow-lg hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                    Raphou Phal
                  </h3>
                  <p className="text-primary font-medium text-sm">Co-Founder & Developer</p>
                  <div className="mt-3 space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                    <p className="flex items-center justify-center gap-1">
                      <HiOutlineAcademicCap className="w-4 h-4" />
                      Computer Science Student
                    </p>
                    <p className="flex items-center justify-center gap-1">
                      <HiOutlineLocationMarker className="w-4 h-4" />
                      Norton University
                    </p>
                    <p className="flex items-center justify-center gap-1">
                      <HiOutlineBriefcase className="w-4 h-4" />
                      Year 3
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      📍 Phnom Penh, Cambodia
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* About Store Section */}
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                Founded in 2024 by <span className="font-semibold text-primary">Raphou Phal</span>,
                MelodyStore was born from a passion for music, technology, and design. As a Computer
                Science student at Norton University, Raphou combined technical expertise with design
                skills to create a platform that connects musicians with premium instruments.
              </p>
              
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                What started as a university project has grown into a trusted destination for 
                musicians in Cambodia and beyond. Every instrument on MelodyStore is carefully
                selected to ensure the highest quality, just as Raphou envisioned when he first
                started this journey in Phnom Penh.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-6 bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 rounded-xl transition-colors duration-300">
                <div className="text-4xl font-bold gradient-text">500+</div>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Premium Instruments</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 rounded-xl transition-colors duration-300">
                <div className="text-4xl font-bold gradient-text">10K+</div>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Happy Musicians</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 rounded-xl transition-colors duration-300">
                <div className="text-4xl font-bold gradient-text">50+</div>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Trusted Brands</p>
              </div>
            </div>

            {/* Founders' Vision */}
            <div className="grid grid-cols-1 gap-6 mt-8">
              {/* Raphou's Vision */}
              <div className="p-6 bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/10 dark:border-primary/20 transition-colors duration-300 max-w-2xl mx-auto">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  Raphou's Vision
                </h3>
                <p className="text-gray-600 dark:text-gray-300 italic leading-relaxed text-sm">
                  "My goal is to make high-quality instruments accessible to every musician 
                  in Cambodia. As a student at Norton University, I understand the importance 
                  of having the right tools to pursue your passion."
                </p>
                <p className="mt-2 text-primary font-medium text-sm">
                  — Raphou Phal
                </p>
              </div>

            </div>

            {/* University Connection */}
            <div className="grid grid-cols-1 gap-4 mt-6">
              <div className="p-4 bg-gray-50 dark:bg-dark-hover rounded-xl border border-gray-200 dark:border-gray-700 transition-colors duration-300">
                <div className="flex items-center gap-3">
                  <HiOutlineAcademicCap className="w-6 h-6 text-primary" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-semibold">Norton University</span>
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      Computer Science • Year 3 • Phnom Penh
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default About;