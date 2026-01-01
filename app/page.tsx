import { Hero } from "@/components/hero"
import { FocusAreas } from "@/components/focus-areas"
import { AboutPreview } from "@/components/about-preview"
import { Credentials } from "@/components/credentials"
import { ResultsTeaser } from "@/components/results-teaser"
import { Testimonials } from "@/components/testimonials"
import { TrainingApproach } from "@/components/training-approach"
import { FAQ } from "@/components/faq"
import { ContactCTA } from "@/components/contact-cta"

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <AboutPreview />
      <Credentials />
      <FocusAreas />
      <ResultsTeaser />
      <Testimonials />
      <TrainingApproach />
      <FAQ />
      <ContactCTA />
    </div>
  )
}
