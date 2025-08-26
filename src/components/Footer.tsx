import { Facebook, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left section - Logo, Address, Social */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div>
                <h3 className="text-xl font-bold text-gray-900">MAINFRAME</h3>
                <p className="text-sm text-blue-600 font-semibold">CUSTOMS</p>
                <p className="text-xs text-gray-500">POWERED BY AVADIRECT</p>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <div>
                <p className="text-sm text-gray-600 font-medium">Our Address</p>
                <p className="text-sm text-gray-800">
                  2045 Midway Dr, Twinsburg OH 44087
                </p>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center hover:bg-gray-400 transition-colors"
              >
                <Facebook className="w-4 h-4 text-gray-600" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center hover:bg-gray-400 transition-colors"
              >
                <Instagram className="w-4 h-4 text-gray-600" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center hover:bg-gray-400 transition-colors"
              >
                <div className="w-4 h-4 bg-gray-600 rounded"></div>
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center hover:bg-gray-400 transition-colors"
              >
                <Youtube className="w-4 h-4 text-gray-600" />
              </a>
            </div>
          </div>

          {/* Center section - Secure Shopping */}
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">
              Secure Shopping
            </h4>
            <div className="inline-block">
              <div className="bg-green-100 border border-green-300 rounded-lg px-4 py-2">
                <div className="flex items-center space-x-2">
                  <span className="text-green-700 font-semibold text-sm">
                    COMODO SECURE
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right section - Customer Care */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">
              Customer Care
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Return Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Shipping & Handling
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Points & Rewards
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Terms And Conditions Of Sale
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                  My Account
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Accessibility Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom section - Copyright and Payment Methods */}
      <div className="border-t border-gray-200 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-4">
              <p className="text-sm text-gray-600">
                ©2014-2024 MAINframe Customs, LLC - All Rights Reserved
              </p>
              <p className="text-sm text-blue-600">
                https://mainframecustom.com
              </p>
            </div>

            {/* Payment Methods */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
                PP
              </div>
              <div className="w-8 h-5 bg-red-500 rounded text-white text-xs flex items-center justify-center font-bold">
                MC
              </div>
              <div className="w-8 h-5 bg-blue-700 rounded text-white text-xs flex items-center justify-center font-bold">
                V
              </div>
              <div className="w-8 h-5 bg-blue-500 rounded text-white text-xs flex items-center justify-center font-bold">
                AE
              </div>
              <div className="w-8 h-5 bg-orange-500 rounded text-white text-xs flex items-center justify-center font-bold">
                D
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
