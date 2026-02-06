import React from "react";
import Link from "next/link";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/Footer";
import { PROJECTS } from "@/constants/projects";

const ProjectListPage = () => {
  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-black selection:text-white">
      <Navbar />

      <main>
        {/* HEADER SECTION */}
        <header className="p-6 md:p-12 border-b-4 border-black bg-white">
          <h1 className="text-6xl md:text-[10rem] font-black uppercase leading-[0.85] tracking-tighter">
            ALL <br /> <span className="italic">WORKS.</span>
          </h1>
          <p className="mt-8 text-xl font-bold uppercase opacity-50">
            Index of selected designs, illustrations, and codebases // 2024 -
            2026
          </p>
        </header>

        {/* PROJECT LIST TABLE */}
        <section className="border-b-4 border-black">
          {/* Table Header - Hidden on Mobile */}
          <div className="hidden md:grid grid-cols-12 gap-4 p-6 border-b-4 border-black bg-gray-50 font-black uppercase text-xs tracking-widest">
            <div className="col-span-1">No.</div>
            <div className="col-span-5">Project Title</div>
            <div className="col-span-3">Category</div>
            <div className="col-span-2">Tag</div>
            <div className="col-span-1 text-right">Link</div>
          </div>

          {/* List Items */}
          <div className="flex flex-col">
            {PROJECTS.map((project, index) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 p-6 md:p-10 border-b-2 last:border-b-0 border-black hover:bg-black hover:text-white transition-all duration-300 items-center"
              >
                {/* Number */}
                <div className="col-span-1 font-mono text-sm md:text-xl font-bold opacity-30 group-hover:opacity-100">
                  {project.category.split(" / ")[0]}
                </div>

                {/* Title */}
                <div className="col-span-5">
                  <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter group-hover:italic transition-all">
                    {project.title}
                  </h2>
                </div>

                {/* Category - Desktop Only */}
                <div className="col-span-3 hidden md:block font-bold uppercase text-lg">
                  {project.category.split(" / ")[1]}
                </div>

                {/* Tag */}
                <div className="col-span-2">
                  <span className="inline-block border-2 border-black group-hover:border-white px-3 py-1 font-black text-xs uppercase tracking-widest">
                    {project.tag}
                  </span>
                </div>

                {/* Arrow */}
                <div className="col-span-1 text-right hidden md:block">
                  <span className="text-4xl font-black transform group-hover:translate-x-4 transition-transform inline-block">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* TOTAL COUNTER */}
        <section className="p-6 md:p-12 flex justify-between items-center bg-gray-50 border-b-4 border-black">
          <span className="font-black uppercase text-sm italic">
            End of Archive
          </span>
          <span className="font-mono font-bold">
            Total: {PROJECTS.length} Units
          </span>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectListPage;
