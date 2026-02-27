"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState, useRef, useEffect } from "react";
import {
  UserIcon,
  ShoppingBag,
  Menu,
  X,
  Heart,
} from "lucide-react";
import CartIcon from '@/components/CartIcon/CartIcon';

export default function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    function handleEsc(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-4">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group cursor-pointer"
        >
          <ShoppingBag className="w-6 h-6 text-purple-500 group-hover:scale-110 transition duration-300" />
          <span className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent group-hover:brightness-125 transition duration-300">
            TrendStore
          </span>
        </Link>

        {/* Center Links */}
        <div className="hidden md:flex gap-8 text-gray-300 font-medium">
          <Link href="/products" className="hover:text-purple-400 transition">
            Products
          </Link>
          <Link href="/brands" className="hover:text-purple-400 transition">
            Brands
          </Link>
          <Link href="/categories" className="hover:text-purple-400 transition">
            Categories
          </Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4 md:gap-6">

          {/* Desktop Dropdown */}
          <div
            className="relative hidden md:block"
            ref={dropdownRef}
          >
           <button
  onClick={() => setDropdownOpen(!dropdownOpen)}
  className="flex items-center hover:text-purple-400 transition cursor-pointer"
>
  <UserIcon className="w-6 h-6" />
</button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-3 w-48 bg-black border border-white/10 rounded-lg shadow-xl animate-in fade-in zoom-in-95 duration-150">

                {session ? (
                  <>
                    <Link
                      href="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 hover:bg-purple-600/20"
                    >
                      Profile
                    </Link>

                    <Link
                      href="/orders"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 hover:bg-purple-600/20"
                    >
                      Orders
                    </Link>

                    <button
                      onClick={() => {
                        signOut();
                        setDropdownOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-red-400 hover:bg-red-600/20"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 hover:bg-purple-600/20"
                    >
                      Login
                    </Link>

                    <Link
                      href="/register"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 hover:bg-purple-600/20"
                    >
                      Register
                    </Link>
                  </>
                )}

              </div>
            )}
          </div>

          {/* Cart */}
{session && (
  <CartIcon cartId={session.user.cartId} />
)}
           <Link href="/wishlist">
           <Heart className="w-6 h-6 hover:text-red-500 transition" />
           </Link>
          
          {/* Mobile Menu Button */}
          <button
            className="md:hidden cursor-pointer hover:text-purple-400 transition"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-black border-t border-white/10 px-4 py-6 space-y-4 ">

          <Link
            href="/products"
            onClick={() => setMobileOpen(false)}
            className="block"
          >
            Products
          </Link>

          <Link
            href="/brands"
            onClick={() => setMobileOpen(false)}
            className="block"
          >
            Brands
          </Link>

          <Link
            href="/categories"
            onClick={() => setMobileOpen(false)}
            className="block"
          >
            Categories
          </Link>

          <hr className="border-white/10" />

          {session ? (
            <>
              <Link
                href="/profile"
                onClick={() => setMobileOpen(false)}
                className="block"
              >
                Profile
              </Link>

              <Link
                href="/allorders"
                onClick={() => setMobileOpen(false)}
                className="block"
              >
                Orders
              </Link>

              <button
                onClick={() => {
                  signOut();
                  setMobileOpen(false);
                }}
                className="text-red-400"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="block"
              >
                Login
              </Link>

              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="block"
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}