import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-black via-gray-900 to-black border-t border-white/10 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

      
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">
            Trend <span className="text-purple-500">Store</span>
          </h2>

          <p className="text-sm leading-relaxed">
            Your one-stop destination for the latest fashion, tech,
            and lifestyle trends. Quality guaranteed with fast delivery.
          </p>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-purple-500" />
              <span>123 Trend Street, Cairo</span>
            </div>

            <div className="flex items-center gap-2">
              <Phone size={16} className="text-purple-500" />
              <span>+20 100 123 4567</span>
            </div>

            <div className="flex items-center gap-2">
              <Mail size={16} className="text-purple-500" />
              <span>support@trendstore.com</span>
            </div>
          </div>
        </div>

      
        <div>
          <h3 className="text-white font-semibold mb-4">SHOP</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/categories" className="hover:text-purple-400 transition">Electronics</Link></li>
            <li><Link href="/categories" className="hover:text-purple-400 transition">Fashion</Link></li>
            <li><Link href="/categories" className="hover:text-purple-400 transition">Home & Garden</Link></li>
            <li><Link href="/categories" className="hover:text-purple-400 transition">Sports</Link></li>
            <li><Link href="/categories" className="hover:text-purple-400 transition">Deals</Link></li>
          </ul>
        </div>

     
        <div>
          <h3 className="text-white font-semibold mb-4">CUSTOMER SERVICE</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/contact" className="hover:text-purple-400 transition">Contact Us</Link></li>
            <li><Link href="/help-center" className="hover:text-purple-400 transition">Help Center</Link></li>
            <li><Link href="/track-order" className="hover:text-purple-400 transition">Track Your Order</Link></li>
            <li><Link href="/returns" className="hover:text-purple-400 transition">Returns & Exchanges</Link></li>
            <li><Link href="/size-guide" className="hover:text-purple-400 transition">Size Guide</Link></li>
          </ul>
        </div>

        {/* Column 4 - About */}
        <div>
          <h3 className="text-white font-semibold mb-4">ABOUT</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about">About Trend Store</Link></li>
<li><Link href="/careers">Careers</Link></li>
<li><Link href="/press">Press</Link></li>
<li><Link href="/investors">Investor Relations</Link></li>
<li><Link href="/sustainability">Sustainability</Link></li>
          </ul>
        </div>

      

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6 text-center text-sm">
        © {new Date().getFullYear()} Trend Store. All rights reserved.
      </div>
    </footer>
  );
}