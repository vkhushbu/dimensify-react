"use client";

import {
  StyledParagraph,
  PrimaryButton,
  StyledTitle,
  FlexBox,
  Container,
} from "@/components";
import CardComponent from "@/components/Card";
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
`;

export default function Home() {
  const items = Array.from({ length: 20 }, (_, index) => (
    <CardComponent key={index} />
  ));

  return (
    <>
      <BgContainer>
        <ContentContainer>
          <FlexBox $width={562} $direction="column">
            <StyledTitle level={1} margin="0" fontWeight={700}>
              Dimensify
            </StyledTitle>

            <StyledTitle level={2} margin="0" fontWeight={700}>
              Hub for 3D creators
            </StyledTitle>

            <StyledParagraph className="mb-5">
              Dimensify is a platform for 3D creators to sell, share, and
              collaborate on 3D assets across industries. From gaming to
              architecture and virtual reality, our marketplace helps artists
              monetize their work.
            </StyledParagraph>

            <FlexBox $direction="row" $gap={20}>
              <PrimaryButton
                icon={<MdArrowForward size={18} />}
                iconPosition="end"
              >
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

      <StyledTitle level={3} align="center" fontWeight={700}>
        ARTIST COMMUNITY
      </StyledTitle>

      <StyledTitle align="center" level={1} fontWeight={700}>
        A Community of 3D Assets by <br /> Artists for Artists!
      </StyledTitle>

      <StyledParagraph align="center" className="my-5">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris sit{" "}
        <br /> amet pulvinar elit, in auctor lectus. Etiam sollicitudin
      </StyledParagraph>

      <Container>
        <FlexBox $wrap="wrap" $justify="space-between" $gap={20} $width="100%">
          {items}
        </FlexBox>
      </Container>
    </>
  );
}
