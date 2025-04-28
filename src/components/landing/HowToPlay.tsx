"use client";

import { motion } from "framer-motion";
import { 
  UserCircle2, 
  Grid, 
  CircleCheck, 
  Trophy, 
  RefreshCw 
} from "lucide-react";

const steps = [
  {
    icon: <UserCircle2 className="h-6 w-6" />,
    title: "Sign Up or Play as Guest",
    description: "Create an account to track your stats or jump right in as a guest."
  },
  {
    icon: <Grid className="h-6 w-6" />,
    title: "Make Your Move",
    description: "Players take turns placing X or O on the 3x3 grid."
  },
  {
    icon: <CircleCheck className="h-6 w-6" />,
    title: "Three in a Row",
    description: "Get three of your marks in a horizontal, vertical, or diagonal row to win."
  },
  {
    icon: <Trophy className="h-6 w-6" />,
    title: "Claim Victory",
    description: "Celebrate your win and track your statistics in your profile."
  },
  {
    icon: <RefreshCw className="h-6 w-6" />,
    title: "Play Again",
    description: "Challenge your opponent to another round or find a new player."
  }
];

export default function HowToPlay() {
  return (
    <section id="how-to-play" className="py-20 bg-white dark:bg-gray-800">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
            How to Play
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
            Tic-Tac-Toe is easy to learn but challenging to master. Here's how to get started:
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200 dark:bg-blue-900/30 rounded-full" />

          {/* Steps */}
          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="relative flex items-center justify-center"
              >
                <div className={`flex items-center ${index % 2 === 0 ? 'flex-row-reverse' : ''} w-full max-w-5xl mx-auto`}>
                  {/* Content */}
                  <div className="w-full md:w-1/2 p-4">
                    <div className={`bg-gray-50 dark:bg-gray-700 p-6 rounded-xl shadow-sm ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                      <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                        <span className="p-2 rounded-full bg-blue-100 dark:bg-blue-900/30">
                          {step.icon}
                        </span>
                        <span>Step {index + 1}: {step.title}</span>
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-blue-500 border-4 border-white dark:border-gray-800" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Strategy Tips Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl shadow-sm mt-12"
        >
          <h3 className="text-xl font-semibold mb-4">
            Strategy Tips
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Here are some tips to help you improve your Tic-Tac-Toe game:
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// "use client";

// import { motion } from "framer-motion";
// import { 
//   UserCircle2, 
//   Grid, 
//   CircleCheck, 
//   Trophy, 
//   RefreshCw 
// } from "lucide-react";

// const steps = [
//   {
//     icon: <UserCircle2 className="h-6 w-6" />,
//     title: "Sign Up or Play as Guest",
//     description: "Create an account to track your stats or jump right in as a guest."
//   },
//   {
//     icon: <Grid className="h-6 w-6" />,
//     title: "Make Your Move",
//     description: "Players take turns placing X or O on the 3x3 grid."
//   },
//   {
//     icon: <CircleCheck className="h-6 w-6" />,
//     title: "Three in a Row",
//     description: "Get three of your marks in a horizontal, vertical, or diagonal row to win."
//   },
//   {
//     icon: <Trophy className="h-6 w-6" />,
//     title: "Claim Victory",
//     description: "Celebrate your win and track your statistics in your profile."
//   },
//   {
//     icon: <RefreshCw className="h-6 w-6" />,
//     title: "Play Again",
//     description: "Challenge your opponent to another round or find a new player."
//   }
// ];

// export default function HowToPlay() {
//   return (
//     <section id="how-to-play" className="py-20 bg-white dark:bg-gray-800">
//       <div className="container px-4 md:px-6 mx-auto">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
//             How to Play
//           </h2>
//           <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
//             Tic-Tac-Toe is easy to learn but challenging to master. Here's how to get started:
//           </p>
//         </div>

//         <div className="relative">
//           {/* Timeline line */}
//           <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200 dark:bg-blue-900/30 rounded-full" />

//           {/* Steps */}
//           <div className="space-y-12">
//             {steps.map((step, index) => (
//               <motion.div 
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//                 viewport={{ once: true, margin: "-100px" }}
//                 className="relative flex items-center justify-center"
//               >
//                 <div className={`flex items-center ${index % 2 === 0 ? 'flex-row-reverse' : ''} w-full max-w-5xl mx-auto`}>
//                   {/* Content */}
//                   <div className="w-full md:w-1/2 p-4">
//                     <div className={`bg-gray-50 dark:bg-gray-700 p-6 rounded-xl shadow-sm ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
//                       <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
//                         <span className="p-2 rounded-full bg-blue-100 dark:bg-blue-900/30">
//                           {step.icon}
//                         </span>
//                         <span>Step {index + 1}: {step.title}</span>
//                       </h3>
//                       <p className="text-gray-600 dark:text-gray-300">
//                         {step.description}
//                       </p>
//                     </div>
//                   </div>
                  
//                   {/* Timeline dot */}
//                   <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-blue-500 border-4 border-white dark:border-gray-800" />
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

