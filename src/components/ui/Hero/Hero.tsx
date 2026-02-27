import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center text-center px-6">
      <div className="max-w-3xl">

        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-wide">
          Welcome to <span className="text-purple-500">TrendStore</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
          Discover the latest technology, fashion, and lifestyle products.
          Quality guaranteed with fast shipping and excellent customer service.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          {/* Shop Now */}
          <Link
            href="/products"
            className="px-8 py-3 rounded-xl font-semibold 
            bg-purple-600 text-white 
            hover:bg-purple-700 
            hover:shadow-lg hover:shadow-purple-500/30
            transition duration-300"
          >
            Shop Now
          </Link>

          {/* Browse Categories */}
          <Link
            href="/categories"
            className="px-8 py-3 rounded-xl font-semibold 
            border border-purple-500 text-purple-400 
            hover:bg-purple-600 hover:text-white
            hover:shadow-lg hover:shadow-purple-500/20
            transition duration-300"
          >
            Browse Categories
          </Link>

        </div>

      </div>
    </section>
  );
}