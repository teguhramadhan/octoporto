export const UiDesignDetail = ({ project }: { project: any }) => (
  <div className="animate-in fade-in duration-500 overflow-hidden">
    {/* MARQUEE STRIP */}
    <div className="bg-black text-white p-2 overflow-hidden whitespace-nowrap border-b-4 border-black">
      <div className="flex animate-marquee font-black uppercase text-[10px] md:text-xs tracking-[0.3em]">
        UI DESIGN • USER EXPERIENCE • INTERFACE CRAFT • UI DESIGN • USER
        EXPERIENCE • INTERFACE CRAFT •
      </div>
    </div>

    {/* HEADER: Responsive Typography */}
    <header className="p-8 md:p-20 border-b-4 border-black bg-black text-white">
      <h1 className="text-[12vw] md:text-8xl font-black uppercase tracking-tighter italic leading-[0.8] break-words">
        {project.title}
      </h1>
      <p className="mt-6 font-mono text-xs md:text-sm uppercase text-gray-400">
        Project_Type: Interface_Systems // Ver: 2026.01
      </p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2">
      {/* LEFT COLUMN: Info & Tools */}
      <div className="p-8 md:p-12 border-b-4 md:border-b-0 md:border-r-4 border-black bg-white">
        <h2 className="text-3xl md:text-4xl font-black uppercase mb-6 italic">
          The Interface
        </h2>
        <p className="font-medium text-lg md:text-xl leading-tight">
          Menghadirkan fungsionalitas fintech modern dengan kontras tinggi.
          Fokus pada aksesibilitas ekstrem dan sistem desain yang skalabel untuk
          kebutuhan pengguna masa depan.
        </p>

        <div className="mt-10">
          <h3 className="text-xs font-black uppercase mb-4 tracking-widest opacity-50">
            Stack & Tools:
          </h3>
          <div className="flex flex-wrap gap-2">
            {/* SOLUSI ERROR: Gunakan Optional Chaining ?. dan Fallback [] */}
            {(project.content?.tools || ["Figma", "Sizzy"]).map(
              (tool: string) => (
                <span
                  key={tool}
                  className="border-2 border-black px-3 py-1 font-black uppercase text-xs md:text-sm shadow-[4px_4px_0px_rgba(0,0,0,1)] bg-white"
                >
                  {tool}
                </span>
              ),
            )}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Mockup - Responsive Scale */}
      <div className="bg-gray-200 border-b-4 md:border-b-0 border-black flex items-center justify-center p-8 md:p-12 min-h-[500px]">
        <div className="relative group">
          {/* MOCKUP HP: Skala menyesuaikan layar mobile */}
          <div className="w-56 h-[450px] md:w-64 md:h-[500px] border-[6px] md:border-8 border-black rounded-[30px] md:rounded-[40px] bg-white shadow-[15px_15px_0px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden transition-transform group-hover:-translate-y-2">
            <div className="flex flex-col items-center gap-4 p-6">
              <div className="w-12 h-12 bg-black rounded-full animate-pulse" />
              <span className="font-black text-gray-200 italic text-xl md:text-2xl uppercase text-center leading-none">
                {/* SOLUSI ERROR: Gunakan ?. agar tidak crash jika screens kosong */}
                {project.content?.screens?.[0] || "Screen"} <br /> Mockup
              </span>
            </div>
          </div>
          {/* Dekorasi Tambahan */}
          <div className="absolute -bottom-4 -right-4 bg-yellow-300 border-2 border-black px-3 py-1 font-black text-[10px] uppercase">
            User_Flow_v1
          </div>
        </div>
      </div>
    </div>
  </div>
);
