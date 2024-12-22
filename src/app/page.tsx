"use client";

import {
  StyledParagraph,
  PrimaryButton,
  StyledTitle,
  FlexBox,
  Container,
} from "@/components";
import { MdArrowForward } from "react-icons/md";
import styled from "styled-components";

const BgContainer = styled.div`
  background-image: url("/images/hero.png");
  background-size: contain;
  background-repeat: no-repeat;
  background-position: right;
`;

const ContentContainer = styled(Container)`
  min-height: 900px;
  display: flex;
  align-items: center;
`

export default function Home() {
  return (
    <>
    <BgContainer>
      <ContentContainer>

        <FlexBox $width={562} $direction="column">

        <StyledTitle>
          Dimensify <br />
          Hub for 3D creators
        </StyledTitle>

        <StyledParagraph>
          Dimensify is a platform for 3D creators to sell, share, and
          collaborate on 3D assets across industries. From gaming to
          architecture and virtual reality, our marketplace helps artists
          monetize their work.
        </StyledParagraph>

        <FlexBox $direction="row" $gap={20}>
          <PrimaryButton icon={<MdArrowForward size={18} />} iconPosition="end">
            Generate Now
          </PrimaryButton>
          <PrimaryButton
            icon={<MdArrowForward size={18} />}
            iconPosition="end"
            type="primary"
          >
            Explore 3D Library
          </PrimaryButton>
        </FlexBox>
        </FlexBox>

      </ContentContainer>
    </BgContainer>

    <StyledTitle level={3} align="center">
      Artist Community
    </StyledTitle>

    <StyledTitle align="center">
      A Community of 3D Assets by Artists for Artists!
    </StyledTitle>
    </>
  );
}
