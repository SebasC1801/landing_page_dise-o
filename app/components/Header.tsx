import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-28">
        {/* Left nav */}
        <nav className="flex items-center gap-1">
          <Link
            href="#"
            className="bg-[#E8792B] text-white text-xs font-bold uppercase px-4 py-1.5 rounded-sm tracking-wide"
          >
            Home
          </Link>
          <Link
            href="#"
            className="text-black text-xs font-bold uppercase px-3 py-1.5 hover:text-[#E8792B] transition-colors tracking-wide"
          >
            Menu
          </Link>
          <Link
            href="#"
            className="text-black text-xs font-bold uppercase px-3 py-1.5 hover:text-[#E8792B] transition-colors tracking-wide"
          >
            Eligere
          </Link>
          <Link
            href="#"
            className="text-black text-xs font-bold uppercase px-3 py-1.5 hover:text-[#E8792B] transition-colors tracking-wide"
          >
            Order Online
          </Link>
        </nav>

        {/* Center logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <Image
            src="/icono_header_negro.png"
            alt="Crust Pizza Co."
            width={180}
            height={180}
            className="object-contain"
          />
        </div>

        {/* Right nav */}
        <nav className="flex items-center gap-1">
          <Link
            href="#"
            className="text-black text-xs font-bold uppercase px-3 py-1.5 hover:text-[#E8792B] transition-colors tracking-wide"
          >
            About
          </Link>
          <Link
            href="#"
            className="text-black text-xs font-bold uppercase px-3 py-1.5 hover:text-[#E8792B] transition-colors tracking-wide"
          >
            Contact
          </Link>
          <Link href="#" className="px-1.5 flex items-center">
            <Image
              src="/icono_header_naranja.png"
              alt="Icon"
              width={28}
              height={28}
              className="object-contain"
            />
          </Link>
          <Link href="#" className="px-1.5 flex items-center">
            <Image
              src="/icons/twitter.svg"
              alt="Twitter"
              width={20}
              height={20}
              className="object-contain"
            />
          </Link>
          <Link
            href="#"
            className="text-black text-xs font-bold uppercase px-3 py-1.5 hover:text-[#E8792B] transition-colors tracking-wide"
          >
            Call Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
