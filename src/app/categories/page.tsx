import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface Category {
  _id: string;
  name: string;
  image: string;
}

interface CategoriesResponse {
  data: Category[];
}

export default async function CategoriesPage() {
  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/categories",
    { cache: "no-store" }
  );

  const result: CategoriesResponse = await response.json();
  const categories = result?.data ?? [];

  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-black min-h-screen p-8">
      <h2 className="text-3xl font-bold text-white mb-10 text-center tracking-wide">
        ALL CATEGORIES
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((category) => (
          <Card
            key={category._id}
            className="group flex flex-col bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/20 transition duration-500"
          >
            <Link
              href={`/categories/${category._id}`}
              className="flex-1 flex flex-col"
            >
              
              <div className="relative h-[300px] overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>

              {/* Content */}
              <CardHeader className="pb-2 bg-gradient-to-t from-black/70 to-transparent">
                <CardTitle className="text-white text-lg font-semibold text-center">
                  {category.name}
                </CardTitle>
              </CardHeader>

              <CardContent className="flex-1 flex items-center justify-center">
                <p className="text-purple-400 text-sm">
                  View Products
                </p>
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}