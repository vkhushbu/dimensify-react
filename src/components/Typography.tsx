"use client";

import styled from "styled-components";
import { Typography } from "antd";
const { Paragraph, Title } = Typography;

export const StyledParagraph = styled(Paragraph)`
  font-size: 16px;
  color: #52525b;
  line-height: 1.5;
  margin: 16px 0;
  font-family: var(--font-inter);
`;

export const StyledTitle = styled(Title).attrs((props) => ({
  level: props.level || 1,
}))`
  font-size: ${(props) =>
    props.level === 1
      ? "32px"
      : props.level === 2
      ? "28px"
      : props.level === 3
      ? "24px"
      : props.level === 4
      ? "20px"
      : "16px"};
  color: ${(props) => props.color || "#181818"};
  line-height: 1.2;
  font-weight: ${(props) => (props.level === 1 ? "700" : "600")};
  margin: 16px 0;
  font-family: var(--font-inter);
`;
