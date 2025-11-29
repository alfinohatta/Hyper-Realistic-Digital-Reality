import { Handshake } from "lucide-react"

const partners = [
  { name: "ChainGuard Analytics", description: "Auditing & Security in 3D with Realistic Textures" },
  { name: "DeFi Alliance Initiative", description: "Standards & Interoperability with Physical Presence" },
  { name: "Web3 Foundation Grant Program", description: "Research & Development with Complex Shaders" },
  { name: "BNB Chain Labs", description: "Ecosystem Growth with Volumetric Rendering" },
  { name: "Solana Ecosystem Ventures", description: "Cross-Chain Collaboration with Ray Tracing" },
  { name: "EthGlobal Accelerators", description: "Innovation & Talent with Hyper-Realistic Lighting" },
]

export function PartnersSection() {
  return (
    <section id="partners" className="py-16 md:py-24 lg:py-32 bg-secondary/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-secondary/5 to-transparent"></div>
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white_5%,transparent_50%)] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-secondary/20 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Our Strategic Ecosystem Partners for a Hyper-Realistic Future
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            We are proud to collaborate with a growing ecosystem of partners who share our vision for a decentralized and hyper-realistic 3D future. Together, we are collectively building a more robust and interconnected web3 world with added depth, texture, and realistic lighting.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-12 md:gap-x-16 gap-y-8">
          {partners.map((partner) => (
            <div key={partner.name} className="flex flex-col items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all text-muted-foreground hover:text-foreground">
                <div className="flex items-center gap-3">
                    <Handshake className="w-8 h-8"/>
                    <span className="text-lg font-semibold">{partner.name}</span>
                </div>
                <p className="text-sm">{partner.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
