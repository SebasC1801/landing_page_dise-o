import Image from "next/image";

const whyImages = [
  { src: "/whychooseus/plato_sopa.png", alt: "Plato de sopa" },
  { src: "/whychooseus/seniores_agarran_pizza.png", alt: "Señores agarran pizza" },
  { src: "/whychooseus/personas.png", alt: "Personas" },
  { src: "/whychooseus/pizza.png", alt: "Pizza" },
  { src: "/whychooseus/pizza_tarjetas_abajo.png", alt: "Pizza tarjetas" },
  { src: "/whychooseus/agarrando_cuadro.png", alt: "Agarrando cuadro" },
];

export default function WaysToEnjoy() {
  return (
    <section className="max-w-6xl mx-auto px-4 pt-4 pb-14">
      <hr className="border-gray-300 mb-6" />
      <h2 className="text-3xl font-extrabold uppercase tracking-wide mb-8">
        Ways to Enjoy
      </h2>

      <div className="grid grid-cols-[1.1fr_1fr] gap-6 items-start">
        {/* Left: big pizza image + community */}
        <div className="flex flex-col">
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden">
            <Image
              src="/pizza_seccion_abajo.png"
              alt="Ways to enjoy pizza"
              fill
              className="object-cover"
            />
          </div>

          {/* Community section */}
          <div className="mt-8 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-black mb-1">@yourbrandhandle</p>
              <h3 className="text-2xl font-extrabold uppercase leading-tight tracking-wide mb-3">
                Let&apos;s Work Together
                <br />
                For Our Community
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed max-w-xs">
                Us and our community members are dedicated to making our city and
                neighborhoods a better place for everyone.
              </p>
            </div>
            <div className="shrink-0 w-40">
              <Image
                src="/señoresallado/imagen_lateral.png"
                alt="Community illustration"
                width={160}
                height={140}
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* Right: cards + why choose us */}
        <div className="flex flex-col gap-5">
          {/* Two dark cards */}
          <div className="grid grid-cols-2 gap-4">
            {/* Card 1 */}
            <div className="bg-[#2B2B2B] rounded-2xl p-5 pb-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 mb-4">
                <Image
                  src="/pizza_tarjeta.png"
                  alt="Award-winning pizza"
                  width={64}
                  height={64}
                  className="object-contain rounded-full"
                />
              </div>
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#E8792B] mb-2">
                Award-Winning Pizza & Service
              </h3>
              <p className="text-[11px] text-gray-400 leading-relaxed mb-4">
                Our passionate team has been dedicated to serving exceptional
                experiences consistently.
              </p>
              <a
                href="#"
                className="bg-[#E8792B] text-white text-[10px] font-bold uppercase px-5 py-1.5 rounded-full hover:bg-[#d06a22] transition-colors tracking-wide"
              >
                Learn More
              </a>
            </div>

            {/* Card 2 */}
            <div className="bg-[#2B2B2B] rounded-2xl p-5 pb-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 mb-4">
                <Image
                  src="/pizza_al_lado.png"
                  alt="Kids eat free"
                  width={64}
                  height={64}
                  className="object-contain rounded-full"
                />
              </div>
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#E8792B] mb-2">
                Kids Eat Free Tuesdays!
              </h3>
              <p className="text-[11px] text-gray-400 leading-relaxed mb-4">
                Your kids deserve something extra special,
                somewhere you can enjoy.
              </p>
              <a
                href="#"
                className="border-2 border-[#E8792B] text-[#E8792B] text-[10px] font-bold uppercase px-4 py-1.5 rounded-full hover:bg-[#E8792B] hover:text-white transition-colors tracking-wide"
              >
                View Our Complete Menu
              </a>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mt-14">
            <h2 className="text-xl font-extrabold uppercase tracking-wide mb-3">
              Why Choose Us
            </h2>
            <div className="grid grid-cols-3 grid-rows-2 gap-2">
              {whyImages.map((img) => (
                <div key={img.src} className="relative aspect-square rounded-xl overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
