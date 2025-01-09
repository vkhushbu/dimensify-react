"use client";

import { Divider } from "antd";
import styled from "styled-components";

interface DividerLineProps {
  $color?: string;
  $thickness?: string;
  $margin?: string;
  $width?: string;
}

export const DividerLine = styled(Divider)<DividerLineProps>`
  border-color: ${({ $color }) => $color || "#dedede"} !important;
  color: ${({ $color }) => $color || "#4B5768"} !important;
  border-width: ${({ $thickness }) => $thickness || "1px"};
  margin: ${({ $margin }) => $margin || "16px 0"};
  width: ${({ $width }) => $width || "140px "};
  line-height: 25.6px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.02em;
`;
