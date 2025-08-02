import React from "react";
import { Users, MapPin, Fuel, TrendingUp, Route } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const AboutUs = () => {
  return (
    <>
    <Navbar />
    <section className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 px-6 py-16 flex items-center justify-center">
      <div className="max-w-5xl mx-auto text-center">
        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent pt-20 bg-clip-text bg-gradient-to-r from-[#f15a24] via-red-400 to-pink-500">
          About Our Project 🚀
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
          This web application was passionately developed by CSE students of PPG Institute of Engineering and Technology as a part-time project to tackle real-world travel challenges.
        </p>

        {/* Features */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div className="flex items-start space-x-4">
            <Fuel className="text-[#f15a24]" size={36} />
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Fuel & Mileage Tracking</h3>
              <p className="text-sm text-gray-600 mt-1">
                Efficient tracking of fuel type and mileage to help users monitor their vehicle performance and consumption.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <Route className="text-[#f15a24]" size={36} />
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Distance & Route Analysis</h3>
              <p className="text-sm text-gray-600 mt-1">
                Calculates the travelable distance and provides optimized routes for daily commuting or long travel.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <TrendingUp className="text-[#f15a24]" size={36} />
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Smart Travel Analysis</h3>
              <p className="text-sm text-gray-600 mt-1">
                Helps you analyze your travel history and efficiency to improve cost-saving and fuel management.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <MapPin className="text-[#f15a24]" size={36} />
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Geo-Based Recommendations</h3>
              <p className="text-sm text-gray-600 mt-1">
                Location-based suggestions for refueling spots and route options using user-centric travel data.
              </p>
            </div>
          </div>
        </div>

        {/* Contributors */}
        <div className="mt-20">
          <Users className="mx-auto text-[#f15a24]" size={40} />
          <h2 className="text-2xl font-bold mt-4 text-gray-800">Meet the Developers</h2>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto mt-2">
            Developed by final-year Computer Science Engineering students of PPG Institute of Engineering and Technology. This project represents their innovation and commitment to real-world problem-solving through technology.
          </p>
        </div>

        {/* Tagline */}
        <div className="mt-14 text-sm text-gray-500 italic">
          “Solving today’s travel challenges with tomorrow’s technology.”
        </div>
      </div>
    </section>
    <Footer />
    </>
  );
};

export default AboutUs;