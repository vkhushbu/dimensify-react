import { Layout, Menu } from "antd";
import styled from "styled-components";
import { PrimaryButton } from "./button";
import Image from "next/image";
import { Container } from "./container";
import Link from "next/link";
import { useEffect, useState } from "react";
import RightArrow from "@/icons/right-arrow";
import AuthSidebar from "./auth-sidebar";
import { FlexBox } from "./flexbox";

const AppHeader = Layout.Header;

const CustomAppHeader = styled(AppHeader)`
  background-color: transparent;
  padding: 0px;
  margin-top: 20px;
  max-width: 1200px;

  @media (min-width: 1200px) {
    width: 1200px;
  }
`;

const Logo = styled(Image)``;

interface NavMenuProps {
  $color?: string;
  $fontSize?: string | number;
  $fontWeight?: string | number;
}

const NavMenu = styled(Menu)<NavMenuProps>`
  border-bottom: none;
  font-family: var(--font-inter);
  font-size: ${({ $fontSize }) => ($fontSize ? `${$fontSize}px` : "16px")};
  font-weight: ${({ $fontWeight }) => $fontWeight || 500};
  color: ${({ $color }) => $color || "#191E2A"} !important;
`;

const Header: React.FC = () => {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const openDrawer = () => {
    setDrawerVisible(true);
  };

  const closeDrawer = () => {
    setDrawerVisible(false);
  };

  useEffect(() => {
    document.body.style.overflow = drawerVisible ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [drawerVisible]);

  const items = [
    { label: <Link href="/">Home</Link>, key: "home" },
    { label: <Link href="/community">Community</Link>, key: "community" },
    { label: "3D Generator", key: "3d-generator" },
  ];

  return (
    <Container>
      <CustomAppHeader>
        <FlexBox $justify="space-between" $align="center">
          <FlexBox $align="center" $gap={20}>
            <Logo
              src="/images/logo.png"
              height={54}
              width={154}
              alt="Dimensify"
            />
            {/* <div> */}
            <NavMenu
              className="ant-layout-header"
              mode="horizontal"
              defaultSelectedKeys={["home"]}
              items={items}
            />
            {/* </div> */}
          </FlexBox>

          <PrimaryButton
            size="small"
            iconPosition="end"
            onClick={openDrawer}
            icon={<RightArrow />}
          >
            Login
          </PrimaryButton>
        </FlexBox>
      </CustomAppHeader>
      <AuthSidebar open={drawerVisible} onClose={closeDrawer} />
    </Container>
  );
};

export default Header;
