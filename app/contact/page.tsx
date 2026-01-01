import { ContactForm } from "@/components/contact-form"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, Instagram, MessageCircle, MapPin } from "lucide-react"

export const metadata = {
  title: "Contact - Miraj Mainali | Personal Trainer",
  description: "Get in touch to start your fitness journey. Based in Sydney, Australia.",
}

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge className="mb-6">Get In Touch</Badge>
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl text-balance">
            Let's start your fitness journey
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl leading-relaxed max-w-2xl mx-auto">
            Whether you're just getting started or looking to level up your training, I'm here to help. Reach out and
            let's talk about your goals.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-4 py-16 bg-muted/30">
        <div className="container mx-auto max-w-5xl">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Contact Info */}
            <div className="space-y-6 lg:col-span-2">
              <div>
                <h2 className="mb-4 text-2xl font-bold">Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Choose your preferred way to get in touch. I typically respond within 24 hours.
                </p>
              </div>

              <div className="space-y-4">
                <Card>
                  <CardContent className="flex items-center gap-4 pt-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Email</h3>
                      <p className="text-sm text-muted-foreground">merazzmainali05@gmail.com</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-center gap-4 pt-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Instagram className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Instagram</h3>
                      <p className="text-sm text-muted-foreground">_mirage007</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-center gap-4 pt-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">WhatsApp</h3>
                      <p className="text-sm text-muted-foreground">+61 XXX XXX XXX</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-center gap-4 pt-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Location</h3>
                      <p className="text-sm text-muted-foreground">Sydney, Australia</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Optional Calendly */}
              <div className="pt-4">
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <a href="https://calendly.com/mirajmainali" target="_blank" rel="noopener noreferrer">
                    Schedule a Call
                  </a>
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <Card>
                <CardContent className="pt-6">
                  <h2 className="mb-6 text-2xl font-bold">Send a Message</h2>
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
