import Image from "next/image";

const features = [
  { icon: "/icons/icono_naranja_primero.png", label: "Dine-In/Carryout" },
  { icon: "/icons/icono_naranja_segundo.png", label: "Curbside Pickup" },
  { icon: "/icons/icono_naranja_tercero.png", label: "In-Store Pickup" },
  { icon: "/icons/icono_naranja_cuarto.png", label: "Learn More" },
  { icon: "/icons/icono_naranja_quinto.png", label: "In-Store Pickup" },
  { icon: "/icons/icono_naranja_sexto.png", label: "Party/Events" },
];

export default function ChicagoStyle() {
  return (
    <section className="max-w-6xl mx-auto px-4 pb-4">
      <hr className="border-gray-300 mb-12" />

      <div className="grid grid-cols-[1.2fr_auto_1fr] gap-8 items-start">
        {/* Left: text */}
        <div>
          <h2 className="text-3xl font-extrabold uppercase leading-tight tracking-wide mb-5">
            Home of the
            <br />
            Chicago-Style
            <br />
            Thin Crust Pizza
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed mb-6 max-w-sm">
            Established over two decades as a staple to local taste-loving
            communities, Crust Pizza Co. is committed to fresh, never frozen,
            scratch-made dough, in-house roasted meats, hand-chopped veggies,
            and signature sauces that keep guests coming back for more than just
            your ordinary pizza.
          </p>
          <div className="flex gap-3">
            <a
              href="#"
              className="bg-[#E8792B] text-white text-xs font-bold uppercase px-5 py-2 rounded-full hover:bg-[#d06a22] transition-colors tracking-wide"
            >
              Learn More
            </a>
            <a
              href="#"
              className="bg-[#E8792B] text-white text-xs font-bold uppercase px-5 py-2 rounded-full hover:bg-[#d06a22] transition-colors tracking-wide"
            >
              See Locations
            </a>
          </div>
        </div>

        {/* Center: 3x2 icon grid */}
        <div className="grid grid-cols-3 gap-x-6 gap-y-4 self-start">
          {features.map((item) => (
            <div key={item.label + item.icon} className="flex flex-col items-center">
              <div className="w-20 h-20 mb-1.5">
                <Image
                  src={item.icon}
                  alt={item.label}
                  width={80}
                  height={80}
                  className="object-contain"
                />
              </div>
              <span className="text-[9px] font-bold uppercase tracking-wide text-center">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Right: image */}
        <div className="relative w-full aspect-square max-w-[330px] rounded-xl overflow-hidden justify-self-end">
          <Image
            src="/señores_tarjetas.png"
            alt="Chicago-style pizza team"
            fill
            className="object-contain object-top"
          />
        </div>
      </div>
    </section>
  );
}
