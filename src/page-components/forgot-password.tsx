"use client";

import { useState, useEffect } from "react";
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
import emailjs from 'emailjs-com';

const StyledAlert = styled(Alert)`
  margin: 16px 0;
  border-radius: 8px;
  
  .ant-alert-message {
    color: #ff4d4f;
    font-size: 14px;
  }
`;

type ForgotPasswordFormValues = {
  email: string;
};

interface ForgotPasswordProps {
  showPage: (
    page: "login" | "register" | "change-password" | "forgot-password" | "edit-profile"
  ) => void;
}

const validationSchema = yup.object().shape({
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
});

const EMAIL_CONFIG = {
  SERVICE_ID: 'service_aslv19p',
  TEMPLATE_ID: 'template_f1a6wxd',
  PUBLIC_KEY: '1oifT7utFozYrkU7e'
};

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ showPage }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {},
  });

  const { showMessage } = useMessage();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onSubmit: SubmitHandler<ForgotPasswordFormValues> = async (data) => {
    setIsLoading(true);
    setErrorMessage(null);
    const { email } = data;

    try {
      // First check if user exists
      const userExistsResponse = await fetch(`${API.backendBase}/user/exists?email=${email}`);
      const userExistsData = await userExistsResponse.json();

      if (!userExistsData.data.success) {
        setErrorMessage("User does not exist");
        return;
      }

      // Generate reset token
      const resetToken = Math.floor(100000 + Math.random() * 900000).toString();
      
      // Store reset token in localStorage
      localStorage.setItem('passwordReset', JSON.stringify({ email, resetToken }));

      // Send reset email using EmailJS
      await emailjs.send(
        EMAIL_CONFIG.SERVICE_ID,
        EMAIL_CONFIG.TEMPLATE_ID,
        {
          to_name: email,
          to_email: email,
          from_email: "info@dimensify.ai",
          from_name: "Dimensify",
          subject: "Password Reset Request",
          message: `Hello,

Your password reset code is: ${resetToken}

This code will expire in 10 minutes. If you didn't request this reset, please ignore this email.

Click here to reset your password: ${window.location.origin}/reset-password?email=${email}

Best regards,
Dimensify Team`
        },
        EMAIL_CONFIG.PUBLIC_KEY
      );

      showMessage("Password reset instructions sent to your email", "success");
      showPage("login");
    } catch (error) {
      console.error('Error:', error);
      setErrorMessage("Failed to send reset instructions. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <FlexBox $direction="column" $gap={10}>
        <StyledTitle level={3} margin="0" fontWeight={700}>
          Forgot Password?
        </StyledTitle>

        <StyledParagraph className="m-0">
          Please enter the email you use to sign in to Dimensify. You will get
          the reset link to the registered email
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
            <FormTextFormField<ForgotPasswordFormValues>
              control={control}
              name="email"
              label="Email Address"
              placeholder="hello@example.com"
              errors={errors.email}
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
              {isLoading ? "Sending..." : "Request Password Reset"}
            </PrimaryButton>
          </FlexBox>
        </form>

        <LinkButton
          className="mt-3"
          block
          type="link"
          $borderColor="white"
          $padding={"0px 0px 0px 10px"}
          onClick={() => showPage("login")}
        >
          Back to Login
        </LinkButton>
      </FlexBox>
    </>
  );
};

export default ForgotPassword;
