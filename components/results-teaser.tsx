"use client"

import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function ResultsTeaser() {
  return (
    <section className="px-4 py-20 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          badge="Transformations"
          title="Real People, Real Results"
          description="Success stories built on consistency and smart training"
        />
        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="relative aspect-square overflow-hidden rounded-2xl border-2 shadow-lg"
            >
              <Image
                src={`/fitness-transformation-.jpg?height=400&width=400&query=fitness+transformation+${i}`}
                alt={`Transformation ${i}`}
                fill
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 text-center text-sm text-muted-foreground leading-relaxed max-w-3xl mx-auto"
        >
          All transformations shown with permission. Results vary based on individual effort, adherence, and starting
          point. These are examples of what's possible with dedication and proper guidance.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button size="lg" className="text-base px-8 h-12" asChild>
              <Link href="/results">
                View All Results
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
