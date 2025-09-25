import "./newHotel.scss";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import DriveFolderUploadOutlinedIcon from "@mui/icons-material/DriveFolderUploadOutlined";
import { useState } from "react";
import { hotelInputs } from "../../formSource";
import useFetch from "../../hooks/useFetch";
import axios from "axios";

const NewHotel = () => {
  const [files, setFiles] = useState([]);
  const [info, setInfo] = useState({});
  const [rooms, setRooms] = useState([]);

  const { data, loading } = useFetch("/rooms");

  const handleChange = (e) => {
    setInfo((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSelect = (e) => {
    const value = Array.from(e.target.selectedOptions, (option) => option.value);
    setRooms(value);
  };

  const uploadImages = async () => {
    try {
      if (files.length === 0) {
        alert("Please upload at least one image.");
        return [];
      }

      // Upload images to Cloudinary
      const uploadedImages = await Promise.all(
        files.map(async (file) => {
          const formData = new FormData();
          formData.append("file", file);
          formData.append("upload_preset", "upload");

          const uploadRes = await axios.post(
            "https://api.cloudinary.com/v1_1/dpcwgzqdi/image/upload",
            formData
          );

          return uploadRes.data.url; // Get the uploaded image URL
        })
      );

      return uploadedImages;
    } catch (error) {
      console.error("Error uploading images:", error);
      alert("Image upload failed. Please try again.");
      return [];
    }
  };

  const handleClick = async (e) => {
    e.preventDefault();
    try {
      const uploadedImages = await uploadImages();
      if (uploadedImages.length === 0) return;

      // Construct new hotel object
      const newHotel = {
        ...info,
        rooms,
        photos: uploadedImages,
        chepeastPrice: info.chepeastPrice,
      };

      console.log("Sending hotel data:", newHotel);

      axios.defaults.withCredentials = true;
      const token = localStorage.getItem("token"); // Ensure token is retrieved correctly

      const response = await axios.post("/hotels", newHotel, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Hotel created successfully:", response.data);
      alert("Hotel added successfully!");
    } catch (err) {
      console.error("Error adding hotel:", err.response?.data || err);
      alert("Failed to add hotel. Check console for details.");
    }
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />
        <div className="top">
          <h1>Add New Hotel</h1>
        </div>
        <div className="bottom">
          <div className="left">
            <img
              src={
                files.length > 0
                  ? URL.createObjectURL(files[0])
                  : "https://icon-library.com/images/no-image-icon/no-image-icon-0.jpg"
              }
              alt="Uploaded preview"
            />
          </div>
          <div className="right">
            <form>
              <div className="formInput">
                <label htmlFor="file">
                  Image: <DriveFolderUploadOutlinedIcon className="icon" />
                </label>
                <input
                  type="file"
                  id="file"
                  multiple
                  onChange={(e) => setFiles(Array.from(e.target.files))}
                  style={{ display: "none" }}
                />
              </div>

              {hotelInputs.map((input) => (
                <div className="formInput" key={input.id}>
                  <label>{input.label}</label>
                  <input
                    id={input.id}
                    onChange={handleChange}
                    type={input.type}
                    placeholder={input.placeholder}
                    required
                  />
                </div>
              ))}

              <div className="formInput">
                <label>Cheapest Price</label>
                <input
                  id="chepeastPrice"
                  type="number"
                  onChange={handleChange}
                  placeholder="Enter price"
                  required
                />
              </div>

              <div className="formInput">
                <label>Featured</label>
                <select id="featured" onChange={handleChange}>
                  <option value="false">No</option>
                  <option value="true">Yes</option>
                </select>
              </div>

              <div className="selectRooms">
                <label>Rooms</label>
                <select id="rooms" multiple onChange={handleSelect}>
                  {loading
                    ? "loading"
                    : data &&
                      data.map((room) => (
                        <option key={room._id} value={room._id}>
                          {room.title}
                        </option>
                      ))}
                </select>
              </div>

              <button onClick={handleClick}>Send</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewHotel;
