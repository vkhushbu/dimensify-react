"use client";

import styled from "styled-components";
import { Typography } from "antd";
const { Paragraph, Title } = Typography;

// Define the type for props
interface StyledParagraphProps {
  color?: "white" | "primary" | "danger" | "success";
  align?: "left" | "center" | "right";
  $fontSize?: string | number;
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
  color: ${(props) => getColor(props.color)};
  line-height: 1.5;
  margin: 16px 0;
  font-family: var(--font-inter);
  font-Size: ${({ $fontSize }) =>$fontSize ? `${$fontSize}` : "14px"} !important;
`;

interface StyledTitleProps extends StyledParagraphProps {
  margin?: string;
  fontWeight?: number;
}

export const StyledTitle = styled(Title).attrs<StyledTitleProps>((props) => ({
  level: props.level || 1,
}))<StyledTitleProps>`
  font-size: ${(props) =>
    props.level === 1
      ? "64px !important"
      : props.level === 2
      ? "48px !important"
      : props.level === 3
      ? "32px !important"
      : props.level === 4
      ? "24px !important"
      : props.level === 5
      ? "20px !important"
      : "16px !important"};
  color: ${(props) => props.color || "#181818"} !important;
  line-height: 1.2;
  font-weight: ${(props) =>
    props.fontWeight !== undefined ? props.fontWeight : 600} !important;
  margin: ${(props) => (props.margin !== undefined ? props.margin : "16px 0")};
  text-align: ${(props) => props.align || "center"};
  font-family: var(--font-figtree);
  margin-top: 40px !important;
  margin-bottom: 0px !important;
`;
