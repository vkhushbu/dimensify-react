"use client";

import { message } from "antd";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  FlexBox,
  PrimaryButton,
  StyledParagraph,
  StyledTitle,
} from "@/components";
import { SubmitHandler, useForm } from "react-hook-form";
import { MdArrowForward } from "react-icons/md";
import { FormTextFormField } from "@/components/form-elements";
import { register } from "@/services";

type RegisterFormValues = {
  email: string;
  password: string;
  confirmPassword: string;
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
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

const Register: React.FC<unknown> = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {},
  });

  const onSubmit: SubmitHandler<RegisterFormValues> = async (data) => {
    const { email, password, confirmPassword } = data;

    try {
      const result = await register(email, password, confirmPassword);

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
          Sign Up
        </StyledTitle>

        <StyledParagraph className="m-0">
          Create an account with dimensify
        </StyledParagraph>
      </FlexBox>

      <form onSubmit={handleSubmit(onSubmit)}>
        <FlexBox $direction="column" $gap={10}>
          <FormTextFormField<RegisterFormValues>
            control={control}
            name="email"
            label="Email Address"
            placeholder="hello@example.c"
            errors={errors.email}
          />

          <FormTextFormField<RegisterFormValues>
            control={control}
            name="password"
            label="Password"
            type="password"
            placeholder=""
            errors={errors.password}
          />

          <FormTextFormField
            control={control}
            name="confirmPassword"
            label="Confirm Password"
            type="password"
            placeholder="Re-enter your password"
            errors={errors.confirmPassword}
          />

          <PrimaryButton
            htmlType="submit"
            size="large"
            icon={<MdArrowForward size={18} />}
            iconPosition="end"
            type="primary"
          >
            Sign Up
          </PrimaryButton>
        </FlexBox>
      </form>
    </>
  );
};

export default Register;
