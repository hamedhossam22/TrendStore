"use server";

import { authOptions } from "@/auth";
import type { ShippingAddress } from "@/interfaces/cartinterface";
import { getServerSession } from "next-auth";

// 🗑 Delete Single Product
export async function deleteProductAction(productId: string) {
  const session = await getServerSession(authOptions);

  if (!session?.tokenRes) {
    throw new Error("Unauthorized");
  }

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {
      method: "DELETE",
      headers: {
        token: session.tokenRes,
      },
      cache: "no-store",
    }
  );

  return response.json();
}

// Clear Cart (Delete All Products)
export async function clearCartAction() {
  const session = await getServerSession(authOptions);

  if (!session?.tokenRes) {
    throw new Error("Unauthorized");
  }

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/cart/`,
    {
      method: "DELETE",
      headers: {
        token: session.tokenRes,
      },
      cache: "no-store",
    }
  );

  return response.json();
}



export async function updateProductAction(
  productId: string,
  count: number
) {
  const session = await getServerSession(authOptions);

  if (!session?.tokenRes) {
    throw new Error("Unauthorized");
  }

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {
      method: "PUT",
      headers: {
        token: session.tokenRes,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ count }),
      cache: "no-store",
    }
  );

  const data = await response.json();
  return data;
}



export async function checkOutAction(
  cartId: string,
  shippingAddress: ShippingAddress
) {
  const session = await getServerSession(authOptions);

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
    {
      method: "POST",
      headers: {
        token: session?.tokenRes as string,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ shippingAddress }),
    }
  );

  const data = await response.json();

  return data;
}