import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";
import Image from "next/image";

type WishlistProduct = {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
};

export default async function WishlistPage() {
  const session = await getServerSession(authOptions);

  if (!session?.tokenRes) {
    return (
      <h2 className="text-center text-white mt-20">
        Please login first
      </h2>
    );
  }

  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/wishlist",
    {
      headers: {
        token: session.tokenRes as string,
      },
      cache: "no-store",
    }
  );

  const data = await response.json();

  // ✅ هنا أهم سطر
  const products: WishlistProduct[] = data?.data || [];

  return (
    <div className="container mx-auto px-4 py-10 text-white">
      <h1 className="text-3xl font-bold mb-8">
        My Wishlist ❤️
      </h1>

      {products.length === 0 ? (
        <p className="text-gray-400">Your wishlist is empty</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item._id}
              className="bg-white/5 border border-white/10 p-4 rounded-xl"
            >
              <Image
                src={item.imageCover}
                alt={item.title}
                width={300}
                height={300}
                className="rounded-lg mb-3 object-cover"
              />
              <h3 className="font-semibold">
                {item.title}
              </h3>
              <p className="text-purple-400">
                {item.price} EGP
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}