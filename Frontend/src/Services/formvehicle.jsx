export const getVehicles = async () => {
  try {
    const res = await fetch("http://localhost:8080/vehicles",{
      method: "GET",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Basic ' + btoa('admin:admin123')
      }
    });
    return await res.json();
  } catch (err) {
    console.error("Error fetching vehicle data:", err);
    return [];
  }
};

export const postVehicle = async (vehicleData) => {
  try {
    const res = await fetch("http://localhost:8080/vehicles", {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Basic ' + btoa('admin:admin123')
      },
      body: JSON.stringify(vehicleData),
    });

    if (!res.ok) {
      throw new Error("Failed to post vehicle data");
    }

    return await res.json();
  } catch (err) {
    console.error("Error posting vehicle data:", err);
    return null;
  }
};


export const postCalculation = async (data) => {
  try {
    const response = await fetch("http://localhost:8080/mileage-calculator", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        'Authorization': 'Basic ' + btoa('admin:admin123')
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Error response from server:", errorData);
      throw new Error("Failed to post calculation");
    }

    return await response.json();
  } catch (error) {
    console.error("Error in postCalculation:", error);
    throw error;
  }
};