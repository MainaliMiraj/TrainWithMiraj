"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Dumbbell, Activity, Zap, Target } from "lucide-react"
import { motion } from "framer-motion"

export function Hero() {
  return (
    <section className="relative px-6 py-16 md:py-20 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Dumbbell className="absolute top-20 left-[10%] h-32 w-32 text-primary/5 rotate-12" />
        <Activity className="absolute top-40 right-[15%] h-40 w-40 text-primary/5 -rotate-12" />
        <Zap className="absolute bottom-20 left-[20%] h-24 w-24 text-primary/5 rotate-45" />
        <Target className="absolute bottom-32 right-[10%] h-36 w-36 text-primary/5 -rotate-6" />
        <Dumbbell className="absolute top-1/2 left-[5%] h-20 w-20 text-primary/5 -rotate-45" />
        <Activity className="absolute top-1/3 right-[8%] h-28 w-28 text-primary/5 rotate-12" />
      </div>

      <div className="container relative mx-auto max-w-4xl text-center">


        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl text-balance leading-[0.95] uppercase"
        >
          Build strength.
          <br />
          Transform your life.
        </motion.h2>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mb-8 max-w-2xl mx-auto"
        >
          <div className="relative">
            {/* Base muted text */}
            <p className="text-base md:text-lg  leading-relaxed text-muted-foreground text-pretty">
              I'm Miraj Mainali, a personal trainer from Sydney helping you achieve your fitness goals through evidence-based
              training and sustainable habits.
            </p>

            {/* Animated reveal text */}
            <motion.p
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{
                  duration: 2.0,
                  delay: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0 text-base  md:text-lg leading-relaxed text-foreground pointer-events-none"
            >
              I'm Miraj Mainali, a personal trainer from Sydney helping you achieve your fitness goals through evidence-based
              training and sustainable habits.
            </motion.p>
          </div>
        </motion.div>




        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6"
        >
          <Button size="lg" className="text-sm px-8 h-11 font-semibold" asChild>
            <Link href="/contact">
              Contact Me
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="text-sm px-8 h-11 font-semibold bg-transparent" asChild>
            <Link href="/results">View Results</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
