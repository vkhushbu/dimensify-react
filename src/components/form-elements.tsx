import React, { useState } from "react";
import styled from "styled-components";
import {
  Control,
  Controller,
  FieldError,
  FieldValues,
  Path,
} from "react-hook-form";
import { Input, Checkbox, Select, DatePicker } from "antd";
import { Dayjs } from "dayjs";

const { TextArea } = Input;

interface CustomInputProps {
  $color?: string;
  $height?: string | number;
  $width?: string | number;
  $borderRadius?: string | number;
  $fontSize?: string | number;
  $fontWeight?: string | number;
}
interface CustomTextAreaProps {
  $color?: string;
  $height?: string | number;
  $width?: string | number;
  $borderRadius?: string | number;
  $fontSize?: string | number;
  $fontWeight?: string | number;
}

interface CustomSelectProps {
  $color?: string;
  $height?: string | number;
  $width?: string | number;
  $borderRadius?: string | number;
  $fontSize?: string | number;
  $fontWeight?: string | number;
}
interface CustomDatePickerProps {
  $color?: string;
  $height?: string | number;
  $width?: string | number;
  $borderRadius?: string | number;
  $fontSize?: string | number;
  $fontWeight?: string | number;
}

interface InputLabelProps {
  $color?: string;
  $fontSize?: string | number;
  $lineHeight?: string | number;
  $fontWeight?: string | number;
}

// Styled Components
export const InputWrapper = styled.div`
  margin-bottom: 24px;
  width: 100%;
`;

const ErrorMessage = styled.div`
  color: #ff4d4f;
  font-size: 12px;
  margin-top: 4px;
`;

const PasswordToggle = styled.div`
  position: absolute;
  cursor: pointer;
  top: 53%;
  right: 10px;
  transform: translate(-50%, -50%);
`;

// const CalendarIcon = styled.div`
//   position: absolute;
//   cursor: pointer;
//   top: 53%;
//   right: 10px;
//   transform: translate(-50%, -50%);
// `;

export const InputLabel = styled.label<InputLabelProps>`
  font-family: Inter;
  font-size: ${({ $fontSize }) => ($fontSize ? `${$fontSize}px` : "14px")};
  font-weight: ${({ $fontWeight }) => $fontWeight || 500};
  line-height: ${({ $lineHeight }) => $lineHeight || "16.94px"};
  color: ${({ $color }) => $color || "#181818"} !important;
`;

export const CustomInput = styled(Input)<CustomInputProps>`
  padding: 10px;
  position: relative;
  border: 1.5px solid ${({ $color }) => $color || "#dedede"} !important;
  font-size: ${({ $fontSize }) => ($fontSize ? `${$fontSize}px` : "16px")};
  font-weight: ${({ $fontWeight }) => $fontWeight || 600};
  color: ${({ $color }) => $color || "#181818"} !important;
  line-height: 25.6px;
  padding-left: 20px !important;
  padding-right: 20px !important;
  font-family: Inter;
  box-shadow: none;
  border-radius: ${({ $borderRadius }) =>
    $borderRadius ? `${$borderRadius}px` : "10px"};
  height: ${({ $height }) => ($height ? `${$height}px` : "50px")};
  width: ${({ $width }) => ($width ? `${$width}px` : "100%")};
  width: 100%;
  .ant-input-prefix {
    margin-right: 10px;
  }

  &:focus {
    border-color: ${({ theme }) => theme.components.Input.hoverBorderColor};
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
  }

  &::placeholder {
    font-size: ${({ $fontSize }) => ($fontSize ? `${$fontSize}px` : "14px")};
    font-weight: ${({ $fontWeight }) => $fontWeight || 400};
    line-height: 16.94px;
    color: ${({ $color }) => $color || "#181818"} !important;
  }
`;

export const CustomTextArea = styled(TextArea)<CustomTextAreaProps>`
  padding: 10px;
  position: relative;
  border: 1.5px solid ${({ $color }) => $color || "#dedede"} !important;
  font-size: ${({ $fontSize }) => ($fontSize ? `${$fontSize}px` : "16px")};
  font-weight: ${({ $fontWeight }) => $fontWeight || 600};
  color: ${({ $color }) => $color || "#181818"} !important;
  line-height: 25.6px;
  padding-left: 20px !important;
  padding-right: 20px !important;
  font-family: Inter;
  box-shadow: none;
  border-radius: ${({ $borderRadius }) =>
    $borderRadius ? `${$borderRadius}px` : "10px"};
  height: ${({ $height }) => ($height ? `${$height}px` : "auto")};
  width: ${({ $width }) => ($width ? `${$width}px` : "100%")};

  &:focus {
    border-color: ${({ theme }) => theme.components.Input.hoverBorderColor};
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
  }

  &::placeholder {
    font-size: ${({ $fontSize }) => ($fontSize ? `${$fontSize}px` : "14px")};
    font-weight: ${({ $fontWeight }) => $fontWeight || 400};
    line-height: 16.94px;
    color: ${({ $color }) => $color || "#181818"} !important;
  }
`;

