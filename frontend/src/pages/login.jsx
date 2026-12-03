
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API from '../components/api';
import { decode, email, jwt } from 'zod';
import { jwtDecode } from "jwt-decode";
function Login() {
  const location = useLocation();
  const [logindata, setLogindata] = useState({
    email: "",
    password: ""
  });
  const[registerdata,setRegisterdata]=useState({
    email:" ",
    password:" "
  })
  const navigate = useNavigate();
  function handlechange(e) {
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value
    });
  }
  const formsubmit = async(e) => {
    e.preventDefault();
  //  const registerdata=location.state;
     try{
      const response=await API.post("/api/auth/login",logindata)
      if(response.data.success===true){
          localStorage.setItem("token",response.data.token)
          const decode =jwtDecode(response.data.token)
          console.log(decode)
      if(decode.role==="admin"){
          alert("login successful!")
          navigate("/admin/Admindashboard",
          {state:response.data.user})
      }else{
          alert("login successful!")
          navigate("/dashboard",
          {state:response.data.user})
          }
       }
   } catch(error){
    console.log(error.response.data)
   }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#281638] p-4">

      <div className="w-full max-w-md bg-[#F4C2D7] p-8 rounded-xl shadow-xl">

        <h1 className="text-3xl font-bold text-center text-[#281638] mb-2">
          Login
        </h1>
        <form onSubmit={formsubmit} className="space-y-5">
          <div>
            <label className="block text-[#281638] font-medium mb-1">
            Email
            </label>
            <input type="email" placeholder="Enter your email" required name="email" value={logindata.email} onChange={handlechange} className="w-full bg-white border border-[#D99AB8] rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#C04483] focus:border-[#C04483]" />
          </div>
          <div>
            <label className="block text-[#281638] font-medium mb-1">
              Password
            </label>
            <input type="password" placeholder="Enter your password" required name="password" value={logindata.password} onChange={handlechange} className="w-full bg-white border border-[#D99AB8] rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#C04483] focus:border-[#C04483]" />
          </div>
          <button type="submit" className="w-full bg-[#C04483] text-white py-3 rounded-lg font-semibold hover:bg-[#A83270] transition duration-200">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
export default Login;
