import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "/vite.svg"; 

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { name: "Home", link: "/" },
    { name: "Vehicles", link: "/vehicle" },
    { name: "About", link: "/about" },
    { name: "Contact", link: "/contactus" },
  ];

  useEffect(() => {
    const path = window.location.pathname;
    const match = navItems.find((item) => item.link === path);
    setActive(match?.name);
  }, []);

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl px-6 py-2 transition-all duration-300 w-[90%] max-w-4xl">
      <div className="flex items-center justify-between">
        {/* Brand */}
        <div className="text-xl font-bold text-[#f15a24] whitespace-nowrap flex flex-row items-center space-x-2">
          <img
            src={logo}
            alt="car quote"
            className="w-[40px] rounded-xl shadow-md p-1"
          />
          MileVaganam
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.link}
              className={`text-[#f15a24] hover:text-white font-medium transition duration-300 relative ${
                active === item.name
                  ? "after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#f15a24]"
                  : ""
              }`}
            >
              {item.name}
            </a>
          ))}

          {/* Login Button */}
          <a
            href="/login"
            className="ml-2 px-4 py-1.5 rounded-full bg-white text-[#f15a24] font-semibold hover:bg-[#f15a24] hover:text-black transition duration-300 shadow"
          >
            Login
          </a>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden text-[#f15a24]">
          <button onClick={toggleMenu} className="focus:outline-none">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out rounded-xl bg-white/10 backdrop-blur-md border border-white/10 ${
          isOpen
            ? "max-h-96 py-4 rounded-l px-4 mt-4 opacity-100"
            : "max-h-0 py-0 px-4 rounded-xl mt-0 opacity-0"
        }`}
      >
        <div className="flex flex-col space-y-2">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={() => setIsOpen(false)}
              className={`block text-[#f15a24] py-2 text-base hover:text-yellow-300 font-medium ${
                active === item.name
                  ? "underline underline-offset-4 decoration-[#f15a24]"
                  : ""
              }`}
            >
              {item.name}
            </a>
          ))}

          {/* Mobile Login Button */}
          <a
            href="/login"
            onClick={() => setIsOpen(false)}
            className="mt-3 inline-block w-full text-center bg-white text-[#f15a24] font-semibold py-2 rounded-full hover:bg-yellow-300 hover:text-black transition duration-300"
          >
            Login
          </a>
        </div>
      </div>
    </nav>
  );
}
