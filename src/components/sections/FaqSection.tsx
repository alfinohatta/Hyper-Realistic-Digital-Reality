import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
    {
      question: "What is the core mission of FAIR3D?",
      answer: "FAIR3D is a community-governed fairness movement building a hyper-realistic, on-chain 3D world. Our mission is to build decentralized technologies that empower individuals through profound equity, radical transparency, and permissionless opportunity in an immersive, 3D environment with complex textures and lighting."
    },
    {
      question: "How can I participate in governance with physical presence?",
      answer: "Participation is rooted in holding FAIR3D governance tokens, which grant voting rights on all DAO proposals. The FAIR Points system also decentralizes influence by rewarding active contributions, ensuring that merit and effort are recognized in our hyper-realistic 3D ecosystem."
    },
    {
      question: "What was the rationale behind the BNB Chain bridge for hyper-realistic assets?",
      answer: "The community voted to bridge to BNB Chain to expand access to a wider user base, significantly lower transaction fees, and tap into deeper liquidity pools for our entire 3D ecosystem, making participation more accessible and hyper-realistic for all."
    },
    {
      question: "What did the 'Community Take Over' (CTO) signify for our 3D world?",
      answer: "The CTO was the pivotal moment when the FAIR3D community assumed full control over the project's governance, treasury, and future direction. This event marked our transition into a truly decentralized, community-owned, and censorship-resistant 3D movement with complex shaders and lighting."
    },
    {
      question: "How is the ecosystem treasury managed with volumetric rendering?",
      answer: "The treasury is controlled entirely by the DAO through a multi-signature wallet. All expenditures, investments, and grants are subject to a rigorous, transparent, on-chain proposal and voting process, ensuring complete accountability in our hyper-realistic, 3D digital world with real-time ray tracing."
    }
]

export function FaqSection() {
  return (
    <section id="faq" className="py-16 md:py-24 lg:py-32 bg-secondary/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-secondary/5 to-transparent"></div>
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white_5%,transparent_50%)] bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/20 via-secondary/20 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Frequently Asked Questions about our Hyper-Realistic World
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Have questions about our mission, governance, or our hyper-realistic 3D technology? We've got answers. If you don't see what you're looking for, please join our community channels to engage directly with contributors and learn about our complex shaders and lighting.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-background/50 rounded-lg mb-2 px-4 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.2)] transition-shadow duration-300 border-border/50 backdrop-blur-sm">
                <AccordionTrigger className="font-headline text-lg text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
