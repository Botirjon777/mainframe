"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FaSearch,
  FaUser,
  FaShoppingCart,
  FaEye,
  FaTruck,
} from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { useContext } from "react";
import { WishlistContext } from "@/context/WishlistContext";

export default function Navbar() {
  const router = useRouter();
  const { itemCount } = useCart();
  const { countWishlists } = useContext(WishlistContext);

  return (
    <header className="w-full">
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <FaTruck className="text-blue-600" />
            <span className="font-medium">
              FREE U.S. Shipping On Orders Over $99.99!*
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/gallery"
              className="flex items-center gap-1 hover:text-blue-600 transition-colors"
            >
              <FaEye className="text-xs" />
              Gallery
            </Link>
            <Link
              href="/track-order"
              className="hover:text-blue-600 transition-colors"
            >
              Track Your Order
            </Link>
            <Link
              href="/cart"
              className="hover:text-blue-600 relative transition-colors"
            >
              Cart
              <Badge
                variant="destructive"
                className="absolute -top-2 -right-2 h-4 w-4 text-xs p-0 flex items-center justify-center"
              >
                {itemCount}
              </Badge>
            </Link>
            <Link
              href="/account"
              className="flex items-center gap-1 hover:text-blue-600 transition-colors"
            >
              <FaUser className="text-xs" />
              My Account
            </Link>
            <Link
              href="/contact"
              className="hover:text-blue-600 transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/compare"
              className="relative hover:text-blue-600 transition-colors"
            >
              Compare
              <Badge
                variant="destructive"
                className="absolute -top-2 -right-2 h-4 w-4 text-xs p-0 flex items-center justify-center"
              >
                0
              </Badge>
            </Link>
            <Link
              href="/wishlist"
              className="relative hover:text-blue-600 transition-colors"
            >
              Wishlist
              <Badge
                variant="destructive"
                className="absolute -top-2 -right-2 h-4 w-4 text-xs p-0 flex items-center justify-center"
              >
                {countWishlists}
              </Badge>
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => router.push("/")}
          >
            <div>
              <h1 className="text-2xl font-bold text-gray-900">MAINFRAME</h1>
              <h2 className="text-xl font-bold text-blue-600">CUSTOMS</h2>
              <p className="text-xs text-gray-500 uppercase tracking-wide">
                POWERED BY AVADIRECT
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative flex">
              <Input
                type="text"
                placeholder="Search for Products"
                className="flex-1 h-12 pr-4 border-2 border-gray-300 rounded-l-lg focus:border-blue-500 focus:ring-0"
              />
              <Button className="h-12 px-6 bg-blue-600 hover:bg-blue-700 rounded-r-lg rounded-l-none">
                <FaSearch className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Cart */}
          <Link
            href="/cart"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
          >
            <FaShoppingCart className="w-6 h-6" />
            <span className="text-lg font-semibold">$0.00</span>
          </Link>
        </div>
      </div>

      <nav className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <NavigationMenu className="w-full">
            <NavigationMenuList className="flex items-center justify-start gap-0 w-full">
              <NavigationMenuItem>
                <Link
                  href="/"
                  className="px-4 py-4 hover:bg-blue-700 transition-colors block"
                >
                  Home
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-4 py-4 hover:bg-blue-700 transition-colors bg-transparent text-white border-none">
                  Custom PC Cables
                </NavigationMenuTrigger>
                <NavigationMenuContent className="bg-white text-gray-900 shadow-lg border rounded-md p-4 min-w-[200px]">
                  <div className="space-y-2">
                    <Link
                      href="/configurator"
                      className="block px-3 py-2 hover:bg-gray-100 rounded"
                    >
                      Cable Configurator
                    </Link>
                    <Link
                      href="/custom-cables"
                      className="block px-3 py-2 hover:bg-gray-100 rounded"
                    >
                      Pre-made Cables
                    </Link>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-4 py-4 hover:bg-blue-700 transition-colors bg-transparent text-white border-none">
                  Cable Sleeving Supplies
                </NavigationMenuTrigger>
                <NavigationMenuContent className="bg-white text-gray-900 shadow-lg border rounded-md p-4 min-w-[200px]">
                  <div className="space-y-2">
                    <Link
                      href="/sleeving"
                      className="block px-3 py-2 hover:bg-gray-100 rounded"
                    >
                      Paracord Sleeving
                    </Link>
                    <Link
                      href="/heat-shrink"
                      className="block px-3 py-2 hover:bg-gray-100 rounded"
                    >
                      Heat Shrink
                    </Link>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-4 py-4 hover:bg-blue-700 transition-colors bg-transparent text-white border-none">
                  Keyboard Cable Supplies
                </NavigationMenuTrigger>
                <NavigationMenuContent className="bg-white text-gray-900 shadow-lg border rounded-md p-4 min-w-[200px]">
                  <div className="space-y-2">
                    <Link
                      href="/keyboard-cables"
                      className="block px-3 py-2 hover:bg-gray-100 rounded"
                    >
                      USB Cables
                    </Link>
                    <Link
                      href="/aviator-connectors"
                      className="block px-3 py-2 hover:bg-gray-100 rounded"
                    >
                      Aviator Connectors
                    </Link>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-4 py-4 hover:bg-blue-700 transition-colors bg-transparent text-white border-none">
                  Water Cooling
                </NavigationMenuTrigger>
                <NavigationMenuContent className="bg-white text-gray-900 shadow-lg border rounded-md p-4 min-w-[200px]">
                  <div className="space-y-2">
                    <Link
                      href="/water-cooling"
                      className="block px-3 py-2 hover:bg-gray-100 rounded"
                    >
                      Cooling Systems
                    </Link>
                    <Link
                      href="/radiators"
                      className="block px-3 py-2 hover:bg-gray-100 rounded"
                    >
                      Radiators
                    </Link>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  href="/fans-accessories"
                  className="px-4 py-4 hover:bg-blue-700 transition-colors block"
                >
                  Fans & Accessories
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-4 py-4 hover:bg-blue-700 transition-colors bg-transparent text-white border-none">
                  Accessories
                </NavigationMenuTrigger>
                <NavigationMenuContent className="bg-white text-gray-900 shadow-lg border rounded-md p-4 min-w-[200px]">
                  <div className="space-y-2">
                    <Link
                      href="/tools"
                      className="block px-3 py-2 hover:bg-gray-100 rounded"
                    >
                      Tools
                    </Link>
                    <Link
                      href="/hardware"
                      className="block px-3 py-2 hover:bg-gray-100 rounded"
                    >
                      Hardware
                    </Link>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  href="/apparel"
                  className="px-4 py-4 hover:bg-blue-700 transition-colors block"
                >
                  Apparel
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  href="/news"
                  className="px-4 py-4 hover:bg-blue-700 transition-colors block"
                >
                  News
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </nav>
    </header>
  );
}
