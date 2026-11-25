
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Projects from "./pages/project";
import Tasks from "./pages/tasks";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/tasks" element={<Tasks />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;