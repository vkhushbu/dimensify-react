import React from "react";
import styled from "styled-components";

const FooterContainer = styled.footer`
  padding: 16px;
  background-color: #2A2A2A;
  text-align: center;
`;

const FooterText = styled.p`
  margin: 0;
  font-size: 0.875rem;
  color: #888;
`;

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <FooterText>© 2024 My Website. All rights reserved.</FooterText>
    </FooterContainer>
  );
};

export default Footer;
