import React from "react";
import {
  
  Mail,Phone,MapPin
  
} from "lucide-react";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-slate-900 text-slate-300 mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-3xl font-bold text-white">
            Collectora
          </h2>

          <p className="mt-4 text-slate-400 leading-7">
            Discover, collect, and trade unique collectibles with
            passionate collectors around the world.
          </p>

          
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li>
              <a href="/" className="hover:text-indigo-400 transition">
                Home
              </a>
            </li>

            <li>
              <a href="/community" className="hover:text-indigo-400 transition">
                Community
              </a>
            </li>

            <li>
              <a href="/my-collection" className="hover:text-indigo-400 transition">
                My Collection
              </a>
            </li>

            <li>
              <a href="#marketplace" className="hover:text-indigo-400 transition">
                Marketplace
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5">
            Contact Us
          </h3>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <Mail size={20} className="text-indigo-400" />
              <span>support@collectora.com</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={20} className="text-indigo-400" />
              <span>+91 98765 43210</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={20} className="text-indigo-400" />
              <span>Bengaluru, India</span>
            </div>

          </div>
        </div>

      </div>

      <div className="border-t border-slate-800 py-5 text-center text-slate-500">
        © {new Date().getFullYear()} Collectora. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;