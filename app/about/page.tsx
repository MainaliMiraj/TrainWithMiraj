import { SectionHeader } from "@/components/section-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export const metadata = {
  title: "About - Miraj Mainali | Personal Trainer",
  description: "Learn about my journey, philosophy, and approach to personal training in Sydney.",
}

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl">
          <Badge className="mb-6">About Me</Badge>
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl text-balance">
            Building strength, one rep at a time
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl leading-relaxed">
            I'm Miraj Mainali, a personal trainer based in Sydney, Australia, dedicated to helping people achieve their
            fitness goals through science-based training and sustainable habits.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="border-t px-4 py-16 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-center">
            <div className="relative aspect-3/4 overflow-hidden rounded-lg">
              <Image src="/personal-trainer-portrait.png" alt="Miraj Mainali" fill className="object-cover" />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">My Journey</h2>
              <p className="text-muted-foreground leading-relaxed">
                Fitness has been a transformative force in my life. What started as a personal journey to build strength
                and confidence has evolved into a passion for helping others discover their potential.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I've experienced firsthand how the right guidance, consistency, and support can completely change your
                relationship with training. Now, I'm committed to providing that same guidance to my clients.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Starting in February, I'm bringing evidence-based training methods, personalized programming, and
                genuine care to the Sydney fitness community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Values */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl">
          <SectionHeader
            badge="Philosophy"
            title="What I Believe In"
            description="My approach to training is built on these core principles"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 text-4xl">🎯</div>
                <h3 className="mb-2 text-xl font-semibold">Consistency</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Progress comes from showing up regularly, not from perfect workouts. Building sustainable habits is
                  the foundation of lasting results.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 text-4xl">📐</div>
                <h3 className="mb-2 text-xl font-semibold">Proper Form</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Quality movement patterns prevent injury and maximize effectiveness. Every rep should be intentional
                  and controlled.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 text-4xl">📈</div>
                <h3 className="mb-2 text-xl font-semibold">Progressive Overload</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Systematic progression is key to continuous improvement. We track, measure, and gradually increase the
                  challenge.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="border-t px-4 py-16 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <SectionHeader
            badge="Education"
            title="Certifications & Training"
            description="My commitment to evidence-based practice and continuous learning"
          />
          <div className="mt-12 space-y-6">
            <Card>
              <CardContent className="flex items-center gap-4 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                  C
                </div>
                <div>
                  <h3 className="font-semibold">Certificate III & IV in Fitness</h3>
                  <p className="text-sm text-muted-foreground">Currently in progress</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-4 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                  +
                </div>
                <div>
                  <h3 className="font-semibold">First Aid & CPR</h3>
                  <p className="text-sm text-muted-foreground">Current certification</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tools & Methods */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl">
          <SectionHeader
            badge="Methods"
            title="Tools & Techniques"
            description="Evidence-based approaches I use to help you succeed"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold">
                  1
                </div>
                <h3 className="text-lg font-semibold">RPE-Based Training</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed pl-11">
                Using Rate of Perceived Exertion to autoregulate training intensity based on your daily readiness and
                energy levels.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold">
                  2
                </div>
                <h3 className="text-lg font-semibold">Progressive Overload</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed pl-11">
                Systematically increasing training stimulus through volume, intensity, or complexity to drive continuous
                adaptation.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold">
                  3
                </div>
                <h3 className="text-lg font-semibold">Habit Tracking</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed pl-11">
                Building sustainable routines through consistent tracking and accountability, making fitness a natural
                part of your lifestyle.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold">
                  4
                </div>
                <h3 className="text-lg font-semibold">Movement Quality</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed pl-11">
                Prioritizing technique and control before adding load, ensuring safe and effective movement patterns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t px-4 py-16 bg-muted/30">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold">Ready to start your journey?</h2>
          <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
            Let's work together to build a stronger, healthier version of you.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact">Get In Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
