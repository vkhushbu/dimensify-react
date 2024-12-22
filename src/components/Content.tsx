import React from "react";
import styled from "styled-components";

const ContentContainer = styled.main`
  min-height: calc(100vh - 200px); /* Adjust based on Header and Footer height */
  padding: 16px;
  background-color: #ffffff;
`;

interface ContentProps {
  children: React.ReactNode;
}

const Content: React.FC<ContentProps> = ({ children }) => {
  return <ContentContainer>{children}</ContentContainer>;
};

export default Content;
