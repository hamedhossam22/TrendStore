import Image from "next/image";
import Link from "next/link";
import { Star, StarHalf } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import AddToCart from "@/components/ui/AddToCart/AddToCart";

interface Product {
  _id: string;
  title: string;
  description: string;
  imageCover: string;
  price: number;
  ratingsAverage: number;
  brand?: { name: string };
}

interface ProductsResponse {
  data?: Product[];
}

export default async function CategoryDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: categoryId } = await params;

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products?category=${categoryId}`,
    { cache: "no-store" }
  );

  const result: ProductsResponse = await response.json();
  const products = result?.data ?? [];

  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-black min-h-screen p-8">
      <h2 className="text-3xl font-bold text-white mb-10 text-center tracking-wide">
        CATEGORY PRODUCTS
      </h2>

      {products.length === 0 ? (
        <p className="text-gray-400 text-center">
          No products found in this category.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Card
              key={product._id}
              className="group flex flex-col bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/20 transition duration-500"
            >
              {/* الجزء اللي بيعمل navigation */}
              <Link
                href={`/products/${product._id}`}
                className="flex-1 flex flex-col"
              >
                {/* IMAGE */}
                <div className="relative h-[300px] overflow-hidden">
                  <Image
                    src={product.imageCover}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

                  {/* ⭐ Rating */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/70 px-2 py-1 rounded-full backdrop-blur-sm">
                    <div className="flex">
                      {[...Array(Math.floor(product.ratingsAverage))].map(
                        (_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 text-amber-400 fill-amber-400"
                          />
                        )
                      )}
                      {product.ratingsAverage % 1 !== 0 && (
                        <StarHalf className="w-4 h-4 text-amber-400 fill-amber-400" />
                      )}
                    </div>

                    <span className="text-xs text-white ml-1">
                      {product.ratingsAverage}
                    </span>
                  </div>
                </div>

                {/* CONTENT */}
                <CardHeader className="pb-2 bg-gradient-to-t from-black/70 to-transparent">
                  <p className="text-purple-400 text-xs font-medium uppercase tracking-wide">
                    {product.brand?.name}
                  </p>

                  <CardTitle className="text-white text-sm font-semibold line-clamp-1">
                    {product.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-1">
                  <p className="text-gray-400 text-xs mb-3 line-clamp-2">
                    {product.description}
                  </p>

                  <p className="text-xl font-bold text-purple-400">
                    {product.price} EGP
                  </p>
                </CardContent>
              </Link>

              {/* 🛒 Add To Cart (برا الـ Link عشان ميعملش redirect) */}
              <div className="p-4 pt-0 flex justify-center">
                <AddToCart productId={product._id} />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}