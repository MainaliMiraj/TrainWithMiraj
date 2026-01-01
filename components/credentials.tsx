"use client"

import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Cross, BookOpen } from "lucide-react"
import { motion } from "framer-motion"

const credentials = [
  {
    icon: GraduationCap,
    title: "Cert III & IV",
    description: "Currently completing Certificate III & IV in Fitness",
  },
  {
    icon: Cross,
    title: "First Aid & CPR",
    description: "Current First Aid and CPR certification",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description: "Committed to staying current with evidence-based practices",
  },
]

export function Credentials() {
  return (
    <section className="border-t px-6 py-24 bg-muted/30">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 text-center"
        >
          <div className="mb-6 inline-block rounded-full bg-primary/5 px-4 py-1.5 text-xs font-semibold tracking-wider text-foreground/70 uppercase">
            Credentials
          </div>
          <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl tracking-tight leading-[1.1]">
            Education & Certifications
          </h2>
        </motion.div>
        <div className="grid gap-8 md:grid-cols-3 mt-20">
          {credentials.map((cred, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card className="h-full border hover:shadow-md transition-all">
                <CardContent className="flex flex-col items-center pt-8 pb-8 text-center">
                  <div className="mb-6 w-fit rounded-xl bg-primary/5 p-3">
                    <cred.icon className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="mb-3 text-lg font-bold">{cred.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cred.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
