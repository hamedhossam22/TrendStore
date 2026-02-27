import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";
import Link from "next/link";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return (
      <h2 className="text-white text-center mt-20">
        Please login first
      </h2>
    );
  }

  const user = session.user;

  return (
    <div className="container mx-auto px-4 py-10 text-white">

      <h1 className="text-3xl font-bold mb-10">
        My Profile 👤
      </h1>

      <div className="grid md:grid-cols-2 gap-8">

        {/* User Info */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-xl m-auto">
          <h2 className="text-xl font-semibold mb-6">
            Personal Information
          </h2>

          <div className="space-y-4 text-gray-300">
            <p><span className="font-medium text-white">Name:</span> {user.name}</p>
            <p><span className="font-medium text-white">Email:</span> {user.email}</p>
           
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-xl">
          <h2 className="text-xl font-semibold mb-6">
            Quick Actions
          </h2>

          <div className="flex flex-col gap-4">

            <Link
              href="/orders"
              className="hover:bg-purple-600/20 p-3 rounded-lg transition"
            >
              📦 My Orders
            </Link>

            <Link
              href="/wishlist"
              className="hover:bg-purple-600/20 p-3 rounded-lg transition"
            >
              ❤️ Wishlist
            </Link>

            <Link
              href="/cart"
              className="hover:bg-purple-600/20 p-3 rounded-lg transition"
            >
              🛒 Cart
            </Link>

            <Link
              href="/forgot-password"
              className="hover:bg-purple-600/20 p-3 rounded-lg transition"
            >
              🔐 Change Password
            </Link>

          </div>
        </div>

      </div>
    </div>
  );
}