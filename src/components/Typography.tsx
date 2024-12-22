"use client";

import styled from "styled-components";
import { Typography } from "antd";
const { Paragraph, Title } = Typography;

// Define the type for props
interface StyledParagraphProps {
  color?: "white" | "primary" | "danger" | "success";
  align?: "left" | "center" | "right";
}

// Utility function to handle colors
const getColor = (color?: string): string => {
  switch (color) {
    case "white":
      return "#ffffff";
    case "primary":
      return "#635BFF";
    case "danger":
      return "#FF5B5E";
    case "success":
      return "#28A745";
    default:
      return "#52525b";
  }
};

export const StyledParagraph = styled(Paragraph)<StyledParagraphProps>`
  font-size: 16px;
  color: ${(props) => getColor(props.color)};
  line-height: 1.5;
  margin: 16px 0;
  font-family: var(--font-inter);
`;

interface StyledTitleProps extends StyledParagraphProps {
}

export const StyledTitle = styled(Title).attrs<StyledTitleProps>((props) => ({
  level: props.level || 1,
}))<StyledTitleProps>`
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
  text-align: ${(props) => props.align || "left"};
`;
