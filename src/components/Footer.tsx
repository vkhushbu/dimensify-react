import React from "react";
import styled from "styled-components";
import { StyledParagraph } from "./Typography";
import { Container } from "./Container";

const FooterContainer = styled.footer`
  padding: 16px;
  background-color: #2a2a2a;
`;

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <Container>
        <StyledParagraph color="white">
          © Copyright 2024, All Rights Reserved by Dimensify
        </StyledParagraph>
      </Container>
    </FooterContainer>
  );
};

export default Footer;
