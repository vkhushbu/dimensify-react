"use client";

import { Inter } from "next/font/google";
import "./../styles/fonts.css";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, Layout, Menu } from "antd";
import styled, { ThemeProvider } from "styled-components";
import theme from "./theme/themeConfig";
import StyledComponentsRegistry from "./registry";
import Header from "@/components/Header";
import Content from "@/components/Content";
import Footer from "@/components/Footer";

const interFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const gothamFontVariable = "--font-gotham";

const AppLayout = styled(Layout)`
  background-color: #fff;
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${interFont.variable} ${gothamFontVariable}`}>
        <AntdRegistry>
          <ConfigProvider theme={theme}>
            <StyledComponentsRegistry>
              <ThemeProvider theme={theme}>
                <AppLayout>
                  <Header />
                  <Content>{children}</Content>
                  <Footer />
                </AppLayout>
              </ThemeProvider>
            </StyledComponentsRegistry>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
