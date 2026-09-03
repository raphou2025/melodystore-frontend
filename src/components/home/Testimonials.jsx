// import { motion } from "framer-motion";
// import { StarIcon } from "@heroicons/react/24/solid";

// const testimonials = [
//   {
//     name: "Sarah Johnson",
//     role: "Professional Pianist",
//     content:
//       "The Yamaha C3X I purchased from MelodyStore has transformed my performances. The quality is exceptional!",
//     image:
//       "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=center",
//     rating: 5,
//   },
//   {
//     name: "Michael Chen",
//     role: "Guitar Instructor",
//     content:
//       "I recommended MelodyStore to all my students. Their selection and customer service are unmatched.",
//     image:
//       "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=center",
//     rating: 5,
//   },
//   {
//     name: "Emily Rodriguez",
//     role: "Orchestra Musician",
//     content:
//       "Finding professional-grade instruments online can be challenging, but MelodyStore makes it effortless.",
//     image:
//       "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=center",
//     rating: 5,
//   },
// ];

// const Testimonials = () => {
//   return (
//     <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-12"
//         >
//           <h2 className="text-4xl md:text-5xl font-display font-bold">
//             What Our <span className="gradient-text">Musicians Say</span>
//           </h2>
//           <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
//             Real stories from real musicians
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {testimonials.map((testimonial, index) => (
//             <motion.div
//               key={testimonial.name}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//               className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg dark:shadow-gray-900/30 hover:shadow-xl dark:hover:shadow-gray-900/50 transition-all duration-300"
//             >
//               <div className="flex items-center gap-4 mb-4">
//                 <img
//                   src={testimonial.image}
//                   alt={testimonial.name}
//                   className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
//                 />
//                 <div>
//                   <h4 className="font-semibold">{testimonial.name}</h4>
//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     {testimonial.role}
//                   </p>
//                 </div>
//               </div>
//               <div className="flex gap-1 mb-3">
//                 {[...Array(testimonial.rating)].map((_, i) => (
//                   <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
//                 ))}
//               </div>
//               <p className="text-gray-600 dark:text-gray-300 italic leading-relaxed">
//                 "{testimonial.content}"
//               </p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonials;

import { motion } from 'framer-motion';
import { StarIcon } from '@heroicons/react/24/solid';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Professional Pianist',
    content: 'The Yamaha C3X I purchased from MelodyStore has transformed my performances. The quality is exceptional!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=center',
    rating: 5
  },
  {
    name: 'Michael Chen',
    role: 'Guitar Instructor',
    content: 'I recommended MelodyStore to all my students. Their selection and customer service are unmatched.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=center',
    rating: 5
  },
  {
    name: 'Emily Rodriguez',
    role: 'Orchestra Musician',
    content: 'Finding professional-grade instruments online can be challenging, but MelodyStore makes it effortless.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=center',
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-white dark:bg-dark-card transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 dark:text-gray-200 transition-colors duration-300">
            What Our <span className="gradient-text">Musicians Say</span>
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 transition-colors duration-300">
            Real stories from real musicians
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-light dark:bg-dark-hover rounded-2xl p-6 shadow-lg dark:shadow-2xl hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
                />
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 transition-colors duration-300">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">
                    {testimonial.role}
                  </p>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-400 italic leading-relaxed transition-colors duration-300">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
