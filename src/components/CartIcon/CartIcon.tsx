"use client";

import Link from "next/link";
import { ShoppingCartIcon } from "lucide-react";
import { useAppContext } from "@/components/MainContext/MainContext";

export default function CartIcon({ cartId }: { cartId: string }) {

    localStorage.setItem("cartId", cartId);
  const { cartCount } = useAppContext();

  return (
    <Link href="/cart" className="relative">
      <ShoppingCartIcon className="w-6 h-6 hover:text-purple-400 transition" />

      {cartCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs font-semibold min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full shadow-md">
          {cartCount}
        </span>
      )}
    </Link>
  );
}