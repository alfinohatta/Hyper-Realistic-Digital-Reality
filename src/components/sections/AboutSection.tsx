export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-transparent to-background opacity-20"></div>
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white_20%,transparent_60%)] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-secondary/20 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            From a Flat Blueprint to a Hyper-Realistic 3D Universe
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            FAIR3D is a community-governed movement constructing a hyper-realistic, on-chain digital world with its own laws of physics. Our core conviction is that technology must be a tool for dimensional liberation, adding tangible depth, texture, and lighting to our digital lives, not compressing them. We are creating a truly decentralized ecosystem dedicated to fostering profound equity, radical transparency, and boundless opportunity in a physically-rendered, 3D environment.
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            The Community Render Initiative (CRI) in early 2025 was our genesis block, transforming FAIR3D into a true DAO. Since then, every state change has been executed through transparent, on-chain consensus. We are not just building protocols; we are simulating a new paradigm for immersive digital collaboration, 3D governance, and collective ownership that feels as real and tangible as the world around us.
          </p>
        </div>
      </div>
    </section>
  )
}
