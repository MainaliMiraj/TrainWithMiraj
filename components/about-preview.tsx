"use client"

import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function AboutPreview() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[4/5] overflow-hidden rounded-2xl border shadow-xl"
          >
            <Image
              src="/personal-trainer-coaching-client.png"
              alt="Miraj Mainali training"
              fill
              className="object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionHeader badge="About Me" title="Your partner in transformation" description="" />
            <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed text-base">
              <p>
                I understand what it's like to start from scratch. My fitness journey began with uncertainty, but
                through dedication and the right guidance, I discovered a passion for training that transformed my life.
              </p>
              <p>
                Now, I'm committed to providing that same support and expertise to help you achieve your goals. Whether
                you're completely new to fitness or looking to break through a plateau, I'll create a personalized
                approach that fits your lifestyle and keeps you motivated.
              </p>
              <p>
                Based in Sydney and starting my journey as a personal trainer in February, I bring fresh energy,
                evidence-based methods, and genuine care to every session.
              </p>
            </div>
            <div className="mt-10">
              <Button size="lg" className="text-sm px-8 h-11 font-semibold" asChild>
                <Link href="/about">
                  Read My Full Story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
