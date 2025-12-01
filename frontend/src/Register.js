import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [fname, setfname] = useState(""); 
  const [lname, setlname] = useState(""); 
  const [phone, setphone] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [message, setmessage] = useState("");
 
  const navigate = useNavigate();
  
  const handleMoveToLogin = () => {
    navigate("/login");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = { fname, lname, phone, email, password };

    axios.post("http://127.0.0.1:8000/register/", data)
      .then((response) => {
        let message = response.data.message;
        console.log(message);

        if (message === "User registered successfully") {
          navigate("/login");
        } else {
          setmessage(response.data.message);
        }

        setfname("");
        setlname("");
        setphone("");
        setemail("");
        setpassword("");
      })
      .catch((error) => {
        if (error.response) {
          setmessage(error.response.data.message);
        } else {
          setmessage("Registration failed. Please try again.");
        }
      });
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", paddingTop: "20px" }}>

      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <label>First Name:</label>
        <input type="text" value={fname} onChange={(e) => setfname(e.target.value)} required /> 
        <br />
        
        <label>Last Name:</label>
        <input type="text" value={lname} onChange={(e) => setlname(e.target.value)} required />         
        <br />

        <label>Phone:</label>
        <input type="text" value={phone} onChange={(e) => setphone(e.target.value)} required />
        <br />

        <label>Email:</label>
        <input type="email" value={email} onChange={(e) => setemail(e.target.value)} required />
        <br />

        <label>Password:</label>
        <input type="password" value={password} onChange={(e) => setpassword(e.target.value)} required />

        <button type="submit">Register</button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>}

      <button onClick={handleMoveToLogin} style={{ marginTop: "10px" }}>
        Move to Login
      </button>
    </div>
  );
}

export default Register;
