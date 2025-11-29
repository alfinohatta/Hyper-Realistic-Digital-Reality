import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Calendar, Pin } from 'lucide-react'

const events = [
  {
    date: 'August 15, 2025',
    title: 'Community Town Hall: Q3 Roadmap & Treasury Allocation in our Hyper-Realistic 3D World',
    location: 'Online via Discord Stage',
    description: "Join the core contributors for a deep dive into the upcoming Q3 product roadmap and an open Q&A session. A live snapshot vote will be held on the proposed quarterly treasury budget for our hyper-realistic, 3D ecosystem with complex textures and lighting."
  },
  {
    date: 'September 5, 2025',
    title: 'Dev Workshop: Building Hyper-Realistic dApps with the FAIR3D SDK and Complex Shaders',
    location: 'Virtual Livestream & GitHub',
    description: 'A hands-on, technical workshop for developers looking to build on the FAIR3D protocol. We will cover our latest SDK and how to create immersive, 3D dApps with a hyper-realistic user experience and real-time ray tracing.'
  },
  {
    date: 'October 1-3, 2025',
    title: 'FAIR3D Annual Governance Summit & Hackathon with Physical Presence',
    location: 'Decentraland & In-Person Hubs (Lisbon, Seoul)',
    description: 'Our flagship annual event focused on the future of decentralized governance in a 3D world. Featuring keynotes from web3 thought leaders and live voting on key ecosystem-wide proposals that will define our trajectory for the next year with volumetric rendering.'
  }
]

export function EventsSection() {
  return (
    <section id="events" className="py-16 md:py-24 lg:py-32 relative overflow-hidden">
       <div className="absolute inset-0 bg-gradient-to-tl from-background via-transparent to-background opacity-20"></div>
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white_20%,transparent_60%)] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-secondary/20 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Upcoming Ecosystem Events with Physical Presence
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Join us for our regular community town halls, in-depth developer workshops, and our annual governance summit. Get involved, learn from leading experts, and help shape the future of the FAIR3D protocol in a hyper-realistic, 3D environment with complex textures and lighting.
          </p>
        </div>
        <div className="space-y-8 max-w-3xl mx-auto">
          {events.map((event) => (
            <Card key={event.title} className="shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.2)] transition-shadow duration-300 border-border/50 backdrop-blur-sm bg-background/50">
              <CardHeader>
                <CardTitle className="font-headline text-xl">{event.title}</CardTitle>
                <CardDescription className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
                  <span className="flex items-center"><Calendar className="w-4 h-4 mr-2" />{event.date}</span>
                  <span className="flex items-center"><Pin className="w-4 h-4 mr-2" />{event.location}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{event.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
