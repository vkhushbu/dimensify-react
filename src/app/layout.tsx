"use client";

import { Inter, Figtree } from "next/font/google";
import "./../styles/fonts.css";
import "./../styles/bootstrap-utilities.min.css";
import "./../styles/globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, Layout, App as AntdApp } from "antd";
import styled, { ThemeProvider } from "styled-components";
import theme from "./theme/themeConfig";
import StyledComponentsRegistry from "./registry";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Head from "next/head";
import { MessageProvider } from "@/context/message-context";
import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { GoogleOAuthProvider } from '@react-oauth/google';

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
  const searchParams = useSearchParams();

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (token) {
      localStorage.setItem('authToken', token);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [searchParams]);

  console.log("Client ID:", process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID);

  return (
    <html lang="en">
      <Head>
        <title>Dimensify</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body className={`${interFont.variable} ${figtreeFont.variable}`}>
        <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}>
          <AntdRegistry>
            <ConfigProvider theme={theme}>
              <StyledComponentsRegistry>
                <ThemeProvider theme={theme}>
                  <AntdApp>
                    <MessageProvider>
                      {" "}
                      <AppLayout>
                        <Header />
                        {children}
                        <Footer />
                      </AppLayout>
                    </MessageProvider>
                  </AntdApp>
                </ThemeProvider>
              </StyledComponentsRegistry>
            </ConfigProvider>
          </AntdRegistry>
        </GoogleOAuthProvider>
      </body>
    </html>
  );
}
