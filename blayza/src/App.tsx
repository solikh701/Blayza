import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";

function App() {
  return (
    <>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/product/:id" element={<ProductDetails />} />

            <Route path="/products" element={<Home />} />

            <Route path="/contact" element={<Home />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
