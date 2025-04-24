"use client";

import { Inter, Figtree } from "next/font/google";
import "./../styles/fonts.css";
import "./../styles/bootstrap-utilities.min.css";
import "./../styles/globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, Layout, App as AntdApp, notification as antNotification, Button } from "antd";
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
import { Suspense } from 'react';
import Script from 'next/script'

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

// Create a new component for the notification
function WelcomeNotification() {
  const { notification } = AntdApp.useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      notification.info({
        message: "Welcome to Dimensify!",
        description: "Get started with 20 free generations - no credit card required.",
        placement: "topRight",
        duration: 15,
        btn: (
          <Button type="primary" size="small" onClick={() => {
            notification.destroy();
            window.location.href = '/3d-generator';
          }}>
            Start Generating
          </Button>
        ),
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [notification]);

  return null;
}

function LayoutContent({ children }: Readonly<{ children: React.ReactNode }>) {
  const searchParams = useSearchParams();
  const { notification } = AntdApp.useApp();

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (token) {
      localStorage.setItem('authToken', token);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [searchParams]);

  useEffect(() => {
    // Mute console errors when NEXT_PUBLIC_USE_ENV is true
    if (process.env.NEXT_PUBLIC_USE_ENV === 'true') {
      const originalError = console.error;
      console.error = (...args) => {
        // Skip all React-related warnings and errors
        const skipMessages = [
          'Login Failed',
          'Google',
          'Warning:',
          'Error:',
          'Invalid prop',
          'React does not recognize',
          'componentWillReceiveProps',
          'antd',
          'ant-design'
        ];
        
        if (skipMessages.some(msg => 
          args[0]?.toString().includes(msg) || 
          args[0]?.message?.includes(msg)
        )) {
          return;
        }
        originalError.apply(console, args);
      };
      
      // Cleanup
      return () => {
        console.error = originalError;
      };
    }
  }, []);

  console.log("Client ID:", process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID);

  useEffect(() => {
    // Use notification from App context
    setTimeout(() => {
      notification.info({
        message: "Welcome to Dimensify!",
        description: "Get started with 20 free generations - no credit card required.",
        placement: "topRight",
        duration: 15,
        btn: (
          <Button type="primary" size="small" onClick={() => {
            notification.destroy();
            window.location.href = '/3d-generator';
          }}>
            Start Generating
          </Button>
        ),
      });
    }, 1000);
  }, [notification]);

  return (
    <html lang="en">
      <head>
        <title>Dimensify</title>
        <link rel="icon" href="/favicon.ico" />
        
        {/* Basic Meta Tags */}
        <meta name="description" content="Create 3D models from text or images using generative AI." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://dimensify.ai" />
        <meta property="og:title" content="Dimensify – AI-Powered 3D Model Generation" />
        <meta property="og:description" content="Create 3D models from text or images using generative AI." />
        <meta property="og:image" content="https://dimensify.ai/assets/preview.png" />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://dimensify.ai" />
        <meta property="twitter:title" content="Dimensify – AI-Powered 3D Model Generation" />
        <meta property="twitter:description" content="Create 3D models from text or images using generative AI." />
        <meta property="twitter:image" content="https://dimensify.ai/assets/preview.png" />
      </head>
      <body className={`${interFont.variable} ${figtreeFont.variable}`}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-NTSS6E6FVC"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-NTSS6E6FVC');
          `}
        </Script>
        <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}>
          <AntdRegistry>
            <ConfigProvider theme={theme}>
              <StyledComponentsRegistry>
                <ThemeProvider theme={theme}>
                  <AntdApp>
                    <MessageProvider>
                      <AppLayout>
                        <WelcomeNotification />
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <Suspense>
      <LayoutContent>{children}</LayoutContent>
    </Suspense>
  );
}
