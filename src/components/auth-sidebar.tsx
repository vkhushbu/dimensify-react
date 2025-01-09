"use client";

import { Drawer } from "antd";
import { RoundButton } from "./button";
import Close from "@/icons/close";
import styled from "styled-components";
import Login from "@/page-components/login";
interface AuthSidebarProps {
  open: boolean;
  onClose: () => void;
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

export const DrawerLayout = styled(Drawer)`
  top: -1px;
  left: 919px;
  padding: 0px 30px;
`;

const AuthSidebar: React.FC<AuthSidebarProps> = ({ open, onClose }) => {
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
        <Login />
      </DrawerLayout>
    </>
  );
};

export default AuthSidebar;
