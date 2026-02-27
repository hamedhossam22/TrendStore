"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Loader2, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { addToCartAction } from "@/actions/addtoCart.actions";
import { toggleWishlist } from "@/actions/wishlist.actions";
import { useAppContext } from "@/components/MainContext/MainContext";

export default function AddToCart({ productId }: { productId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [wishlistActive, setWishlistActive] = useState(false);

  const router = useRouter();
  const { setCartCount } = useAppContext();

  //  Add To Cart
  async function addProductToCart() {
    try {
      setIsLoading(true);

      const res = await addToCartAction(productId);

      if (res === null) {
        router.push("/login");
        return;
      }

      if (res.status === "success") {
        toast.success(res.message + " 🛒");

        // ✅ تحديث رقم الكارت من السيرفر
        if (res.numOfCartItems !== undefined) {
          setCartCount(res.numOfCartItems);
        }

      } else {
        toast.error(res.message || "Error ❌");
      }
    } catch (err) {
      console.log("addToCart error:", err);
      toast.error("Something went wrong ❌");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleWishlist() {
    try {
      setWishlistLoading(true);

      const res = await toggleWishlist(productId);

      if (res === null) {
        router.push("/login");
        return;
      }

      if (res.removed) {
        setWishlistActive(false);
        toast.success("Removed from wishlist ❤️‍🔥");
      } else {
        setWishlistActive(true);
        toast.success("Added to wishlist ❤️");
      }
    } catch (err) {
      console.log("wishlist error:", err);
      toast.error("Something went wrong ❌");
    } finally {
      setWishlistLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center gap-4 w-full">

     
      <Button
        disabled={isLoading}
        onClick={addProductToCart}
        className={`min-w-[180px] px-6 py-3 rounded-xl
        bg-gradient-to-r from-purple-600 to-pink-600
        text-white font-semibold
        transition-all duration-300
        flex items-center justify-center
        disabled:opacity-60 disabled:cursor-not-allowed
        ${isLoading ? "scale-95" : "hover:scale-105 hover:shadow-lg"}`}
      >
        <div className="flex items-center gap-2">
          {isLoading ? (
            <>
              <Loader2 className="animate-spin w-5 h-5" />
              Adding...
            </>
          ) : (
            <>
              <ShoppingCart className="w-5 h-5" />
              Add To Cart
            </>
          )}
        </div>
      </Button>

    
      <button
        onClick={handleWishlist}
        disabled={wishlistLoading}
        className="bg-white/20 p-3 rounded-full hover:bg-white/30 transition-all duration-300"
      >
        <Heart
          className={`w-5 h-5 transition-all duration-300 ${
            wishlistActive
              ? "text-red-500 fill-red-500 scale-110"
              : "text-white hover:text-red-500"
          }`}
        />
      </button>

    </div>
  );
}