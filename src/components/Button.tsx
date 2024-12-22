"use client"
import { Button } from 'antd';
import styled from 'styled-components';

const BaseButton = styled(Button)`
  min-width: 195px;
  padding-top: 27px !important;
  padding-bottom: 27px !important;
`

export const PrimaryButton = styled(BaseButton)`
  min-width: '180px';
`;