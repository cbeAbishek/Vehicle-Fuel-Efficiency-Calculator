import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './Navbar';
import { List, LayoutGrid, Pencil, Trash2 } from 'lucide-react';


const SearchResults = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [viewMode, setViewMode] = useState('list');

  useEffect(() => {
    axios.get('http://localhost:8080/mileage-calculator')
      .then(response => setSearchResults(response.data))
      .catch(error => console.error(error));
  }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:8080/mileage-calculator/${id}`)
      .then(() => setSearchResults(prev => prev.filter(item => item.id !== id)))
      .catch(error => console.error(error));
  };

  const handleUpdate = (id) => {
    alert(`Update logic for ID ${id}`);
  };

  const renderListView = () => (
    <div className="overflow-x-auto rounded-xl bg-white shadow">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-[#f15a24] text-white text-sm">
          <tr>
            <th className="px-6 py-3 text-left font-semibold">ID</th>
            <th className="px-6 py-3 text-left font-semibold">Vehicle</th>
            <th className="px-6 py-3 text-left font-semibold">Fuel Type</th>
            <th className="px-6 py-3 text-left font-semibold">Variant</th>
            <th className="px-6 py-3 text-left font-semibold">Location</th>
            <th className="px-6 py-3 text-left font-semibold">Fuel Price</th>
            <th className="px-6 py-3 text-left font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100 text-sm">
          {searchResults.map(result => (
            <tr key={result.id} className="hover:bg-[#ffe5d5] transition-all">
              <td className="px-6 py-4">{result.id}</td>
              <td className="px-6 py-4 font-medium">{result.vehicleName}</td>
              <td className="px-6 py-4">{result.fuelType}</td>
              <td className="px-6 py-4">{result.variant}</td>
              <td className="px-6 py-4">{result.city}, {result.state}</td>
              <td className="px-6 py-4 text-[#f15a24] font-semibold">${result.fuelPrice}</td>
              <td className="px-6 py-4 space-x-2">
                <button onClick={() => handleUpdate(result.id)} className="bg-yellow-400 hover:bg-yellow-500 text-white p-1 rounded-full shadow">
                  <Pencil className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(result.id)} className="bg-red-500 hover:bg-red-600 text-white p-1 rounded-full shadow">
                  <Trash2 className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderCardView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {searchResults.map(result => (
        <div key={result.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all">
          <h3 className="text-lg font-bold text-[#f15a24] mb-2">{result.vehicleName} ({result.variant})</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li><strong>Fuel:</strong> {result.fuelType}</li>
            <li><strong>Type:</strong> {result.vehicleType}</li>
            <li><strong>Capacity:</strong> {result.tankCapacity} L</li>
            <li><strong>Mileage:</strong> {result.mileage} km/L</li>
            <li><strong>Distance:</strong> {result.tripDistance} km</li>
            <li><strong>Location:</strong> {result.city}, {result.state} ({result.pincode})</li>
            <li><strong>Fuel Price:</strong> <span className="text-[#f15a24] font-semibold">${result.fuelPrice}</span></li>
          </ul>
          <div className="flex space-x-2 mt-4">
            <button onClick={() => handleUpdate(result.id)} className="bg-yellow-400 hover:bg-yellow-500 text-white p-2 rounded-full">
              <Pencil className="w-4 h-4" />
            </button>
            <button onClick={() => handleDelete(result.id)} className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-orange-100 p-6">
      <Sidebar />
      
      <div className="ml-16 md:ml-15">
        <h2 className="text-3xl font-extrabold text-[#f15a24] mb-6">Vehicle Search Results</h2>
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold shadow ${viewMode === 'list' ? 'bg-[#f15a24] text-white' : 'bg-white text-[#f15a24] border border-[#f15a24]'}`}
          >
            <List className="w-4 h-4" /> List View
          </button>
          <button
            onClick={() => setViewMode('card')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold shadow ${viewMode === 'card' ? 'bg-[#f15a24] text-white' : 'bg-white text-[#f15a24] border border-[#f15a24]'}`}
          >
            <LayoutGrid className="w-4 h-4" /> Card View
          </button>
        </div>
        {viewMode === 'list' ? renderListView() : renderCardView()}
      </div>
      
    </div>
  );
};

export default SearchResults;