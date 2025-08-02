import { useState } from "react";
import { motion } from "framer-motion";
import { postVehicle } from "../Services/formvehicle";

export default function AddVehicleForm() {
  const [showForm, setShowForm] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({
    vehicleName: "",
    fuelType: "",
    variant: "",
    tankCapacity: "",
    cc: "",
    mileage: "",
    vehicleType: "",
  });

  const fuelTypes = ["Petrol", "Diesel", "Electric", "CNG", "Hybrid"];
  const vehicleTypes = [
    "Bike", "Car", "Lorry", "Auto", "Bus", "Truck", "Van",
    "Motorcycle", "Scooter", "Tractor", "Pickup", "Minivan",
    "Ambulance", "Taxi", "SUV"
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setVehicles([...vehicles, formData]);
    postVehicle(formData);
    setFormData({
      vehicleName: "",
      fuelType: "",
      variant: "",
      tankCapacity: "",
      cc: "",
      mileage: "",
      vehicleType: "",
    });
    setShowForm(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="bg-gradient-to-r from-rose-100 via-teal-100 to-indigo-100 p-6 rounded-2xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 w-full max-w-6xl mx-auto transition-all duration-300 hover:scale-[1.01] hover:shadow-3xl group">
        <img
          src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d"
          alt="car quote"
          className="w-[80px] rounded-xl shadow-md transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105"
        />
        <h1 className="text-3xl font-bold text-gray-800 text-center md:text-left transition duration-300 group-hover:text-indigo-700">
          "Drive your dreams into reality!"
        </h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="mt-4 md:mt-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:brightness-110 text-white font-semibold text-lg px-6 py-3 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 hover:-translate-y-1"
        >
          + Add Vehicle
        </button>
      </div>

      {showForm && (
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded-2xl shadow-2xl"
        >
          <input
            type="text"
            name="vehicleName"
            placeholder="Vehicle Name"
            value={formData.vehicleName}
            onChange={handleChange}
            className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-300 shadow-sm"
            required
          />

          <select
            name="fuelType"
            value={formData.fuelType}
            onChange={handleChange}
            className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-300 shadow-sm"
            required
          >
            <option value="">Select Fuel Type</option>
            {fuelTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="variant"
            placeholder="Variant"
            value={formData.variant}
            onChange={handleChange}
            className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-300 shadow-sm"
            required
          />

          <input
            type="number"
            name="tankCapacity"
            placeholder="Tank Capacity"
            value={formData.tankCapacity}
            onChange={handleChange}
            className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-300 shadow-sm"
            required
          />

          <input
            type="number"
            name="cc"
            placeholder="Engine CC"
            value={formData.cc}
            onChange={handleChange}
            className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-300 shadow-sm"
            required
          />

          <input
            type="number"
            name="mileage"
            placeholder="Mileage"
            value={formData.mileage}
            onChange={handleChange}
            className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-300 shadow-sm"
            required
          />

          <select
            name="vehicleType"
            value={formData.vehicleType}
            onChange={handleChange}
            className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-300 shadow-sm"
            required
          >
            <option value="">Select Vehicle Type</option>
            {vehicleTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <div className="col-span-full">
            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-bold text-lg transition-all shadow-md"
            >
              🚗 Add Vehicle
            </button>
          </div>
        </motion.form>
      )}

      {/* {vehicles.length > 0 && (
        <div className="overflow-x-auto rounded-xl shadow-lg">
          <table className="min-w-full table-auto bg-white shadow-md rounded-xl overflow-hidden">
            <thead className="bg-indigo-100 text-indigo-800">
              <tr>
                {Object.keys(formData).map((key) => (
                  <th
                    key={key}
                    className="px-4 py-2 border text-left capitalize"
                  >
                    {key}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {vehicles.map((vehicle, index) => (
                <tr key={index} className="even:bg-gray-50">
                  {Object.values(vehicle).map((val, idx) => (
                    <td key={idx} className="px-4 py-2 border">
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
      } */}
    </div>
  );
}
