import React from "react";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/Footer";

const ContactPage = () => {
  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-black selection:text-white">
      <Navbar />

      <main className="border-b-4 border-black">
        {/* HEADER SECTION */}
        <header className="p-6 md:p-12 border-b-4 border-black bg-white">
          <h1 className="text-7xl md:text-[10rem] font-black uppercase leading-[0.85] tracking-tighter">
            GET IN <br />{" "}
            <span className="italic underline decoration-[10px] md:decoration-[25px]">
              TOUCH.
            </span>
          </h1>
          <p className="mt-8 text-xl md:text-3xl font-bold uppercase max-w-3xl leading-tight">
            Punya proyek menarik atau sekadar ingin menyapa? <br />
            Jangan ragu untuk mengirimkan pesan.
          </p>
        </header>

        {/* CONTENT GRID */}
        <section className="grid grid-cols-1 md:grid-cols-2">
          {/* KOLOM KIRI: FORMULIR */}
          <div className="p-8 md:p-16 border-b-4 md:border-b-0 md:border-r-4 border-black bg-gray-50">
            <form className="space-y-8">
              <div className="flex flex-col gap-2">
                <label className="font-black uppercase text-sm tracking-widest">
                  01. Your Name
                </label>
                <input
                  type="text"
                  placeholder="SIAPA NAMAMU?"
                  className="w-full bg-white border-4 border-black p-4 text-xl font-bold placeholder:opacity-30 focus:outline-none focus:shadow-[8px_8px_0px_rgba(0,0,0,1)] transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-black uppercase text-sm tracking-widest">
                  02. Email Address
                </label>
                <input
                  type="email"
                  placeholder="EMAIL@DOMAIN.COM"
                  className="w-full bg-white border-4 border-black p-4 text-xl font-bold placeholder:opacity-30 focus:outline-none focus:shadow-[8px_8px_0px_rgba(0,0,0,1)] transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-black uppercase text-sm tracking-widest">
                  03. Message
                </label>
                <textarea
                  rows={4}
                  placeholder="APA YANG BISA SAYA BANTU?"
                  className="w-full bg-white border-4 border-black p-4 text-xl font-bold placeholder:opacity-30 focus:outline-none focus:shadow-[8px_8px_0px_rgba(0,0,0,1)] transition-all resize-none"
                />
              </div>

              <button className="w-full bg-black text-white p-6 text-2xl font-black uppercase hover:bg-white hover:text-black border-4 border-black transition-all active:translate-x-1 active:translate-y-1 active:shadow-none shadow-[10px_10px_0px_rgba(0,0,0,1)]">
                KIRIM PESAN →
              </button>
            </form>
          </div>

          {/* KOLOM KANAN: SOCIAL & INFO */}
          <div className="flex flex-col">
            {/* SOCIAL LINKS */}
            <div className="p-8 md:p-16 border-b-4 border-black grow flex flex-col justify-center bg-yellow-300">
              <h2 className="text-xs font-black uppercase mb-8 tracking-[0.3em] opacity-50 underline decoration-2">
                Digital Presence
              </h2>
              <div className="space-y-4">
                {[
                  {
                    name: "Instagram",
                    link: "#",
                    color: "hover:text-pink-600",
                  },
                  { name: "Dribbble", link: "#", color: "hover:text-pink-400" },
                  { name: "Github", link: "#", color: "hover:text-gray-700" },
                  { name: "LinkedIn", link: "#", color: "hover:text-blue-700" },
                  {
                    name: "Twitter / X",
                    link: "#",
                    color: "hover:text-blue-400",
                  },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.link}
                    className={`block text-5xl md:text-6xl font-black uppercase tracking-tighter transition-all hover:italic hover:translate-x-4 ${social.color}`}
                  >
                    {social.name} ↗
                  </a>
                ))}
              </div>
            </div>

            {/* DIRECT CONTACT */}
            <div className="p-8 md:p-12 bg-white">
              <h2 className="text-xs font-black uppercase mb-4 opacity-50">
                Direct Contact
              </h2>
              <p className="text-2xl font-black italic underline decoration-4 underline-offset-4">
                HELLO@YOURNAME.STUDIO
              </p>
              <p className="mt-4 font-mono text-sm font-bold uppercase tracking-widest">
                Jakarta, Indonesia // GMT +7
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
