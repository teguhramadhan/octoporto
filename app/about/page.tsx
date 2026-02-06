import React from "react";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/Footer";
import Link from "next/link";

const AboutPage = () => {
  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-black selection:text-white">
      <Navbar />

      <main className="border-b-4 border-black">
        {/* HERO SECTION - TIPOGRAFI RAKSASA */}
        <section className="p-6 md:p-12 border-b-4 border-black bg-black text-white">
          <h1 className="text-[15vw] md:text-[12rem] font-black uppercase leading-[0.8] tracking-tighter">
            ABOUT <br /> ME.
          </h1>
        </section>

        {/* GRID UTAMA: BIO & STATS */}
        <section className="grid grid-cols-1 md:grid-cols-12">
          {/* Kolom Kiri: Deskripsi Panjang */}
          <div className="md:col-span-8 p-8 md:p-16 border-b-4 md:border-b-0 md:border-r-4 border-black">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-8 italic leading-none">
              Membangun fungsionalitas <br /> dalam kekacauan visual.
            </h2>
            <div className="space-y-6 text-xl md:text-2xl font-medium leading-tight max-w-3xl">
              <p>
                Saya adalah seorang Designer dan Developer yang tidak percaya
                pada desain yang "aman". Fokus saya adalah menciptakan antarmuka
                yang berani, berkarakter, dan berorientasi pada performa.
              </p>
              <p>
                Berbasis di Indonesia, saya mengkombinasikan estetika
                Neo-Brutalisme dengan stack teknologi modern seperti React,
                Next.js, dan Tailwind CSS untuk menghasilkan produk digital yang
                tidak hanya berfungsi, tapi juga berbicara.
              </p>
            </div>
          </div>

          {/* Kolom Kanan: Stats/Quick Info */}
          <div className="md:col-span-4 bg-yellow-300 p-8 md:p-12 flex flex-col justify-between">
            <div className="space-y-8">
              <div>
                <span className="block font-mono text-xs uppercase font-black mb-2 opacity-50 underline">
                  Experience
                </span>
                <p className="text-4xl font-black uppercase italic tracking-tighter">
                  5+ Years
                </p>
              </div>
              <div>
                <span className="block font-mono text-xs uppercase font-black mb-2 opacity-50 underline">
                  Location
                </span>
                <p className="text-4xl font-black uppercase italic tracking-tighter">
                  Jakarta, ID
                </p>
              </div>
              <div>
                <span className="block font-mono text-xs uppercase font-black mb-2 opacity-50 underline">
                  Focus
                </span>
                <p className="text-3xl font-black uppercase italic tracking-tighter leading-none">
                  UI/UX & Frontend
                </p>
              </div>
            </div>

            <div className="mt-12 md:mt-0">
              <div className="w-full h-32 bg-black flex items-center justify-center -rotate-2">
                <span className="text-white font-black text-2xl uppercase italic">
                  Open for Hire
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION - GRID KOTAK-KOTAK */}
        <section className="grid grid-cols-2 md:grid-cols-4 border-t-0">
          {[
            { label: "Design", items: ["Figma", "Photoshop", "After Effects"] },
            { label: "Frontend", items: ["Next.js", "TypeScript", "Tailwind"] },
            { label: "Backend", items: ["Node.js", "Prisma", "PostgreSQL"] },
            { label: "Workflow", items: ["Git", "Agile", "Testing"] },
          ].map((skill, idx) => (
            <div
              key={idx}
              className={`p-8 border-b-4 border-black ${idx !== 3 ? "md:border-r-4" : ""} last:border-r-0`}
            >
              <h3 className="font-black uppercase text-sm mb-4 bg-black text-white px-2 inline-block">
                {skill.label}
              </h3>
              <ul className="font-bold uppercase space-y-1">
                {skill.items.map((item) => (
                  <li key={item} className="text-lg md:text-xl">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* CTA SECTION - ABOUT VERSION */}
        <section className="p-8 md:p-24 text-center bg-gray-100 flex flex-col items-center">
          <p className="text-2xl md:text-4xl font-black uppercase italic mb-8 max-w-4xl">
            "Desain yang bagus adalah desain yang berani mengambil risiko untuk
            terlihat berbeda."
          </p>
          <Link
            href="mailto:hello@yoursite.com"
            className="group relative bg-black text-white px-12 py-6 text-2xl font-black uppercase transition-all hover:-translate-x-2 hover:-translate-y-2 shadow-[0px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_rgba(253,224,71,1)]"
          >
            Ayo Berkolaborasi
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
