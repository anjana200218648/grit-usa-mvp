// src/components/PropertyCard.js
import React from 'react';
import styled from 'styled-components';

const CardContainer = styled.div`
  width: 300px;
  margin: 20px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const PropertyImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const PropertyDetails = styled.div`
  padding: 15px;
`;

const PropertyButton = styled.button`
  background-color: #1b5e20;
  color: #fff;
  padding: 10px;
  width: 100%;
  border: none;
  border-radius: 5px;
  cursor: pointer;
`;

const PropertyCard = ({ imgSrc, price, description }) => {
  return (
    <CardContainer>
      <PropertyImage src={imgSrc} alt="Property" />
      <PropertyDetails>
        <h3>${price}</h3>
        <p>{description}</p>
        <PropertyButton>More Information</PropertyButton>
      </PropertyDetails>
    </CardContainer>
  );
};

export default PropertyCard;
