import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 mt-6">
      <div className="relative w-full h-[420px] rounded-2xl overflow-hidden">
        <Image
          src="/hero.png"
          alt="Delicious pizzas"
          fill
          className="object-cover object-[center_35%]"
          priority
        />
        <div className="absolute bottom-20 left-10">
          <a
            href="#"
            className="inline-block bg-[#E8792B] text-white text-sm font-bold uppercase px-6 py-2.5 rounded-full hover:bg-[#d06a22] transition-colors tracking-wide"
          >
            Order Online
          </a>
        </div>
      </div>
    </section>
  );
}
