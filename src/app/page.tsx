import Galaxy from "@/components/Galaxy";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Sides from "@/components/Sides";
import Marquee from "@/components/Marquee";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Credentials from "@/components/Credentials";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-indigo focus:px-4 focus:py-2"
      >
        Skip to projects
      </a>
      <Galaxy />
      <Nav />
      <main>
        <Hero />
        <Sides />
        <Marquee />
        <Experience />
        <Work />
        <Credentials />
        <Contact />
      </main>
    </>
  );
}
