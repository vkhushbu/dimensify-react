"use client";

import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm } from "react-hook-form";
import { message } from "antd";
import { updateUserProfile } from "@/services";
import {
  FormDatePickerField,
  FormSelectionField,
  FormTextAreaFormField,
  FormTextFormField,
} from "@/components/form-elements";
import {
  FlexBox,
  LinkButton,
  PrimaryButton,
  StyledParagraph,
  StyledTitle,
} from "@/components";

type EditProfileFormValues = {
  username: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  addressLine1: string;
  addressLine2?: string;
  postalCode: string;
  city: string;
  state: string;
  country: string;
  dateOfBirth: Date;
  bio?: string;
};

interface EditProfileProps {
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
  username: yup.string().required("Username is required"),
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  phoneNumber: yup
    .string()
    .matches(/^\+?[1-9]\d{1,14}$/, "Phone number is invalid")
    .required("Phone number is required"),
  addressLine1: yup.string().required("Address line 1 is required"),
  postalCode: yup.string().required("Postal code is required"),
  city: yup.string().required("City is required"),
  state: yup.string().required("State is required"),
  country: yup.string().required("Country is required"),
  dateOfBirth: yup.date().required("Date of birth is required"),
  bio: yup.string().max(500, "Bio must be at most 500 characters"),
});

const EditProfile: React.FC<EditProfileProps> = ({ showPage }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EditProfileFormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {},
  });

  const onSubmit: SubmitHandler<EditProfileFormValues> = async (data) => {
    const formattedData = {
      ...data,
      dateOfBirth: data.dateOfBirth.toISOString(),
    };

    try {
      const result = await updateUserProfile(formattedData);

      if (result) {
        message.success("Profile updated successfully!");
        console.log("Server Response:", result);
      } else {
        message.error(result || "Unable to update profile. Please try again.");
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
          Edit Profile
        </StyledTitle>

        <StyledParagraph className="m-0">
          Update your profile details to use full features on Dimensify
        </StyledParagraph>
      </FlexBox>

      <form className="mt-2" onSubmit={handleSubmit(onSubmit)}>
        <FormTextFormField<EditProfileFormValues>
          control={control}
          name="username"
          label="Username"
          type="text"
          placeholder=""
          errors={errors.username}
        />

        <FormTextFormField<EditProfileFormValues>
          control={control}
          name="firstName"
          label="First Name"
          type="text"
          placeholder=""
          errors={errors.firstName}
        />

        <FormTextFormField<EditProfileFormValues>
          control={control}
          name="lastName"
          label="Last Name"
          type="text"
          placeholder=""
          errors={errors.lastName}
        />

        <FormTextFormField<EditProfileFormValues>
          control={control}
          name="phoneNumber"
          label="Phone Number"
          type="text"
          placeholder=""
          errors={errors.phoneNumber}
        />

        <FormTextFormField<EditProfileFormValues>
          control={control}
          name="addressLine1"
          label="Address"
          type="text"
          placeholder="Address Line 1"
          errors={errors.addressLine1}
        />

        <FormTextFormField<EditProfileFormValues>
          control={control}
          name="addressLine2"
          label=""
          type="text"
          placeholder="Address Line 2"
          errors={errors.addressLine2}
        />

        <FlexBox $direction="row" $gap={24}>
          <FormTextFormField<EditProfileFormValues>
            control={control}
            name="postalCode"
            label="Postal Code"
            type="text"
            placeholder=""
            errors={errors.postalCode}
          />

          <FormSelectionField<EditProfileFormValues>
            control={control}
            name="city"
            label="City"
            defaultValue="US"
            options={[
              { value: "US", label: "United States" },
              { value: "CA", label: "Canada" },
              { value: "UK", label: "United Kingdom" },
            ]}
            placeholder="Select City"
            errors={errors.city}
          />
        </FlexBox>

        <FlexBox $direction="row" $gap={24}>
          <FormSelectionField<EditProfileFormValues>
            control={control}
            name="state"
            label="State"
            defaultValue="US"
            options={[
              { value: "US", label: "United States" },
              { value: "CA", label: "Canada" },
              { value: "UK", label: "United Kingdom" },
            ]}
            placeholder="Select State"
            errors={errors.state}
          />

          <FormSelectionField<EditProfileFormValues>
            control={control}
            name="country"
            label="Country"
            defaultValue="US"
            options={[
              { value: "US", label: "United States" },
              { value: "CA", label: "Canada" },
              { value: "UK", label: "United Kingdom" },
            ]}
            placeholder="Select Country"
            errors={errors.country}
          />
        </FlexBox>

        <FormDatePickerField<EditProfileFormValues>
          control={control}
          name="dateOfBirth"
          label="Date of Birth"
          placeholder="Select date of birth"
          errors={errors.dateOfBirth}
        />

        <FormTextAreaFormField<EditProfileFormValues>
          control={control}
          name="bio"
          label="Bio"
          type="text"
          placeholder="Write a bio"
          errors={errors.bio}
        />

        <PrimaryButton
          htmlType="submit"
          size="large"
          block
          iconPosition="end"
          type="primary"
        >
          Update
        </PrimaryButton>

        <LinkButton
          type="link"
          $borderColor="white"
          $padding={"0px 0px 0px 10px"}
          onClick={() => showPage("login")}
        >
          Login Here
        </LinkButton>
      </form>
    </>
  );
};

export default EditProfile;
