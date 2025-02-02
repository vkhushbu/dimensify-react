"use client";

import { Inter, Figtree } from "next/font/google";
import "./../styles/fonts.css";
import "./../styles/bootstrap-utilities.min.css";
import "./../styles/globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, Layout } from "antd";
import styled, { ThemeProvider } from "styled-components";
import theme from "./theme/themeConfig";
import StyledComponentsRegistry from "./registry";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Head from "next/head";

const interFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const figtreeFont = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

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
      <Head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <title>Dimensify</title>
      </Head>
      <body className={`${interFont.variable} ${figtreeFont.variable}`}>
        <AntdRegistry>
          <ConfigProvider theme={theme}>
            <StyledComponentsRegistry>
              <ThemeProvider theme={theme}>
                <AppLayout>
                  <Header />
                  {children}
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
