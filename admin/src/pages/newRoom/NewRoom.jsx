import "./newRoom.scss";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import { useState } from "react";
import { roomInputs } from "../../formSource";
import useFetch from "../../hooks/useFetch";
import axios from "axios";

const NewRoom = () => {
  const [info, setInfo] = useState({});
  const [hotelId, setHotelId] = useState("");
  const [rooms, setRooms] = useState("");

  const { data, loading } = useFetch("/hotels");

  const handleChange = (e) => {
    setInfo((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleClick = async (e) => {
    e.preventDefault();
    const roomNumbers = rooms.split(",").map((room) => ({ number: room.trim() }));
    
    if (!hotelId) {
      alert("Please select a valid hotel.");
      return;
    }
    
    try {
      const response = await axios.post(`/rooms/${hotelId}`, { ...info, roomNumbers });
      console.log("Room added successfully:", response.data);
      alert("Room added successfully!");
    } catch (err) {
      console.error("Error adding room:", err.response?.data || err);
      alert("Failed to add room. Check console for details.");
    }
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />
        <div className="top">
          <h1>Add New Room</h1>
        </div>
        <div className="bottom">
          <div className="right">
            <form>
              {roomInputs.map((input) => (
                <div className="formInput" key={input.id}>
                  <label>{input.label}</label>
                  <input
                    id={input.id}
                    type={input.type}
                    placeholder={input.placeholder}
                    onChange={handleChange}
                  />
                </div>
              ))}
              <div className="formInput">
                <label>Rooms (comma separated)</label>
                <textarea
                  onChange={(e) => setRooms(e.target.value)}
                  placeholder="Enter room numbers separated by commas."
                />
              </div>
              <div className="formInput">
                <label>Choose a hotel</label>
                <select onChange={(e) => setHotelId(e.target.value)}>
                  <option value="">Select a hotel</option>
                  {loading ? (
                    <option>Loading...</option>
                  ) : (
                    data &&
                    data.map((hotel) => (
                      <option key={hotel._id} value={hotel._id}>
                        {hotel.name}
                      </option>
                    ))
                  )}
                </select>
              </div>
              <button onClick={handleClick}>Add Room</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewRoom;
