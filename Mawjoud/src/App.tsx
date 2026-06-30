import { BrowserRouter, Routes, Route } from "react-router-dom";
import MawjoudLanding from "./components/MawjoudLanding";
import Register from "./components/Register"; // عدلي المسار إذا مختلف

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MawjoudLanding />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;