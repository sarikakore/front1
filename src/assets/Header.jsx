import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { NavLink } from 'react-router-dom';
import { BsCartFill } from "react-icons/bs";
import { useAuth } from '../context/auth';
import { useCart } from '../context/cart';
import SearchInput from './SearchInput';
function Header() {
  const [auth,setAuth]=useAuth()
  const [cart]=useCart()
  function handleLogout()
  {
    localStorage.removeItem("auth")
    setAuth({
      user:null,
      token:""
    })
  }
  return (
    <div>
        <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand to="/" className='flex-grow-1'>Online-Shopping</Navbar.Brand>
        <SearchInput/>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            <NavLink to="/">Home</NavLink>
             
            {
              !auth.user?(<>
              <NavLink to="/signup">Sign Up</NavLink>
            <NavLink to="/signin">Sign In</NavLink>
              </>):<>
                  <NavDropdown title={auth.user.name} id="collapsible-nav-dropdown">
                  <NavLink to={`/Dashboard/${auth.user.role===1?"admin":"user"}`} className="dropdown-item">Dashboard</NavLink>
                  <NavLink to="/signin" onClick={handleLogout} className="dropdown-item">Sign Out</NavLink>
                  </NavDropdown> 
              </>
            }
            <NavLink to="/cartitems"><BsCartFill/><sup>{cart.length}</sup></NavLink>
          </Nav>          
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Header