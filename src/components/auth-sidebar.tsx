"use client";

import { Drawer } from "antd";
import { RoundButton } from "./Button";
import Close from "@/icons/close";
import styled from "styled-components";
import Login from "@/page-components/login";
import Register from "@/page-components/register";
import ChangePassword from "@/page-components/change-password";
import ForgotPassword from "@/page-components/forgot-password";
import ResetPassword from "@/page-components/reset-password";
import { useState, useEffect } from "react";
import EditProfile from "@/page-components/edit-profile";
import type { DrawerProps } from 'antd';

interface AuthSidebarProps {
  open: boolean;
  onClose: () => void;
  setIsAuthenticated: (value: boolean) => void;
}

interface CloseButtonProps {
  $color?: string;
}

const CloseButtonContainer = styled(RoundButton)<CloseButtonProps>`
  position: absolute;
  left: -17px;
  top: 19px;
  background: ${({ $color }) => $color || "#ffffff"} !important;
  border: 1.5px solid ${({ $color }) => $color || "#dedede"} !important;
`;

const DrawerLayout = styled(Drawer)`
  top: -1px;
  left: 919px;
  padding: 0px 30px;
` as any;

// Export separately to avoid the naming error
export { DrawerLayout };

const AuthSidebar: React.FC<AuthSidebarProps> = ({
  open,
  onClose,
  setIsAuthenticated,
}) => {
  const [currentPage, setCurrentPage] = useState<
    | "login"
    | "register"
    | "change-password"
    | "forgot-password"
    | "edit-profile"
    | "reset-password"
  >("login");

  useEffect(() => {
    if (open) {
      // Check if we're on the reset password page
      const email = new URLSearchParams(window.location.search).get('email');
      if (email) {
        setCurrentPage("reset-password");
      } else {
        setCurrentPage("login");
      }
    }
  }, [open]);

  const showPage = (
    page:
      | "login"
      | "register"
      | "change-password"
      | "forgot-password"
      | "edit-profile"
      | "reset-password"
  ) => {
    setCurrentPage(page);
  };

  return (
    <>
      <DrawerLayout
        title=""
        placement="right"
        width={521}
        open={open}
        onClose={onClose}
        closable={false}
      >
        <CloseButtonContainer
          ghost
          onClick={onClose}
          shape="circle"
          type="primary"
          icon={<Close height={13} width={13} />}
        />
        {currentPage === "login" && (
          <Login
            showPage={showPage}
            onClose={onClose}
            setIsAuthenticated={setIsAuthenticated}
          />
        )}
        {currentPage === "register" && (
          <Register
            showPage={showPage}
            onClose={onClose}
            setIsAuthenticated={setIsAuthenticated}
          />
        )}
        {currentPage === "change-password" && (
          <ChangePassword showPage={showPage} />
        )}
        {currentPage === "forgot-password" && (
          <ForgotPassword showPage={showPage} />
        )}
        {currentPage === "edit-profile" && <EditProfile showPage={showPage} />}
        {currentPage === "reset-password" && (
          <ResetPassword showPage={showPage} onClose={onClose} />
        )}
      </DrawerLayout>
    </>
  );
};

export default AuthSidebar;
