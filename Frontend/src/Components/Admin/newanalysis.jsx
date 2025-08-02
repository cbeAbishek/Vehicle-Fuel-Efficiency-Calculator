import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Clock4, Search } from "lucide-react";

const DashboardAnalysis = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true); // Add loading state
  const [error, setError] = useState(null); // Add error state

  const fetchSearchData = async () => {
    try {
      setLoading(true); // Set loading to true before fetching
      const response = await fetch("http://localhost:8080/mileage-calculator", {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Basic " + btoa("admin:admin123"),
        },
      });
      if (!response.ok) throw new Error("Failed to fetch data");
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Failed to load data. Please try again later.");
    } finally {
      setLoading(false); // Set loading to false after fetching
    }
  };

  useEffect(() => {
    fetchSearchData();
  }, []);

  // Process data to group by hour
  const searchPerHour = data.reduce((acc, item) => {
    const hour = new Date(item.timestamp).getHours();
    const label = `${hour}:00`;
    acc[label] = (acc[label] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.keys(searchPerHour)
    .map((hour) => ({
      hour,
      searches: searchPerHour[hour],
    }))
    .sort((a, b) => parseInt(a.hour) - parseInt(b.hour));

  return (
    <div className="p-4 md:p-6 bg-white min-h-screen">
      <div className="flex items-center mb-6">
        <Search className="text-[#f15a24] w-6 h-6 mr-2" />
        <h2 className="text-2xl font-bold text-gray-800">Search Analysis</h2>
      </div>

      {loading ? (
        <div className="text-center text-gray-500">Loading...</div> // Show loading message
      ) : error ? (
        <div className="text-center text-red-500">{error}</div> // Show error message
      ) : (
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition duration-300">
          <div className="flex items-center mb-4">
            <Clock4 className="text-[#f15a24] w-5 h-5 mr-2" />
            <h3 className="text-lg font-semibold text-gray-700">
              Searches Per Hour
            </h3>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="searches" fill="#f15a24" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default DashboardAnalysis;
