"use client";

import {
  StyledParagraph,
  PrimaryButton,
  StyledTitle,
  FlexBox,
  Container,
} from "@/components";
import CardComponent from "@/components/Card";
import ImageSlider from "@/components/image-slider";
import RightArrow from "@/icons/right-arrow";
import styled from "styled-components";
import Link from "next/link";

const BgContainer = styled.div`
  background-image: url("/images/grid.png");
  background-size: contain;
  background-repeat: no-repeat;
  background-position: right;
  margin-top: -80px;
`;

const ContentContainer = styled(Container)`
  min-height: 900px;
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    min-height: auto;
    flex-direction: column;
    padding: 20px;
    margin-top: 80px;  // Adjust for the negative margin of BgContainer
  }
`;

const TextImageSection = styled.div`
  background-color: #848484;
  border-radius: 32px;
  display: flex;
  margin-bottom: 72px;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 20px;
  }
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

  @media (max-width: 768px) {
    width: 100%;
    margin: 10px 0;
    padding: 20px;

    &:first-child,
    &:last-child {
      margin: 10px 0;
    }
  }
`;

// const ImageWrapper = styled.img`
//   width: 100%;
// `;
const ImageWrapper = styled.div`
  width: 100%;
  
  img, video {
    width: 100%;
    height: auto;
    display: block;
  }

  @media (max-width: 768px) {
    margin-top: 20px;
  }
`;

const ResponsiveFlexBox = styled(FlexBox)`
  @media (max-width: 768px) {
    width: 100% !important;
    justify-content: center;
    margin: 20px 0;
    
    & > * {
      width: 100%;
    }
  }
`;

export default function Home() {
  const items = Array.from({ length: 12 }, (_, index) => {
    const data = cardData[index % cardData.length]; // Cycle through cardData
    return <CardComponent key={index} {...data} />;
  });

  return (
    <>
      <BgContainer>
        <ContentContainer>
          <ResponsiveFlexBox $width={562} $direction="column">
            <StyledTitle level={1} margin="0" fontWeight={700}>
              Dimensify
            </StyledTitle>

            <StyledTitle level={2} margin="0" fontWeight={700}>
              Hub for 3D creators
            </StyledTitle>

            <StyledParagraph className="mb-5">
              Bring ideas to life with AI-powered 3D model generation! Create and customize stunning 3D assets effortlessly. Your vision, our tools—craft without limits
            </StyledParagraph>

            <FlexBox $direction="row" $gap={20}>
              <Link href="/3d-generator" passHref>
                <PrimaryButton
                  iconPosition="end"
                  type="primary"
                  icon={<RightArrow />}
                >
                  Generate Now
                </PrimaryButton>
              </Link>
            </FlexBox>
          </ResponsiveFlexBox>
          <ResponsiveFlexBox $width="700" $justify="flex-end">
            <ImageSlider />
          </ResponsiveFlexBox>
        </ContentContainer>
      </BgContainer>

      <StyledTitle level={3} align="center" fontWeight={700}>
        A GEN AI PLATFORM!
      </StyledTitle>

      <StyledTitle align="center" level={1} fontWeight={700}>
        Bring your Ideas to <br /> Life in the real world!
      </StyledTitle>

      <StyledParagraph align="center" className="mb-5">
        Generate Models or edit your own models
      </StyledParagraph>

      <Container className="mb-5">
        <FlexBox $wrap="wrap" $justify="space-between" $gap={20} $width="100%">
          {items}
        </FlexBox>

        {/* <FlexBox $justify="center" $gap={20} $width="100%" className="mb-5">
          <PrimaryButton
            iconPosition="end"
            type="primary"
            className="mt-5"
            icon={<RightArrow />}
          >
            Explore 3D Model Library
          </PrimaryButton>
        </FlexBox> */}
      </Container>

      <TextImageSection>
        <TextImageSectionInner>
          <StyledTitle level={4} color="white">
            Text/Image to 3D
          </StyledTitle>

          <StyledTitle level={2} color="white">
            Cast your spell and <br /> watch your ideas <br />come to life!
          </StyledTitle>

          <StyledParagraph color="white" className="mb-5 pb-3">
            With Dimensify transform simple text prompts and 2D images into stunning 3D models.
          </StyledParagraph>

          <ImageWrapper>
            <video autoPlay loop muted playsInline>
              <source src="/videos/image203dV2.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </ImageWrapper>
        </TextImageSectionInner>

        <TextImageSectionInner>
          <StyledTitle level={4} color="white">
            Edit Texture
          </StyledTitle>
          <StyledTitle level={2} color="white">
          Shape your vision! <br />Turn text and images into <br />stunning textures!
          </StyledTitle>
          <StyledParagraph color="white" className="mb-5 pb-3">
            Redefine 3D creativity with AI-powered textures. Upload, generate, and bring your vision to life!
          </StyledParagraph>
          <ImageWrapper>
            <video autoPlay loop muted playsInline>
              <source src="/videos/movie4Texture.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </ImageWrapper>
        </TextImageSectionInner>
      </TextImageSection>
    </>
  );
}

const cardData = [
  {
    imageSrc: "/images/fairy_tale.png",
    altText: "Fairy Tale",
    // name: "John Doe",
  },
  {
    imageSrc: "/images/chriott.png",
    altText: "Fairy Tale",
    // name: "John Doe",
  },
  {
    imageSrc: "/images/egg.png",
    altText: "Fairy Tale",
    // name: "John Doe",
  },

  {
    imageSrc: "/images/home/helicopter.png",
    altText: "Fairy Tale",
    // name: "John Doe",
  },
  {
    imageSrc: "/images/blue_sports.png",
    altText: "Fairy Tale",
    // name: "John Doe",
  },

  {
    imageSrc: "/images/egg2.png",
    altText: "Fairy Tale",
    // name: "John Doe",
  },
  {
    imageSrc: "/images/castle1.png",
    altText: "Fairy Tale",
    // name: "John Doe",
  },
  {
    imageSrc: "/images/blue_car.png",
    altText: "Fairy Tale",
    // name: "John Doe",
  },
  {
    imageSrc: "/images/castle4.png",
    altText: "Fairy Tale",
    // name: "John Doe",
  },
  {
    imageSrc: "/images/yellow_car.png",
    altText: "Fairy Tale",
    // name: "John Doe",
  },
  {
    imageSrc: "/images/robot.png",
    altText: "Fairy Tale",
    // name: "John Doe",
  },
  {
    imageSrc: "/images/flower_vase.png",
    altText: "Fairy Tale",
    // name: "John Doe",
  },
 
];