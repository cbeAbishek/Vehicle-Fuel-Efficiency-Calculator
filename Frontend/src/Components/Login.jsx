import { useState, useEffect } from "react";
import { User, Lock, CheckCircle } from "lucide-react";

export default function LoginPage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageColor, setMessageColor] = useState("bg-red-500");
  const [showPopup, setShowPopup] = useState(false);
  const [result, setResult] = useState(null); // State to store the login result

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Basic " + btoa("admin:admin123"),
        },
        body: JSON.stringify({ username, password }),
      });
      const resultText = await res.text();
      setResult(resultText); // Update the result state
    } catch (error) {
      console.error("Login error:", error);
      setMessage("Network error");
      setMessageColor("bg-red-500");
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 3000);
    }
  };

  useEffect(() => {
    if (result) {
      switch (result) {
        case "noUser":
          setMessage("User not found");
          setMessageColor("bg-yellow-500");
          break;
        case "pmis":
          setMessage("Password mismatch");
          setMessageColor("bg-orange-500");
          break;
        case "Login successful":
          setMessage("Login successful");
          setMessageColor("bg-green-500");
          setTimeout(() => {
            window.location.href = "/dashboard";
          }, 1500);
          break;
        case "tout":
          setMessage("Session expired");
          setMessageColor("bg-blue-500");
          break;
        case "err":
        default:
          setMessage("Something went wrong");
          setMessageColor("bg-red-500");
      }

      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 3000); // Auto-hide after 3s
    }
  }, [result]); // Dependency array ensures this runs when `result` changes

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-[#fff9f4] via-[#fff3e9] to-[#fef1e5] flex items-center justify-center px-4"
      onMouseMove={handleMouseMove}
    >
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden">
        {/* Mouse-based glow */}
        <div
          className="absolute top-0 left-0 w-full h-full pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(241, 90, 36, 0.15), transparent 40%)`,
          }}
        />

        <h2 className="text-3xl font-bold text-center text-[#f15a24] mb-6 tracking-wide">
          Login
        </h2>

        <form className="space-y-5" onSubmit={handleLogin}>
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 pl-10 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f15a24] transition duration-200"
                placeholder="Enter your username"
                required
              />
              <User className="absolute left-3 top-2.5 text-[#f15a24] w-5 h-5" />
            </div>
          </div>

          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 pl-10 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f15a24] transition duration-200"
                placeholder="Enter your password"
                required
              />
              <Lock className="absolute left-3 top-2.5 text-[#f15a24] w-5 h-5" />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="agree"
              className="w-4 h-4 text-[#f15a24] focus:ring-[#f15a24] border-gray-300 rounded"
              required
            />
            <label htmlFor="agree" className="text-sm text-gray-700">
              I agree to the terms and conditions
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-[#f15a24] text-white font-semibold py-2 rounded-xl shadow-md hover:bg-white hover:text-[#f15a24] border border-[#f15a24] transition transform hover:scale-105 duration-300"
          >
            Login
          </button>
        </form>

        {showPopup && (
          <div
            className={`fixed top-4 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-xl text-white shadow-lg transition-all duration-300 ${messageColor}`}
          >
            {message}
          </div>
        )}

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">Don't have an account?</p>
          <button
            onClick={() => (window.location.href = "/signup")}
            className="mt-2 inline-block text-[#f15a24] hover:underline font-semibold transition duration-300"
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}
