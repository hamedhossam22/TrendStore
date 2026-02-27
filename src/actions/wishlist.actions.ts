"use server";

import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";

export async function toggleWishlist(productId: string) {
  const session = await getServerSession(authOptions);

  if (!session?.tokenRes) {
    return null;
  }

  
  const addResponse = await fetch(
    "https://ecommerce.routemisr.com/api/v1/wishlist",
    {
      method: "POST",
      headers: {
        token: session.tokenRes as string,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId }),
    }
  );

  const addData = await addResponse.json();

  
  if (!addResponse.ok) {
    await fetch(
      `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,
      {
        method: "DELETE",
        headers: {
          token: session.tokenRes as string,
        },
      }
    );

    return { removed: true };
  }

  return addData;
}