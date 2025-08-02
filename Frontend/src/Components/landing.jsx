import React from "react";
import FuelEstimator from "./FuelEstimator";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Fuel, Car, MoveRight } from "lucide-react";
import { motion } from "framer-motion";
import { Flame, Droplet, Zap, Cloud } from "lucide-react";

const MileVaganam = () => {
  return (
    <>
      <Navbar />

      <div className="font-sans text-gray-800">
        {/* Hero Section */}
        <section className="relative overflow-hidden min-h-[90vh] bg-gradient-to-br from-indigo-100 via-white to-purple-100">
          {/* Background Vehicle Icons */}
          <div className="absolute inset-0 pointer-events-none z-0 ">
            <motion.div
              initial={{ filter: "blur(8px)" }}
              whileHover={{ filter: "blur(0px)" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute top-20 left-10 opacity-20 text-indigo-300"
            >
              <Car size={180} />
            </motion.div>
            <motion.div
              initial={{ filter: "blur(8px)" }}
              whileHover={{ filter: "blur(0px)" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute bottom-16 right-16 opacity-20 text-pink-300"
            >
              <Fuel size={150} />
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 flex flex-col items-center pt-[200px] text-center">
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#f15a24] via-purple-500 to-pink-500"
            >
              Explore Your Ride with Confidence
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl"
            >
              Discover vehicle specs, fuel efficiency, and compare models to
              make the best choice.
            </motion.p>

            {/* Fuel Prices */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-white"
            >
              {[
                { type: "Petrol", price: "₹103.45", color: "#f15a24" },
                { type: "Diesel", price: "₹95.12", color: "#00aaff" },
                { type: "Electric", price: "₹4.50/unit", color: "#00cc66" },
                { type: "CNG", price: "₹78.30", color: "#339933" },
              ].map((fuel, i) => (
                <motion.div
                  key={fuel.type}
                  whileHover={{
                    scale: 1.1, // Slightly enlarge on hover
                    boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.2)", // Add a shadow for depth
                    rotate: 2, // Rotate slightly for a playful effect
                  }}
                  whileTap={{
                    scale: 0.95, // Shrink slightly when clicked
                    rotate: -2, // Rotate back slightly when clicked
                  }}
                  transition={{
                    type: "spring", // Use spring physics for smoother animations
                    stiffness: 300, // Adjust stiffness for bounciness
                    damping: 10, // Adjust damping for smoothness
                  }}
                  className="px-4 py-2 rounded-full font-medium shadow-md cursor-pointer"
                  style={{ backgroundColor: fuel.color }}
                >
                  {fuel.type}: {fuel.price}
                </motion.div>
              ))}
            </motion.div>

            {/* Call to Action */}
            <motion.a
              href="/vehicles"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-10 inline-flex items-center px-6 py-3 rounded-full bg-[#f15a24] text-white font-medium shadow-md hover:bg-orange-600 transition"
            >
              Get Started <MoveRight className="ml-2" size={18} />
            </motion.a>
          </div>
        </section>

        <FuelEstimator />

        {/* Features Section */}
        <section className="py-20 px-6 bg-white text-center">
          <h2 className="text-3xl font-bold mb-10">Why Choose MileVaganam?</h2>
          <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
            <div className="p-6 bg-gray-100 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
              <h3 className="text-xl font-semibold mb-2">Wide Selection</h3>
              <p>
                From bikes to SUVs, explore every variant, fuel type, and
                feature in one place.
              </p>
            </div>
            <div className="p-6 bg-gray-100 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
              <h3 className="text-xl font-semibold mb-2">Smart Comparisons</h3>
              <p>
                Compare specifications, mileage, tank capacity, and more with
                ease.
              </p>
            </div>
            <div className="p-6 bg-gray-100 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
              <h3 className="text-xl font-semibold mb-2">Expert Insights</h3>
              <p>
                Backed by data, reviews, and expert recommendations tailored for
                your needs.
              </p>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default MileVaganam;
