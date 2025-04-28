"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-800">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Ready to Play Tic-Tac-Toe?
          </h2>
          
          <p className="mt-4 text-lg text-blue-100 max-w-xl">
            Join thousands of players and start your Tic-Tac-Toe journey today. Create an account to track your stats or play as a guest for quick games.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Button asChild size="lg" variant="default" className="bg-white text-blue-600 hover:bg-blue-50 font-medium">
              <Link href="/auth/signup">
                Create Account
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-blue-600/30 font-medium">
              <Link href="/game" className="flex items-center gap-2">
                Play Now <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
        
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 0.1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="absolute -left-10 top-10 text-9xl font-bold text-white opacity-10"
          >
            X
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 0.1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="absolute -right-10 bottom-10 text-9xl font-bold text-white opacity-10"
          >
            O
          </motion.div>
        </div>
      </div>
    </section>
  );
}
