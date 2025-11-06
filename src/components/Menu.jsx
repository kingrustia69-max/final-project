import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
//import NavDropdown from 'react-bootstrap/NavDropdown';
import { useNavigate } from 'react-router';

import React from 'react'

const Menu = () => {
    let navigate = useNavigate()
  return (
    <div>
      <Navbar expand="lg" className bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">TouristSpotsBooking</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={()=>navigate('/Home')}>Home</Nav.Link>
            <Nav.Link onClick={()=>navigate('/User')}>User</Nav.Link>
            <Nav.Link onClick={()=>navigate('/Book')}>Book</Nav.Link>
            <Nav.Link onClick={()=>navigate('/Chapter')}>Chapter</Nav.Link>
            <Nav.Link onClick={()=>navigate('/Annotation')}>Annotation</Nav.Link>
            <Nav.Link onClick={()=>navigate('/Verse')}>Verse</Nav.Link>
            <Nav.Link onClick={()=>navigate('/Manuscript')}>Manuscript</Nav.Link>
            <Nav.Link onClick={()=>navigate('/Translation')}>Translation</Nav.Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Menu