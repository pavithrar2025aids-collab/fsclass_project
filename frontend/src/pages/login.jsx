
import { useState } from "react";

function Login() {
  const [formData, setFormData] = useState({ username: "", password: "" });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);
  }

  return (
    <div>
      <h1>Login Page</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" name="username" placeholder="Enter Username"  onChange={handleChange} required /><br />
        <input type="password" name="password" placeholder="Enter Password" onChange={handleChange} required /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  );npm
}

export default Login;
