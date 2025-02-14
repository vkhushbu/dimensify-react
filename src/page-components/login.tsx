"use client";
import { useState } from "react";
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
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {},
  });

  const { showMessage } = useMessage();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    setIsLoading(true);
    const { email, password } = data;
    try {
      const result = await login(email, password);
      if (result.token) {
        localStorage.setItem("authToken", result.token);
        showMessage("Login successfully.!");
        setIsAuthenticated(true);
        onClose();
      } else {
        showMessage(result.error ?? "Something went wrong", "error");
      }
    } catch {
      showMessage("An error occurred", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      // This is where the token is sent to your backend
      const response = await fetch('https://gen.dimensify.ai:78/api/v1/auth/google/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token: credentialResponse.credential
        })
      });
      
      const data = await response.json();
      if (data.token) {
        localStorage.setItem('authToken', data.token);
        setIsAuthenticated(true);
        onClose();
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <>
      <FlexBox $direction="column" $gap={10}>
        <StyledTitle level={3} margin="0" fontWeight={700}>
          Login
        </StyledTitle>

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
              onClick={() => showPage("forgot-password")}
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

          <div className="mt-3">
            <DividerLine variant="solid">or sign up with</DividerLine>
          </div>

          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => console.log('Login Failed')}
          />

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
              onClick={() => showPage("register")}
            >
              Sign Up Here
            </LinkButton>
          </FlexBox>
        </form>
      </FlexBox>
    </>
  );
};

export default Login;
