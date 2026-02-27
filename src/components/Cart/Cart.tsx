"use client";

import { useEffect, useState } from "react";
import type { CartRes } from "@/interfaces/cartinterface";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/Helpers/formatCurrency";
import {
  clearCartAction,
  deleteProductAction,
  updateProductAction,
} from "@/actions/cartActions";
import Link from "next/link";
import Image from "next/image";
import { useAppContext } from "@/components/MainContext/MainContext";
import CheckOutSession from "../CheckOutSession/CheckOutSession";

export default function Cart({ cartData }: { cartData: CartRes }) {
  const [cart, setCart] = useState<CartRes | null>(cartData || null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const { setCartCount } = useAppContext(); // 🔥 مهم جدًا

  useEffect(() => {
    setCart(cartData);

    // 🔥 مزامنة رقم الكارت أول ما الصفحة تتحمل
    if (cartData?.data?.products) {
      setCartCount(cartData.data.products.length);
    }
  }, [cartData, setCartCount]);

  /* ================= DELETE PRODUCT ================= */
  async function deleteCartProducts(productId: string) {
    try {
      setLoadingId(productId);

      const response: CartRes = await deleteProductAction(productId);

      if (response.status === "success" || response.message === "success") {
        setCart(response);

     
        if (response.data?.products) {
          setCartCount(response.data.products.length);
        }
      }
    } catch (error) {
      console.error("Error deleting product:", error);
    } finally {
      setLoadingId(null);
    }
  }

  /* ================= CLEAR CART ================= */
  async function clearCart() {
    try {
      setLoadingId("clear");

      const response = await clearCartAction();

      if (response.status === "success" || response.message === "success") {
        setCart({
          ...cart!,
          data: {
            ...cart!.data,
            products: [],
            totalCartPrice: 0,
          },
        });

       
        setCartCount(0);
      }
    } catch (error) {
      console.error("Error clearing cart:", error);
    } finally {
      setLoadingId(null);
    }
  }

  /* ================= UPDATE QUANTITY ================= */
  async function updateCartProducts(productId: string, count: number) {
    if (count < 1) return;

    try {
      setLoadingId(productId);

      const response: CartRes = await updateProductAction(
        productId,
        count
      );

      if (response.status === "success" || response.message === "success") {
        setCart(response);

       
        if (response.data?.products) {
          setCartCount(response.data.products.length);
        }
      }
    } catch (error) {
      console.error("Error updating product:", error);
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-black min-h-screen p-8">
      {cart && cart.data.products.length > 0 ? (
        <>
          <h2 className="text-3xl font-bold text-white mb-10 text-center tracking-wide">
            YOUR CART
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* ================= ITEMS ================= */}
            <div className="lg:col-span-2 space-y-6">
              {cart.data.products.map((item) => (
                <div
                  key={item._id}
                  className="flex gap-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6"
                >
                  <Image
                    src={item.product.imageCover || "/placeholder.png"}
                    alt={item.product.title}
                    width={112}
                    height={112}
                    className="w-28 h-28 rounded-xl object-cover"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-white font-semibold text-lg">
                        {item.product.title}
                      </h3>

                      <p className="text-purple-400 font-bold mt-3">
                        {formatCurrency(item.price)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          disabled={
                            item.count === 1 ||
                            loadingId === item.product._id
                          }
                          onClick={() =>
                            updateCartProducts(
                              item.product._id,
                              item.count - 1
                            )
                          }
                          className="size-8 rounded-lg border border-white/20 text-white"
                        >
                          -
                        </button>

                        <span className="w-6 text-center text-white">
                          {item.count}
                        </span>

                        <button
                          disabled={loadingId === item.product._id}
                          onClick={() =>
                            updateCartProducts(
                              item.product._id,
                              item.count + 1
                            )
                          }
                          className="size-8 rounded-lg border border-white/20 text-white"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() =>
                          deleteCartProducts(item.product._id)
                        }
                        disabled={loadingId === item.product._id}
                        className="text-red-400 text-sm cursor-pointer hover:text-red-600 transition disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {loadingId === item.product._id
                          ? "Removing..."
                          : "Remove"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ================= SUMMARY ================= */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 h-fit">
              <h3 className="text-xl font-semibold text-white mb-6">
                Order Summary
              </h3>

              <div className="flex justify-between font-bold text-lg text-purple-400">
                <span>Total</span>
                <span>
                  {formatCurrency(cart.data.totalCartPrice)}
                </span>
              </div>

             <CheckOutSession cartId={cartData.cartId} />
              <button
                onClick={clearCart}
                disabled={loadingId === "clear"}
                className="w-full mt-4 text-red-400 border border-red-400/30 rounded-lg py-2 cursor-pointer hover:bg-red-600/20 transition disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loadingId === "clear"
                  ? "Clearing..."
                  : "Clear Cart"}
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
          <p className="text-xl text-gray-300 mb-6">
            There are no products in your cart at the moment.
          </p>

          <Link href="/products">
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 px-6">
              Continue Shopping
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}