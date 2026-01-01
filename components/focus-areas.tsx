"use client"

import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/section-header"
import { Dumbbell, TrendingUp, Flame, UserCheck, Maximize, Activity } from "lucide-react"
import { motion } from "framer-motion"

const focusAreas = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    description: "Build functional strength through compound movements and progressive overload.",
  },
  {
    icon: TrendingUp,
    title: "Hypertrophy",
    description: "Develop muscle mass with targeted programming and optimal volume.",
  },
  {
    icon: Flame,
    title: "Fat Loss",
    description: "Achieve sustainable results through smart training and lifestyle habits.",
  },
  {
    icon: UserCheck,
    title: "Beginner Friendly",
    description: "New to the gym? I'll guide you through the fundamentals with patience.",
  },
  {
    icon: Maximize,
    title: "Mobility Work",
    description: "Improve range of motion and movement quality to train pain-free.",
  },
  {
    icon: Activity,
    title: "Habit Building",
    description: "Create lasting routines that make fitness a sustainable part of life.",
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

export function FocusAreas() {
  return (
    <section className="border-t px-6 py-24 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          badge="What I Help With"
          title="Comprehensive Training Solutions"
          description="Whatever your goal, I have the expertise to help you get there"
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {focusAreas.map((area, i) => (
            <motion.div key={i} variants={item}>
              <Card className="h-full transition-all hover:shadow-md border group">
                <CardContent className="pt-8 pb-8 h-full flex flex-col">
                  <div className="mb-6 w-fit rounded-xl bg-primary/5 p-3">
                    <area.icon className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="mb-3 text-base font-bold tracking-tight">{area.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">{area.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
