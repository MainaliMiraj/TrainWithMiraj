import { SectionHeader } from "@/components/section-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Testimonials } from "@/components/testimonials"
import Link from "next/link"
import Image from "next/image"

export const metadata = {
  title: "Results - Miraj Mainali | Personal Trainer",
  description: "See real transformations and success stories from clients who achieved their fitness goals.",
}

const caseStudies = [
  {
    name: "Client A",
    duration: "12 weeks",
    achievement: "Strength gain",
    details: "45% increase in compound lifts, improved confidence, consistent 3x/week training",
  },
  {
    name: "Client B",
    duration: "16 weeks",
    achievement: "Body composition",
    details: "Lost 8kg while gaining strength, built sustainable eating habits",
  },
  {
    name: "Client C",
    duration: "8 weeks",
    achievement: "Consistency streak",
    details: "100% attendance record, overcame gym anxiety, mastered fundamental movements",
  },
]

export default function ResultsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge className="mb-6">Real Results</Badge>
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl text-balance">
            Transformations built on consistency
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl leading-relaxed max-w-2xl mx-auto">
            Every transformation tells a story of dedication, hard work, and the right guidance. Here are some examples
            of what's possible.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="border-t px-4 py-8 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <p className="text-sm text-muted-foreground text-center leading-relaxed">
            <strong>Important:</strong> All transformations shown are examples with permission from individuals who
            achieved these results. Results vary based on individual effort, adherence, starting point, and other
            factors. These are not guarantees of specific outcomes.
          </p>
        </div>
      </section>

      {/* Transformation Gallery */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-6xl">
          <SectionHeader badge="Gallery" title="Before & After" description="Real people, real results" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden">
                <div className="relative aspect-square">
                  <Image
                    src={`/fitness-transformation.png?height=400&width=400&query=fitness+transformation+before+after+${i}`}
                    alt={`Transformation example ${i}`}
                    fill
                    className="object-cover"
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="border-t px-4 py-16 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <SectionHeader
            badge="Case Studies"
            title="Client Success Stories"
            description="Real metrics and milestones"
          />
          <div className="mt-12 space-y-6">
            {caseStudies.map((study, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{study.name}</h3>
                      <p className="text-sm text-muted-foreground">{study.duration}</p>
                    </div>
                    <Badge variant="secondary">{study.achievement}</Badge>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{study.details}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-6xl">
          <Testimonials showHeader />
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t px-4 py-16 bg-muted/30">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold">Your transformation starts here</h2>
          <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
            Ready to write your own success story? Let's get started.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact">Contact Me</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
