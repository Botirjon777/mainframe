// src/pages/Main.tsx
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function Main() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center bg-gray-100 min-h-screen">
      {/* Hero Swiper */}
      <div className="w-full max-w-7xl h-[400px] mb-12">
        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          loop
          className="w-full h-full"
        >
          <SwiperSlide>
            <div
              onClick={() => navigate("/configurator")}
              className="flex items-center justify-center bg-blue-600 h-full text-white text-3xl font-bold cursor-pointer"
            >
              Custom Cable Configurator
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              onClick={() => navigate("/products")}
              className="flex items-center justify-center bg-green-600 h-full text-white text-3xl font-bold cursor-pointer"
            >
              Explore Products
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              onClick={() => navigate("/admin")}
              className="flex items-center justify-center bg-gray-700 h-full text-white text-3xl font-bold cursor-pointer"
            >
              Admin Panel
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Product Categories */}
      <section className="px-6 mb-16 w-full max-w-7xl">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Product Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            "Custom Cable Configurator",
            "Teleios Cable Sleeving",
            "Coreless Paracord",
            "Cable Combs",
            "Cable Sleeving Tools",
            "Keyboard Cable Supplies",
          ].map((title, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 cursor-pointer"
            >
              <img
                src={`https://placehold.co/600x400?text=${encodeURIComponent(
                  title
                )}`}
                alt={title}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="px-6 mb-16 w-full max-w-7xl">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Best Sellers</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-6">
          {Array.from({ length: 7 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow hover:shadow-lg transition p-4"
            >
              <img
                src={`https://placehold.co/600x400?text=Best+Seller+${idx + 1}`}
                alt={`Best Seller ${idx + 1}`}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-700">
                Best Seller {idx + 1}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* Big Promo Image */}
      <section className="w-full max-w-7xl mb-16 px-6">
        <img
          src="https://placehold.co/600x400?text=Big+Promo+Banner"
          alt="Promo"
          className="w-full h-72 object-cover rounded-xl shadow-lg"
        />
      </section>
    </div>
  );
}
