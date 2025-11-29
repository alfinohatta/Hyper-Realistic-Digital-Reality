import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const jobs = [
    {
        title: "Senior Smart Contract Engineer for Hyper-Realistic 3D Assets",
        location: "Remote",
        description: "Lead the architecture and development of the core smart contracts that power our hyper-realistic, 3D ecosystem. Deep expertise in Solidity and a security-first understanding of DeFi principles are required for handling complex 3D assets."
    },
    {
        title: "Head of Global Community & Governance for a 3D World",
        location: "Remote",
        description: "Develop and execute innovative community engagement and governance facilitation strategies for our 3D world with physical presence. You will serve as the primary bridge between the core contributors and our passionate global community."
    },
    {
        title: "Lead Frontend Developer (React/Next.js) for Hyper-Realistic Experiences",
        location: "Remote",
        description: "Spearhead the design and implementation of beautiful, intuitive, and hyper-realistic user interfaces for our suite of decentralized applications. A passion for the web3 user experience in a 3D environment with complex shaders and lighting is required."
    },
    {
      title: "Protocol Governance Facilitator for a Decentralized 3D World",
      location: "Remote",
      description: "Guide the DAO's governance processes and help community members draft effective proposals to shape our 3D digital world with real-time ray tracing. Extensive experience in DAO governance and coordination is highly valued."
    }
]

export function CareersSection() {
  return (
    <section id="careers" className="py-16 md:py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-transparent to-background opacity-20"></div>
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white_20%,transparent_60%)] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-secondary/20 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Contribute to Our Hyper-Realistic 3D Movement
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            We are looking for passionate, self-driven individuals to join our mission. Explore our open roles and help us build a fairer, more transparent, and hyper-realistic 3D future for everyone. Your contribution can make a world of difference with complex textures and lighting.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {jobs.map(job => (
                <Card key={job.title} className="flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.2)] transition-shadow duration-300 border-border/50 backdrop-blur-sm bg-background/50">
                    <CardHeader className="flex-grow">
                        <CardTitle className="font-headline">{job.title}</CardTitle>
                        <CardDescription>{job.location}</CardDescription>
                        <p className="pt-4 text-sm text-muted-foreground">{job.description}</p>
                    </CardHeader>
                    <CardFooter>
                        <Button variant="outline" className="w-full">Apply Now</Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </div>
    </section>
  )
}
