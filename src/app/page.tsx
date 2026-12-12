import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { ProductPreview } from "@/components/sections/product-preview";
import { Integrations } from "@/components/sections/integrations";
import { Problem } from "@/components/sections/problem";
import { Features } from "@/components/sections/features";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Pricing } from "@/components/sections/pricing";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { DemoProvider } from "@/components/ui/demo-dialog";
import { LandingMotion } from "@/components/ui/landing-motion";

export default function Home() {
  return (
    <DemoProvider>
      <LandingMotion />
      <Header />
      <main>
        <Hero />
        <ProductPreview />
        <Integrations />
        <Problem />
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </DemoProvider>
  );
}
