import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import DemoClass from "@/components/DemoClass";
import Testimonials from "@/components/Testimonials";
import Method from "@/components/Method";
import Transformation from "@/components/Transformation";
import Urgency from "@/components/Urgency";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full">
      <Hero />
      <Problem />
      <DemoClass />
      <Testimonials />
      <Method />
      <Transformation />
      <Urgency />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
