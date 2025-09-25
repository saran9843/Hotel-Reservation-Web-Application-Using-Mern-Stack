import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import "./register.css";

const Register = () => {
  const [formData, setFormData] = useState({ 
    username: "", 
    email: "", 
    password: "", 
    city: "", 
    phone: "", 
    country: "" 
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Data Before Submission:", formData); // Debugging
    
    try {
      let imageUrl = "";
      if (file) {
        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", "upload");
        
        const uploadRes = await axios.post(
          "https://api.cloudinary.com/v1_1/dpcwgzqdi/image/upload",
          data
        );
        imageUrl = uploadRes.data.url;
      }
  
      const res = await axios.post("/auth/register", { ...formData, img: imageUrl });
  
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setSuccess("Registration successful!");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };
  
  return (
    <div className="register-container">
      <form onSubmit={handleSubmit} className="register-form">
        <h2 className="text-2xl mb-4">Register</h2>
        <input type="text" name="username" placeholder="Username" onChange={handleChange} className="register-input" required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} className="register-input" required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} className="register-input" required />
        <input type="text" name="city" placeholder="City" onChange={handleChange} className="register-input" required />
        <input type="text" name="phone" placeholder="Phone" onChange={handleChange} className="register-input" required />
        <input type="text" name="country" placeholder="Country" onChange={handleChange} className="register-input" required />
        <div className="form-group image-upload">
  <label htmlFor="file-upload" className="file-upload-label">
    <span className="upload-icon">📁</span> Choose Image
  </label>
  <input
    type="file"
    id="file-upload"
    accept="image/*"
    onChange={(e) => setFile(e.target.files[0])}
    className="file-input"
  />

  {file && (
    <div className="image-preview-box">
      <img src={URL.createObjectURL(file)} alt="Preview" className="image-preview" />
    </div>
  )}
</div>

        <button type="submit" className="register-button">Register</button>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        {success && <p className="text-green-500 text-sm mt-2">{success}</p>}
      </form>
    </div>
  );
};

export default Register;
