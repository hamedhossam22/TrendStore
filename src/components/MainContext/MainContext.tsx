"use client";

import { SessionProvider, useSession } from "next-auth/react";
import React, { createContext, useContext, useState, useEffect } from "react";
import Navbar from "../ui/Navbar/Navbar";
import { Toaster } from "react-hot-toast";
import Footer from "../ui/Footer/Footer";

type AppContextType = {
  cartCount: number;
  setCartCount: React.Dispatch<React.SetStateAction<number>>;
};

const AppContext = createContext<AppContextType | null>(null);

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used inside MainContext");
  return context;
}

function CartInitializer({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    async function fetchCart() {
      if (!session) return;

      try {
        const res = await fetch("/api/cart"); 
        const data = await res.json();

        if (data?.data?.products) {
          setCartCount(data.data.products.length);
        }
      } catch (err) {
        console.log(err);
      }
    }

    fetchCart();
  }, [session]);

  return (
    <AppContext.Provider value={{ cartCount, setCartCount }}>
      {children}
    </AppContext.Provider>
  );
}

export default function MainContext({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <CartInitializer>
        <Navbar />
        <div className="container p-6 mx-auto">
          <Toaster />
          {children}
          <Footer />
        </div>
      </CartInitializer>
    </SessionProvider>
  );
}