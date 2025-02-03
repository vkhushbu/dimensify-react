"use client";

import { message } from "antd";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm } from "react-hook-form";
import { login } from "@/services";
import { FlexBox, StyledParagraph, StyledTitle } from "@/components";
import { PrimaryButton, LinkButton } from "@/components/button";
import { FormTextFormField } from "@/components/form-elements";
import RightArrow from "@/icons/right-arrow";
import GoogleLogo from "@/icons/google";
import { DividerLine } from "@/components/divider";
import styled from "styled-components";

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
`

interface LoginProps {
  showPage: (
    page:
      | "login"
      | "register"
      | "change-password"
      | "forgot-password"
      | "edit-profile"
  ) => void;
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

const Login: React.FC<LoginProps> = ({ showPage }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {},
  });

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    const { email, password } = data;

    try {
      const result = await login(email, password);

      if (result.token) {
        message.success("Login successful!");
        localStorage.setItem("authToken", result.token);
        console.log(result.token);
      } else {
        message.error(result.error || "Invalid credentials");
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        message.error(`An error occurred: ${error.message}`);
      } else {
        message.error("An unexpected error occurred. Please try again.");
      }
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
            placeholder="hello@example.com"
            errors={errors.email}
          />

          <ForgotPasswordWrapper>
            <FormTextFormField<LoginFormValues>
              control={control}
              name="password"
              label="Password"
              type="password"
              placeholder=""
              errors={errors.password}
            />
            <ForgotPasswordLink type="link" onClick={() => showPage("forgot-password")}>
              Forgot Password
            </ForgotPasswordLink>
          </ForgotPasswordWrapper>

          <PrimaryButton
            htmlType="submit"
            size="large"
            block
            iconPosition="end"
            type="primary"
            icon={<RightArrow />}
          >
            Submit
          </PrimaryButton>

          <div className="mt-3">
            <DividerLine variant="solid">or sign up with</DividerLine>
          </div>

          <PrimaryButton
            block
            $borderColor="grey"
            iconPosition="start"
            icon={<GoogleLogo width={16} height={16} />}
          >
            Google
          </PrimaryButton>

          <FlexBox
            $direction="row"
            className="mt-3"
            $justify="center"
            $align="center"
          >
            <StyledParagraph align="center" $fontSize={"14px"}>
              Don’t have an Account?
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
          {/* <LinkButton type="link" onClick={() => showPage("edit-profile")}>
            Edit Profile
          </LinkButton> */}
        </form>
      </FlexBox>
    </>
  );
};

export default Login;
