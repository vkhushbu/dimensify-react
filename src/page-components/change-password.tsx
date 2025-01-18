"use client";

import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  FlexBox,
  LinkButton,
  PrimaryButton,
  StyledParagraph,
  StyledTitle,
} from "@/components";
import { FormTextFormField } from "@/components/form-elements";
import RightArrow from "@/icons/right-arrow";
import { SubmitHandler, useForm } from "react-hook-form";
import { message } from "antd";
import { changePassword } from "@/services";

type ChangePasswordFormValues = {
  newPassword: string;
  confirmPassword: string;
};

interface ChangePasswordProps {
  showPage: (
    page: "login" | "register" | "change-password" | "forgot-password" | "edit-profile"
  ) => void;
}

const validationSchema = yup.object().shape({
  newPassword: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("newPassword")], "Passwords must match")
    .required("Confirm password is required"),
});

const ChangePassword: React.FC<ChangePasswordProps> = ({ showPage }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {},
  });

  const onSubmit: SubmitHandler<ChangePasswordFormValues> = async (data) => {
    const { newPassword, confirmPassword } = data;

    try {
      const result = await changePassword(newPassword, confirmPassword);

      if (result) {
        message.success("Password changed successfully!");
        console.log("Server Response:", result);
      } else {
        message.error(result || "Unable to change password. Please try again.");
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
          Create New Password
        </StyledTitle>

        <StyledParagraph className="m-0">Create new password</StyledParagraph>
      </FlexBox>

      <form className="mt-2" onSubmit={handleSubmit(onSubmit)}>
        <FormTextFormField<ChangePasswordFormValues>
          control={control}
          name="newPassword"
          label="New Password"
          type="password"
          placeholder=""
          errors={errors.newPassword}
        />

        <FormTextFormField
          control={control}
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          placeholder=""
          errors={errors.confirmPassword}
        />

        <PrimaryButton
          htmlType="submit"
          size="large"
          block
          iconPosition="end"
          type="primary"
          icon={<RightArrow />}
        >
          Sign Up
        </PrimaryButton>

        <FlexBox
          $direction="row"
          className="mt-3"
          $justify="center"
          $align="center"
        >
          <LinkButton
            type="link"
            $borderColor="white"
            $padding={"0px 0px 0px 10px"}
            onClick={() => showPage("login")}
          >
            Back to Sign In
          </LinkButton>
        </FlexBox>
      </form>
    </>
  );
};

export default ChangePassword;
