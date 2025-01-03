"use client";

import { Container, FlexBox, StyledTitle, PrimaryButton } from "@/components";
import {
  MdOutlineAddShoppingCart,
  MdOutlineBolt,
  MdOutlineFileDownload,
  MdPersonOutline,
  MdTrendingUp,
  MdMood,
  MdArrowDownward,
} from "react-icons/md";
import styled from "styled-components";
import PrimaryInput from "@/components/Input";
import CardComponent from "@/components/Card";
import BannerComponent from "@/components/Banner";

const ContentContainer = styled(Container)`
  min-height: 900px;
  margin-top: 50px;
`;

const HorizontalLine = styled.hr`
  padding: 0 16px, 
  width: 100%;
`;

export default function Community() {
  const items = Array.from({ length: 20 }, (_, index) => (
    <CardComponent key={index} />
  ));

  const firstTwoCards = items.slice(0, 2);
  const remainingCards = items.slice(2);

  return (
    <>
      <ContentContainer>
        <FlexBox $wrap="wrap" $direction="column" $gap={20} $width="100%">
          <StyledTitle level={3} margin="0" fontWeight={700}>
            Artist Community
          </StyledTitle>

          <StyledTitle level={1} margin="0" fontWeight={700}>
            A Community of 3D Assets by <br /> Artists for Artists!
          </StyledTitle>

          <FlexBox $direction="row" $gap={20}>
            <PrimaryButton
              icon={<MdTrendingUp size={18} />}
              iconPosition="start"
              type="primary"
            >
              Trending
            </PrimaryButton>
            <PrimaryButton
              icon={<MdPersonOutline size={18} />}
              iconPosition="start"
              borderColor="grey"
            >
              Following
            </PrimaryButton>
            <PrimaryButton
              icon={<MdOutlineBolt size={18} />}
              iconPosition="start"
              borderColor="grey"
            >
              New
            </PrimaryButton>

            <PrimaryButton
              icon={<MdOutlineFileDownload size={18} />}
              iconPosition="start"
              borderColor="grey"
            >
              Most Downloaded
            </PrimaryButton>

            <PrimaryButton
              icon={<MdOutlineAddShoppingCart size={18} />}
              iconPosition="start"
              borderColor="grey"
            >
              On Sale
            </PrimaryButton>

            <PrimaryButton
              icon={<MdMood size={18} />}
              iconPosition="start"
              borderColor="grey"
            >
              Free
            </PrimaryButton>
          </FlexBox>
          <PrimaryInput width="648px" height="61px" />
          <HorizontalLine />
          <Container className="mt-5">
            <FlexBox $wrap="wrap" $gap={20} $width="100%">
              {firstTwoCards.map((card) => card)}
              <BannerComponent />
              {remainingCards.map((card) => card)}
            </FlexBox>

            <FlexBox $justify="center" $gap={20} $width="100%" className="mb-5">
              <PrimaryButton
                icon={<MdArrowDownward size={18} />}
                iconPosition="end"
                className="mt-5"
              >
                Load More
              </PrimaryButton>
            </FlexBox>
          </Container>
        </FlexBox>
      </ContentContainer>
    </>
  );
}
