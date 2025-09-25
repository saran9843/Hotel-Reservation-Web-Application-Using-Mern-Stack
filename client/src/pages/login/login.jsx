import axios from "axios";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
// import { AuthContext } from "../../context/AuthContext";
import "./Login.css";

const Login = () => {
  const [credentials, setCredentials] = useState({
    username: undefined,
    password: undefined,
  });

  const { loading, error, dispatch } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleClick = async (e) => {
   
      e.preventDefault();
      dispatch({ type: "LOGIN_START" });
    
      try {
        const res = await axios.post("/auth/login", credentials);
        console.log("Login Response:", res.data);  // ✅ Debugging line
    
        if (res.data.token) {
          localStorage.setItem("token", res.data.token);  // ✅ Store JWT
          localStorage.setItem("user", JSON.stringify(res.data.user));
    
          dispatch({ type: "LOGIN_SUCCESS", payload: res.data });
          navigate("/");
        } else {
          console.error("No token received");
          dispatch({ type: "LOGIN_FAILURE", payload: { message: "Login failed!" } });
        }
      } catch (err) {
        console.error("Login Error:", err.response?.data);  // ✅ Debugging line
        dispatch({ type: "LOGIN_FAILURE", payload: err.response?.data });
      }
    
      };

  return (
    <div className="container">
    <div className="login-container">
           <h2>Hotel Reservation Login</h2>
           <form >
               <input type="text" id="username" onChange={handleChange} placeholder="Username" required />
               <input type="password" id="password" onChange={handleChange} placeholder="Password" required />
               <button type="submit" disabled={loading} onClick={handleClick} >Login</button>
               <br></br>
               {error && <span>{error.message}</span>}
           </form>
       </div>
    </div>
  );
};

export default Login;


// {/* <div className="container">
//     <div className="login-container">
//            <h2>Hotel Reservation Login</h2>
//            <form >
//                <input type="text" id="username" onChange={handleChange} placeholder="Username" required />
//                <input type="password" id="password" onChange={handleChange} placeholder="Password" required />
//                <button type="submit" disabled={loading} onClick={handleClick} >Login</button>
//                <br></br>
//                {error && <span>{error.message}</span>}
//            </form>
//        </div>
//     </div> */}