// Common Props Interface
interface CommonFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>; // Ensures name matches a valid key in TFieldValues
  defaultValue?: TFieldValues[Path<TFieldValues>];
  placeholder?: string;
  required?: boolean;
  errors?: FieldError | undefined;
  hint?: string;
  label?: string;
  description?: React.ReactNode;
}

// Input Field Props Interface
interface InputFieldProps<TFieldValues extends FieldValues>
  extends CommonFieldProps<TFieldValues> {
  type?: string;
  rows?: number;
}

// Select Field Props Interface
interface SelectFieldProps<TFieldValues extends FieldValues>
  extends CommonFieldProps<TFieldValues> {
  options: { label: string; value: string | number }[];
  onChange?: (value: unknown) => void;
  mode?: "multiple" | "tags";
}

// Date Field Props Interface
interface DateFieldProps<TFieldValues extends FieldValues>
  extends CommonFieldProps<TFieldValues> {
  onChange?: (value: Dayjs | null) => void;
}

// Checkbox Field Props Interface
interface CheckboxFieldProps<TFieldValues extends FieldValues>
  extends CommonFieldProps<TFieldValues> {
  tooltip?: string;
}

// Input Field Component
export const FormTextFormField = <TFieldValues extends FieldValues>({
  control,
  name,
  defaultValue,
  placeholder,
  errors,
  type,
  label,
  hint,
}: InputFieldProps<TFieldValues>) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  const isPassword = type === "password";

  return (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue as TFieldValues[Path<TFieldValues>]}
      render={({ field }) => (
        <InputWrapper>
          {label && <InputLabel className="label">{label}</InputLabel>}
          <div style={{ position: "relative" }}>
            <CustomInput
              placeholder={placeholder}
              type={isPassword && showPassword ? "text" : type}
              {...field}
            />
            {isPassword && (
              <PasswordToggle onClick={togglePasswordVisibility}>
                {showPassword ? (
                  <EyeShape width={20} height={20} />
                ) : (
                  <EyeSlashShape width={20} height={20} />
                )}
              </PasswordToggle>
            )}
          </div>
          {errors && <ErrorMessage>{errors.message || hint}</ErrorMessage>}
        </InputWrapper>
      )}
    />
  );
};

// Text Area Field Component
export const FormTextAreaFormField = <TFieldValues extends FieldValues>({
  control,
  name,
  defaultValue,
  placeholder,
  errors,
  label,
  hint,
}: InputFieldProps<TFieldValues>) => (
  <Controller
    control={control}
    name={name}
    defaultValue={defaultValue as TFieldValues[Path<TFieldValues>]}
    render={({ field }) => (
      <InputWrapper>
        {label && <InputLabel className="label">{label}</InputLabel>}
        <div className="mt-2">
          <CustomTextArea rows={4} placeholder={placeholder} {...field} />
          {errors && <ErrorMessage>{errors.message || hint}</ErrorMessage>}
        </div>
      </InputWrapper>
    )}
  />
);

const CustomSelect = styled(Select)<CustomSelectProps>`
  font-size: ${({ $fontSize }) => ($fontSize ? `${$fontSize}px` : "16px")};
  font-weight: ${({ $fontWeight }) => $fontWeight || 600};
  color: ${({ $color }) => $color || "#181818"} !important;
  line-height: 25.6px;
  font-family: Inter;
  box-shadow: none;
  height: ${({ $height }) => ($height ? `${$height}px` : "auto")};
  width: ${({ $width }) => ($width ? `${$width}px` : "100%")};

  &::placeholder {
    font-size: ${({ $fontSize }) => ($fontSize ? `${$fontSize}px` : "14px")};
    font-weight: ${({ $fontWeight }) => $fontWeight || 400};
    line-height: 16.94px;
    color: ${({ $color }) => $color || "#181818"} !important;
  }

  .ant-select-selector {
    padding: 10px 20px !important;
    border-radius: ${({ $borderRadius }) =>
      $borderRadius ? `${$borderRadius}px` : "10px"};
    border: none;
  }

  .ant-select-dropdown {
    border-radius: ${({ $borderRadius }) =>
      $borderRadius ? `${$borderRadius}px` : "10px"};
    box-shadow: none;
  }
`;

