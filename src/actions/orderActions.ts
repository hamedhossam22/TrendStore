"use server";

import axios from "axios";
import { cookies } from "next/headers";

export async function getUserOrdersAction(userId: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/orders/user/${userId}`,
    {
      headers: {
        token,
      },
    }
  );

  return response.data;
}