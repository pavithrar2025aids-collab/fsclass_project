import {useEffect} from "react";
import API from "../../components/api";
import {useState} from "react";

function UserDetails() {
  const[userdata,setUserdata]=useState([]);
    useEffect(()=>{
      const getdata=async()=>{
       try{
         const token = localStorage.getItem("token")
         const response = await API.get("/api/user/getusers",{
        headers:{
            Authorization:`Bearer ${token}`
     }
     });
      if(response.data.success===true){
        setUserdata(response.data.data);
         }else{
          console.log(response.data.message);     
         }
       }catch(error){
      console.error(error.response.data)
        }
      }
      getdata()
   },[]);
     const handledelete = async (userID) => {
    try {
      const response = await API.delete(`/api/user/delete/${userID}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.data.success === true) {
        alert("User deleted");
        getdata();
      } else {
        console.log(response.data);
      }
    } catch (error) {
      console.log(error.response.data);
    }
  };
  return(
    <>
    {userdata.length>0?(
  <div>
       <h1>Admin Dashboard</h1>
      <table>
        <thead>
        <tr>
          <th>S.No</th>
          <th>User ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          </tr>
        </thead>
        <tbody>
       {userdata.map((user, index) => (
          <tr key={user._id}>
          <td>{index + 1}</td>
          <td>{user._id}</td>
          <td>{user.name}</td>
          <td>{user.email}</td>
          <td>{user.age}</td>
          </tr>
      ))}
      </tbody>
      </table>
    </div>
    ):(
      <div>No user data to display</div>
    )}
    </>
  );
}
export default UserDetails;