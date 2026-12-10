import { Hero } from "@/components/Hero";
import { Statement } from "@/components/Statement";
import { Work } from "@/components/Work";
import { Skills } from "@/components/Skills";
import { Path } from "@/components/Path";
import { Resume } from "@/components/Resume";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Statement />
        <Work />
        <Skills />
        <Path />
        <Resume />
      </main>
      <Footer />
    </>
  );
}
