"use client";

import { Drawer } from "antd";
import { StyledParagraph } from "./typography";
import { FlexBox } from "./flexBox";
import { PrimaryButton } from "./Button";
import { MdArrowForward, MdFacebook, MdPhoneIphone } from "react-icons/md";
import ForgotPassword from "@/page-components/forgot-password";
// import Login from "@/page-components/login";
// import Register from "@/page-components/register";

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
    >
      {/* <Login /> */}
      {/* <Register /> */}
      <ForgotPassword />

      <FlexBox $direction="row" $gap={10} className="mt-3">
        <PrimaryButton icon={<MdArrowForward size={18} />} iconPosition="start">
          Google
        </PrimaryButton>
        <PrimaryButton icon={<MdPhoneIphone size={18} />} iconPosition="start">
          Apple
        </PrimaryButton>
        <PrimaryButton icon={<MdFacebook size={18} />} iconPosition="start">
          Facebook
        </PrimaryButton>
      </FlexBox>
      <FlexBox>
        <StyledParagraph className="m-0"></StyledParagraph>
      </FlexBox>
    </Drawer>
  );
};

export default AuthSidebar;
