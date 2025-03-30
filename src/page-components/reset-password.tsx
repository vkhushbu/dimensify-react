"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  FlexBox,
  LinkButton,
  PrimaryButton,
  StyledParagraph,
  StyledTitle,
} from "@/components";
import { SubmitHandler, useForm } from "react-hook-form";
import { FormTextFormField } from "@/components/form-elements";
import RightArrow from "@/icons/right-arrow";
import styled from "styled-components";
import { useMessage } from "@/context/message-context";
import { Alert } from 'antd';
import { API } from "@/utils";

const StyledAlert = styled(Alert)`
  margin: 16px 0;
  border-radius: 8px;
  
  .ant-alert-message {
    color: #ff4d4f;
    font-size: 14px;
  }
`;

type ResetPasswordFormValues = {
  newPassword: string;
  confirmPassword: string;
};

interface ResetPasswordProps {
  onClose: () => void;
  showPage: (page: "login" | "register" | "change-password" | "forgot-password" | "edit-profile") => void;
}

const validationSchema = yup.object().shape({
  newPassword: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("New password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('newPassword')], "Passwords must match")
    .required("Please confirm your password"),
});

const ResetPassword: React.FC<ResetPasswordProps> = ({ onClose, showPage }) => {
  const searchParams = useSearchParams();
  const { showMessage } = useMessage();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {},
  });

  useEffect(() => {
    const emailParam = searchParams.get('email');
    if (!emailParam) {
      showMessage("Invalid reset link", "error");
      onClose();
      return;
    }
    setEmail(emailParam);
  }, [searchParams, onClose, showMessage]);

  const onSubmit: SubmitHandler<ResetPasswordFormValues> = async (data) => {
    if (!email) return;
    
    setIsLoading(true);
    setErrorMessage(null);
    
    try {
      const response = await fetch(`${API.backendBase}/user/password/update?email=${email}&password=${data.newPassword}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      const result = await response.json();

      if (result.data.success) {
        showMessage("Password updated successfully!", "success");
        showPage("login");
        onClose();
      } else {
        setErrorMessage(result.error || "Failed to update password");
      }
    } catch (error) {
      setErrorMessage("An error occurred while updating your password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FlexBox $direction="column" $gap={10}>
      <StyledTitle level={3} margin="0" fontWeight={700}>
        Reset Password
      </StyledTitle>

      <StyledParagraph className="m-0">
        Please enter your new password below
      </StyledParagraph>

      {errorMessage && (
        <StyledAlert
          message={errorMessage}
          type="error"
          showIcon
          closable
          onClose={() => setErrorMessage(null)}
        />
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <FlexBox $direction="column" $gap={10}>
          <FormTextFormField<ResetPasswordFormValues>
            control={control}
            name="newPassword"
            label="New Password"
            type="password"
            errors={errors.newPassword}
          />

          <FormTextFormField<ResetPasswordFormValues>
            control={control}
            name="confirmPassword"
            label="Confirm Password"
            type="password"
            errors={errors.confirmPassword}
          />

          <PrimaryButton
            htmlType="submit"
            size="large"
            iconPosition="end"
            type="primary"
            icon={!isLoading ? <RightArrow /> : undefined}
            loading={isLoading}
            disabled={isLoading}
          >
            {isLoading ? "Updating..." : "Update Password"}
          </PrimaryButton>
        </FlexBox>
      </form>

      <LinkButton
        className="mt-3"
        block
        type="link"
        $borderColor="white"
        $padding={"0px 0px 0px 10px"}
        onClick={() => {
          showPage("login");
          onClose();
        }}
      >
        Back to Login
      </LinkButton>
    </FlexBox>
  );
};

export default ResetPassword; 