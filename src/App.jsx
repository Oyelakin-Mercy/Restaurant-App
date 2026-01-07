import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/about";
import Pricing from "./pages/pricing";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";

function App() {
  return (
  <Router>
    <Navbar />
    <Banner />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/pricing" element={<Pricing />} />
    </Routes>


  </Router>
)

}

export default App;