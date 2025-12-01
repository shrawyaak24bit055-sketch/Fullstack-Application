import React , { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login=() => {
  const [Email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = { Email, password };
    axios.post("http://localhost:8000/api/login/", data)
      .then(response => {
        let message = response.data.message;
        if (message === "Login successful") {
            navigate("/",{state:{Email}});
        } else {
            setMessage(message);
        }
        setEmail("");
        setPassword("");
      })
      .catch(error => {
        console.log(error);
        if (error.response) {
          setMessage(error.response.data.message || "An error occurred");
        } else {
          setMessage("An error occurred");
        }
      });
  };

  return (
    <div style ={{ maxWidth: "400px", margin: "0 auto", padding: "20px", border: "1px solid #ccc", borderRadius: "5px" }}>

        <h2>Login</h2>  
        <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "10px" }}>
                <label>Email:</label>
                <input type="email" value={Email} onChange={(e) => setEmail(e.target.value)} required style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}/>
            </div>
            <div style={{ marginBottom: "10px" }}>
                <label>Password:</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}/>
            </div>
            <button type="submit">Login</button>
        </form>
    </div>
  );
};

export default Login;
