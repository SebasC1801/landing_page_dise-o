import Image from "next/image";

const requestItems = [
  { icon: "/icons/icono_naranja_cuarto.png", label: "Locations" },
  { icon: "/icons/icono_naranja_quinto.png", label: "Get Gift Cards" },
  { icon: "/icons/icono_naranja_sexto.png", label: "Tell Us" },
];

export default function OwnCrust() {
  return (
    <section className="max-w-6xl mx-auto px-4 pt-4 pb-4">
      <div className="grid grid-cols-[1fr_1.2fr_1fr] gap-6 items-start">
        {/* Left: text + button */}
        <div className="pt-4">
          <h2 className="text-3xl font-extrabold uppercase leading-tight tracking-wide mb-4">
            Went&apos;s to Own Your Own Crust Pizza Co.?
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed mb-5">
            Discover how your dream/passion has been created to succeed.
          </p>
          <a
            href="#"
            className="inline-block bg-[#E8792B] text-white text-xs font-bold uppercase px-6 py-2.5 rounded-full hover:bg-[#d06a22] transition-colors tracking-wide"
          >
            Submit a Request
          </a>
        </div>

        {/* Center: restaurant image */}
        <div className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden -mt-8">
          <Image
            src="/señoresallado/imagen_carros.png"
            alt="Crust Pizza Co. restaurant"
            fill
            className="object-cover"
          />
        </div>

        {/* Right: submit a request */}
        <div className="pt-4">
          <h3 className="text-2xl font-extrabold uppercase tracking-wide mb-5">
            Subit a Request
          </h3>
          <div className="flex gap-3">
            <div className="w-20 h-20 bg-[#E8792B] rounded-xl flex items-center justify-center">
              <span className="text-[10px] font-bold uppercase text-white text-center leading-tight">
                Locations
              </span>
            </div>
            <div className="w-20 h-20 bg-[#E8792B] rounded-xl flex items-center justify-center">
              <span className="text-[10px] font-bold uppercase text-white text-center leading-tight">
                Get<br />Gift Cards
              </span>
            </div>
            <div className="w-20 h-20 bg-[#E8792B] rounded-xl flex items-center justify-center">
              <span className="text-[10px] font-bold uppercase text-white text-center leading-tight">
                Tell Us
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
