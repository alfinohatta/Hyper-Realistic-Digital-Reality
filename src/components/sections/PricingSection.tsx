import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

const tiers = [
  {
    name: 'Observer',
    price: 'Free',
    description: 'Join the global conversation and witness the rendering of our 3D digital world.',
    features: ['Full access to our community platforms', 'Receive key community updates & announcements', 'Participate in open, non-binding discussions about our 3D future'],
    cta: 'Join the Community'
  },
  {
    name: 'Architect',
    price: 'Stake & Participate',
    description: 'Actively shape the future and add dimension to the FAIR3D protocol with your own textures.',
    features: ['All observer benefits', 'Ability to draft and vote on binding governance proposals', 'Earn FAIR Points for meaningful contributions', 'Access to contributor-only channels and bounties in our 3D ecosystem'],
    cta: 'Become an Architect',
    featured: true
  },
  {
    name: 'Validator',
    price: 'Application & Bond',
    description: 'Help secure the network and maintain the integrity of our hyper-realistic, 3D protocol.',
    features: ['All architect benefits', 'Operate a network node to validate transactions', 'Receive staking rewards and network fees', 'Directly influence protocol security and uptime in our hyper-realistic 3D world'],
    cta: 'Apply to Validate'
  }
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-16 md:py-24 lg:py-32 bg-secondary/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-secondary/5 to-transparent"></div>
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white_5%,transparent_50%)] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-secondary/20 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Tiers of 3D Participation with Physical Presence
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            FAIR3D provides multiple avenues for engagement, from joining as an observer to becoming a core network validator. Find the path that best aligns with your passion to build a truly decentralized and hyper-realistic 3D future with complex textures and lighting.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.2)] transition-shadow duration-300 border-border/50 backdrop-blur-sm bg-background/50 ${tier.featured ? 'border-primary ring-2 ring-primary' : ''}`}>
              <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl">{tier.name}</CardTitle>
                <p className="text-4xl font-bold font-headline pt-4">{tier.price}</p>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-1" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.featured ? 'default' : 'outline'}>{tier.cta}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
