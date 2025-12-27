import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Bookings from "./pages/Bookings";
import AddCar from "./pages/AddCar";
import Enquiries from "./pages/Enquiries";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/bookings" element={<Bookings />} />
<Route path="/add-car" element={<AddCar />} />
<Route path="/enquiries" element={<Enquiries />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
