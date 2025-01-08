"use client";

import { Drawer } from "antd";
import { StyledParagraph } from "./typography";
import { FlexBox } from "./flexbox";
import { PrimaryButton } from "./button";
import { MdArrowForward, MdFacebook, MdPhoneIphone } from "react-icons/md";
import Login from "@/page-components/login";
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
          <PrimaryButton
            icon={<MdArrowForward size={18} />}
            iconPosition="start"
          >
            Google
          </PrimaryButton>
          <PrimaryButton
            icon={<MdPhoneIphone size={18} />}
            iconPosition="start"
          >
            Apple
          </PrimaryButton>
          <PrimaryButton icon={<MdFacebook size={18} />} iconPosition="start">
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
