import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.tsx";
import PostItem from "./pages/PostItem.tsx";
import Login from "./pages/Login.tsx";
import Navbar from "./components/Navbar.tsx";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post" element={<PostItem />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
