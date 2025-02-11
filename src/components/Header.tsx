import { Layout, Menu } from "antd";
import styled from "styled-components";
import Image from "next/image";
import { Container } from "./Container";
import Link from "next/link";
import { useEffect, useState } from "react";
import RightArrow from "@/icons/right-arrow";
import AuthSidebar from "./auth-sidebar";
import { FlexBox } from "./FlexBox";
import { PrimaryButton } from "./Button";
import { Tooltip } from "antd";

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
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem("authToken");
    setIsAuthenticated(!!token);
  }, []);

  const openDrawer = () => {
    setDrawerVisible(true);
  };

  const closeDrawer = () => {
    setDrawerVisible(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken"); // Remove token from storage
    setIsAuthenticated(false); // Update state
  };

  useEffect(() => {
    document.body.style.overflow = drawerVisible ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [drawerVisible]);

  const items = [
    { label: <Link href="/">Home</Link>, key: "home" },
    // { label: <Link href="/community">Community</Link>, key: "community" },
    {
      label: (
        <Tooltip title="Coming Soon">
          <Link href="#">Community</Link>
        </Tooltip>
      ),
      key: "community",
    },
    {
      label: <Link href="/3d-generator">3D Generator</Link>,
      key: "3d-generator",
    },
  ];

  return (
    <Container>
      <CustomAppHeader>
        <FlexBox $justify="space-between" $align="center">
          <FlexBox $align="center" $gap={20}>
            <Link href="/">
              <Logo
                src="/images/logo.png"
                height={53}
                width={227}
                alt="Dimensify"
              />
            </Link>
            <NavMenu
              className="ant-layout-header"
              mode="horizontal"
              defaultSelectedKeys={["home"]}
              items={items}
            />
          </FlexBox>

          {isAuthenticated ? (
            <PrimaryButton
              size="small"
              iconPosition="end"
              onClick={handleLogout}
            >
              Logout
            </PrimaryButton>
          ) : (
            <PrimaryButton
              size="small"
              iconPosition="end"
              onClick={openDrawer}
              icon={<RightArrow />}
            >
              Login
            </PrimaryButton>
          )}
        </FlexBox>
      </CustomAppHeader>
      <AuthSidebar
        open={drawerVisible}
        onClose={closeDrawer}
        setIsAuthenticated={setIsAuthenticated}
      />
    </Container>
  );
};

export default Header;
