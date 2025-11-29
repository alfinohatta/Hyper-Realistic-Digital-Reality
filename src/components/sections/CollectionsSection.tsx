import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const collections = [
  {
    title: "Genesis Texture Collection",
    description: "A historic, immutable series of on-chain assets symbolizing the first render of the FAIR3D universe. Each piece in this foundational collection represents an early commitment to our core principles and serves as a permanent, soul-bound artifact for the pioneers who supported our 3D vision from day one."
  },
  {
    title: "Decentralized Art Initiative with Ray Tracing",
    description: "A vibrant, ever-evolving 3D gallery that showcases artistic talent sourced directly from our global community with real-time ray tracing. This collection is a testament to decentralized creation, with every piece commissioned, curated, and funded through transparent DAO proposals and community-wide votes in an immersive, hyper-realistic digital space."
  },
  {
    title: "Protocol Pioneers Shader Collection",
    description: "An exclusive, soul-bound collection created to immortalize the significant contributions of key builders, validators, and governance participants with unique shaders. These non-transferable assets recognize the individuals who actively secure, develop, and advance the FAIR3D network, adding depth and realism to their on-chain identity."
  }
]

export function CollectionsSection() {
  return (
    <section id="collections" className="py-16 md:py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-bl from-background via-transparent to-background opacity-20"></div>
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white_20%,transparent_60%)] bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/20 via-secondary/20 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Forging a 3D On-Chain Identity & Culture with Realistic Textures
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Explore our community-curated digital collections that embody the core values, history, and creativity of the FAIR3D movement. Each collection is a unique on-chain asset class that strengthens our ecosystem and tells a vital part of our collective, ever-evolving story in a hyper-realistic, three-dimensional way with complex textures and lighting.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((item) => (
            <Card key={item.title} className="shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.2)] transition-shadow duration-300 border-border/50 backdrop-blur-sm bg-background/50">
              <CardHeader>
                <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{item.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
