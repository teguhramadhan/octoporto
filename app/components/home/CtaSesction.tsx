const CtaSection = () => {
  return (
    <div className="p-6 flex flex-col justify-center items-center text-center space-y-6 bg-gray-100 md:col-span-2 py-24 border-b-4 border-black">
      <p className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter">
        Punya ide gila?
      </p>
      <button className="bg-black text-white px-12 py-6 text-xl font-black uppercase hover:bg-white hover:text-black border-4 border-black transition-all active:scale-95 shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:shadow-none">
        Mari Bicara
      </button>
    </div>
  );
};

export default CtaSection;
