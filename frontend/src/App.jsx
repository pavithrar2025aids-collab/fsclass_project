
import { Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Projects from "./pages/projects";
import Tasks from "./pages/tasks";
import Team from "./pages/team";
import Settings from "./pages/settings";
import Clients from "./pages/clients";
import Calendar from "./pages/calendar";
import Dashboard from "./pages/dashboard";
import Register from "./pages/register";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/team" element={<Team />} />
      <Route path="/Settings" element={<Settings />} />
      <Route path="/Clients" element={<Clients />} />
      <Route path="/Calendar" element={<Calendar />} />
      <Route path="/Dashboard" element={<Dashboard />} />
      <Route path="/Register" element={<Register />} />
    </Routes>
  );
}

export default App;
