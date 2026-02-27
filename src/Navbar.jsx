import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
    {/* Aqui usamos la navegación del link para realizar una barra de navegación la cual nos direcciona dinámicamente a las diferentes páginas de nuestro sitio  */}
      <h1>NavBar del Spa gatuno 😺</h1>
      <nav>
        <ul>
          <li>
            <Link to="/home">Home</Link>
          </li>
          <li>
            <Link to="/contact">Contacto</Link>
          </li>
          <li>
            <Link to="/about">Acerca de</Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Navbar;
