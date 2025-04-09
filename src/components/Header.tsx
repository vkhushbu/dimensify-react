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
import { FaMagic } from 'react-icons/fa';
import { API } from "@/utils";
import { usePathname } from 'next/navigation';

const AppHeader = Layout.Header;

const CustomAppHeader = styled(AppHeader)`
  background-color: transparent;
  padding: 0px;
  margin-top: 20px;
  max-width: 1200px;
  position: relative;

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

const MenuIcon = styled.div`
  display: none;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
    padding: 10px;
    z-index: 1000;
    position: absolute;
    right: 20px;
    top: 20px;
  }

  div {
    width: 25px;
    height: 3px;
    background-color: #191E2A;
    margin: 5px 0;
    transition: 0.4s;
  }
`;

const MobileMenu = styled.div<{ $isOpen: boolean }>`
  display: none;
  
  @media (max-width: 768px) {
    display: ${props => props.$isOpen ? 'flex' : 'none'};
    flex-direction: column;
    position: absolute;
    top: 80px;
    right: 20px;
    background: white;
    width: 200px;
    padding: 20px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    border-radius: 8px;
    z-index: 1000;

    a {
      color: #191E2A;
      text-decoration: none;
      width: 100%;
      display: block;
      
      &:hover {
        color: #000;
      }
    }

    div {
      padding: 10px 0;
      border-bottom: 1px solid #eee;
      color: #191E2A;
      white-space: nowrap;
      overflow: visible;
      width: 100%;
    }

    button {
      margin-top: 10px;
      width: 100%;
    }
  }
`;

const DesktopAuthButton = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavMenu = styled(Menu)`
  &.ant-menu {
    background: transparent;
    border-bottom: none;
    line-height: 64px;
    
    @media (max-width: 768px) {
      display: none !important;
    }
    
    // Reset any unwanted backgrounds
    &.ant-layout-header {
      background: transparent;
    }
    
    // Fix for the black triangle/overflow items
    .ant-menu-overflow-item {
      background: transparent;
      &.ant-menu-overflow-item-rest {
        background: transparent;
        .ant-menu-submenu-title {
          background: transparent;
        }
      }
    }

    // Ensure menu items are transparent
    .ant-menu-item {
      background: transparent;
      &:hover {
        background: transparent;
      }
    }
  }
`;

const GenerationsCounter = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-right: 32px;
  color: ${props => props.theme.token.colorPrimary};
  padding: 8px 12px;
  border-radius: 6px;
  transition: all 0.2s ease;
  cursor: help;

  &:hover {
    background: rgba(0, 0, 0, 0.05);
    transform: translateY(-1px);
  }

  svg {
    font-size: 18px;
  }
`;

const Header: React.FC = () => {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [generationsLeft, setGenerationsLeft] = useState<number | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setIsAuthenticated(!!token);
  }, []);

  useEffect(() => {
    const fetchGenerationsCount = async () => {
      const token = localStorage.getItem("authToken");
      if (token && pathname === '/3d-generator') {
        try {
          const response = await fetch(`${API.backendBase}/profile`, {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          if(response.status === 401 || response.status === 403) {
            localStorage.removeItem("authToken");
            window.location.reload();
            throw new Error("Session expired, please login again");
          }
    
          const data = await response.json();
          if (data.data?.generationLeft !== undefined) {
            setGenerationsLeft(data.data.generationLeft);
          }
        } catch (error) {
          console.error('Error fetching generations count:', error);
        }
      } else {
        setGenerationsLeft(null);
      }
    };

    fetchGenerationsCount();
  }, [pathname, isAuthenticated]);

  useEffect(() => {
    document.body.style.overflow = drawerVisible ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [drawerVisible]);

  useEffect(() => {
    const handleGenerationsUpdate = (event: CustomEvent) => {
      setGenerationsLeft(event.detail);
    };

    window.addEventListener('updateGenerations', handleGenerationsUpdate as EventListener);

    return () => {
      window.removeEventListener('updateGenerations', handleGenerationsUpdate as EventListener);
    };
  }, []);

  useEffect(() => {
    const handleOpenLoginModal = () => {
      setDrawerVisible(true);
    };

    window.addEventListener('openLoginModal', handleOpenLoginModal);

    return () => {
      window.removeEventListener('openLoginModal', handleOpenLoginModal);
    };
  }, []);

  const openDrawer = () => setDrawerVisible(true);
  const closeDrawer = () => setDrawerVisible(false);
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("taskId"); // Clear any ongoing tasks
    setIsAuthenticated(false);
    // Clear any ongoing polling intervals
    const existingPolling = localStorage.getItem('pollingInterval');
    if (existingPolling) {
      clearInterval(parseInt(existingPolling));
      localStorage.removeItem('pollingInterval');
    }
  };

  const handleNavigate = (e: React.MouseEvent, path: string) => {
    if (path === '/3d-generator') {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        e.preventDefault();
        setDrawerVisible(true);
        return;
      }
    }
  };

  const items = [
    { label: <Link href="/">Home</Link>, key: "home" },
    { 
      label: (
        <Link href="/3d-generator" onClick={(e) => handleNavigate(e, '/3d-generator')}>
          3D Generator
        </Link>
      ), 
      key: "3d-generator" 
    },
    { label: <Link href="/pricing">Pricing</Link>, key: "pricing" },
    {
      label: (
        <Tooltip title="The Creator's Cup">
          <Link href="/arena">Arena</Link>
        </Tooltip>
      ),
      key: "arena",
    },
  ];

  return (
    <Container>
      <CustomAppHeader>
        <FlexBox $justify="space-between" $align="center">
          <FlexBox $align="center" $gap={20} data-menu-container="true">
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
            <MenuIcon onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <div></div>
              <div></div>
              <div></div>
            </MenuIcon>
            <MobileMenu $isOpen={isMenuOpen}>
              {items.map((item) => (
                <div key={item.key} style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
                  {item.label}
                </div>
              ))}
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
            </MobileMenu>
          </FlexBox>

          <FlexBox $align="center">
            {generationsLeft !== null && (
              <Tooltip 
                title="Generations left" 
                placement="left"
              >
                <GenerationsCounter>
                  <FaMagic />
                  <span>{generationsLeft}</span>
                </GenerationsCounter>
              </Tooltip>
            )}

            <DesktopAuthButton>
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
            </DesktopAuthButton>
          </FlexBox>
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
