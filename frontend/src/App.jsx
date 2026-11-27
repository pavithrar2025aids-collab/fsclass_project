
import { BrowserRouter,Route, Routes} from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/register";
import Projects from "./pages/projects";
import Tasks from "./pages/tasks";
import Team from "./pages/team";
import Settings from "./pages/settings";
import Clients from "./pages/clients";
import Calendar from "./pages/calendar";
import Dashboard from "./pages/dashboard";
import Admin from "./pages/Admin/adminlayout";
import AdminDashboard from "./pages/Admin/Admindashboard";
import UserDetails from "./pages/Admin/userdetails";
import AdminSettings from "./pages/Admin/settings";

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/team" element={<Team />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/clients" element={<Clients />} />
      <Route path="/calendar" element={<Calendar />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/admin" element={<Admin />}>
        
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="userDetails" element={<UserDetails />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
     
    </Routes>
   </BrowserRouter>
  );
}

export default App;