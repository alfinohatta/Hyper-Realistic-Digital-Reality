import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { ShieldCheck, Scale, Vote } from 'lucide-react'

const services = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: 'Immersive On-Chain Governance with Physical Presence',
    description: 'Engage directly in the protocol’s evolution in a 3D, interactive governance environment with simulated physics. Our DAO framework empowers token holders to propose, debate, and enact binding votes on everything from core protocol upgrades to ecosystem grants, ensuring FAIR3D is perpetually steered by its stakeholders in a hyper-realistic, tangible way.',
  },
  {
    icon: <Scale className="w-8 h-8 text-primary" />,
    title: 'Radical Transparency with Volumetric Rendering',
    description: 'Experience a new dimension of operational integrity through volumetric transparency. All governance activities, treasury movements, and protocol modifications are immutably recorded and visualized on the blockchain, available for public audit by anyone at any time. This eliminates opaque processes and builds unwavering trust through verifiable, dimensional truth.',
  },
  {
    icon: <Vote className="w-8 h-8 text-primary" />,
    title: 'Meritocratic Empowerment with Proof-of-Render',
    description: "Our ecosystem is engineered to recognize and reward meaningful participation beyond capital. The FAIR Points system quantifies contributions through a 'Proof-of-Render' model, granting greater influence to those who actively build and enrich the network, fostering a true meritocracy in our hyper-realistic 3D digital world.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 lg:py-32 bg-secondary/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-secondary/5 to-transparent"></div>
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white_5%,transparent_50%)] bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/20 via-secondary/20 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Our Foundational Physics
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Our ecosystem is built on the unshakeable principles of decentralized governance, radical transparency, and community empowerment. Discover how we are adding depth, texture, and realistic lighting to these foundational values in every aspect of our protocol and operations, creating a truly hyper-realistic digital experience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="text-center bg-background/50 flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.2)] transition-shadow duration-300 border-border/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex justify-center mb-4">{service.icon}</div>
                <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
