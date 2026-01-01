"use client"

import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/section-header"
import { Star, Quote } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

const testimonials = [
  {
    name: "Sarah M.",
    role: "Client",
    content:
      "Working with Miraj has been transformative. His approach to training is both scientific and personable. I've gained strength I never thought possible while actually enjoying the process.",
    rating: 5,
    image: "/fitness-woman-smiling-headshot.jpg",
  },
  {
    name: "James K.",
    role: "Client",
    content:
      "As a complete beginner, I was intimidated by the gym. Miraj made everything approachable and fun. His patience and clear explanations built my confidence from day one.",
    rating: 5,
    image: "/fitness-man-smiling-headshot.jpg",
  },
  {
    name: "Alex T.",
    role: "Client",
    content:
      "What sets Miraj apart is his genuine investment in your success. He doesn't just write programs – he helps you build sustainable habits that last beyond your training sessions.",
    rating: 5,
    image: "/athletic-person-smiling-headshot.jpg",
  },
  {
    name: "Rachel P.",
    role: "Client",
    content:
      "I've tried many trainers, but Miraj's attention to form and progressive approach delivered results I couldn't achieve on my own. Highly recommend!",
    rating: 5,
    image: "/fit-woman-smiling-portrait.jpg",
  },
  {
    name: "David L.",
    role: "Client",
    content:
      "Miraj helped me overcome a training plateau. His knowledge of programming and ability to explain concepts made all the difference.",
    rating: 5,
    image: "/strong-man-smiling-portrait.jpg",
  },
  {
    name: "Emma W.",
    role: "Client",
    content:
      "The best investment I've made in my health. Miraj's coaching style is motivating without being pushy, and the results speak for themselves.",
    rating: 5,
    image: "/healthy-woman-smiling-portrait.jpg",
  },
]

interface TestimonialsProps {
  showHeader?: boolean
}

export function Testimonials({ showHeader = false }: TestimonialsProps) {
  return (
    <section className="border-t px-6 py-24 md:py-32">
      <div className="container mx-auto max-w-6xl">
        {showHeader && (
          <SectionHeader
            badge="Testimonials"
            title="What Clients Say"
            description="Hear from people who've achieved their goals"
          />
        )}
        {!showHeader && (
          <div className="mb-12 text-center">
            <div className="mb-6 inline-block rounded-full bg-primary/5 px-4 py-1.5 text-xs font-semibold tracking-wider text-foreground/70 uppercase">
              Testimonials
            </div>
            <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl tracking-tight leading-[1.1]">
              What Clients Say
            </h2>
          </div>
        )}

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card className="h-full hover:shadow-md transition-all border group">
                <CardContent className="pt-8 pb-8 flex flex-col h-full">
                  <Quote className="h-6 w-6 text-primary/10 mb-4" />
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-foreground/80 text-foreground/80" />
                    ))}
                  </div>
                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground flex-1">"{testimonial.content}"</p>
                  <div className="border-t pt-4 flex items-center gap-3">
                    <div className="relative h-12 w-12 rounded-full overflow-hidden flex-shrink-0 bg-muted">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground tracking-wider mt-0.5">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
