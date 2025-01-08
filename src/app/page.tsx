"use client";

import {
  StyledParagraph,
  PrimaryButton,
  StyledTitle,
  FlexBox,
  Container,
} from "@/components";
import CardComponent from "@/components/card";
import RightArrow from "@/icons/right-arrow";
import { MdArrowForward } from "react-icons/md";
import styled from "styled-components";

const BgContainer = styled.div`
  background-image: url("/images/hero.png");
  background-size: contain;
  background-repeat: no-repeat;
  background-position: right;
  margin-top: -80px;
`;

const ContentContainer = styled(Container)`
  min-height: 900px;
  display: flex;
  align-items: center;
`;

const TextImageSection = styled.div`
  background-color: #848484;
  border-radius: 32px;
  display: flex;
  margin-bottom: 72px;
`;

const TextImageSectionInner = styled.div`
  margin: 50px;
  padding: 32px;
  background-color: #9b9b9b;
  width: 50%;
  border-radius: 32px;

  &:first-child {
    margin-right: 25px;
  }

  &:last-child {
    margin-left: 25px;
  }
`;

const ImageWrapper = styled.img`
  width: 100%;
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
                icon={<RightArrow />}
                iconPosition="end"
              >
                Generate Now
              </PrimaryButton>
              <PrimaryButton
                icon={<RightArrow />}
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

        

        <FlexBox $justify="center" $gap={20} $width="100%" className="mb-5">
          <PrimaryButton
            icon={<MdArrowForward size={18} />}
            iconPosition="end"
            type="primary"
            className="mt-5"
          >
            Explore 3D Model Library
          </PrimaryButton>
        </FlexBox>
      </Container>

      <TextImageSection>
        <TextImageSectionInner>
          <StyledTitle level={4} color="white">
            TEXT TO 3D
          </StyledTitle>

          <StyledTitle level={2} color="white">
            Cast your spell and <br /> watch your ideas <br /> come to life!
          </StyledTitle>

          <StyledParagraph color="white" className="mb-5 pb-3">
            With Dimensify’s Text to 3D feature, transform simple text prompts
            into fully-realized 3D models, perfect for design, games, and more.
          </StyledParagraph>

          <ImageWrapper src="/images/text-to-3d.png" alt="Text to 3D" />
        </TextImageSectionInner>

        <TextImageSectionInner>
          <StyledTitle level={4} color="white">
            IMAGE TO 3D
          </StyledTitle>
          <StyledTitle level={2} color="white">
            2D images into <br /> stunning 3D models <br /> in just a few
            clicks!
          </StyledTitle>
          <StyledParagraph color="white" className="mb-5 pb-3">
            Dimensify’s Image to 3D tool lets you transform your concept art
            into tangible 3D models, perfect for your next creative project.
          </StyledParagraph>
          <ImageWrapper src="/images/image-to-3d.png" alt="Text to 3D" />
        </TextImageSectionInner>
      </TextImageSection>
    </>
  );
}
