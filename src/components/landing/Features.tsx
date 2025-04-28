"use client";

import { motion } from "framer-motion";
import { 
  Trophy, 
  Users, 
  LineChart, 
  Shield, 
  BrainCircuit, 
  Smartphone 
} from "lucide-react";

const features = [
  {
    icon: <Users className="h-10 w-10 text-blue-500" />,
    title: "Play with Friends",
    description: "Challenge your friends to a game of Tic-Tac-Toe and see who's the best."
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-blue-500" />,
    title: "AI Opponents",
    description: "Test your skills against our smart AI with multiple difficulty levels."
  },
  {
    icon: <LineChart className="h-10 w-10 text-blue-500" />,
    title: "Track Your Stats",
    description: "Keep track of your wins, losses, and draws with detailed statistics."
  },
  {
    icon: <Smartphone className="h-10 w-10 text-blue-500" />,
    title: "Responsive Design",
    description: "Play on any device with our responsive design that works on mobile, tablet, and desktop."
  },
  {
    icon: <Shield className="h-10 w-10 text-blue-500" />,
    title: "Secure Account",
    description: "Your account is secured with email verification and password protection."
  },
  {
    icon: <Trophy className="h-10 w-10 text-blue-500" />,
    title: "Achievements",
    description: "Earn achievements and badges as you play and improve your skills."
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-16 space-y-2">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Game Features
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
            Our Tic-Tac-Toe game comes packed with features to enhance your gaming experience.
          </p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={item}
              className="flex flex-col rounded-xl p-6 bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
            >
              <div className="p-3 mb-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 w-fit">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// "use client";

// import { motion } from "framer-motion";
// import { 
//   Trophy, 
//   Users, 
//   LineChart, 
//   Shield, 
//   BrainCircuit, 
//   Smartphone 
// } from "lucide-react";

// const features = [
//   {
//     icon: <Users className="h-10 w-10 text-blue-500" />,
//     title: "Play with Friends",
//     description: "Challenge your friends to a game of Tic-Tac-Toe and see who's the best."
//   },
//   {
//     icon: <BrainCircuit className="h-10 w-10 text-blue-500" />,
//     title: "AI Opponents",
//     description: "Test your skills against our smart AI with multiple difficulty levels."
//   },
//   {
//     icon: <LineChart className="h-10 w-10 text-blue-500" />,
//     title: "Track Your Stats",
//     description: "Keep track of your wins, losses, and draws with detailed statistics."
//   },
//   {
//     icon: <Smartphone className="h-10 w-10 text-blue-500" />,
//     title: "Responsive Design",
//     description: "Play on any device with our responsive design that works on mobile, tablet, and desktop."
//   },
//   {
//     icon: <Shield className="h-10 w-10 text-blue-500" />,
//     title: "Secure Account",
//     description: "Your account is secured with email verification and password protection."
//   },
//   {
//     icon: <Trophy className="h-10 w-10 text-blue-500" />,
//     title: "Achievements",
//     description: "Earn achievements and badges as you play and improve your skills."
//   }
// ];

// const container = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.1
//     }
//   }
// };

// const item = {
//   hidden: { opacity: 0, y: 20 },
//   show: { opacity: 1, y: 0 }
// };

// export default function Features() {
//   return (
//     <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900">
//       <div className="container px-4 md:px-6 mx-auto">
//         <div className="text-center mb-16 space-y-2">
//           <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
//             Game Features
//           </h2>
//           <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
//             Our Tic-Tac-Toe game comes packed with features to enhance your gaming experience.
//           </p>
//         </div>

//         <motion.div 
//           variants={container}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, margin: "-100px" }}
//           className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
//         >
//           {features.map((feature, index) => (
//             <motion.div
//               key={index}
//               variants={item}
//               className="flex flex-col rounded-xl p-6 bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
//             >
//               <div className="p-3 mb-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 w-fit">
//                 {feature.icon}
//               </div>
//               <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
//               <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

