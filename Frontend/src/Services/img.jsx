import React, { useState } from "react";
import axios from "axios";

export default function ImageUploadForm() {
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState("");

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const uploadToImgBB = async () => {
    const formData = new FormData();
    formData.append("image", image);

    try {
      const res = await axios.post(
        `https://api.imgbb.com/1/upload?key=223b607a8fd875833fc7925ecf76ec80`,
        formData
      );
      const link = res.data.data.url;
      setImageUrl(link);
      return link;
    } catch (error) {
      console.error("Image Upload Failed", error);
      return null;
    }
  };

  const handleSubmit = async () => {
    const uploadedLink = await uploadToImgBB();
    if (uploadedLink) {
      // Send to your backend with form data
    //   await axios.post("http://localhost:8080/vehicles", {
    //     vehicleName: "Test",
    //     fuelType: "Petrol",
    //     variant: "X",
    //     tankCapacity: 40,
    //     cc: 1200,
    //     mileage: 18,
    //     tripDistance: 200,
    //     vehicleType: "Car",
    //     imageUrl: uploadedLink, // Send link here
    //   });
    console.log(imageUrl)
      alert("Vehicle added successfully!");
    }
  };

  return (
    <div className="p-6 space-y-4 bg-white rounded-xl shadow-md max-w-md mx-auto">
      <input type="file" onChange={handleFileChange} className="block w-full" />
      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Upload Image & Save Vehicle
      </button>
    </div>
  );
}
