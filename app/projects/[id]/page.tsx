import { PROJECTS } from "@/constants/projects";
import { UiDesignDetail } from "@/app/components/projects/UiDesignDetail";
import { IllustrationDetail } from "@/app/components/projects/IllustrationDetail";
import { CodingDetail } from "@/app/components/projects/CodingDetail";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/Footer";
import Link from "next/link"; // Pastikan ini diimport

export default async function ProjectDetail({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);

  if (!project)
    return (
      <div className="h-screen flex flex-col items-center justify-center font-black text-4xl uppercase tracking-tighter gap-8 text-center p-6">
        <h1>Project Not Found.</h1>
        <Link href="/" className="text-xl underline decoration-4 hover:italic">
          ← BACK TO SAFETY
        </Link>
      </div>
    );

  return (
    <div className="bg-white text-black min-h-screen selection:bg-black selection:text-white flex flex-col">
      {/* NAVBAR UTAMA */}
      <Navbar />

      {/* SUB-NAVBAR / BREADCRUMB */}
      <nav className="border-b-4 border-black px-6 py-4 flex justify-between items-center bg-white sticky top-[80px] md:top-[90px] z-40">
        <Link
          href="/projects"
          className="group flex items-center gap-2 font-black uppercase text-sm md:text-base tracking-tighter"
        >
          <span className="group-hover:-translate-x-2 transition-transform duration-300">
            ←
          </span>
          <span className="group-hover:italic underline decoration-2">
            Back to Index
          </span>
        </Link>

        <div className="hidden sm:flex items-center gap-4 font-mono text-[10px] md:text-xs font-bold uppercase opacity-50">
          <span>Project ID: {project.id}</span>
          <span>//</span>
          <span>Type: {project.type}</span>
        </div>
      </nav>

      {/* RENDER MODULAR CONTENT */}
      <main className="grow">
        {project.type === "ui-design" && <UiDesignDetail project={project} />}
        {project.type === "illustration" && (
          <IllustrationDetail project={project} />
        )}
        {project.type === "coding" && <CodingDetail project={project} />}
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
