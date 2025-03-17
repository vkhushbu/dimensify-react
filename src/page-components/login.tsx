"use client";
import { useState, useEffect } from "react";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm } from "react-hook-form";
import { login } from "@/services";
import { FlexBox, StyledParagraph, StyledTitle } from "@/components";
import { PrimaryButton, LinkButton } from "@/components/Button";
import { FormTextFormField } from "@/components/form-elements";
import RightArrow from "@/icons/right-arrow";
import styled from "styled-components";
import { useMessage } from "@/context/message-context";
import GoogleLogo from "@/icons/google";
import { DividerLine } from "@/components";
import { GoogleLogin } from '@react-oauth/google';
import { API } from "@/utils/api-constants";
import { Alert } from 'antd';

type LoginFormValues = {
  email: string;
  password: string;
};

const ForgotPasswordWrapper = styled.div`
  position: relative;
`;

const ForgotPasswordLink = styled(LinkButton)`
  position: absolute;
  right: 0px;
  top: -10px;
`;

const StyledAlert = styled(Alert)`
  margin: 16px 0;
  border-radius: 8px;
  
  .ant-alert-message {
    color: #ff4d4f;
    font-size: 14px;
  }
`;

interface LoginProps {
  showPage: (
    page:
      | "login"
      | "register"
      | "change-password"
      | "forgot-password"
      | "edit-profile"
  ) => void;
  onClose: () => void;
  setIsAuthenticated: (value: boolean) => void;
}

const validationSchema = yup.object().shape({
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const Login: React.FC<LoginProps> = ({ showPage, onClose, setIsAuthenticated }) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {},
  });

  const { showMessage } = useMessage();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setErrorMessage(null);
    reset();
    return () => {
      setErrorMessage(null);
      reset();
    };
  }, [reset]);

  const handleShowPage = (page: "login" | "register" | "change-password" | "forgot-password" | "edit-profile") => {
    setErrorMessage(null);
    reset();
    showPage(page);
  };

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    setIsLoading(true);
    const { email, password } = data;
    try {
      const result = await login(email, password);
      if (result.token) {
        localStorage.setItem("authToken", result.token);
        setErrorMessage(null);
        showMessage("Login successfully.!");
        setIsAuthenticated(true);
        onClose();
      } else {
        setErrorMessage(result.error ?? "Invalid credentials. Please try again.");
      }
    } catch {
      setErrorMessage("An error occurred during login. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    setErrorMessage(null);
    reset();
    try {
      const response = await fetch(API.GOOGLE_VERIFY, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token: credentialResponse.credential
        })
      });
      
      const data = await response.json();
      console.log('Google auth response:', data);

      if (data.token) {
        localStorage.setItem('authToken', data.token);
        setIsAuthenticated(true);
        setErrorMessage(null);
        onClose();
      } else {
        console.error('Google auth failed:', data);
        setErrorMessage(data.error || "Google login failed");
      }
    } catch (error) {
      console.error('Google auth error:', error);
      setErrorMessage("An error occurred during Google login");
    }
  };

  return (
    <>
      <FlexBox $direction="column" $gap={10}>
        <StyledTitle level={3} margin="0" fontWeight={700}>
          Login
        </StyledTitle>

        {errorMessage && (
          <StyledAlert
            message={errorMessage}
            type="error"
            showIcon
            closable
            onClose={() => setErrorMessage(null)}
          />
        )}

        <StyledParagraph className="m-0">
          Welcome back. Enter your credentials to access your account
        </StyledParagraph>

        <form className="mt-2" onSubmit={handleSubmit(onSubmit)}>
          <FormTextFormField<LoginFormValues>
            control={control}
            name="email"
            label="Email Address"
            errors={errors.email}
          />

          <ForgotPasswordWrapper>
            <FormTextFormField<LoginFormValues>
              control={control}
              name="password"
              label="Password"
              type="password"
              errors={errors.password}
            />
            <ForgotPasswordLink
              type="link"
              onClick={() => handleShowPage("forgot-password")}
            >
              Forgot Password
            </ForgotPasswordLink>
          </ForgotPasswordWrapper>

          <PrimaryButton
            htmlType="submit"
            size="large"
            block
            iconPosition="end"
            type="primary"
            icon={!isLoading ? <RightArrow /> : undefined}
            loading={isLoading}
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Submit"}
          </PrimaryButton>

          <FlexBox
            $direction="row"
            className="mt-3"
            $justify="center"
            $align="center"
          >
            <StyledParagraph align="center" $fontSize={"14px"}>
              Don&apos;t have an Account?
            </StyledParagraph>

            <LinkButton
              type="link"
              $borderColor="white"
              $padding={"0px 0px 0px 10px"}
              onClick={() => handleShowPage("register")}
            >
              Sign Up Here
            </LinkButton>
          </FlexBox>

          <div className="mt-3">
            <DividerLine variant="solid">or sign up with</DividerLine>
          </div>

          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => {
              // Silently handle error
              return;
            }}
            useOneTap
          />
        </form>
      </FlexBox>
    </>
  );
};

export default Login;
