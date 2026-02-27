import Image from "next/image";
import Link from "next/link";

interface Brand {
  _id: string;
  name: string;
  image: string;
}

interface BrandsResponse {
  data: Brand[];
}

export default async function BrandsPage() {
  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/brands",
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch brands");
  }

  const result: BrandsResponse = await response.json();
  const brands = result?.data ?? [];

  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-black min-h-screen p-8">
      <h2 className="text-3xl font-bold text-white mb-10 text-center tracking-wide">
        ALL BRANDS
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {brands.map((brand) => (
          <Link key={brand._id} href={`/brands/${brand._id}`}>
  <div className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-600/20">

    {/* Gradient Glow Overlay */}
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/0 via-purple-600/0 to-purple-600/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

    {/* Image */}
    <div className="relative w-24 h-24 mb-4 z-10">
      <Image
        src={brand.image}
        alt={brand.name}
        fill
        className="object-contain transition duration-500 group-hover:scale-110 group-hover:rotate-3"
      />
    </div>

    {/* Brand Name */}
    <h3 className="z-10 text-white text-sm font-semibold text-center tracking-wide transition-all duration-300 group-hover:text-purple-400 group-hover:tracking-widest">
      {brand.name}
    </h3>

  </div>
</Link>
        ))}
      </div>
    </div>
  );
}