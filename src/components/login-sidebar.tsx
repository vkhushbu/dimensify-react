"use client";

import { Drawer } from "antd";
import { StyledParagraph, StyledTitle } from "./Typography";
import PrimaryInput from "@/components/Input";
import PasswordField from "./password";

interface LoginSidebarProps {
  open: boolean;
  onClose: () => void;
}

const LoginSidebar: React.FC<LoginSidebarProps> = ({ open, onClose }) => {
  return (
    <Drawer title="" placement="left" width={521} open={open} onClose={onClose}>
      <StyledTitle level={3} margin="0" fontWeight={700}>
        Login
      </StyledTitle>

      <StyledParagraph className="m-0">
        Welcome back. Enter your credentials to access your account
      </StyledParagraph>
    </Drawer>
  );
};

export default LoginSidebar;
