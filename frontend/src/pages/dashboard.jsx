
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
function Dashboard() {
  const location = useLocation();
    const [userdata, setUserdata] = useState("");
  //function displaydata() {
      // setuserdata(location.state);
    //console.log(userdata);
  //}
  useEffect(()=>(
    setUserdata(location.state)
  ),[])
  
  return(
    <>
    <div>
     {userdata.username}
    </div>
    <div>
      {userdata.password}
    </div>
    </>
  );
}
export default Dashboard;
