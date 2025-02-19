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
import { signup, verifyEmail } from "@/services";
import RightArrow from "@/icons/right-arrow";
import { useMessage } from "@/context/message-context";
import { Input } from 'antd';

type RegisterFormValues = {
  email: string;
  password: string;
  confirmPassword: string;
};

interface RegisterProps {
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
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

const Register: React.FC<RegisterProps> = ({
  showPage,
  onClose,
  setIsAuthenticated,
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {},
  });

  const [isLoading, setIsLoading] = useState(false);
  const [verificationMode, setVerificationMode] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const { showMessage } = useMessage();

  useEffect(() => {
    setVerificationMode(false);
    setVerificationCode('');
    localStorage.removeItem('pendingVerification');
  }, []);

  const handleClose = () => {
    setVerificationMode(false);
    setVerificationCode('');
    localStorage.removeItem('pendingVerification');
    onClose();
  };

  const onSubmit: SubmitHandler<RegisterFormValues> = async (data) => {
    setIsLoading(true);
    const { email, password } = data;
    try {
      const response = await signup(email, password);

      if (response.verificationCode) {
        setVerificationMode(true);
        showMessage(
          "A verification code has been sent to your email. Please check your inbox.",
          "info"
        );
      } else if (response.error) {
        showMessage(response.error, "error");
      }
    } catch (error) {
      showMessage("Something went wrong!", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerification = () => {
    if (verifyEmail(verificationCode)) {
      console.log("Email verification successful - User is now logged in");
      showMessage("Email verified successfully!", "success");
      setIsAuthenticated(true);
      handleClose();
    } else {
      showMessage("Invalid verification code", "error");
    }
  };

  return (
    <>
      <FlexBox $direction="column" $gap={10}>
        <StyledTitle level={3} margin="0" fontWeight={700}>
          {verificationMode ? 'Email Verification' : 'Sign Up'}
        </StyledTitle>

        {verificationMode ? (
          <FlexBox $direction="column" $gap="16">
            <StyledParagraph>
              Please enter the 6-digit verification code sent to your email
            </StyledParagraph>
            <Input
              placeholder="Enter 6-digit code"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              maxLength={6}
              style={{ marginTop: '20px' }}
            />
            <PrimaryButton 
              onClick={handleVerification}
              loading={isLoading}
              disabled={verificationCode.length !== 6}
              block
              size="large"
            >
              Verify Email
            </PrimaryButton>
          </FlexBox>
        ) : (
          <>
            <StyledParagraph className="m-0">
              Create an account with dimensify
            </StyledParagraph>
            <form className="mt-2" onSubmit={handleSubmit(onSubmit)}>
              <FormTextFormField<RegisterFormValues>
                control={control}
                name="email"
                label="Email Address"
                errors={errors.email}
              />

              <FormTextFormField<RegisterFormValues>
                control={control}
                name="password"
                label="Password"
                type="password"
                errors={errors.password}
              />

              <FormTextFormField
                control={control}
                name="confirmPassword"
                label="Confirm Password"
                type="password"
                errors={errors.confirmPassword}
              />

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
                {isLoading ? "Signing Up..." : "Sign Up"}
              </PrimaryButton>

              <FlexBox
                $direction="row"
                className="mt-3"
                $justify="center"
                $align="center"
              >
                <StyledParagraph align="center" $fontSize={"14px"}>
                  Already have an Account?
                </StyledParagraph>

                <LinkButton
                  type="link"
                  $borderColor="white"
                  $padding={"0px 0px 0px 10px"}
                  onClick={() => showPage("login")}
                >
                  Login Here
                </LinkButton>
              </FlexBox>
            </form>
          </>
        )}
      </FlexBox>
    </>
  );
};

export default Register;
