// src/App.js
import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PropertyCard from './components/PropertyCard';
import styled from 'styled-components';

const AppContainer = styled.div`
  font-family: Arial, sans-serif;
`;

const PropertyList = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
`;

const App = () => {
  return (
    <AppContainer>
      <Navbar />
      <PropertyList>
        <PropertyCard imgSrc="property1.jpg" price="375,000" description="3 Beds 3 Baths" />
        <PropertyCard imgSrc="property2.jpg" price="889,900" description="4 Beds 3.5 Baths" />
        {/* Add more PropertyCard components as needed */}
      </PropertyList>
      <Footer />
    </AppContainer>
  );
};

export default App;
