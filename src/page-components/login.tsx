"use client";

import { message } from "antd";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm } from "react-hook-form";
import { login } from "@/services";
import {
  FlexBox,
  StyledParagraph,
  StyledTitle,
} from "@/components";
import { PrimaryButton, LinkButton } from "@/components/button";
import { FormTextFormField } from "@/components/form-elements";
import { MdArrowForward } from "react-icons/md";

type LoginFormValues = {
  email: string;
  password: string;
};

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

const Login: React.FC<unknown> = () => {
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
        // onClose();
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
      </FlexBox>

      <form onSubmit={handleSubmit(onSubmit)}>
        <FlexBox $direction="column" $gap={10}>
          <FormTextFormField<LoginFormValues>
            control={control}
            name="email"
            label="Email Address"
            placeholder="hello@example.com"
            errors={errors.email}
          />

          <FlexBox
            $direction="row"
            $gap={10}
            $justify="space-between"
            $align="baseline"
          >
            <FormTextFormField<LoginFormValues>
              control={control}
              name="password"
              label="Password"
              type="password"
              placeholder=""
              errors={errors.password}
            />
            <LinkButton type="link">
              Forgot Password
            </LinkButton>
          </FlexBox>

          <PrimaryButton
            htmlType="submit"
            size="large"
            icon={<MdArrowForward size={18} />}
            iconPosition="end"
            type="primary"
          >
            Submit
          </PrimaryButton>
        </FlexBox>
      </form>
    </>
  );
};

export default Login;
