"use client"

import { motion } from "framer-motion"

interface SectionHeaderProps {
  badge: string
  title: string
  description?: string
}

export function SectionHeader({ badge, title, description }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="text-center"
    >
      <div className="mb-6 inline-block rounded-full bg-primary/5 px-4 py-1.5 text-xs font-semibold tracking-wider text-foreground/70 uppercase">
        {badge}
      </div>
      <h2 className="mb-6 text-2xl font-bold md:text-3xl lg:text-4xl text-balance tracking-tight leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">{description}</p>
      )}
    </motion.div>
  )
}
