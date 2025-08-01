import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './index.css';
import Homepage from "./pages/Homepage.jsx";

function App() {
  return (
    <div className="font-poppins">
      <Router>
        <Routes>
          <Route path="/" element={<Homepage />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
