const Footer = () => {
  return (
    <footer className="p-12 bg-black text-white">
      <div className="flex flex-col md:flex-row justify-between gap-8 items-center md:items-end">
        <div className="space-y-2">
          <p className="font-black uppercase tracking-tighter text-2xl">
            Built with 01010101
          </p>
          <div className="flex gap-4 font-bold text-sm uppercase underline decoration-2">
            <a href="#">Dribbble</a>
            <a href="#">Github</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>
        <div className="text-center md:text-right">
          <p className="font-mono text-xs text-gray-500 uppercase">
            Last Updated: Feb 2026
          </p>
          <p className="font-mono text-xs text-gray-500 uppercase mt-1">
            © YOURNAME.STUDIO
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
