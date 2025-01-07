import { Layout, Menu } from "antd";
import styled from "styled-components";
import { PrimaryButton } from "./button";
import { MdArrowForward } from "react-icons/md";
import { FlexBox } from "./flexbox";
import Image from "next/image";
import { Container } from "./container";
import Link from "next/link";
import { useEffect, useState } from "react";
import LoginSidebar from "@/components/auth-sidebar";

const AppHeader = Layout.Header;

const CustomAppHeader = styled(AppHeader)`
  background-color: transparent;
  padding: 0px;
  margin-top: 20px;
  /* top: 24px;
  left: 0;
  right: 0;
  margin: 0 auto; */
  /* width: calc(100% - 40px); */
  max-width: 1200px;

  @media (min-width: 1200px) {
    width: 1200px;
  }
`;

const Logo = styled(Image)``;

const NavMenu = styled(Menu)`
  border-bottom: none;
  font-family: var(--font-inter);
  font-weight: 500;
  font-size: 16px;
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
            <NavMenu
              mode="horizontal"
              defaultSelectedKeys={["home"]}
              items={[
                { label: <Link href="/">Home</Link>, key: "home" },
                {
                  label: <Link href="/community">Community</Link>,
                  key: "community",
                },
                { label: "3D Generator", key: "3d-generator" },
              ]}
            />
          </FlexBox>

          <PrimaryButton
            size="small"
            icon={<MdArrowForward size={18} />}
            iconPosition="end"
            onClick={openDrawer}
          >
            Login
          </PrimaryButton>
        </FlexBox>
      </CustomAppHeader>
      <LoginSidebar open={drawerVisible} onClose={closeDrawer} />
    </Container>
  );
};

export default Header;
