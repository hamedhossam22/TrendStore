import { authOptions } from "@/auth";
import Cart from "@/components/Cart/Cart";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function CartPage() {
  const session = await getServerSession(authOptions);

  if (!session?.tokenRes) {
    redirect("/login");
  }

  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/cart",
    {
      headers: {
        token: session.tokenRes,
      },
      cache: "no-store",
    }
  );

  const data = await response.json();

  return <Cart cartData={data} />;
}