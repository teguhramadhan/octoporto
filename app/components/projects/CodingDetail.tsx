import Link from "next/link";

export const CodingDetail = ({ project }: { project: any }) => (
  <div className="font-mono animate-in fade-in duration-500 overflow-hidden">
    {/* SYSTEM STATUS BAR */}
    <div className="bg-green-400 text-black p-2 border-b-4 border-black flex items-center px-4 md:px-6 gap-4 font-black text-[10px] md:text-xs uppercase overflow-hidden">
      <span className="animate-pulse">●</span>
      <span className="whitespace-nowrap">System_Status: Operational</span>
      <span className="ml-auto hidden sm:block">Env: Production</span>
    </div>

    {/* HEADER: Fluid Typography */}
    <header className="p-8 md:p-12 border-b-4 border-black bg-gray-50">
      <h1 className="text-[10vw] md:text-7xl font-black uppercase tracking-tight leading-none mb-8 break-words">
        {"{ "}
        {project.title}
        {" }"}
      </h1>

      {/* STACK TAGS: Safe Mapping */}
      <div className="flex flex-wrap gap-2 md:gap-4">
        {(project.content?.stack || ["Next.js", "React"]).map((s: string) => (
          <span
            key={s}
            className="bg-black text-white px-3 py-1 text-[10px] md:text-sm font-bold shadow-[4px_4px_0px_rgba(34,197,94,0.4)]"
          >
            {s}
          </span>
        ))}
      </div>
    </header>

    {/* MAIN CONTENT GRID */}
    <div className="grid grid-cols-1 md:grid-cols-12 border-b-4 border-black">
      {/* CODE EDITOR WINDOW */}
      <div className="md:col-span-8 p-6 md:p-12 border-b-4 md:border-b-0 md:border-r-4 border-black bg-[#111] text-green-400 overflow-hidden">
        <div className="flex gap-2 mb-6 border-b border-white/10 pb-4">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-[10px] ml-4 text-white/30 uppercase tracking-widest">
            Main.ts // Optimized_Logic
          </span>
        </div>

        <pre className="text-xs md:text-base leading-relaxed overflow-x-auto scrollbar-hide italic">
          <code>{`// Core Engine Configuration
function InitializeProject() {
  const stack = ${JSON.stringify(project.content?.stack || [])};
  return {
    performance: "Optimized",
    rendering: "Server-Side",
    status: 200
  };
}`}</code>
        </pre>
      </div>

      {/* TECHNICAL SPECS */}
      <div className="md:col-span-4 p-8 md:p-12 space-y-8 uppercase bg-white flex flex-col justify-center">
        <div>
          <h3 className="font-black text-xl md:text-2xl underline italic mb-4">
            Technical Docs
          </h3>
          <p className="text-sm font-bold leading-tight">
            Zero layout shift. Server-side rendering by default. Fully
            responsive architecture with atomic design principles.
          </p>
        </div>

        <div className="pt-8 border-t-2 border-black/10">
          <p className="text-[10px] font-black opacity-40 mb-2 underline">
            Repository Access:
          </p>
          <Link
            href={project.content?.github || "#"}
            className="block border-4 border-black p-4 text-center font-black hover:bg-green-400 hover:text-black transition-all text-xl shadow-[6px_6px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1"
          >
            SOURCE_CODE ↗
          </Link>
        </div>
      </div>
    </div>
  </div>
);
