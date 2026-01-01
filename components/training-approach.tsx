"use client"

import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/section-header"
import { ClipboardList, Dumbbell, LineChart } from "lucide-react"
import { motion } from "framer-motion"

const steps = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Assess",
    description:
      "We start by understanding your goals, experience level, and any limitations to create a program that's perfectly tailored to you.",
  },
  {
    icon: Dumbbell,
    number: "02",
    title: "Train",
    description:
      "Execute your personalized program with proper form and technique. I'll guide, motivate, and adjust as needed to keep you progressing safely.",
  },
  {
    icon: LineChart,
    number: "03",
    title: "Progress",
    description:
      "Track your improvements and systematically increase the challenge. Regular assessments ensure you're always moving toward your goals.",
  },
]

export function TrainingApproach() {
  return (
    <section className="px-6 py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          badge="My Approach"
          title="How We'll Work Together"
          description="A proven three-step process for sustainable results"
        />

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card className="relative overflow-hidden h-full border hover:shadow-md transition-all group">
                <div className="absolute -right-6 -top-6 text-[8rem] font-black text-muted/[0.03] leading-none select-none">
                  {step.number}
                </div>
                <CardContent className="relative pt-8 pb-8">
                  <div className="mb-6 w-fit rounded-xl bg-primary/5 p-3">
                    <step.icon className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="mb-4 text-lg font-bold tracking-tight">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
