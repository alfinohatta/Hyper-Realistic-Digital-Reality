import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="home" className="relative w-full h-[80vh] min-h-[600px] overflow-hidden flex items-center justify-center bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/20 to-background opacity-50"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,hsl(var(--background))_80%)]"></div>
      <div className="absolute inset-0 bg-grid-slate-900/[0.05] [mask-image:radial-gradient(ellipse_at_center,white_10%,transparent_70%)]"></div>
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl font-headline font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl [text-shadow:0_4px_12px_rgba(0,0,0,0.4)]">
          Engineering a Photorealistic, Trustless Digital Reality
        </h1>
        <p className="mx-auto mt-6 max-w-[700px] text-lg text-muted-foreground md:text-xl [text-shadow:0_2px_4px_rgba(0,0,0,0.3)]">
          Welcome to FAIR3D, where we render a new digital existence governed by decentralized physics. We are meticulously texturing an immersive 3D world defined by physically-based equity, volumetric transparency, and boundless opportunity. Here, your contributions sculpt the very atoms of our shared future.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg" className="shadow-[0_4px_14px_0_rgb(0,0,0,0.1),inset_0_2px_0_0_rgba(255,255,255,0.1)] hover:shadow-[0_6px_20px_0_rgb(0,0,0,0.2),inset_0_2px_0_0_rgba(255,255,255,0.1)] transition-all duration-300">
            <Link href="#about">
              Explore Our Render Engine <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="shadow-lg hover:shadow-xl transition-shadow">
            <Link href="#contact">Join the Simulation</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
