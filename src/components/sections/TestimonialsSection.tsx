import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const testimonials = [
  {
    name: 'Alia Khan',
    title: 'DAO Governance Delegate & Texture Artist',
    quote: "Being part of FAIR3D has been a masterclass in genuine on-chain governance with a sense of physical presence. The process feels so real and tangible. I've personally drafted proposals and seen them debated by a global community in a truly immersive way. My voice isn't just heard—it's an executable action in our hyper-realistic 3D world."
  },
  {
    name: 'Ben Carter',
    title: 'Ecosystem Developer & Grant Recipient',
    quote: "The radical transparency and unwavering commitment to a hyper-realistic digital future are unparalleled. Building on FAIR3D, with support from a community grant, gives me profound hope for a web3 that is truly permissionless and accessible to every builder, adding a new dimension to our work with complex shaders and lighting."
  },
  {
    name: 'Maria Garcia',
    title: 'Community Contributor & FAIR Points Earner',
    quote: 'In FAIR3D, my contributions are recognized with FAIR Points, giving me a real stake in the protocol. It’s more than a project; it’s a 3D movement I co-own, and it feels incredibly hyper-realistic and empowering to see my own textures in the world.'
  }
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-background via-transparent to-background opacity-20"></div>
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white_20%,transparent_60%)] bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-primary/20 via-secondary/20 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Voices from Our 3D Republic with Physical Presence
          </h2>
           <p className="mt-6 text-lg text-muted-foreground">
            Hear directly from the members, developers, and contributors who are actively building FAIR3D. Their experiences underscore the power of our community-driven approach to creating a hyper-realistic, 3D, and collectively-owned digital world with complex textures and lighting.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.2)] transition-shadow duration-300 border-border/50 backdrop-blur-sm bg-background/50">
              <CardContent className="pt-6 flex flex-col flex-grow">
                <blockquote className="text-muted-foreground italic flex-grow">"{testimonial.quote}"</blockquote>
                <div className="flex items-center mt-4 pt-4 border-t">
                  <Avatar>
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
