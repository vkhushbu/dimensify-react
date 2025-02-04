"use client";
import { useState } from "react";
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
import { register } from "@/services";
import RightArrow from "@/icons/right-arrow";
import { useMessage } from "@/context/message-context";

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
  const { showMessage } = useMessage();

  const onSubmit: SubmitHandler<RegisterFormValues> = async (data) => {
    setIsLoading(true); // Show loader

    const { email, password, confirmPassword } = data;
    try {
      const result = await register(email, password, confirmPassword);

      if (result.token) {
        showMessage("Registration successful!");
        setIsAuthenticated(true);
        onClose();
        localStorage.setItem("authToken", result.token);
      } else {
        showMessage(result.error || "Something went wrong", "error");
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        showMessage(`An error occurred: ${error.message}`, "error");
      } else {
        showMessage("An unexpected error occurred. Please try again.", "error");
      }
    } finally {
      setIsLoading(false);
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
            loading={isLoading} // Show loader inside button
            disabled={isLoading} // Disable button while loading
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
      </FlexBox>
    </>
  );
};

export default Register;
