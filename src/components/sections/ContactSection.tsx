import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Gitlab, Linkedin, Twitter } from 'lucide-react'
import Link from 'next/link'

export function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-secondary/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-secondary/5 to-transparent"></div>
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white_5%,transparent_50%)] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-secondary/20 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Connect & Collaborate in our Hyper-Realistic 3D World
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Have a question, a governance proposal, or a strategic collaboration idea? Reach out through the form below or connect with us on our community social channels. Join the conversation and become an active participant in our growing, hyper-realistic 3D ecosystem with complex textures and lighting.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          <Card className="shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.2)] transition-shadow duration-300 border-border/50 backdrop-blur-sm bg-background/50">
              <CardContent className="pt-6">
                  <form className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                              <Label htmlFor="name">Name</Label>
                              <Input id="name" placeholder="Your Name" />
                          </div>
                          <div className="space-y-2">
                              <Label htmlFor="email">Email</Label>
                              <Input id="email" type="email" placeholder="your@email.com" />
                          </div>
                      </div>
                      <div className="space-y-2">
                          <Label htmlFor="subject">Subject</Label>
                          <Input id="subject" placeholder="Inquiry Subject" />
                      </div>
                      <div className="space-y-2">
                          <Label htmlFor="message">Message</Label>
                          <Textarea id="message" placeholder="Your message..." rows={5} />
                      </div>
                      <Button type="submit" className="w-full">Send Message</Button>
                  </form>
              </CardContent>
          </Card>
          <div className="space-y-6 text-center lg:text-left pt-6 lg:pt-0">
            <div>
              <h3 className="text-xl font-headline font-semibold">Join our Community with Physical Presence</h3>
              <p className="text-muted-foreground mt-2">The best way to stay up-to-date is by joining our community platforms. This is where the future of our 3D world is built in the open with complex shaders and lighting.</p>
            </div>
             <div className="flex items-center justify-center lg:justify-start gap-6">
                <Link href="#" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <Twitter className="h-8 w-8" />
                  <span>Twitter</span>
                </Link>
                <Link href="#" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <Gitlab className="h-8 w-8" />
                  <span>Gitlab</span>
                </Link>
                <Link href="#" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <Linkedin className="h-8 w-8" />
                  <span>LinkedIn</span>
                </Link>
              </div>
          </div>
        </div>
      </div>
    </section>
  )
}
