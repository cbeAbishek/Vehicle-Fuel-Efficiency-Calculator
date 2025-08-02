import React, { useEffect, useState } from "react";
import { getVehicles, postCalculation } from "../Services/formvehicle";
import { motion } from "framer-motion";
import { Car, Fuel, Gauge, Ruler } from "lucide-react";

const FuelCalculator = () => {
  const [vehicles, setVehicles] = useState([]);
  const [mileage, setMileage] = useState(0);
  const [fuel, setFuel] = useState(0);
  const [distance, setDistance] = useState(0);
  const [tankCapacity, setTankCapacity] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [fuelPrice, setFuelPrice] = useState(101.89);
  const [result, setResult] = useState("");
  const [pincode, setPincode] = useState("");
  const [locationFetched, setLocationFetched] = useState(false);
  const [city, setCity] = useState("N/A"); // Added state for city
  const [state, setState] = useState("N/A"); // Added state for state
  const [latitude, setLatitude] = useState("N/A"); // Added state for latitude
  const [longitude, setLongitude] = useState("N/A"); // Added state for longitude
  const [selectedVehicle, setSelectedVehicle] = useState(null); // Add this state
  const [query, setQuery] = useState("");
  const [filteredVehicles, setFilteredVehicles] = useState([]);

  const fuelTypes = ["Petrol", "Diesel", "Electric", "CNG", "Hybrid"];
  const vehicleTypes = [
    "Bike",
    "Car",
    "Lorry",
    "Auto",
    "Bus",
    "Truck",
    "Van",
    "Motorcycle",
    "Scooter",
    "Tractor",
    "Pickup",
    "Minivan",
    "Ambulance",
    "Taxi",
    "SUV",
  ];

  useEffect(() => {
    async function fetchData() {
      const data = await getVehicles();
      setVehicles([...data, { vehicleName: "Custom", mileage: 0 }]);
    }
    fetchData();
  }, []);

  // Removed unused handleSelect function to resolve the error

  const calculate = (type) => {
    const m = parseFloat(mileage);
    const f = parseFloat(fuel);
    const d = parseFloat(distance);
    let output = "";

    if (type === "mileage" && f && d) {
      const mileage = (d / f).toFixed(2);
      output = `Mileage: ${mileage} km/l`;
      setMileage(mileage);
    } else if (type === "fuel" && d && m) {
      const fuelNeed = d / m;
      const cost = (fuelNeed * fuelPrice).toFixed(2);
      output = `Fuel Needed: ${fuelNeed.toFixed(2)} L\nCost: ₹${cost}`;
      setFuel(fuelNeed.toFixed(2));
    } else if (type === "distance" && m && f) {
      const distance = (m * f).toFixed(2);
      output = `Distance: ${distance} km`;
      setDistance(distance);
    } else {
      output = "Please fill all required fields.";
    }

    setResult(output);

    if (type !== "") {
      const submission = {
        searchid: generateSearchId(), // Add this line
        vehicleName: selectedVehicle?.vehicleName || "Custom",
        fuelType: fuelType || "N/A",
        variant: selectedVehicle?.variant || "-",
        tankCapacity: tankCapacity || "-",
        mileage: mileage,
        tripDistance: type === "distance" ? (m * f).toFixed(2) : distance,
        vehicleType: vehicleType || "N/A",
        city: city || "N/A",
        state: state || "N/A",
        pincode: pincode || "N/A",
        latitude: latitude || "N/A",
        longitude: longitude || "N/A",
        fuelPrice: fuelPrice || 0,
      };
      

      console.log("Submitting data:", submission); // Debug the payload

      postCalculation(submission)
        .then((response) => {
          console.log(
            "Data successfully inserted into the database:",
            response
          );
        })
        .catch((error) => {
          console.error("Error posting calculation:", error);
        });
    }
  };

  const generateSearchId = () => {
    const now = new Date();

    // Get year
    const year = now.getFullYear();

    // Get ISO week number
    const getWeekNumber = (date) => {
      const firstJan = new Date(date.getFullYear(), 0, 1);
      const dayOfYear =
        Math.floor((date - firstJan) / (24 * 60 * 60 * 1000)) + 1;
      return Math.ceil(dayOfYear / 7);
    };
    const week = getWeekNumber(now).toString().padStart(2, "0");

    // Get timestamp (HHMMSSms)
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const seconds = now.getSeconds().toString().padStart(2, "0");
    const milliseconds = now.getMilliseconds().toString().padStart(3, "0");
    const time = `${hours}${minutes}${seconds}${milliseconds}`;

    // Combine
    return `SID-${year}W${week}-${time}`;
  };

  console.log(generateSearchId());  //Example: SID-2025W15-102335125

  const getLocationByDevice = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setLatitude(latitude); // Update latitude in state
        setLongitude(longitude); // Update longitude in state

        try {
          const response = await fetch(
            `https://geocode.maps.co/reverse?lat=${latitude}&lon=${longitude}&api_key=67f906c53d135887700023gps97d558`
          );
          const data = await response.json();

          const components = data.address;
          const postalCode = components?.postcode || "Not found";
          const city =
            components?.city ||
            components?.town ||
            components?.village ||
            "Unknown";
          const state = components?.state || "Unknown";

          setCity(city); // Update city in state
          setState(state); // Update state in state
          setPincode(postalCode); // Update pincode in state

          alert(`You are at: ${city}, ${state} (${postalCode})`);
          console.log(city, state, postalCode);
          setLocationFetched(true);
        } catch (error) {
          console.error("Error fetching location data:", error);
          alert("Failed to fetch location details.");
        }
      },
      (error) => {
        alert(
          "Unable to retrieve your location. Please allow location access."
        );
        console.error(error);
      }
    );
    useEffect(() => {
      const handleScroll = () => {
        if (!locationFetched) {
          getLocationByDevice();
        }
      };
  
      window.addEventListener("scroll", handleScroll);
  
      // Clean up on unmount
      return () => window.removeEventListener("scroll", handleScroll);
    }, [locationFetched]);
  };
  const handleQueryChange = (text) => {
    setQuery(text);
    if (text.length > 1) {
      const results = vehicles.filter((veh) =>
        `${veh.vehicleName} ${veh.variant || ""}`
          .toLowerCase()
          .includes(text.toLowerCase())
      );
      setFilteredVehicles(results);
    } else {
      setFilteredVehicles([]);
    }
  };

  const handleVehicleSelect = (vehicle) => {
    setQuery(`${vehicle.vehicleName} (${vehicle.variant || "-"})`);
    setFilteredVehicles([]);
    setSelectedVehicle(vehicle);
    setMileage(vehicle.mileage || 0);
    setTankCapacity(vehicle.tankCapacity || "");
    setFuelType(vehicle.fuelType || "");
    setVehicleType(vehicle.vehicleType || "");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-5xl mx-auto px-6 pt-10 pb-16"
    >
      <h2 className="text-4xl font-bold mb-8 text-center text-[#f15a24]">
        Fuel Estimator Tool
      </h2>

      <div className="mb-6 relative">
        <label className="block mb-2 font-semibold text-gray-800">
          Select Vehicle
        </label>
        <input
          type="text"
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          placeholder="Type vehicle name or variant..."
          className="w-full border-2 border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#f15a24]"
        />
        {filteredVehicles.length > 0 && (
          <ul className="absolute z-10 w-full bg-white border border-gray-200 mt-1 rounded-lg max-h-60 overflow-y-auto shadow-lg">
            {filteredVehicles.map((v, i) => (
              <li
                key={i}
                className="px-4 py-2 hover:bg-[#f15a24]/20 cursor-pointer"
                onClick={() => handleVehicleSelect(v)}
              >
                {`${v.vehicleName} (${v.variant || "-"})`}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="relative group">
          <input
            type="number"
            placeholder="Mileage (km/l)"
            value={mileage}
            onChange={(e) => setMileage(e.target.value)}
            className="w-full border-2 p-3 rounded-lg focus:ring-2 focus:ring-[#f15a24]"
          />
          <Gauge className="absolute top-1/2 right-4 transform -translate-y-1/2 text-[#f15a24] group-hover:scale-110 transition" />
        </div>

        <div className="relative group">
          <input
            type="number"
            placeholder="Fuel (L)"
            value={fuel}
            onChange={(e) => setFuel(e.target.value)}
            className="w-full border-2 p-3 rounded-lg focus:ring-2 focus:ring-[#f15a24]"
          />
          <Fuel className="absolute top-1/2 right-4 transform -translate-y-1/2 text-[#f15a24] group-hover:scale-110 transition" />
        </div>

        <div className="relative group">
          <input
            type="number"
            placeholder="Distance (km)"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            className="w-full border-2 p-3 rounded-lg focus:ring-2 focus:ring-[#f15a24]"
          />
          <Ruler className="absolute top-1/2 right-4 transform -translate-y-1/2 text-[#f15a24] group-hover:scale-110 transition" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <input
          type="number"
          placeholder="Tank Capacity (L)"
          value={tankCapacity}
          onChange={(e) => setTankCapacity(e.target.value)}
          className="w-full border-2 p-3 rounded-lg focus:ring-2 focus:ring-[#f15a24]"
        />

        <select
          value={fuelType}
          onChange={(e) => setFuelType(e.target.value)}
          className="w-full border-2 p-3 rounded-lg focus:ring-2 focus:ring-[#f15a24]"
        >
          <option value="">Select Fuel Type</option>
          {fuelTypes.map((type, i) => (
            <option key={i}>{type}</option>
          ))}
        </select>

        <select
          value={vehicleType}
          onChange={(e) => setVehicleType(e.target.value)}
          className="w-full border-2 p-3 rounded-lg focus:ring-2 focus:ring-[#f15a24]"
        >
          <option value="">Select Vehicle Type</option>
          {vehicleTypes.map((type, i) => (
            <option key={i}>{type}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => calculate("mileage")}
          className="bg-[#f15a24] hover:bg-white hover:text-[#f15a24] font-semibold border-2 border-[#f15a24] text-white py-2 px-4 rounded-xl transition duration-300"
        >
          Calculate Mileage
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => calculate("fuel")}
          className="bg-[#f15a24] hover:bg-white hover:text-[#f15a24] font-semibold border-2 border-[#f15a24] text-white py-2 px-4 rounded-xl transition duration-300"
        >
          Calculate Fuel
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => calculate("distance")}
          className="bg-[#f15a24] hover:bg-white hover:text-[#f15a24] font-semibold border-2 border-[#f15a24] text-white py-2 px-4 rounded-xl transition duration-300"
        >
          Calculate Distance
        </motion.button>
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={getLocationByDevice}
        className="bg-[#f15a24] hover:bg-white hover:text-[#f15a24] font-semibold border-2 border-[#f15a24] text-white py-2 px-4 rounded-xl transition duration-300 mb-4"
      >
        Get Location
      </motion.button>

      {result && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-center text-xl font-semibold text-gray-800"
        >
          {result}
        </motion.div>
      )}

      <p className="text-center text-sm text-gray-600 mt-4">
        Today's Fuel Price:{" "}
        <span className="text-[#f15a24] font-medium">₹{fuelPrice}/L</span>
      </p>
    </motion.div>
  );
};

export default FuelCalculator;
