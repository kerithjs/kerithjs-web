import ScrollIndex from "@/components/kokonutui/scroll-index";
import Cli from "@/components/sections/Cli";
import Features from "@/components/sections/Features";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";

const Home = () => {
  return (
    <main id="main-content" className="scroll-mt-header bg-void">
      <ScrollIndex selector="h2[id]" scroller="window">
        <Hero />
        <Features />
        <HowItWorks />
        <Cli />
      </ScrollIndex>
    </main>
  )
}

export default Home
