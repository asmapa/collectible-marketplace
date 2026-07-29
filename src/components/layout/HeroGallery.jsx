import coin from "../../assets/coin.jpg";
import comics from "../../assets/comics1.jpg";
import toy1 from "../../assets/toy1.jpg";
import toy2 from "../../assets/toy2.webp";

import {
  Gift,
  Truck,
  ShieldCheck,
  Globe,
  CreditCard,
} from "lucide-react";

const images = [coin, comics, toy1, toy2];

export default function HeroGallery() {
  return (
    <section className="space-y-8">

      {/* Moving Gallery */}
      <div className="overflow-hidden rounded-3xl">
        <div className="marquee-track py-6">
          {[...images, ...images, ...images].map((img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              className="mx-4 h-72 w-56 rounded-2xl object-cover shadow-xl flex-shrink-0 hover:scale-105 transition duration-300"
            />
          ))}
        </div>
      </div>

      {/* Promotion Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700 text-white p-8 flex flex-col md:flex-row justify-between items-center shadow-xl">

        <div>
          <p className="text-sm uppercase tracking-widest opacity-80">
            Limited Time Offer
          </p>

          <h2 className="text-4xl font-extrabold mt-2">
            Up to 50% OFF
          </h2>

          <p className="mt-3 text-lg opacity-90">
            Discover rare collectibles, comics, coins and action figures.
          </p>
        </div>

        <button className="mt-6 md:mt-0 bg-white text-indigo-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
          Explore Deals
        </button>
      </div>

      {/* Trust Features */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-5 mb-6">

        <div className="bg-white rounded-2xl p-5 shadow text-center">
          <Gift className="mx-auto text-indigo-600" size={34} />
          <h3 className="font-bold mt-3">50% OFF</h3>
          <p className="text-gray-500 text-sm">
            Exclusive Deals
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow text-center">
          <Truck className="mx-auto text-green-600" size={34} />
          <h3 className="font-bold mt-3">Fast Delivery</h3>
          <p className="text-gray-500 text-sm">
            Across India
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow text-center">
          <ShieldCheck className="mx-auto text-blue-600" size={34} />
          <h3 className="font-bold mt-3">Trusted Sellers</h3>
          <p className="text-gray-500 text-sm">
            Verified Collectors
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow text-center">
          <Globe className="mx-auto text-purple-600" size={34} />
          <h3 className="font-bold mt-3">Largest Collection</h3>
          <p className="text-gray-500 text-sm">
            10,000+ Collectibles
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow text-center">
          <CreditCard className="mx-auto text-orange-500" size={34} />
          <h3 className="font-bold mt-3">Secure Payments</h3>
          <p className="text-gray-500 text-sm">
            Safe Checkout
          </p>
        </div>

      </div>

    </section>
  );
}