import "./styles.css";
import { useState } from "react";
import axios from "axios";

function App() {
  const [isSignup, setIsSignup] = useState(true);
  const [data, setData] = useState({});
  const [msg, setMsg] = useState("");
  const [type, setType] = useState("");

  const handleSubmit = async () => {
  const url = isSignup
    ? "http://localhost:5000/api/auth/signup"
    : "http://localhost:5000/api/auth/signin";

  try {
    const res = await axios.post(url, data);
    setMsg(res.data);
    setType("success");
  } catch (err) {
    if (err.response && err.response.data) {
      setMsg(err.response.data);   // backend error message
    } else {
      setMsg("Server not responding. Is backend running?");
    }
    setType("error");
  }
};

  return (
    <div className="container">
      <h2>MERN Authentication</h2>

      <div className="toggle">
        <button
          className={isSignup ? "active" : ""}
          onClick={() => {
            setIsSignup(true);
            setMsg("");
          }}
        >
          Sign Up
        </button>
        <button
          className={!isSignup ? "active" : ""}
          onClick={() => {
            setIsSignup(false);
            setMsg("");
          }}
        >
          Sign In
        </button>
      </div>

      {isSignup && (
        <>
          <div className="form-group">
            <label>First Name</label>
            <input onChange={e => setData({ ...data, firstName: e.target.value })} />
          </div>

          <div className="form-group">
            <label>Last Name</label>
            <input onChange={e => setData({ ...data, lastName: e.target.value })} />
          </div>
        </>
      )}

      <div className="form-group">
        <label>Email</label>
        <input onChange={e => setData({ ...data, email: e.target.value })} />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          onChange={e => setData({ ...data, password: e.target.value })}
        />
      </div>

      <button onClick={handleSubmit}>
        {isSignup ? "Register" : "Login"}
      </button>

      {msg && <div className={`message ${type}`}>{msg}</div>}
    </div>
  );
}

export default App;