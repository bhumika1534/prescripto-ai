import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Prescription from './pages/Prescription';
import { useAuthListener } from "./context/AuthContext"; // adjust path as needed


function App() {

    useAuthListener(); 


  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/prescription" element={<Prescription />} />
      </Routes>
    </Router>
  );
}
export default App;
