import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function Header() {
  return (
    <Navbar expand="lg" className="bg-black" fixed="top">
        <Navbar.Brand className="ps-3 text-light" href="#home">Ryans Jams</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link className="text-light" href="#explore">Explore</Nav.Link>
            <Nav.Link className="text-light" href="#trade">Trade</Nav.Link>
            <Nav.Link className="text-light" href="#listen">Listen</Nav.Link>
          </Nav>
        </Navbar.Collapse>
    </Navbar>
  );
}

export default Header;