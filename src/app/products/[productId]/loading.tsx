import { ShoppingBag } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="text-center space-y-8">

        {/* Logo */}
        <div className="flex items-center justify-center gap-3">
          <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
            <ShoppingBag className="text-white w-6 h-6" />
          </div>

          <span className="text-3xl font-bold text-white">
            Trend <span className="text-purple-500">Store</span>
          </span>
        </div>

        {/* Spinner */}
        <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto"></div>

        <p className="text-purple-400 tracking-wide">
          Loading your trends...
        </p>

      </div>
    </div>
  );
}