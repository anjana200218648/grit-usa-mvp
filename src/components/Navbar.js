// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const NavbarContainer = styled.nav`
  display: flex;
  justify-content: space-between;
  padding: 20px;
  background-color: #fff;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
`;

const Logo = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #1b5e20;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 20px;
`;

const Navbar = () => {
  return (
    <NavbarContainer>
      <Logo>GRIT</Logo>
      <NavLinks>
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/properties">Properties</Link>
        <Link to="/forecast">GRIT Forecast</Link>
        <Link to="/contact">Contact Us</Link>
      </NavLinks>
    </NavbarContainer>
  );
};

export default Navbar;
