import MileVaganamLanding from "./Components/landing";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  BrowserRouter,
} from "react-router-dom";
import AboutUs from "./Components/About";
import VehicleCards from "./Components/Vehiclelist";
import Contact from "./Components/Contact";
import LoginPage from "./Components/Login";
import AdminDashboard from "./Components/Admin/dashboard";
import Analysis from "./Components/Admin/analysis";
import DashboardAnalysis from './Components/Admin/newanalysis';


function App() {
  return (
    <>
    <BrowserRouter>
      
      <Routes>
        <Route path="/" element={<MileVaganamLanding />} />
        {/* Add more routes here if needed */}
      </Routes>
      <Routes>
        <Route path="/about" element={<AboutUs />} />
        {/* Add more routes here if needed */}
      </Routes>
      <Routes>
        <Route path="/vehicle" element={<VehicleCards />} />
        {/* Add more routes here if needed */}
      </Routes>
      <Routes>
        <Route path="/contactus" element={<Contact />} />
        {/* Add more routes here if needed */}
      </Routes>
      <Routes>
        <Route path="/Login" element={<LoginPage />} />
        {/* Add more routes here if needed */}
        
      </Routes>
      <Routes>
        <Route path="/dashboard" element={<AdminDashboard />} />
        {/* Add more routes here if needed */}
      </Routes>
      <Routes>
        <Route path="/dashboard/analysis" element={<Analysis />} />
        {/* Add more routes here if needed */}
      </Routes>
      <Routes>
        <Route path="/dashboard/newanalysis" element={<DashboardAnalysis />} />
        {/* Add more routes here if needed */}
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
