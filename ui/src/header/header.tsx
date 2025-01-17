import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

function Header() {
  const location = useLocation(); // Get the current location (route)

  return (
    <Navbar expand="lg" className="bg-black" fixed="top">
      <Navbar.Brand className="ps-3 text-light">
        <Link to="/" className="text-light text-decoration-none">Ryans Jams</Link>
      </Navbar.Brand>
      <Navbar.Toggle />
      <Navbar.Collapse>
        <Nav className="me-auto">
          <Nav.Link as={Link} to="/explore" className={location.pathname === "/explore" ? "active text-light" : "text-light"}>Explore</Nav.Link>
          <Nav.Link as={Link} to="/trade" className={location.pathname === "/trade" ? "active text-light" : "text-light"}>Trade</Nav.Link>
          <Nav.Link as={Link} to="/listen" className={location.pathname === "/listen" ? "active text-light" : "text-light"}>Listen</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}

export default Header;