import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "./Navbar";
import { Pencil, Trash2 } from "lucide-react";

const VehicleManagement = () => {
  const [vehicles, setVehicles] = useState([]);
  const [vehicleData, setVehicleData] = useState({
    vehicleId: "",
    vehicleName: "",
    fuelType: "",
    variant: "",
    tankCapacity: "",
    mileage: "",
    cc: "",
    vehicleType: "",
  });

  useEffect(() => {
    axios
      .get("http://localhost:8080/vehicles")
      .then((response) => setVehicles(response.data))
      .catch((error) => console.error(error));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setVehicleData({ ...vehicleData, [name]: value });
  };

  const handleAddVehicle = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:8080/vehicles", vehicleData)
      .then(() => {
        setVehicles([...vehicles, vehicleData]);
        setVehicleData({
          vehicleId: "",
          vehicleName: "",
          fuelType: "",
          variant: "",
          tankCapacity: "",
          mileage: "",
          cc: "",
          vehicleType: "",
        });
      })
      .catch((error) => console.error(error));
  };

  const handleUpdateVehicle = (id) => {
    axios
      .put(`http://localhost:8080/vehicles/${id}`, vehicleData)
      .then(() => {
        setVehicles(
          vehicles.map((vehicle) =>
            vehicle.ID === id ? { ...vehicle, ...vehicleData } : vehicle
          )
        );
      })
      .catch((error) => console.error(error));
  };

  const handleDeleteVehicle = async (id) => {
    try {
      const response = await fetch(`http://localhost:8080/vehicles/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: "Basic " + btoa("admin:admin123"),
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Error deleting vehicle:", errorData);
        throw new Error("Failed to delete vehicle");
      }

      // Update state to reflect deletion
      setVehicles((prev) => prev.filter((vehicle) => vehicle.vehicleId !== id));
    } catch (error) {
      console.error("Error in handleDeleteVehicle:", error);
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br ml-[50px] from-white to-orange-50">
      <Sidebar />
      <div className="flex-1 p-6 overflow-auto">
        <h2 className="text-3xl font-bold text-[#f15a24] mb-6">
          Vehicle Management
        </h2>

        {/* <form
          onSubmit={handleAddVehicle}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-white p-6 rounded-2xl shadow-lg"
        >
          {Object.keys(vehicleData).map((key) => (
            <input
              key={key}
              type={
                key === "tankCapacity" || key === "mileage" || key === "cc"
                  ? "number"
                  : "text"
              }
              name={key}
              placeholder={key.replace(/([A-Z])/g, " $1").trim()}
              value={vehicleData[key]}
              onChange={handleInputChange}
              className="p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f15a24]"
              required
            />
          ))}
          <button
            type="submit"
            className="col-span-full bg-[#f15a24] text-white py-2 rounded-xl hover:scale-105 transform transition"
          >
            Add Vehicle
          </button>
        </form> */}

        <div className="mt-10 bg-white rounded-2xl shadow-md overflow-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#f15a24]/10 text-[#f15a24]">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Vehicle Name</th>
                <th className="px-6 py-3">Fuel Type</th>
                <th className="px-6 py-3">Variant</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((vehicle) => (
                <tr key={vehicle.vehicleId} className="hover:bg-orange-50 transition">
                  <td className="px-6 py-4">{vehicle.vehicleId}</td>
                  <td className="px-6 py-4">{vehicle.vehicleName}</td>
                  <td className="px-6 py-4">{vehicle.fuelType}</td>
                  <td className="px-6 py-4">{vehicle.variant}</td>
                  <td className="px-6 py-4 flex items-center gap-3">
                    <button
                      onClick={() => handleUpdateVehicle(vehicle.ID)}
                      className="text-yellow-500 hover:text-yellow-600"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleDeleteVehicle(vehicle.ID)}
                      className="text-red-500 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VehicleManagement;
