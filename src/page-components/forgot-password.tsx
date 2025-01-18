"use client";

import { message } from "antd";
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
import { forgotPassword } from "@/services";
import RightArrow from "@/icons/right-arrow";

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

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ showPage }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {},
  });

  const onSubmit: SubmitHandler<ForgotPasswordFormValues> = async (data) => {
    const { email } = data;

    try {
      const result = await forgotPassword(email);

      if (result.success) {
        message.success("Password reset link sent to your email.");
      } else {
        message.error(result.error || "Unable to send reset link.");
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
          Forgot Password?
        </StyledTitle>

        <StyledParagraph className="m-0">
          Please enter the email you use to sign in to Dimensify. You will get
          the reset link to the registerd email
        </StyledParagraph>
      </FlexBox>

      <form onSubmit={handleSubmit(onSubmit)}>
        <FlexBox $direction="column" $gap={10}>
          <FormTextFormField<ForgotPasswordFormValues>
            control={control}
            name="email"
            label="Email Address"
            placeholder="hello@example.c"
            errors={errors.email}
          />

          <PrimaryButton
            htmlType="submit"
            size="large"
            iconPosition="end"
            type="primary"
            icon={<RightArrow />}
          >
            Request Password Reset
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
        Login Here
      </LinkButton>
    </>
  );
};

export default ForgotPassword;
