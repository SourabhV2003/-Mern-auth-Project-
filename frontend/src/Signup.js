import { useState } from "react";
import axios from "axios";

export default function Signup() {
  const [data, setData] = useState({});

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", data);
      alert(res.data);
    } catch (err) {
      alert(err.response.data);
    }
  };

  return (
    <div>
      <div className="form-group">
        <label>First Name</label>
        <input onChange={e => setData({...data, firstName: e.target.value})} />
      </div>

      <div className="form-group">
        <label>Last Name</label>
        <input onChange={e => setData({...data, lastName: e.target.value})} />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input onChange={e => setData({...data, email: e.target.value})} />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input type="password" onChange={e => setData({...data, password: e.target.value})} />
      </div>

      <button onClick={handleSubmit}>Sign Up</button>
    </div>
  );
}