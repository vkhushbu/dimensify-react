"use client";
import { Button } from "antd";
import styled from "styled-components";

const getColor = ($borderColor?: string): string => {
  switch ($borderColor) {
    case "white":
      return "#ffffff";
    case "grey":
      return "#dedede";
    case "black":
      return "#000000";
    default:
      return "#000000";
  }
};

interface PaddingProps {
  $padding?: string | number;
}

const BaseButton = styled(Button).attrs<{ $borderColor?: string }>((props) => ({
  $borderColor: props.$borderColor,
}))`
  padding-top: 27px !important;
  padding-bottom: 27px !important;
  padding-left: 32px !important;
  padding-right: 32px !important;
  font-family: Inter;
  font-size: 16px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.02em;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
  box-shadow: none;

  &.ant-btn-sm {
    padding-top: 23px !important;
    padding-bottom: 23px !important;
    padding-left: 28px !important;
    padding-right: 28px !important;
    border-radius: ${({ theme }) => theme.token.borderRadius}px !important;
  }
  border: 1px solid ${(props) => getColor(props.$borderColor)};
`;

export const PrimaryButton = styled(BaseButton)``;

export const ClearButton = styled(BaseButton)`
  border: 0px; 
`;


export const LinkButton = styled(BaseButton)<PaddingProps>`
  padding: ${({ $padding }) => ($padding ? `${$padding}` : "0")} !important;
  font-size: 14px;
  font-family: Inter;
  font-weight: 500;
  text-decoration: underline;
  background: none;
  border: none;
  box-shadow: none;
  line-height: 16.94px;
  color: #4a36e8;
`;

export const RoundButton = styled(Button)``;
