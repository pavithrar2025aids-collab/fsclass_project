
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerschema } from "../components/formschema/registerschema";
import { useNavigate } from "react-router-dom";
import API from "../components/api";
function Register() {
  const navigate = useNavigate();

  const {register,handleSubmit, formState: { errors }} = useForm({ resolver: zodResolver(registerschema)
  });
    const onSubmit1=async(data)=> {
      console.log(data)
    try{
      console.log(data)
      const response=await API.post("/api/auth/register", data);
      console.log(response)
      if(response.data.success===true){
      alert("registration success")
      navigate("/")
      }
    }catch(error){
    console.log(error.response.data)
  }
}
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#281638] p-4">
      <div className="w-full max-w-md bg-[#F8D7E8] p-6 rounded-lg shadow-xl">

        <h1 className="text-2xl font-bold text-center mb-5 text-[#281638]">
          Register
        </h1>

        <form onSubmit={handleSubmit(onSubmit1)} className="space-y-4">

          <div>
            <label className="text-[#281638] font-medium">Name</label>
            <input type="text" placeholder="Enter your name" {...register("name")} className="w-full border border-gray-300 rounded px-3 py-2 mt-1 outline-none focus:ring-2 focus:ring-[#C04483] focus:border-[#C04483] " />
            <p className="text-red-500 text-sm">{errors.name?.message}</p>
          </div>
          <div>
            <label className="text-[#281638] font-medium">Email</label>
            <input type="email" placeholder="Enter your email" {...register("email")} className="w-full border border-gray-300 rounded px-3 py-2 mt-1 outline-none focus:ring-2 focus:ring-[#C04483] focus:border-[#C04483]" />
            <p className="text-red-500 text-sm">{errors.email?.message}</p>
          </div>
          <div>
            <label className="text-[#281638] font-medium">Password</label>
            <input type="password" placeholder="Enter your password" {...register("password")} className="w-full border border-gray-300 rounded px-3 py-2 mt-1 outline-none focus:ring-2 focus:ring-[#C04483] focus:border-[#C04483]" />
            <p className="text-red-500 text-sm">{errors.password?.message}</p>
          </div>
          <div>
            <label className="text-[#281638] font-medium">Age</label>
            <input type="number" placeholder="Enter your age" min="18" max="60" {...register("age", { valueAsNumber: true })} className="w-full border border-gray-300 rounded px-3 py-2 mt-1 outline-none focus:ring-2 focus:ring-[#C04483] focus:border-[#C04483]" />
            <p className="text-red-500 text-sm">{errors.age?.message}</p>
          </div>
          <button type="submit" className="w-full bg-[#C04483] text-white py-2 rounded font-semibold hover:bg-[#A83270] transition duration-200">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
