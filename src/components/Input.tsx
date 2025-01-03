"use client";

import { Input } from "antd";
import styled from "styled-components";
import { MdSearch } from "react-icons/md";

interface InputComponentProps {
  width?: string;
  height?: string;
  borderRadius?: string;
}

const PrimaryInput = styled(Input)`
  width: ${(props) => props.width || "648px"};
  height: ${(props) => props.height || "61px"};
  // border-radius: ${({ theme }) => theme.Input.borderRadius}px !important;
  position: relative;
  border: 1px solid #dedede;
  font-size: 16px;
  line-height: 25.6px;
  padding-left: 20px !important;
  padding-right: 20px !important;
  font-family: Inter;
  font-weight: 600;
  box-shadow: none;

  .ant-input-prefix {
    margin-right: 10px;
  }

  &::placeholder {
    color: #bfbfbf;
  }
`;

const InputComponent: React.FC<InputComponentProps> = ({
  width,
  height,
  borderRadius,
}) => {
  return (
    <PrimaryInput
      width={width}
      height={height}
      border-radius={borderRadius}
      prefix={<MdSearch size={24} />}
      placeholder="Search by Model or Artist name"
    />
  );
};

export default InputComponent;
