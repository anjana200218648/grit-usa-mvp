// src/components/Footer.js
import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background-color: #263238;
  color: #fff;
  padding: 30px;
  display: flex;
  justify-content: space-between;
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterLinks>
        <h3>Quick Links</h3>
        <a href="#">Buy</a>
        <a href="#">Sell</a>
        <a href="#">AI Forecast</a>
        <a href="#">Wallet</a>
      </FooterLinks>
      <FooterLinks>
        <h3>Company</h3>
        <a href="#">About Us</a>
        <a href="#">Contact Us</a>
      </FooterLinks>
    </FooterContainer>
  );
};

export default Footer;
