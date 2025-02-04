import React from "react";
import styled from "styled-components";
import { StyledParagraph } from "./typography";
import { Container } from "./container";
import Image from "next/image";
import { FlexBox } from "./flexbox";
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
            <CustomLink href="/">Community</CustomLink>
            <CustomLink href="/">About Us</CustomLink>
          </FlexBox>
        </FlexBox>

        <FlexBox $justify="space-between" $align="center">
          <StyledParagraph color="white">
            Create breathtaking 3D assets effortlessly using AI
          </StyledParagraph>

          <SocialWrapper $gap={20} $direction="row">
            <Instagram width={20} height={20} />
            <Facebook width={10} height={18} />
            <Twitter width={20} height={20} />
          </SocialWrapper>
        </FlexBox>

        <DimensifyTitle>Dimensify</DimensifyTitle>
        <CopyRight color="white">
          © Copyright 2024, All Rights Reserved by Dimensify
        </CopyRight>
      </Container>
    </FooterContainer>
  );
};

export default Footer;