// Select Field Component
export const FormSelectionField = <TFieldValues extends FieldValues>({
  control,
  name,
  defaultValue,
  placeholder = "Select",
  options,
  errors,
  onChange,
  mode,
  label,
  hint,
}: SelectFieldProps<TFieldValues>) => (
  <Controller
    control={control}
    name={name}
    defaultValue={defaultValue as TFieldValues[Path<TFieldValues>]}
    render={({ field }) => (
      <InputWrapper>
        <FlexBox $direction="column">
          {label && <InputLabel>{label}</InputLabel>}
          <CustomSelect
            {...field}
            mode={mode}
            placeholder={placeholder}
            options={options}
            onChange={(value) => {
              field.onChange(value);
              if (onChange) onChange(value);
            }}
          />
          {errors && <ErrorMessage>{errors.message || hint}</ErrorMessage>}
        </FlexBox>
      </InputWrapper>
    )}
  />
);

export const CustomCheckbox = styled(Checkbox)``;

// Checkbox Field Component
export const FormCheckboxFormField = <TFieldValues extends FieldValues>({
  control,
  name,
  defaultValue,
  placeholder,
  errors,
  label,
  description,
}: CheckboxFieldProps<TFieldValues>) => (
  <Controller
    control={control}
    name={name}
    defaultValue={defaultValue as TFieldValues[Path<TFieldValues>]}
    render={({ field }) => (
      <InputWrapper>
        {label && <label>{label}</label>}
        <CustomCheckbox
          {...field}
          checked={field.value || false}
          onChange={(e) => field.onChange(e.target.checked)}
        >
          {placeholder}
          {description}
        </CustomCheckbox>
        {errors && <ErrorMessage>{errors.message}</ErrorMessage>}
      </InputWrapper>
    )}
  />
);

export const CustomDatePicker = styled(DatePicker)<CustomDatePickerProps>`
  padding: 10px;
  position: relative;
  border: 1.5px solid ${({ $color }) => $color || "#dedede"} !important;
  font-size: ${({ $fontSize }) => ($fontSize ? `${$fontSize}px` : "16px")};
  font-weight: ${({ $fontWeight }) => $fontWeight || 600};
  color: ${({ $color }) => $color || "#181818"} !important;
  line-height: 25.6px;
  padding-left: 20px !important;
  padding-right: 20px !important;
  font-family: Inter;
  box-shadow: none;
  border-radius: ${({ $borderRadius }) =>
    $borderRadius ? `${$borderRadius}px` : "10px"};
  height: ${({ $height }) => ($height ? `${$height}px` : "50px")};
  width: ${({ $width }) => ($width ? `${$width}px` : "100%")};
  width: 100%;
  .ant-input-prefix {
    margin-right: 10px;
  }

  &:focus {
    border-color: ${({ theme }) => theme.components.Input.hoverBorderColor};
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
  }

  &::placeholder {
    font-size: ${({ $fontSize }) => ($fontSize ? `${$fontSize}px` : "14px")};
    font-weight: ${({ $fontWeight }) => $fontWeight || 400};
    line-height: 16.94px;
    color: ${({ $color }) => $color || "#181818"} !important;
  }
`;

// Date Picker Field Component
export const FormDatePickerField = <TFieldValues extends FieldValues>({
  control,
  name,
  defaultValue,
  placeholder = "Select a date",
  errors,
  label,
  hint,
}: DateFieldProps<TFieldValues>) => (
  <Controller
    control={control}
    name={name}
    defaultValue={defaultValue as TFieldValues[Path<TFieldValues>]}
    render={({ field }) => (
      <InputWrapper>
        <FlexBox $direction="column">
          {label && <InputLabel>{label}</InputLabel>}
          <CustomDatePicker
            {...field}
            placeholder={placeholder}
            onChange={(value) => field.onChange(value)}
            prefix={<Calendar width={20} height={20} />}
          />
          {errors && <ErrorMessage>{errors.message || hint}</ErrorMessage>}
        </FlexBox>
      </InputWrapper>
    )}
  />
);

import { Radio } from "antd";
import { FlexBox } from "./flexbox";
import EyeShape from "@/icons/eye-shape";
import EyeSlashShape from "@/icons/eye-slash-shape";
import Calendar from "@/icons/calendar";

// Radio Field Props Interface
interface RadioFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  options: { label: string; value: string | number }[];
  defaultValue?: TFieldValues[Path<TFieldValues>];
  placeholder?: string;
  errors?: FieldError | undefined;
  label?: string;
  hint?: string;
}

// FormRadioField Component
export const FormRadioField = <TFieldValues extends FieldValues>({
  control,
  name,
  options,
  defaultValue,
  errors,
  label,
  hint,
}: RadioFieldProps<TFieldValues>) => (
  <Controller
    control={control}
    name={name}
    defaultValue={defaultValue as TFieldValues[Path<TFieldValues>]}
    render={({ field }) => (
      <InputWrapper>
        <FlexBox $direction="column">
          {label && <label>{label}</label>}
          <div className="mt-2">
            <Radio.Group
              {...field}
              options={options}
              onChange={(e) => field.onChange(e.target.value)}
            />
            {errors && <ErrorMessage>{errors.message || hint}</ErrorMessage>}
          </div>
        </FlexBox>
      </InputWrapper>
    )}
  />
);
