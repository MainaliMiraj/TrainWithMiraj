"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SectionHeader } from "@/components/section-header"
import { motion } from "framer-motion"

const faqs = [
  {
    question: "How often should I train per week?",
    answer:
      "Most clients see excellent results training 3-4 times per week. This frequency allows for adequate recovery while maintaining consistent progress. We'll tailor the schedule to fit your lifestyle and goals.",
  },
  {
    question: "I'm a complete beginner. Is that okay?",
    answer:
      "Everyone starts somewhere, and I specialize in working with beginners. I'll teach you proper form, build your confidence, and create a program that progresses at your pace.",
  },
  {
    question: "Do you work with vegan/vegetarian clients?",
    answer:
      "Yes! I'm happy to work with any dietary preference or restriction. While I don't provide detailed meal plans, I can offer general guidance on nutrition to support your training goals.",
  },
  {
    question: "How long are training sessions?",
    answer:
      "Standard sessions are 60 minutes. This provides enough time for a proper warm-up, the main workout, and cool-down, while fitting efficiently into your schedule.",
  },
  {
    question: "What if I have an injury or limitation?",
    answer:
      "We'll work around any injuries or limitations with modified exercises and progressions. Safety is always the priority, and I'll collaborate with your healthcare provider if needed.",
  },
  {
    question: "Can I train for a specific sport or event?",
    answer:
      "Definitely! Whether you're preparing for a competition, event, or just want to improve performance in your sport, we can create a program focused on your specific needs.",
  },
]

export function FAQ() {
  return (
    <section className="border-t px-4 py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto max-w-3xl">
        <SectionHeader
          badge="FAQ"
          title="Common Questions"
          description="Everything you need to know about training with me"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="mt-16 space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-2 rounded-xl px-6 bg-card hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left font-semibold text-base hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
