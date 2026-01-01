"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function ContactCTA() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-primary/5 p-12 md:p-16 text-center border"
        >
          <div className="relative">
            <h2 className="mb-6 text-3xl font-bold md:text-4xl lg:text-5xl text-balance tracking-tight leading-[1.1]">
              Ready to transform your fitness?
            </h2>
            <p className="mb-10 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Let's have a conversation about your goals and how I can help you achieve them. No pressure, just genuine
              advice.
            </p>
            <Button size="lg" className="text-sm px-8 h-11 font-semibold" asChild>
              <Link href="/contact">
                Get In Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
