"use client";

import { Drawer } from "antd";
import { StyledParagraph } from "./typography";
import { PrimaryButton } from "./button";
import Login from "@/page-components/login";
import Facebook from "@/icons/facebook";
import Apple from "@/icons/apple";
import GoogleLogo from "@/icons/google";
import { FlexBox } from "./flexbox";
interface AuthSidebarProps {
  open: boolean;
  onClose: () => void;
}

const AuthSidebar: React.FC<AuthSidebarProps> = ({ open, onClose }) => {
  return (
    <Drawer
      title=""
      placement="right"
      width={521}
      open={open}
      onClose={onClose}
      closable={false}
    >
      <FlexBox $direction="column" $gap={10} className="mt-3">
        <Login />

        <FlexBox $direction="row" $gap={10} className="mt-3">
          <PrimaryButton iconPosition="start">
            <GoogleLogo width={16} height={16} />
            Google
          </PrimaryButton>
          <PrimaryButton iconPosition="start">
            <Apple width={18} height={18} />
            Apple
          </PrimaryButton>
          <PrimaryButton iconPosition="start">
            <Facebook width={16} height={16} />
            Facebook
          </PrimaryButton>
        </FlexBox>
      </FlexBox>
      <FlexBox $direction="row">
        <StyledParagraph align="center">Don’t have an Account?</StyledParagraph>
        <PrimaryButton type="link" $borderColor="white">
          Forgot Password
        </PrimaryButton>
      </FlexBox>
    </Drawer>
  );
};

export default AuthSidebar;
