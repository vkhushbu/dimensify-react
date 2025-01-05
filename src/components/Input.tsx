"use client";

import { Input } from "antd";
import styled from "styled-components";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { MdRemoveRedEye } from "react-icons/md";
import { useState } from "react";
import { StyledParagraph } from "./Typography";

interface InputComponentProps {
  name: string;
  width?: string;
  height?: string;
  placeholder?: string;
  borderRadius?: string;
  prefixIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
  type?: string;
  control: Control;
  defaultValue?: string;
  required?: boolean;
  errors?: FieldErrors;
  hint?: string;
  label?: string;
}

const CustomInputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const InputWrapper = styled.div`
  margin-bottom: 8px;
  width: 100%;
`;

const PasswordToggle = styled.div`
  position: absolute;
  right: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
`;

const ErrorMessage = styled.div`
  color: #ff4d4f;
  font-size: 12px;
  margin-top: 4px;
`;

export const CustomInput = styled(Input)<{ borderRadius?: string }>`
  padding: 10px;
  position: relative;
  border: 1px solid #dedede;
  font-size: 16px;
  line-height: 25.6px;
  padding-left: 20px !important;
  padding-right: 20px !important;
  font-family: Inter;
  font-weight: 600;
  box-shadow: none;
  border-radius: ${(props) => props.borderRadius || "20px"};
  width: ${(props) => props.width || "648px"};
  height: ${(props) => props.height || "61px"};
  border-radius: ${(props) => props.borderRadius || "20px"};

  .ant-input-prefix {
    margin-right: 10px;
  }

  &:focus {
    border-color: ${({ theme }) => theme.input.focusBorder};
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
  }

  &::placeholder {
    color: #bfbfbf;
  }
`;

const InputComponent: React.FC<InputComponentProps> = ({
  control,
  name,
  defaultValue = "",
  errors,
  width,
  height,
  placeholder,
  borderRadius,
  prefixIcon,
  suffixIcon,
  type,
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const isPassword = type === "password";

  return (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue}
      render={({ field }) => (
        <InputWrapper>
          {rest.label && (
            <StyledParagraph className="mb-1">{rest.label}</StyledParagraph>
          )}
          <CustomInputWrapper>
            <CustomInput
              width={width}
              height={height}
              borderRadius={borderRadius}
              prefix={prefixIcon}
              suffix={suffixIcon}
              placeholder={placeholder}
              value={field.value ?? ""}
              type={isPassword && showPassword ? "text" : type}
              onChange={(e) => field.onChange(e.target.value)}
              {...rest}
            />
            {isPassword && (
              <PasswordToggle onClick={togglePasswordVisibility}>
                {showPassword ? (
                  <MdRemoveRedEye size={20} />
                ) : (
                  <MdRemoveRedEye size={20} />
                )}
              </PasswordToggle>
            )}
          </CustomInputWrapper>

          <ErrorMessage>
            {errors?.[name] && typeof errors[name]?.message === "string"}?
          </ErrorMessage>
        </InputWrapper>
      )}
    />
  );
};

export default InputComponent;
