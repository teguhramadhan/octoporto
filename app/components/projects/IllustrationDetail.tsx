export const IllustrationDetail = ({ project }: { project: any }) => (
  <div className="animate-in slide-in-from-bottom-4 duration-500 overflow-hidden">
    {/* INFO STRIP: Pakai flex-wrap agar tidak terpotong di layar sangat kecil */}
    <div className="bg-black text-white p-2 border-b-4 border-black flex flex-wrap justify-between px-4 md:px-6 font-bold text-[10px] md:text-xs uppercase italic tracking-widest gap-2">
      <span>Project: Visual Arts</span>
      <span className="hidden sm:inline">
        Medium: {project.content?.medium || "Digital Vector"}
      </span>
      <span>Status: Archive-01</span>
    </div>

    {/* HEADER: Menggunakan ukuran font adaptif (vw) */}
    <header className="p-8 md:p-24 text-center border-b-4 border-black bg-white">
      <h1 className="text-[12vw] md:text-9xl font-black uppercase leading-[0.8] tracking-tighter underline decoration-[6px] md:decoration-20 underline-offset-4 wrap-break-word">
        {project.title}
      </h1>

      {/* Meta info: Di mobile jadi grid 2 kolom agar rapi */}
      <div className="mt-8 md:mt-10 grid grid-cols-2 md:flex md:flex-row justify-center items-center gap-4 md:gap-12 font-mono text-[10px] md:text-sm font-bold uppercase">
        <p className="text-left md:text-center">
          Dim: {project.content?.printSize || "Variable"}
        </p>
        <p className="hidden md:block opacity-30">•</p>
        <p className="text-right md:text-center">Color: RGB/8-bit</p>
        <p className="hidden md:block opacity-30">•</p>
        <p className="text-left md:text-center col-span-2 md:col-span-1 border-t border-black/10 md:border-none pt-2 md:pt-0">
          Year: 2026
        </p>
      </div>
    </header>

    {/* CONTENT GRID */}
    <div className="grid grid-cols-1 md:grid-cols-2 border-b-4 border-black">
      {/* Kolom Kiri: Visual (Aspect ratio disesuaikan di mobile agar tidak terlalu panjang) */}
      <div className="aspect-4/5 md:aspect-3/4 border-b-4 md:border-b-0 md:border-r-4 border-black bg-gray-100 flex items-center justify-center group relative overflow-hidden">
        <span className="font-black italic text-2xl md:text-4xl uppercase opacity-10 group-hover:opacity-100 transition-opacity text-center px-4">
          Primary_Composition
        </span>
        <div className="absolute bottom-4 left-4 bg-black text-white px-2 py-1 text-[10px] font-bold uppercase">
          Plate_01
        </div>
      </div>

      {/* Kolom Kanan: Detail & Description */}
      <div className="flex flex-col">
        <div className="p-8 md:p-12 border-b-4 border-black grow bg-white">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-4 md:mb-6 italic">
            The Vision
          </h2>
          <p className="text-lg md:text-xl font-medium leading-tight">
            Eksplorasi visual yang berfokus pada dekonstruksi bentuk organik
            menjadi elemen geometris yang kaku. Proyek ini menantang batas
            antara keteraturan digital dan emosi abstrak.
          </p>

          <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t-2 border-black">
            <h3 className="font-bold uppercase text-[10px] md:text-sm mb-2 opacity-50 tracking-tighter">
              Artistic Direction:
            </h3>
            <p className="font-bold uppercase text-sm md:text-base leading-none">
              Brutalist Minimalism, High-Contrast Gradients
            </p>
          </div>
        </div>

        {/* Gambar bawah: aspect-square di mobile bisa jadi terlalu memakan tempat, kita kontrol height-nya */}
        <div className="aspect-square md:aspect-square bg-gray-300 flex items-center justify-center group relative overflow-hidden">
          <span className="font-black italic text-2xl md:text-4xl uppercase opacity-10 group-hover:opacity-100 transition-opacity text-center px-4">
            Detailed_Texture
          </span>
          <div className="absolute bottom-4 left-4 bg-black text-white px-2 py-1 text-[10px] font-bold uppercase">
            Plate_02
          </div>
        </div>
      </div>
    </div>
  </div>
);
