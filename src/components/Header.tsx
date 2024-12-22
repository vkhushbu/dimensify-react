import React from "react";
import styled from "styled-components";

const HeaderContainer = styled.header`
  padding: 16px;
  background-color: #f0f2f5;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled.h1`
  margin: 0;
  font-size: 1.5rem;
`;

const Nav = styled.nav`
  display: flex;
  gap: 16px;

  a {
    text-decoration: none;
    color: #635bff;
    font-weight: bold;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const Header: React.FC = () => {
  return (
    <HeaderContainer>
      <Logo>My Website</Logo>
      <Nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;
