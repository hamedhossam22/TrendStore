import Image from "next/image";
import Link from "next/link";

interface Product {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
}

interface ProductsResponse {
  data?: Product[];
}

export default async function BrandDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: brandId } = await params;

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products?brand=${brandId}`,
    { cache: "no-store" }
  );

  const result: ProductsResponse = await response.json();
  const products = result?.data ?? [];

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Brand Products
      </h1>

      {products.length === 0 ? (
        <p className="text-gray-400 text-center">
          No products found for this brand.
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product._id}
              href={`/products/${product._id}`}
            >
              <div className="bg-white/10 p-4 rounded-xl hover:scale-105 transition cursor-pointer">
                
                <div className="relative w-full h-40 mb-3">
                  <Image
                    src={product.imageCover}
                    alt={product.title}
                    fill
                    className="object-contain"
                  />
                </div>

                <h3 className="text-sm font-semibold line-clamp-1">
                  {product.title}
                </h3>

                <p className="text-purple-400 mt-2 font-bold">
                  {product.price} EGP
                </p>

              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}