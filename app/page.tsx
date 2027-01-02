import { About } from "@/components/sections/about";
import { Closing } from "@/components/sections/closing";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Questions } from "@/components/sections/questions";
import { Report } from "@/components/sections/report";
import { Services } from "@/components/sections/services";
import { Steps } from "@/components/sections/steps";

export default function Page() {
  return (
    <div id="top">
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-white px-5 py-3 font-semibold focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Report />
        <Services />
        <About />
        <Steps />
        <Questions />
        <Closing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
