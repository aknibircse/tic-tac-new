"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-12 sm:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col space-y-4"
          >
            <div className="inline-block px-3 py-1 mb-2 text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              Play Anytime, Anywhere
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
              The Classic <span className="text-blue-600 dark:text-blue-400">Tic-Tac-Toe</span> Game Reimagined
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-md">
              Challenge friends or play against AI in this beautifully designed 
              modern take on the timeless game of Tic-Tac-Toe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Button asChild size="lg" className="font-medium">
                <Link href="/auth/signup">
                  Start Playing Now
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-medium">
                <Link href="/game">
                  Play as Guest
                </Link>
              </Button>
            </div>
            <div className="flex items-center space-x-4 mt-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 border-2 border-white dark:border-gray-800" />
                ))}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <span className="font-bold">1,000+</span> players joined this week
              </p>
            </div>
          </motion.div>

          {/* Game Board Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden">
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 p-3">
                {[...Array(9)].map((_, i) => {
                  const symbol = ['X', 'O', '', 'X', '', 'O', 'O', '', 'X'][i];
                  const delay = 0.3 + (i * 0.1);
                  
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay }}
                      className="flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-lg"
                    >
                      {symbol === 'X' && (
                        <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-blue-500">X</span>
                      )}
                      {symbol === 'O' && (
                        <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-red-500">O</span>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Winning line animation */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 1.5 }}
                className="absolute top-[16.7%] left-0 w-full h-0.5 bg-green-500 origin-left"
              />
            </div>

            {/* Decorative elements */}
            <div className="absolute -z-10 w-72 h-72 bg-blue-200 dark:bg-blue-900/30 rounded-full blur-3xl opacity-30 -right-10 -top-10" />
            <div className="absolute -z-10 w-72 h-72 bg-purple-200 dark:bg-purple-900/30 rounded-full blur-3xl opacity-30 -left-10 -bottom-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import { Button } from "@/components/ui/button";

// export default function Hero() {
//   return (
//     <section className="relative w-full overflow-hidden bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-12 sm:py-20">
//       <div className="container mx-auto px-4 md:px-6">
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-12 items-center">
//           {/* Text Content */}
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             className="flex flex-col space-y-4"
//           >
//             <div className="inline-block px-3 py-1 mb-2 text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 rounded-full">
//               Play Anytime, Anywhere
//             </div>
//             <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
//               The Classic <span className="text-blue-600 dark:text-blue-400">Tic-Tac-Toe</span> Game Reimagined
//             </h1>
//             <p className="text-lg text-gray-600 dark:text-gray-300 max-w-md">
//               Challenge friends or play against AI in this beautifully designed 
//               modern take on the timeless game of Tic-Tac-Toe.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 mt-4">
//               <Button asChild size="lg" className="font-medium">
//                 <Link href="/auth/signup">
//                   Start Playing Now
//                 </Link>
//               </Button>
//               <Button asChild variant="outline" size="lg" className="font-medium">
//                 <Link href="/game">
//                   Play as Guest
//                 </Link>
//               </Button>
//             </div>
//             <div className="flex items-center space-x-4 mt-6">
//               <div className="flex -space-x-2">
//                 {[1, 2, 3, 4].map((i) => (
//                   <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 border-2 border-white dark:border-gray-800" />
//                 ))}
//               </div>
//               <p className="text-sm text-gray-600 dark:text-gray-400">
//                 <span className="font-bold">1,000+</span> players joined this week
//               </p>
//             </div>
//           </motion.div>

//           {/* Game Board Animation */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.5, delay: 0.2 }}
//             className="relative flex justify-center lg:justify-end"
//           >
//             <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden">
//               <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 p-3">
//                 {[...Array(9)].map((_, i) => {
//                   const symbol = ['X', 'O', '', 'X', '', 'O', 'O', '', 'X'][i];
//                   const delay = 0.3 + (i * 0.1);
                  
//                   return (
//                     <motion.div
//                       key={i}
//                       initial={{ opacity: 0, scale: 0.5 }}
//                       animate={{ opacity: 1, scale: 1 }}
//                       transition={{ duration: 0.3, delay }}
//                       className="flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-lg"
//                     >
//                       {symbol === 'X' && (
//                         <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-blue-500">X</span>
//                       )}
//                       {symbol === 'O' && (
//                         <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-red-500">O</span>
//                       )}
//                     </motion.div>
//                   );
//                 })}
//               </div>

//               {/* Winning line animation */}
//               <motion.div
//                 initial={{ scaleX: 0 }}
//                 animate={{ scaleX: 1 }}
//                 transition={{ duration: 0.6, delay: 1.5 }}
//                 className="absolute top-[16.7%] left-0 w-full h-0.5 bg-green-500 origin-left"
//               />
//             </div>

//             {/* Decorative elements */}
//             <div className="absolute -z-10 w-72 h-72 bg-blue-200 dark:bg-blue-900/30 rounded-full blur-3xl opacity-30 -right-10 -top-10" />
//             <div className="absolute -z-10 w-72 h-72 bg-purple-200 dark:bg-purple-900/30 rounded-full blur-3xl opacity-30 -left-10 -bottom-10" />
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

