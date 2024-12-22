"use client"
import { Button } from 'antd';
import styled from 'styled-components';

const BaseButton = styled(Button)`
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
`

export const PrimaryButton = styled(BaseButton)`
`;