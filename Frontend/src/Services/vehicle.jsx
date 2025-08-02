import axios from "axios";

const API_URL = "http://localhost:8080/vehicles"; // Replace with your API URL

export const listVehicles = () => axios.get(`${API_URL}`)