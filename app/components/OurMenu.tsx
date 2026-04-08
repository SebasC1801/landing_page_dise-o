import Image from "next/image";

const menuItems = [
  {
    name: "Chicken Parm",
    image: "/chicken_parm.webp",
    description: "Savor our classic golden fried, cheese-covered, fresh.",
    price: "13",
  },
  {
    name: "Chicken Alfredo",
    image: "/chicken_alfredoo.jpg",
    description: "Enjoy our rich and creamy homemade alfredo, fresh.",
    price: "14",
  },
  {
    name: "Spaghetti & Meatballs",
    image: "/spaghetti_and_metaballs.jpg",
    description: "Classic house-made beef and pork meatballs, served atop pasta tossed.",
    price: "12",
  },
  {
    name: "Baked Mac & Cheese",
    image: "/mac_and_chesse.jpg",
    description: "Fresh homemade macaroni, creamy cheese, golden crust, baked.",
    price: "13",
  },
];

export default function OurMenu() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-14">
      <h2 className="text-2xl font-extrabold uppercase tracking-wide mb-10">
        Our Menu
      </h2>

      <div className="grid grid-cols-4 gap-5 mb-10">
        {menuItems.map((item) => (
          <div
            key={item.name}
            className="bg-[#F5F0EB] rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="relative w-full aspect-[2/1]">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-3 flex flex-col flex-1">
              <h3 className="text-xs font-extrabold uppercase tracking-wide mb-1">
                {item.name}
              </h3>
              <p className="text-[11px] text-gray-500 leading-relaxed flex-1">
                {item.description}
              </p>
              <div className="flex justify-end mt-2">
                <span className="bg-[#E8792B] text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {item.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <a
          href="#"
          className="border-2 border-[#E8792B] text-[#E8792B] text-sm font-bold uppercase px-8 py-2.5 rounded-full hover:bg-[#E8792B] hover:text-white transition-colors tracking-wide"
        >
          View Our Complete Menu
        </a>
      </div>
    </section>
  );
}
