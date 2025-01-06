import React from "react";
import styled from "styled-components";
import { StyledParagraph } from "./typography";
import { Container } from "./container";
import Image from "next/image";
import { FlexBox } from "./flexBox";
import Link from "next/link";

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
`

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <Container>
        <FlexBox $justify="space-between" $align="center">
          <Image
            src="/images/logo-white.png"
            height={54}
            width={154}
            alt="Dimensify"
          />

          <FlexBox $gap={20}>
            <CustomLink href="/">
              Home
            </CustomLink>
            <CustomLink href="/">
              Community
            </CustomLink>
            <CustomLink href="/">
              About Us
            </CustomLink>
          </FlexBox>

        </FlexBox>

        <FlexBox $justify="space-between" $align="center">
          <StyledParagraph color="white">
            Create breathtaking 3D assets effortlessly using AI
          </StyledParagraph>

          <FlexBox $gap={8}>
            <Image src="/images/x.svg" height={20} width={20} alt="Twitter" />
            <Image
              src="/images/facebook.svg"
              height={20}
              width={20}
              alt="Facebook"
            />
            <Image
              src="/images/instagram.svg"
              height={20}
              width={20}
              alt="Instgram"
            />
          </FlexBox>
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
