import React from "react";
import Navbar from "./components/navbar";
import Hero from "./components/home/Hero";
import ProjectCard from "./components/home/ProjectCard";
import CtaSection from "./components/home/CtaSesction";
import Footer from "./components/Footer";
import { PROJECTS } from "@/constants/projects";

const Portfolio = () => {
  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-black selection:text-white">
      <Navbar />

      <main>
        <Hero />

        {/* WORK GRID */}
        <section id="work" className="grid grid-cols-1 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}

          <CtaSection />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
