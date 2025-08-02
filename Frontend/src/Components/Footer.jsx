import React from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Github,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import logo from "/vite.svg";

const Footer = () => {
  return (
    <footer className="bg-[#f15a24] text-white px-6 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold mb-2 flex flex-row items-center space-x-2">
            MyVehicleApp{" "}
            <img
              src={logo}
              alt="car quote"
              className="w-[40px] rounded-xl shadow-md p-1"
            />
          </h2>
          <p className="text-sm leading-relaxed">
            Developed by PPG Institute of Engineering CSE students to optimize
            travel with fuel efficiency insights.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:underline">
                Home
              </a>
            </li>
            <li>
              <a href="/vehicle" className="hover:underline">
                Vehicles
              </a>
            </li>
            <li>
              <a href="/about" className="hover:underline">
                About
              </a>
            </li>
            <li>
              <a href="/contactus" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <div className="flex items-start space-x-2 mb-2 text-sm">
            <Mail className="w-5 h-5" />
            <span>support@myvehicleapp.com</span>
          </div>
          <div className="flex items-start space-x-2 mb-2 text-sm">
            <Phone className="w-5 h-5" />
            <span>+91 98765 43210</span>
          </div>
          <div className="flex items-start space-x-2 text-sm">
            <MapPin className="w-5 h-5" />
            <span>Chennai, India</span>
          </div>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-black transition">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-black transition">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-black transition">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-black transition">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      {/* <div className="mt-10 text-center text-sm text-white/80">
        &copy; {new Date().getFullYear()} MyVehicleApp. All rights reserved.
      </div> */}
    </footer>
  );
};

export default Footer;
