export default function Footer() {
  return (
    <footer className="bg-stark-black px-6 md:px-12 py-12 border-b-[6px] border-safety-orange">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-[10px] font-bold text-white tracking-[0.2em]">
          &copy; 2024 THE CHRONOS EDITORIAL. ALL RIGHTS RESERVED. // AUTH_KEY:
          8892-XT
        </div>
        <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black uppercase tracking-widest text-neutral-100">
          <a
            className="hover:text-safety-orange underline decoration-2 underline-offset-4"
            href="#"
          >
            Privacy
          </a>
          <a
            className="hover:text-safety-orange underline decoration-2 underline-offset-4"
            href="#"
          >
            Terms
          </a>
          <a
            className="hover:text-safety-orange underline decoration-2 underline-offset-4"
            href="#"
          >
            Manifesto
          </a>
        </div>
      </div>
    </footer>
  );
}
