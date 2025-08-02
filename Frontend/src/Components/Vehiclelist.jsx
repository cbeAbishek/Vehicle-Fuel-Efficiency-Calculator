import React, { useEffect, useState } from "react";
import { listVehicles } from "../Services/vehicle";
import { motion } from "framer-motion";
import AddVehicleForm from "./addvehicle";
import ImageUploadForm from "../Services/img";
import Navbar from "./Navbar";
import Footer from "./Footer";
import {
  Car,
  Bus,
  Bike,
  Truck,
  Train,
  Fuel,
  Zap,
  Droplet,
  Leaf,
  Gauge,
  CircleDot,
} from "lucide-react";

const vehicleTypeIcons = {
  Car: <Car size={20} />,
  Bus: <Bus size={20} />,
  Bike: <Bike size={20} />,
  Truck: <Truck size={20} />,
  SUV: <Car size={20} />,
  Van: <Car size={20} />,
  Lorry: <Truck size={20} />,
  Auto: <Bike size={20} />,
  Motorcycle: <Bike size={20} />,
  Scooter: <Bike size={20} />,
  Tractor: <Truck size={20} />,
  Pickup: <Truck size={20} />,
  Minivan: <Car size={20} />,
  Ambulance: <Car size={20} />,
};

const fuelIcons = {
  Petrol: <Fuel size={18} />,
  Diesel: <Droplet size={18} />,
  Electric: <Zap size={18} />,
  CNG: <Leaf size={18} />,
  Hybrid: <Zap size={18} />,
};

const VehicleCards = () => {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    listVehicles()
      .then((response) => {
        setVehicles(response.data);
      })
      .catch((error) => {
        console.error("Error fetching vehicle data:", error);
      });
  }, []);

  return (
    <>
      <Navbar />
      <div
        className="p-6 bg-gradient-to-br from-[#fff9f4] via-[#fff3e9] to-[#fef1e5] min-h-screen"
      >
        <br />
        <br />
        <AddVehicleForm />
        <br />
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#f15a24] via-orange-400 to-yellow-300 animate-pulse drop-shadow-lg text-center mb-8 tracking-wide transition-transform duration-300 hover:scale-105">
          Listed Vehicles
        </h1>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((v, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5, type: "spring" }}
              className="relative bg-white backdrop-blur-md border border-gray-200 rounded-xl shadow-lg overflow-hidden group transition-transform hover:scale-105 hover:shadow-2xl"
            >
              {/* Preview view */}
              <div className="p-5 flex flex-col items-start space-y-2">
                <div className="text-[#f15a24] font-bold text-xl truncate w-full flex items-center gap-2">
                  <CircleDot size={20} /> {v.vehicleName}
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  {fuelIcons[v.fuelType]}
                  {v.fuelType}
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Gauge size={18} /> {v.mileage} km/l
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  {vehicleTypeIcons[v.vehicleType] || <Car size={18} />}
                  {v.vehicleType}
                </div>
              </div>

              {/* Expandable card on hover */}
              <div className="absolute inset-0 bg-white p-5 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto z-10">
                <div>
                  <div className="text-2xl font-bold text-[#f15a24] mb-2">
                    {v.vehicleName} - {v.variant}
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm text-gray-700">
                    <p>
                      <strong>Fuel:</strong> {v.fuelType}
                    </p>
                    <p>
                      <strong>CC:</strong> {v.cc}
                    </p>
                    <p>
                      <strong>Mileage:</strong> {v.mileage} km/l
                    </p>
                    <p>
                      <strong>Tank:</strong> {v.tankCapacity} L
                    </p>
                    <p className="col-span-2">
                      <strong>Type:</strong> {v.vehicleType}
                    </p>
                    <p className="col-span-2 text-xs text-gray-500">
                      <strong>ID:</strong> {v.vehicleId}
                    </p>
                  </div>
                </div>
                {v.imgurl ? (
                  <img
                    src={v.imgurl}
                    alt={v.vehicleName}
                    className="mt-4 w-full h-40 object-cover rounded-lg shadow"
                  />
                ) : (
                  <div className="mt-4 w-full h-40 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default VehicleCards;
