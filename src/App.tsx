import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "@/pages/Login";
import Home from "@/pages/Home";
import Recognize from "@/pages/Recognize";
import History from "@/pages/History";
import Pets from "@/pages/Pets";
import Profile from "@/pages/Profile";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/recognize" element={<Recognize />} />
        <Route path="/history" element={<History />} />
        <Route path="/pets" element={<Pets />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}
