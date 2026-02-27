import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./About";
import "./App.css";
import Contact from "./Contact";
import Home from "./Home";
import Navbar from "./Navbar";

function App() {
  return (
    <>
    {/* En esta parte llamamos al Browser router para que se encargue de gestionar las rutas */}
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Con path indicamos la ruta en la que se encuentra el componente especificado en element */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
