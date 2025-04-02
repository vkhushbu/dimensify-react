import React from "react";
import styled from "styled-components";
import { StyledParagraph } from "./Typography";
import { Container } from "./Container";
import Image from "next/image";
import { FlexBox } from "./FlexBox";
import Link from "next/link";
import Facebook from "@/icons/facebook";
import Instagram from "@/icons/instagram";
import Twitter from "@/icons/twitter";

const FooterContainer = styled.footer`
  padding: 32px 0px;
  background-color: #2a2a2a;
`;

const DimensifyTitle = styled.h1`
  font-size: 228px;
  color: white;
  text-align: center;
  word-break: break-word;
  line-height: 1;
  
  @media (max-width: 768px) {
    font-size: 150px;
  }
  
  @media (max-width: 480px) {
    font-size: 55px;
    margin: 20px 0;
  }
`;

const CustomLink = styled(Link)`
  color: white;
`;

const CopyRight = styled(StyledParagraph)`
  padding-top: 32px;
  border-top: 1px solid #96969624;
`;

const SocialWrapper = styled(FlexBox)`
  color: white;
`;

const FooterLinks = styled.div`
  text-align: center;
  margin: 20px 0;
  font-size: 16px;
  color: #ffffff80;
`;

const FooterLink = styled(CustomLink)`
  color: #ffffff80;
  
  &:hover {
    color: white;
  }
`;

const Separator = styled.span`
  margin: 0 10px;
  color: #ffffff80;
`;

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <Container>
        <FlexBox $justify="space-between" $align="center">
          <Image
            src="/images/logo.png"
            height={53}
            width={227}
            alt="Dimensify"
          />

          <FlexBox $gap={20}>
            <CustomLink href="/">Home</CustomLink>
            <CustomLink href="/arena">Arena</CustomLink>
            <CustomLink href="/">About Us</CustomLink>
          </FlexBox>
        </FlexBox>

        <FlexBox $justify="space-between" $align="center">
          <StyledParagraph color="white">
            Create breathtaking 3D assets effortlessly using AI
          </StyledParagraph>

          <SocialWrapper $gap={20} $direction="row">
            <a href="https://www.instagram.com/dimensify3d?igsh=MWJ4Z2g0bWJwOWF4OA%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">
              <Instagram width={20} height={20} />
            </a>
            <a href="https://www.facebook.com/share/15sTeDjLxq/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">
              <Facebook width={10} height={18} />
            </a>
            <Twitter width={20} height={20} />
          </SocialWrapper>
        </FlexBox>

        <DimensifyTitle>Dimensify</DimensifyTitle>
        <FooterLinks>
          <FooterLink href="/impressum" target="_blank" rel="noopener noreferrer">
            Impressum
          </FooterLink>
          <Separator>|</Separator>
          <FooterLink href="/privacy-policy" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </FooterLink>
          <Separator>|</Separator>
          <FooterLink href="/terms-of-use" target="_blank" rel="noopener noreferrer">
            Terms of Use
          </FooterLink>
          <Separator>|</Separator>
          <FooterLink href="/3d-model-license" target="_blank" rel="noopener noreferrer">
            3D Model License
          </FooterLink>
        </FooterLinks>
        <CopyRight color="white">
          © Copyright 2024, All Rights Reserved by Dimensify
        </CopyRight>
      </Container>
    </FooterContainer>
  );
};

export default Footer;
