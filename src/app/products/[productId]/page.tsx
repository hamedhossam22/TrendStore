import { Product } from "@/interfaces/productinterface";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

import { Star, StarHalf } from "lucide-react";
import AddToCart from "@/components/ui/AddToCart/AddToCart";
import { formatCurrency } from "@/Helpers/formatCurrency";

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products/${productId}`,
    { cache: "no-store" }
  );

  const { data: product }: { data: Product } = await response.json();

  return (
  <div className="bg-gradient-to-br from-black via-gray-900 to-black min-h-screen p-8 text-white">

    <h2 className="text-3xl font-bold mb-10 text-center tracking-wide">
      PRODUCT DETAILS
    </h2>

    <Card className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 items-center 
                     bg-white/5 backdrop-blur-md border border-white/10 
                     rounded-2xl shadow-2xl shadow-purple-500/10">

      {/* ===== IMAGE ===== */}
      <div>
        <Image
          src={product.imageCover}
          alt={product.title}
          width={400}
          height={300}
          className="w-full rounded-xl object-contain"
        />
      </div>

      {/* ===== DETAILS ===== */}
      <div className="md:col-span-2 space-y-6 p-4">

        <CardHeader className="p-0 space-y-2">

          <CardDescription className="text-purple-400 text-xs uppercase tracking-wide">
            {product.brand?.name}
          </CardDescription>

          <CardTitle className="text-2xl font-semibold text-white">
            {product.title}
          </CardTitle>

          <CardDescription className="text-gray-400 text-sm">
            {product.category?.name}
          </CardDescription>

          <CardDescription className="text-gray-400 text-sm leading-relaxed">
            {product.description}
          </CardDescription>

        </CardHeader>

        <CardContent className="p-0 space-y-4">

        
          <div className="flex items-center gap-2">

            <div className="flex">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <StarHalf className="w-4 h-4 text-amber-400 fill-amber-400" />
            </div>

            <p className="text-sm text-gray-300">
              {product.ratingsAverage}
            </p>
          </div>

        
          <p className="text-2xl font-bold text-purple-400">
            {formatCurrency(product.price)}
          </p>

        </CardContent>

        {/* ===== FOOTER ===== */}
       <AddToCart productId={product.id} />

      </div>

    </Card>

  </div>
);


}
