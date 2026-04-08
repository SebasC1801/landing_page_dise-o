import Image from "next/image";

const navLinks = ["Menu", "Catesing", "Catering", "Commessions", "Privacy", "Terms"];

export default function Footer() {
  return (
    <footer className="w-full px-4 -mt-4 pb-2">
      <div className="flex items-center">
        {/* Left: logo + text */}
        <div className="flex items-center gap-0 ml-81">
          <Image
            src="/icono_header_negro.png"
            alt="Crust Pizza Co."
            width={160}
            height={160}
            className="object-contain"
          />
          <h3 className="text-lg font-extrabold uppercase tracking-wide leading-tight">
            Want to Place an
            <br />
            Order Now?
          </h3>
        </div>

        {/* Right: nav links */}
        <nav className="flex items-center gap-8 ml-auto mr-[calc(50%-33rem)]">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-xs font-bold uppercase tracking-wide text-black hover:text-[#E8792B] transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
